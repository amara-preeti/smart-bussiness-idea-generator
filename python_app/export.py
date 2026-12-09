import csv
import io
import json
from dataclasses import asdict
from collections.abc import Iterable

from .models import BusinessIdea

_FORMULA_PREFIXES = ("=", "+", "-", "@", "\t", "\r")


def _sanitize_csv_cell(value: str) -> str:
    """Neutralize spreadsheet formula triggers in exported CSV cells."""
    text = str(value)
    stripped = text.lstrip(" ")
    if text.startswith(_FORMULA_PREFIXES) or (stripped and stripped.startswith(("=", "+", "-", "@"))):
        return f"'{text}"
    return text


def to_json(ideas: Iterable[BusinessIdea]) -> str:
    return json.dumps([asdict(idea) for idea in ideas], indent=2)


def to_csv(ideas: Iterable[BusinessIdea]) -> str:
    output = io.StringIO()
    writer = csv.DictWriter(
        output,
        fieldnames=["title", "industry", "difficulty", "revenue_model", "description", "next_steps"],
    )
    writer.writeheader()
    for idea in ideas:
        writer.writerow({
            "title": _sanitize_csv_cell(idea.title),
            "industry": _sanitize_csv_cell(idea.industry),
            "difficulty": _sanitize_csv_cell(idea.difficulty),
            "revenue_model": _sanitize_csv_cell(idea.revenue_model),
            "description": _sanitize_csv_cell(idea.description),
            "next_steps": _sanitize_csv_cell(" | ".join(idea.next_steps)),
        })
    return output.getvalue()


def to_markdown(ideas: Iterable[BusinessIdea]) -> str:
    sections = []
    for idea in ideas:
        steps = "\n".join(f"- {step}" for step in idea.next_steps)
        meta = (
            f"- **Industry:** {idea.industry}\n"
            f"- **Difficulty:** {idea.difficulty}\n"
            f"- **Revenue Model:** {idea.revenue_model}"
        )
        block = f"## {idea.title}\n\n{idea.description}\n\n{meta}"
        if steps:
            block += f"\n\n{steps}"
        sections.append(block)
    return "\n\n".join(sections)
