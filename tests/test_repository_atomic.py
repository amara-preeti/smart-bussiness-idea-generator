import json
import os

import pytest

from python_app.models import BusinessIdea
from python_app.repository import IdeaRepository


def test_remove_reads_repository_only_once(tmp_path, monkeypatch):
    repo = IdeaRepository(tmp_path / "ideas.json")
    repo.save(BusinessIdea("Alpha", "Desc A", "Tech", "Easy", "Sales"))
    repo.save(BusinessIdea("Beta", "Desc B", "Food", "Medium", "Services"))

    calls = 0
    original_list = repo.list

    def tracked_list():
        nonlocal calls
        calls += 1
        return original_list()

    monkeypatch.setattr(repo, "list", tracked_list)

    assert repo.remove("Alpha") is True
    assert calls == 1
    assert [item.title for item in original_list()] == ["Beta"]


def test_remove_missing_title_returns_false_without_rewriting(tmp_path):
    storage = tmp_path / "ideas.json"
    repo = IdeaRepository(storage)
    repo.save(BusinessIdea("Alpha", "Desc A", "Tech", "Easy", "Sales"))
    before = storage.read_text(encoding="utf-8")

    assert repo.remove("Missing") is False
    assert storage.read_text(encoding="utf-8") == before


def test_atomic_write_leaves_no_temp_files_and_preserves_existing_on_failure(tmp_path, monkeypatch):
    storage = tmp_path / "ideas.json"
    repo = IdeaRepository(storage)
    first = BusinessIdea("First", "Original", "Tech", "Easy", "Sales")
    second = BusinessIdea("Second", "New", "Tech", "Medium", "Membership")
    repo.save(first)

    def fail_replace(src, dst):
        raise OSError("Simulated replace failure")

    monkeypatch.setattr(os, "replace", fail_replace)

    with pytest.raises(OSError, match="Simulated replace failure"):
        repo.save(second)

    assert json.loads(storage.read_text(encoding="utf-8"))[0]["title"] == "First"
    assert list(tmp_path.glob("*.tmp")) == []
