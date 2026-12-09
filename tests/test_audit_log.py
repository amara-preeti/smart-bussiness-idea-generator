import pytest

from python_app.audit import AuditLog, create_event


def test_create_event_rejects_blank_action_or_subject():
    with pytest.raises(ValueError, match="action"):
        create_event("   ", "Idea")
    with pytest.raises(ValueError, match="subject"):
        create_event("saved", " ")


def test_audit_log_round_trip(tmp_path):
    log = AuditLog(tmp_path / "logs" / "audit.jsonl")
    assert log.read_all() == []
    first = create_event("generated", "Tech Studio")
    second = create_event("saved", "Tech Studio")
    log.append(first)
    log.append(second)
    assert log.read_all() == [first, second]
