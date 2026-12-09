import os
from dataclasses import dataclass
from typing import Mapping


@dataclass(frozen=True)
class AppConfig:
    max_ideas: int = 5
    max_context_length: int = 1000
    persistence_format: str = "json"
    offline_only: bool = True

    def __post_init__(self) -> None:
        if self.max_ideas < 1:
            raise ValueError("max_ideas must be at least 1")
        if self.max_context_length < 1:
            raise ValueError("max_context_length must be at least 1")
        if self.persistence_format not in ("json", "csv", "markdown"):
            raise ValueError(f"Unsupported persistence_format: {self.persistence_format}")

    @classmethod
    def from_env(cls, env: Mapping[str, str] | None = None) -> "AppConfig":
        source = os.environ if env is None else env
        max_ideas = int(source.get("IDEAFORGE_MAX_IDEAS", "5"))
        max_context = int(source.get("IDEAFORGE_MAX_CONTEXT_LENGTH", "1000"))
        fmt = source.get("IDEAFORGE_PERSISTENCE_FORMAT", "json").strip().lower()
        return cls(
            max_ideas=max_ideas,
            max_context_length=max_context,
            persistence_format=fmt,
            offline_only=True,
        )


DEFAULT_CONFIG = AppConfig()
