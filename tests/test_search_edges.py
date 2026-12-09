from python_app.models import BusinessIdea
from python_app.search import search_ideas


SAMPLE = [
    BusinessIdea("Food Studio", "Meal kits for busy families", "Food", "Easy", "Product sales"),
    BusinessIdea("Tutor Club", "Cohort study groups", "Education", "Medium", "Monthly membership"),
    BusinessIdea("Dev Advisory", "Architecture reviews", "Tech", "Hard", "Service packages"),
]


def test_search_matches_revenue_model_and_trims_filters():
    results = search_ideas(SAMPLE, query="  MONTHLY MEMBERSHIP ", industry=" education ", difficulty=" medium ")
    assert [idea.title for idea in results] == ["Tutor Club"]


def test_search_handles_empty_query_and_generator_input():
    results = search_ideas((item for item in SAMPLE), difficulty="HARD")
    assert [idea.title for idea in results] == ["Dev Advisory"]
    assert search_ideas([]) == []
