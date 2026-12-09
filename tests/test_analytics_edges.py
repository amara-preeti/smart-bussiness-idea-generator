from python_app.analytics import portfolio_summary
from python_app.models import BusinessIdea


def test_portfolio_summary_empty_iterable():
    summary = portfolio_summary([])
    assert summary == {
        "total": 0,
        "difficulty_counts": {},
        "industry_counts": {},
        "average_steps": 0,
    }


def test_portfolio_summary_consumes_generator_once_and_computes_average_steps():
    ideas = (
        item
        for item in [
            BusinessIdea("A", "Desc", "Tech", "Easy", "Service", ("Step 1",)),
            BusinessIdea("B", "Desc", "Tech", "Medium", "Membership", ("Step 1", "Step 2")),
            BusinessIdea("C", "Desc", "Food", "Medium", "Product", ()),
        ]
    )
    summary = portfolio_summary(ideas)
    assert summary["total"] == 3
    assert summary["difficulty_counts"] == {"Easy": 1, "Medium": 2}
    assert summary["industry_counts"] == {"Tech": 2, "Food": 1}
    assert summary["average_steps"] == 1.0
