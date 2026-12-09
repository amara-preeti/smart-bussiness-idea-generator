import re
from .models import BusinessIdea, IdeaProfile


def _extract_terms(raw: str) -> list[str]:
    if not raw:
        return []
    parts = [part.strip().lower() for part in re.split(r"[,;/]+", raw) if part.strip()]
    return list(dict.fromkeys(parts))


def score_idea(idea: BusinessIdea, profile: IdeaProfile) -> int:
    """Score fit from 0 to 100 using transparent tokenized local rules."""
    score = 35
    searchable_idea = f"{idea.title} {idea.description} {idea.industry}".lower()
    for field_value in (profile.skills, profile.industry, profile.audience):
        terms = _extract_terms(field_value)
        if terms and any(term in searchable_idea for term in terms):
            score += 15
    if profile.budget and idea.difficulty.lower() == "easy":
        score += 10
    if idea.next_steps:
        score += 5
    return min(score, 100)
