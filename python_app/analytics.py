from collections import Counter
from collections.abc import Iterable

from .models import BusinessIdea


def portfolio_summary(ideas: Iterable[BusinessIdea]) -> dict[str, object]:
    items = list(ideas)
    total = len(items)
    difficulties = Counter(idea.difficulty for idea in items)
    industries = Counter(idea.industry for idea in items)
    revenue_models = Counter(idea.revenue_model for idea in items)
    difficulty_percentages = (
        {level: round((count / total) * 100, 1) for level, count in difficulties.items()}
        if total
        else {}
    )
    return {
        "total": total,
        "difficulty_counts": dict(difficulties),
        "difficulty_percentages": difficulty_percentages,
        "industry_counts": dict(industries),
        "revenue_model_counts": dict(revenue_models),
        "average_steps": round(sum(len(idea.next_steps) for idea in items) / total, 2) if total else 0,
    }
