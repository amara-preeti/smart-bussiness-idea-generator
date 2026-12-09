import pytest

from python_app.models import BusinessIdea
from python_app.repository import IdeaRepository


def test_repository_rejects_corrupt_or_non_list_json(tmp_path):
    storage = tmp_path / "ideas.json"
    repo = IdeaRepository(storage)

    storage.write_text("{invalid-json", encoding="utf-8")
    with pytest.raises(ValueError, match="Corrupt repository JSON"):
        repo.list()

    storage.write_text('{"not": "a list"}', encoding="utf-8")
    with pytest.raises(ValueError, match="must be a list"):
        repo.list()


def test_repository_get_and_clear(tmp_path):
    repo = IdeaRepository(tmp_path / "ideas.json")
    idea = BusinessIdea("Focus Tool", "Time tracker", "Productivity", "Easy", "One-time")
    repo.save(idea)
    assert repo.get("Focus Tool") == idea
    assert repo.get("Unknown") is None
    repo.clear()
    assert repo.list() == []
