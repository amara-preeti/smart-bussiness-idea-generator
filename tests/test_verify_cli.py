import json

from scripts.verify_project import main


def test_verify_project_json_output_and_strict_mode(capsys):
    code = main(["--json", "--strict"])
    assert code == 0
    payload = json.loads(capsys.readouterr().out)
    assert payload["credential_leaks"] == 0
    assert payload["production_files"] > 0
