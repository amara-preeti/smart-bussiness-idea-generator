from python_app.generation import generate_ideas
from python_app.models import IdeaProfile


def test_budget_is_reflected_in_description_and_ordering():
    low_budget = generate_ideas(IdeaProfile(industry="tech", budget="under $1,000"), 3)
    assert low_budget[0].difficulty == "Easy"
    assert "under $1,000" in low_budget[0].description

    high_budget = generate_ideas(IdeaProfile(industry="tech", budget="$50,000+"), 3)
    assert high_budget[0].difficulty != "Easy"
    assert "$50,000+" in high_budget[0].description
