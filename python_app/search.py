from collections.abc import Iterable

from .models import BusinessIdea


def search_ideas(
    ideas: Iterable[BusinessIdea],
    query: str = "",
    industry: str = "",
    difficulty: str = "",
    limit: int | None = None,
) -> list[BusinessIdea]:
    """Filter ideas across metadata and next_steps with optional result cap."""
    query = query.strip().lower()
    industry = industry.strip().lower()
    difficulty = difficulty.strip().lower()
    result = []
    for idea in ideas:
        steps_text = " ".join(idea.next_steps)
        text = f"{idea.title} {idea.description} {idea.industry} {idea.revenue_model} {steps_text}".lower()
        if query and query not in text:
            continue
        if industry and industry != idea.industry.lower():
            continue
        if difficulty and difficulty != idea.difficulty.lower():
            continue
        result.append(idea)
        if limit is not None and limit >= 0 and len(result) >= limit:
            break
    return result
