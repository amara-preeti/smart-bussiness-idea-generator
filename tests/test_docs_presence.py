from pathlib import Path


def test_architecture_doc_covers_all_core_layers():
    doc = Path("docs/ARCHITECTURE.md").read_text(encoding="utf-8")
    for keyword in ("app.js", "server.js", "src/", "python_app/"):
        assert keyword in doc
