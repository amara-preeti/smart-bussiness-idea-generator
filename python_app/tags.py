from .models import BusinessIdea

_KEYWORD_TAGS = (
    ("service", "service"),
    ("membership", "recurring"),
    ("product", "product"),
    ("community", "community"),
    ("digital", "digital"),
    ("kit", "kit"),
    ("pilot", "pilot"),
)


def derive_tags(idea: BusinessIdea) -> tuple[str, ...]:
    steps_text = " ".join(idea.next_steps)
    text = f"{idea.title} {idea.description} {idea.revenue_model} {steps_text}".lower()
    tags = [tag for keyword, tag in _KEYWORD_TAGS if keyword in text]
    if idea.difficulty.strip().lower() == "easy":
        tags.append("easy-start")
    return tuple(dict.fromkeys(tags)) or ("general",)
