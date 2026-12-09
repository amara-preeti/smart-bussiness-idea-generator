from python_app.models import IdeaProfile, normalize_profile


def test_normalize_profile_strips_all_fields():
    raw = IdeaProfile(
        skills="  python  ",
        budget=" under $1,000 ",
        industry="\ttech\n",
        audience=" founders ",
        context="  local tools ",
    )
    cleaned = normalize_profile(raw)
    assert cleaned == IdeaProfile("python", "under $1,000", "tech", "founders", "local tools")
