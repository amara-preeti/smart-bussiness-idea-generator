import zipfile

from scripts.zip_project import zip_project


def test_zip_project_uses_forward_slashes_and_excludes_artifacts(tmp_path, monkeypatch):
    (tmp_path / "app.js").write_text("console.log('ok');\n", encoding="utf-8")
    (tmp_path / "python_app").mkdir()
    (tmp_path / "python_app" / "models.py").write_text("x = 1\n", encoding="utf-8")
    (tmp_path / ".venv").mkdir()
    (tmp_path / ".venv" / "ignored.py").write_text("ignored\n", encoding="utf-8")
    (tmp_path / "node_modules").mkdir()
    (tmp_path / "node_modules" / "pkg.js").write_text("ignored\n", encoding="utf-8")
    (tmp_path / "old.zip").write_bytes(b"PK")

    monkeypatch.chdir(tmp_path)
    zip_project("bundle.zip")

    with zipfile.ZipFile(tmp_path / "bundle.zip") as archive:
        names = archive.namelist()
    assert "app.js" in names
    assert "python_app/models.py" in names
    assert all("\\" not in name for name in names)
    assert not any(".venv" in name or "node_modules" in name or name == "old.zip" for name in names)
