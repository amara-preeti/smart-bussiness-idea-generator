import json
import os
import tempfile
from dataclasses import asdict
from collections.abc import Iterable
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

    def get(self, title: str) -> BusinessIdea | None:
        for idea in self.list():
            if idea.title == title:
                return idea
        return None

    def clear(self) -> None:
        if self.path.exists():
            self._write_ideas([])

    def list(self) -> list[BusinessIdea]:
        if not self.path.exists():
            return []
        try:
            payload = json.loads(self.path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            raise ValueError(f"Corrupt repository JSON in {self.path}") from exc
        if isinstance(payload, dict) and isinstance(payload.get("items"), list):
            records = payload["items"]
        elif isinstance(payload, list):
            records = payload
        else:
            raise ValueError(f"Repository JSON in {self.path} must be a list")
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

    def count(self) -> int:
        return len(self.list())

    def upsert(self, idea: BusinessIdea) -> bool:
        """Insert a new idea or replace an existing one with the same title. Returns True if inserted."""
        ideas = self.list()
        for idx, existing in enumerate(ideas):
            if existing.title == idea.title:
                ideas[idx] = idea
                self._write_ideas(ideas)
                return False
        ideas.append(idea)
        self._write_ideas(ideas)
        return True

    def find_many(self, titles: Iterable[str]) -> dict[str, BusinessIdea]:
        """Return matching ideas keyed by title in a single repository read."""
        wanted = set(titles)
        if not wanted:
            return {}
        return {idea.title: idea for idea in self.list() if idea.title in wanted}
