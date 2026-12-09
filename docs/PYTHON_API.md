# Python Domain API Reference

## Core Modules (`python_app/`)

- `models.py`: `IdeaProfile`, `BusinessIdea`, and `normalize_profile()`.
- `validation.py`: `validate_profile(profile)` checking required fields, context length (`<= 1000`), and supported budget ranges.
- `budget.py`: `RANGES`, `normalize_budget()`, and `budget_supports_easy_idea()` handling UI dashes and currency formatting.
- `generation.py`: `generate_ideas(profile, count)` producing budget-aware deterministic ideas.
- `scoring.py` & `ranking.py`: Tokenized `score_idea()` and deterministic `rank_ideas()`.
- `repository.py`: Atomic JSON persistence (`IdeaRepository` with `save`, `upsert`, `get`, `list`, `remove`, `clear`, `count`).
- `search.py`: `search_ideas()` across titles, descriptions, industries, revenue models, and `next_steps` with optional `limit`.
- `export.py`: `to_json()`, `to_markdown()`, and formula-safe `to_csv()`.
- `analytics.py`, `personas.py`, `tags.py`, `audit.py`, `health.py`, `config.py`, `domain_base.py`, and `__main__.py`.

## CLI Usage

```powershell
.\.venv\Scripts\python.exe -m python_app health
.\.venv\Scripts\python.exe -m python_app generate --industry tech --skills python --count 3 --format markdown
```
