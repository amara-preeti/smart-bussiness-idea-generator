import json
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
from pathlib import Path


@dataclass(frozen=True)
class AuditEvent:
    action: str
    subject: str
    occurred_at: str


def create_event(action: str, subject: str) -> AuditEvent:
    clean_action = action.strip()
    clean_subject = subject.strip()
    if not clean_action:
        raise ValueError("action must be non-empty")
    if not clean_subject:
        raise ValueError("subject must be non-empty")
    return AuditEvent(
        action=clean_action,
        subject=clean_subject,
        occurred_at=datetime.now(timezone.utc).isoformat(),
    )


def event_label(event: AuditEvent) -> str:
    return f"{event.action}: {event.subject} ({event.occurred_at})"


class AuditLog:
    """Append-only JSONL audit log for local idea operations."""

    def __init__(self, path: str | Path):
        self.path = Path(path)

    def append(self, event: AuditEvent) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with self.path.open("a", encoding="utf-8") as handle:
            handle.write(json.dumps(asdict(event)) + "\n")

    def read_all(self) -> list[AuditEvent]:
        if not self.path.exists():
            return []
        events = []
        for line in self.path.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            record = json.loads(line)
            events.append(
                AuditEvent(
                    action=record["action"],
                    subject=record["subject"],
                    occurred_at=record["occurred_at"],
                )
            )
        return events
