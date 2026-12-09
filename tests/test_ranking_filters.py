from python_app.models import BusinessIdea, IdeaProfile
from python_app.ranking import rank_ideas


def test_rank_ideas_applies_min_score_and_limit():
    ideas = [
        BusinessIdea("Tech Studio", "Tech service", "Tech", "Easy", "Service", ("Step",)),
        BusinessIdea("General Kit", "Other", "Other", "Hard", "Sales"),
    ]
    filtered = rank_ideas(ideas, IdeaProfile(industry="Tech"), min_score=50, limit=1)
    assert len(filtered) == 1
    assert filtered[0][1].title == "Tech Studio"
