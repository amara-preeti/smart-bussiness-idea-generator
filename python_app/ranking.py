from collections.abc import Iterable

from .models import BusinessIdea, IdeaProfile
from .scoring import score_idea


def rank_ideas(
    ideas: Iterable[BusinessIdea],
    profile: IdeaProfile,
    min_score: int = 0,
    limit: int | None = None,
) -> list[tuple[int, BusinessIdea]]:
    ranked = [
        (score, idea)
        for idea in ideas
        if (score := score_idea(idea, profile)) >= min_score
    ]
    ordered = sorted(ranked, key=lambda item: (-item[0], item[1].title.lower()))
    if limit is not None and limit >= 0:
        return ordered[:limit]
    return ordered
