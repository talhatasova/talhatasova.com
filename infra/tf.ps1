# Local Terraform wrapper: exports short-lived credentials from the `aws login` profile
# (Terraform can't read login_session yet) and the Cloudflare token, then runs terraform.
# Usage (from infra/ or infra/bootstrap/):  ..\tf.ps1 plan   |   .\tf.ps1 apply
$ErrorActionPreference = "Stop"
aws configure export-credentials --profile talhatasova --format powershell | Invoke-Expression
$env:AWS_REGION = "eu-north-1"
$tokenFile = Join-Path $HOME ".secrets\cloudflare-token"
if (Test-Path $tokenFile) { $env:CLOUDFLARE_API_TOKEN = (Get-Content $tokenFile -Raw).Trim() }
terraform @args
