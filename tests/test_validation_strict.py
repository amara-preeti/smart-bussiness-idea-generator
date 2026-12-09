from python_app.models import IdeaProfile
from python_app.validation import validate_profile


def test_supported_budget_ranges_are_accepted():
    for label in ("", "under $1,000", "$1,000 \u2013 $10,000", "$10,000 \u2013 $50,000", "$50,000+"):
        assert validate_profile(IdeaProfile(industry="tech", budget=label)) == []


def test_unrecognized_budget_is_rejected():
    errors = validate_profile(IdeaProfile(industry="tech", budget="unlimited"))
    assert len(errors) == 1
    assert "budget" in errors[0].lower()
