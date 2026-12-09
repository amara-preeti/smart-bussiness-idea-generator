from python_app.models import BusinessIdea
from python_app.tags import derive_tags


def test_derive_tags_falls_back_to_general_when_no_keywords_match():
    idea = BusinessIdea("Advisory", "Custom strategy sessions", "Consulting", "Medium", "Retainer")
    assert derive_tags(idea) == ("general",)


def test_derive_tags_deduplicates_and_matches_case_insensitively():
    idea = BusinessIdea(
        "Community Service Hub",
        "A SERVICE and Membership product",
        "Tech",
        "Medium",
        "Monthly membership",
    )
    assert derive_tags(idea) == ("service", "recurring", "product", "community")
