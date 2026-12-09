import pytest

from python_app.config import AppConfig


def test_app_config_rejects_invalid_bounds():
    with pytest.raises(ValueError, match="max_ideas"):
        AppConfig(max_ideas=0)
    with pytest.raises(ValueError, match="max_context_length"):
        AppConfig(max_context_length=0)
    with pytest.raises(ValueError, match="persistence_format"):
        AppConfig(persistence_format="xml")


def test_app_config_from_env_loads_overrides():
    cfg = AppConfig.from_env({
        "IDEAFORGE_MAX_IDEAS": "3",
        "IDEAFORGE_MAX_CONTEXT_LENGTH": "500",
        "IDEAFORGE_PERSISTENCE_FORMAT": "markdown",
    })
    assert cfg.max_ideas == 3
    assert cfg.max_context_length == 500
    assert cfg.persistence_format == "markdown"
    assert cfg.offline_only is True
