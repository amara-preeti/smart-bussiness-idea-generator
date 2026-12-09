import json

from python_app.__main__ import main
from python_app.models import BusinessIdea
from python_app.repository import IdeaRepository


def test_cli_summarize_reads_repository_json(tmp_path, capsys):
    storage = tmp_path / "ideas.json"
    repo = IdeaRepository(storage)
    repo.save(BusinessIdea("Local Hub", "Service", "Tech", "Easy", "Packages", ("Step 1",)))

    assert main(["summarize", "--storage", str(storage)]) == 0
    summary = json.loads(capsys.readouterr().out)
    assert summary["total"] == 1
    assert summary["industry_counts"] == {"Tech": 1}
