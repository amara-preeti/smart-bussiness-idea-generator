from python_app.export import to_markdown
from python_app.models import BusinessIdea


def test_to_markdown_includes_difficulty_and_revenue_model():
    idea = BusinessIdea("Design Studio", "Branding packages", "Design", "Easy", "Retainer", ("Pilot",))
    md = to_markdown([idea])
    assert "## Design Studio" in md
    assert "**Industry:** Design" in md
    assert "**Difficulty:** Easy" in md
    assert "**Revenue Model:** Retainer" in md
    assert "- Pilot" in md
