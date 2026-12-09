import csv
import io

from python_app.export import to_csv
from python_app.models import BusinessIdea


def test_to_csv_neutralizes_formula_injection_prefixes():
    ideas = [
        BusinessIdea("=CMD|'/C calc'!A0", "+1+1", "-2+3", "@SUM(1,1)", "\t=HYPERLINK(\"http://example.com\")"),
        BusinessIdea("  =1+2", "\r=2+2", "Tech", "Easy", "Service"),
    ]

    parsed = list(csv.DictReader(io.StringIO(to_csv(ideas))))
    assert parsed[0]["title"].startswith("'")
    assert parsed[0]["description"].startswith("'")
    assert parsed[0]["industry"].startswith("'")
    assert parsed[0]["difficulty"].startswith("'")
    assert parsed[0]["revenue_model"].startswith("'")
    assert parsed[1]["title"].startswith("'")
    assert parsed[1]["description"].startswith("'")


def test_to_csv_preserves_normal_text_without_quoting():
    idea = BusinessIdea("Local Bakery", "Artisan bread delivery", "Food", "Easy", "Subscriptions")
    parsed = list(csv.DictReader(io.StringIO(to_csv([idea]))))
    assert parsed[0]["title"] == "Local Bakery"
    assert parsed[0]["description"] == "Artisan bread delivery"
