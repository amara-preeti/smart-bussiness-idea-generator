from python_app.models import BusinessIdea
from python_app.ranking import rank_ideas
from python_app.models import IdeaProfile


def test_rank_ideas_orders_by_descending_score_then_title():
    ideas = [
        BusinessIdea("zeta Studio", "General", "Other", "Hard", "Sales"),
        BusinessIdea("Alpha Studio", "General", "Other", "Hard", "Sales"),
        BusinessIdea("Tech Fit", "Tech coaching", "Tech", "Easy", "Service", ("Step 1",)),
    ]
    ranked = rank_ideas(ideas, IdeaProfile(industry="Tech", budget="under 1000"))
    assert [idea.title for _, idea in ranked] == ["Tech Fit", "Alpha Studio", "zeta Studio"]
    assert ranked[1][0] == ranked[2][0]


def test_rank_ideas_handles_empty_input():
    assert rank_ideas([], IdeaProfile()) == []
