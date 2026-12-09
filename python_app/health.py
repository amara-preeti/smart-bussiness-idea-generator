import json
import os
from pathlib import Path

from .config import AppConfig


def health_report(config: AppConfig, storage_path: str | Path | None = None) -> dict[str, object]:
    path = Path(storage_path) if storage_path else None
    parent_ready = path is None or path.parent.exists() or path.parent == Path(".")
    writable = True
    json_valid = True

    if path is not None:
        target_dir = path.parent if str(path.parent) not in ("", ".") else Path(".")
        writable = target_dir.exists() and os.access(target_dir, os.W_OK)
        if path.exists():
            try:
                json.loads(path.read_text(encoding="utf-8"))
            except (OSError, json.JSONDecodeError):
                json_valid = False

    ready = bool(parent_ready and writable and json_valid)
    return {
        "status": "ok" if ready else "degraded",
        "offline_only": config.offline_only,
        "storage_ready": parent_ready and writable,
        "storage_valid_json": json_valid,
        "storage_format": config.persistence_format,
    }
