from .budget import RANGES, normalize_budget
from .models import IdeaProfile

_KNOWN_BUDGETS = {item.label for item in RANGES}


def validate_profile(profile: IdeaProfile) -> list[str]:
    errors = []
    if not any((profile.skills.strip(), profile.industry.strip(), profile.audience.strip())):
        errors.append("At least one of skills, industry, or audience is required.")
    if len(profile.context) > 1000:
        errors.append("Context must be 1000 characters or fewer.")
    normalized_budget = normalize_budget(profile.budget)
    if normalized_budget and normalized_budget not in _KNOWN_BUDGETS:
        errors.append("Budget must match one of the supported startup budget ranges.")
    return errors
