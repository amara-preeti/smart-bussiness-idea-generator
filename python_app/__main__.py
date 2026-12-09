import argparse
import json
import sys
from collections.abc import Sequence

from .config import DEFAULT_CONFIG
from .export import to_csv, to_json, to_markdown
from .generation import generate_ideas
from .health import health_report
from .models import IdeaProfile
from .analytics import portfolio_summary
from .ranking import rank_ideas
from .repository import IdeaRepository
from .validation import validate_profile


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="python -m python_app", description="IdeaForge Local CLI")
    subparsers = parser.add_subparsers(dest="command", required=True)

    gen = subparsers.add_parser("generate", help="Generate and rank business ideas offline")
    gen.add_argument("--skills", default="")
    gen.add_argument("--budget", default="")
    gen.add_argument("--industry", default="")
    gen.add_argument("--audience", default="")
    gen.add_argument("--context", default="")
    gen.add_argument("--count", type=int, default=3)
    gen.add_argument("--format", choices=("json", "markdown", "csv"), default="json")

    subparsers.add_parser("health", help="Print offline health status as JSON")
    summ = subparsers.add_parser("summarize", help="Summarize a saved ideas JSON repository")
    summ.add_argument("--storage", required=True, help="Path to saved ideas JSON file")
    return parser


def main(argv: Sequence[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)

    if args.command == "health":
        print(json.dumps(health_report(DEFAULT_CONFIG), indent=2))
        return 0

    if args.command == "summarize":
        repo = IdeaRepository(args.storage)
        print(json.dumps(portfolio_summary(repo.list()), indent=2))
        return 0

    profile = IdeaProfile(
        skills=args.skills,
        budget=args.budget,
        industry=args.industry,
        audience=args.audience,
        context=args.context,
    )
    errors = validate_profile(profile)
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 2

    ranked = [idea for _, idea in rank_ideas(generate_ideas(profile, args.count), profile)]
    if args.format == "markdown":
        print(to_markdown(ranked))
    elif args.format == "csv":
        print(to_csv(ranked))
    else:
        print(to_json(ranked))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
