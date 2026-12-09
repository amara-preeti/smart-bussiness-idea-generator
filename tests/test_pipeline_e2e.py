from python_app.analytics import portfolio_summary
from python_app.export import to_csv, to_json, to_markdown
from python_app.generation import generate_ideas
from python_app.models import IdeaProfile
from python_app.ranking import rank_ideas
from python_app.repository import IdeaRepository
from python_app.search import search_ideas
from python_app.validation import validate_profile


def test_end_to_end_offline_idea_workflow(tmp_path):
    profile = IdeaProfile(skills="python", budget="under $1,000", industry="tech", audience="founders")
    assert validate_profile(profile) == []

    generated = generate_ideas(profile, count=4)
    ranked = [idea for _, idea in rank_ideas(generated, profile)]
    assert len(ranked) == 4

    repo = IdeaRepository(tmp_path / "portfolio.json")
    for idea in ranked:
        repo.save(idea)

    stored = repo.list()
    assert len(stored) == 4
    easy_matches = search_ideas(stored, difficulty="easy")
    assert len(easy_matches) >= 1

    summary = portfolio_summary(stored)
    assert summary["total"] == 4
    assert "tech" in summary["industry_counts"]

    assert "tech" in to_json(stored).lower()
    assert "tech" in to_csv(stored).lower()
    assert "tech" in to_markdown(stored).lower()
