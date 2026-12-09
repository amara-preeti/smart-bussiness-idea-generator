from python_app.models import BusinessIdea
from python_app.repository import IdeaRepository


def test_find_many_resolves_titles_in_single_read(tmp_path, monkeypatch):
    repo = IdeaRepository(tmp_path / "ideas.json")
    repo.save(BusinessIdea("One", "D1", "Tech", "Easy", "Service"))
    repo.save(BusinessIdea("Two", "D2", "Food", "Medium", "Product"))
    repo.save(BusinessIdea("Three", "D3", "Health", "Hard", "Membership"))

    reads = 0
    orig = repo.list

    def spy():
        nonlocal reads
        reads += 1
        return orig()

    monkeypatch.setattr(repo, "list", spy)
    found = repo.find_many(["One", "Three", "Missing"])
    assert reads == 1
    assert set(found.keys()) == {"One", "Three"}
    assert repo.find_many([]) == {}
