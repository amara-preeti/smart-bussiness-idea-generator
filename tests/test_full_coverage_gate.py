import python_app
from scripts.verify_project import check_credentials


def test_core_package_exports_and_zero_credential_leaks():
    for symbol in python_app.__all__:
        assert hasattr(python_app, symbol)
    assert check_credentials(".") == 0
