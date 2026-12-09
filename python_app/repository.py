import json
import os
import tempfile
from dataclasses import asdict
from pathlib import Path

from .models import BusinessIdea


class IdeaRepository:
    def __init__(self, path: str | Path):
        self.path = Path(path)

    def _write_ideas(self, ideas: list[BusinessIdea]) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        payload = json.dumps([asdict(item) for item in ideas], indent=2)
        fd, tmp_name = tempfile.mkstemp(prefix=".ideas-", suffix=".tmp", dir=self.path.parent)
        tmp_path = Path(tmp_name)
        try:
            with os.fdopen(fd, "w", encoding="utf-8") as handle:
                handle.write(payload)
            os.replace(tmp_path, self.path)
        except Exception:
            if tmp_path.exists():
                tmp_path.unlink(missing_ok=True)
            raise

    def save(self, idea: BusinessIdea) -> None:
        ideas = self.list()
        if any(item.title == idea.title for item in ideas):
            return
        ideas.append(idea)
        self._write_ideas(ideas)

    def list(self) -> list[BusinessIdea]:
        if not self.path.exists():
            return []
        records = json.loads(self.path.read_text(encoding="utf-8"))
        return [
            BusinessIdea(
                title=item["title"],
                description=item["description"],
                industry=item["industry"],
                difficulty=item["difficulty"],
                revenue_model=item["revenue_model"],
                next_steps=tuple(item.get("next_steps", ())),
            )
            for item in records
        ]

    def remove(self, title: str) -> bool:
        ideas = self.list()
        remaining = [idea for idea in ideas if idea.title != title]
        if len(remaining) == len(ideas):
            return False
        self._write_ideas(remaining)
        return True
