import json

from app import handler


class FakeTable:
    """Mimics DynamoDB's atomic ADD on a single item."""

    def __init__(self):
        self.count = 0
        self.calls = []

    def update_item(self, **kwargs):
        self.calls.append(kwargs)
        self.count += kwargs["ExpressionAttributeValues"][":one"]
        return {"Attributes": {"count": self.count}}


def test_increments_and_returns_count():
    t = FakeTable()
    first = handler({}, None, tbl=t)
    second = handler({}, None, tbl=t)
    assert first["statusCode"] == 200
    assert json.loads(first["body"]) == {"count": 1}
    assert json.loads(second["body"]) == {"count": 2}


def test_uses_atomic_add_on_single_key():
    t = FakeTable()
    handler({}, None, tbl=t)
    call = t.calls[0]
    assert call["Key"] == {"id": "visits"}
    assert call["UpdateExpression"].startswith("ADD")


def test_response_is_not_cacheable():
    resp = handler({}, None, tbl=FakeTable())
    assert resp["headers"]["Cache-Control"] == "no-store"
