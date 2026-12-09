import csv
import io

from python_app.export import to_csv
from python_app.models import BusinessIdea


def test_to_csv_exports_sanitized_next_steps_column():
    idea = BusinessIdea("Kit", "Starter kit", "Education", "Easy", "Sales", ("=Step1", "Step2"))
    rows = list(csv.DictReader(io.StringIO(to_csv([idea]))))
    assert rows[0]["next_steps"] == "'=Step1 | Step2"
