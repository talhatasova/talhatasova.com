# Visitor counter: HTTP API -> Lambda (Python) -> DynamoDB, all in eu-north-1.

resource "aws_dynamodb_table" "visitors" {
  name         = "talhatasova-visitors"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  attribute {
    name = "id"
    type = "S"
  }
}

data "archive_file" "counter" {
  type        = "zip"
  source_file = "${path.module}/../backend/counter/app.py"
  output_path = "${path.module}/.build/counter.zip"
}

resource "aws_cloudwatch_log_group" "counter" {
  name              = "/aws/lambda/talhatasova-counter"
  retention_in_days = 14
}

resource "aws_iam_role" "counter" {
  name = "talhatasova-counter-lambda"
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
      Action    = "sts:AssumeRole"
    }]
  })
}

# Least privilege: one DynamoDB action on one table, logs to one log group.
resource "aws_iam_role_policy" "counter" {
  role = aws_iam_role.counter.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect   = "Allow"
        Action   = "dynamodb:UpdateItem"
        Resource = aws_dynamodb_table.visitors.arn
      },
      {
        Effect   = "Allow"
        Action   = ["logs:CreateLogStream", "logs:PutLogEvents"]
        Resource = "${aws_cloudwatch_log_group.counter.arn}:*"
      },
    ]
  })
}

resource "aws_lambda_function" "counter" {
  function_name    = "talhatasova-counter"
  role             = aws_iam_role.counter.arn
  runtime          = "python3.13"
  architectures    = ["arm64"]
  handler          = "app.handler"
  filename         = data.archive_file.counter.output_path
  source_code_hash = data.archive_file.counter.output_base64sha256
  memory_size      = 128
  timeout          = 5

  environment {
    variables = { TABLE_NAME = aws_dynamodb_table.visitors.name }
  }

  depends_on = [aws_cloudwatch_log_group.counter, aws_iam_role_policy.counter]
}

resource "aws_apigatewayv2_api" "counter" {
  name          = "talhatasova-api"
  protocol_type = "HTTP"
}

resource "aws_apigatewayv2_integration" "counter" {
  api_id                 = aws_apigatewayv2_api.counter.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.counter.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_route" "visits" {
  api_id    = aws_apigatewayv2_api.counter.id
  route_key = "POST /api/visits"
  target    = "integrations/${aws_apigatewayv2_integration.counter.id}"
}

# Throttling caps abuse (and cost) on the free plan's credits.
resource "aws_apigatewayv2_stage" "default" {
  api_id      = aws_apigatewayv2_api.counter.id
  name        = "$default"
  auto_deploy = true

  default_route_settings {
    throttling_burst_limit = 20
    throttling_rate_limit  = 10
  }
}

resource "aws_lambda_permission" "apigw" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.counter.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.counter.execution_arn}/*/*"
}
