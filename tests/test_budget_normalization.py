from python_app.budget import RANGES, budget_supports_easy_idea, normalize_budget


def test_normalize_budget_handles_ui_endash_and_plus():
    assert normalize_budget("under $1,000") == RANGES[0].label
    assert normalize_budget("$1,000 \u2013 $10,000") == RANGES[1].label
    assert normalize_budget("$10,000 \u2013 $50,000") == RANGES[2].label
    assert normalize_budget("$50,000+") == RANGES[3].label


def test_normalize_budget_handles_hyphens_emdash_and_whitespace():
    assert normalize_budget(" $1,000 - $10,000 ") == "1000 to 10000"
    assert normalize_budget("$10,000\u2014$50,000") == "10000 to 50000"
    assert normalize_budget("") == ""


def test_budget_supports_easy_idea_across_ui_ranges():
    assert budget_supports_easy_idea("") is True
    assert budget_supports_easy_idea("under $1,000") is True
    assert budget_supports_easy_idea("$1,000 \u2013 $10,000") is True
    assert budget_supports_easy_idea("$10,000 \u2013 $50,000") is False
    assert budget_supports_easy_idea("$50,000+") is False
