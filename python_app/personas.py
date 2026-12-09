from dataclasses import dataclass


@dataclass(frozen=True)
class Persona:
    name: str
    needs: tuple[str, ...]
    buying_signal: str


def _truncate_words(text: str, limit: int = 80) -> str:
    cleaned = " ".join(text.split())
    if len(cleaned) <= limit:
        return cleaned
    clipped = cleaned[:limit].rsplit(" ", 1)[0].strip()
    return clipped or cleaned[:limit]


def build_persona(audience: str, context: str = "") -> Persona:
    raw_audience = audience.strip()
    name = raw_audience.title() or "Focused Customer"
    needs = ["clarity", "convenience", "measurable progress"]
    signal = (
        f"{name.lower()} actively seeking a practical solution"
        if raw_audience
        else "actively seeking a practical solution"
    )
    if context.strip():
        summary = _truncate_words(context, 80)
        if summary not in needs:
            needs.append(summary)
    return Persona(name, tuple(needs), signal)
