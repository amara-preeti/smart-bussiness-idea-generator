import zipfile

from scripts.zip_project import main


def test_zip_project_cli_sorts_entries_deterministically(tmp_path, monkeypatch):
    (tmp_path / "z_file.py").write_text("z = 1\n", encoding="utf-8")
    (tmp_path / "a_file.py").write_text("a = 1\n", encoding="utf-8")
    monkeypatch.chdir(tmp_path)

    out_path = tmp_path / "custom.zip"
    assert main(["--output", str(out_path)]) == 0
    with zipfile.ZipFile(out_path) as zf:
        assert zf.namelist() == ["a_file.py", "z_file.py"]
