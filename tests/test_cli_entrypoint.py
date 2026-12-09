import json

from python_app.__main__ import main


def test_cli_health_and_generate_json(capsys):
    assert main(["health"]) == 0
    health_payload = json.loads(capsys.readouterr().out)
    assert health_payload["status"] == "ok"

    assert main(["generate", "--industry", "tech", "--skills", "python", "--count", "2"]) == 0
    ideas = json.loads(capsys.readouterr().out)
    assert len(ideas) == 2
    assert all("tech" in idea["title"].lower() for idea in ideas)


def test_cli_rejects_empty_profile(capsys):
    assert main(["generate"]) == 2
    assert "required" in capsys.readouterr().err.lower()
