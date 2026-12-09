import re
from dataclasses import dataclass


@dataclass(frozen=True)
class BudgetRange:
    label: str
    maximum: int | None


RANGES = (
    BudgetRange("under 1000", 1000),
    BudgetRange("1000 to 10000", 10000),
    BudgetRange("10000 to 50000", 50000),
    BudgetRange("50000 plus", None),
)


def normalize_budget(value: str) -> str:
    """Normalize UI budget labels (currency symbols, dashes, plus signs) to canonical range text."""
    cleaned = (value or "").lower().replace("$", "").replace(",", "")
    cleaned = re.sub(r"\s*[\u2013\u2014-]\s*", " to ", cleaned)
    cleaned = re.sub(r"\s*\+\s*", " plus ", cleaned)
    return " ".join(cleaned.split())


def budget_supports_easy_idea(value: str) -> bool:
    """Return True when the budget is empty, under $1,000, or in the $1,000-$10,000 starter tier."""
    normalized = normalize_budget(value)
    return not normalized or normalized.startswith("under") or normalized.startswith("1000 to")
