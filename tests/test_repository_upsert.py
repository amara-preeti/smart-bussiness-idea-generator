from python_app.models import BusinessIdea
from python_app.repository import IdeaRepository


def test_repository_upsert_and_count(tmp_path):
    repo = IdeaRepository(tmp_path / "ideas.json")
    assert repo.count() == 0

    first = BusinessIdea("Starter", "V1", "Tech", "Easy", "Service")
    updated = BusinessIdea("Starter", "V2 updated", "Tech", "Medium", "Subscription")

    assert repo.upsert(first) is True
    assert repo.count() == 1
    assert repo.upsert(updated) is False
    assert repo.count() == 1
    assert repo.get("Starter") == updated
