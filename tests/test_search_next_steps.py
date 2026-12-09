from python_app.models import BusinessIdea
from python_app.search import search_ideas


def test_search_matches_next_steps_and_respects_limit():
    ideas = [
        BusinessIdea("Studio A", "Service", "Tech", "Easy", "Packages", ("Interview five founders",)),
        BusinessIdea("Studio B", "Service", "Tech", "Easy", "Packages", ("Launch pilot program",)),
    ]
    matched = search_ideas(ideas, query="founders")
    assert [item.title for item in matched] == ["Studio A"]

    limited = search_ideas(ideas, industry="tech", limit=1)
    assert len(limited) == 1
    assert limited[0].title == "Studio A"
