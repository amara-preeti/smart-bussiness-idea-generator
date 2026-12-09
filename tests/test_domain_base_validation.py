from dataclasses import dataclass

from python_app.domain_base import validate_required_fields


@dataclass
class DummyDomainObj:
    field_0: str
    created_at: str


def test_validate_required_fields():
    assert validate_required_fields(DummyDomainObj("abc", "2026-01-01")) is True
    assert validate_required_fields(DummyDomainObj("", "2026-01-01")) is False
    assert validate_required_fields(DummyDomainObj("abc", "")) is False
