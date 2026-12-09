from scripts.verify_project import check_credentials, get_files_and_loc, get_test_files


def test_check_credentials_clean_on_repository():
    assert check_credentials(".") == 0


def test_check_credentials_flags_token_prefix_in_temp_dir(tmp_path):
    sample = tmp_path / "config.py"
    sample.write_text('TOKEN = "ghp_' + ('A' * 24) + '"\n', encoding="utf-8")
    assert check_credentials(str(tmp_path)) == 1


def test_file_and_test_counters_handle_missing_dirs(tmp_path):
    count, loc = get_files_and_loc([str(tmp_path / "missing")])
    assert count == 0
    assert loc == 0
    assert get_test_files([str(tmp_path / "missing")]) == 0
