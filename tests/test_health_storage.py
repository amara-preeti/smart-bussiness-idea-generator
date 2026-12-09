from python_app.config import AppConfig
from python_app.health import health_report


def test_health_report_detects_corrupt_json_storage(tmp_path):
    bad_file = tmp_path / "ideas.json"
    bad_file.write_text("{corrupt", encoding="utf-8")
    report = health_report(AppConfig(), bad_file)
    assert report["status"] == "degraded"
    assert report["storage_valid_json"] is False


def test_health_report_validates_good_storage(tmp_path):
    good_file = tmp_path / "ideas.json"
    good_file.write_text("[]", encoding="utf-8")
    report = health_report(AppConfig(), good_file)
    assert report["status"] == "ok"
    assert report["storage_valid_json"] is True
    assert report["storage_ready"] is True
