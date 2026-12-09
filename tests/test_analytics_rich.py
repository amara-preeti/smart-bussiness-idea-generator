from python_app.analytics import portfolio_summary
from python_app.models import BusinessIdea


def test_portfolio_summary_includes_revenue_and_difficulty_percentages():
    ideas = [
        BusinessIdea("A", "Desc", "Tech", "Easy", "Service", ("One",)),
        BusinessIdea("B", "Desc", "Tech", "Easy", "Service", ("One", "Two")),
        BusinessIdea("C", "Desc", "Food", "Medium", "Membership", ("One",)),
        BusinessIdea("D", "Desc", "Food", "Hard", "Product", ()),
    ]
    summary = portfolio_summary(ideas)
    assert summary["revenue_model_counts"] == {"Service": 2, "Membership": 1, "Product": 1}
    assert summary["difficulty_percentages"] == {"Easy": 50.0, "Medium": 25.0, "Hard": 25.0}
