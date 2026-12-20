"""Visitor counter: POST /api/visits atomically increments and returns the count."""
import json
import os

import boto3

_table = None


def table():
    global _table
    if _table is None:
        _table = boto3.resource("dynamodb").Table(os.environ["TABLE_NAME"])
    return _table


def handler(event, context, tbl=None):
    tbl = tbl or table()
    # ADD is atomic in DynamoDB, so concurrent visits never lose an increment.
    resp = tbl.update_item(
        Key={"id": "visits"},
        UpdateExpression="ADD #c :one",
        ExpressionAttributeNames={"#c": "count"},
        ExpressionAttributeValues={":one": 1},
        ReturnValues="UPDATED_NEW",
    )
    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json", "Cache-Control": "no-store"},
        "body": json.dumps({"count": int(resp["Attributes"]["count"])}),
    }
