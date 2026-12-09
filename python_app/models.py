from dataclasses import dataclass, field


@dataclass(frozen=True)
class IdeaProfile:
    skills: str = ""
    budget: str = ""
    industry: str = ""
    audience: str = ""
    context: str = ""


def normalize_profile(profile: IdeaProfile) -> IdeaProfile:
    """Return a whitespace-trimmed copy of an IdeaProfile."""
    return IdeaProfile(
        skills=profile.skills.strip(),
        budget=profile.budget.strip(),
        industry=profile.industry.strip(),
        audience=profile.audience.strip(),
        context=profile.context.strip(),
    )


@dataclass(frozen=True)
class BusinessIdea:
    title: str
    description: str
    industry: str
    difficulty: str
    revenue_model: str
    next_steps: tuple[str, ...] = field(default_factory=tuple)
