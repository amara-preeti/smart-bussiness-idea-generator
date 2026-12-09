import dataclasses
import pytest

from python_app.config import DEFAULT_CONFIG, AppConfig
from python_app.health import health_report


def test_app_config_defaults_and_immutability():
    assert DEFAULT_CONFIG.max_ideas == 5
    assert DEFAULT_CONFIG.max_context_length == 1000
    assert DEFAULT_CONFIG.persistence_format == "json"
    assert DEFAULT_CONFIG.offline_only is True

    with pytest.raises(dataclasses.FrozenInstanceError):
        DEFAULT_CONFIG.max_ideas = 10  # type: ignore[misc]


def test_health_report_storage_readiness_variants(tmp_path):
    assert health_report(AppConfig())["storage_ready"] is True
    assert health_report(AppConfig(), "ideas.json")["storage_ready"] is True
    assert health_report(AppConfig(), tmp_path / "ideas.json")["storage_ready"] is True
    missing_parent = tmp_path / "nonexistent_dir" / "ideas.json"
    assert health_report(AppConfig(), missing_parent)["storage_ready"] is False
