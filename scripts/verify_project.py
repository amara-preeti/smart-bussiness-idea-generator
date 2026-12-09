import argparse
import json
import os
import re
import subprocess
import sys


def get_files_and_loc(src_dirs):
    loc = 0
    files = []
    for d in src_dirs:
        if not os.path.exists(d):
            continue
        for root, _, filenames in os.walk(d):
            if "__pycache__" in root or "node_modules" in root or "dist" in root:
                continue
            for f in filenames:
                if f.endswith((".py", ".ts", ".js", ".html", ".css", ".tsx", ".jsx")):
                    filepath = os.path.join(root, f)
                    files.append(filepath)
                    try:
                        with open(filepath, "r", encoding="utf-8") as file:
                            lines = file.readlines()
                            loc += len([line for line in lines if line.strip()])
                    except OSError:
                        pass
    return len(files), loc


def get_test_files(test_dirs):
    files = []
    for d in test_dirs:
        if not os.path.exists(d):
            continue
        for root, _, filenames in os.walk(d):
            if "__pycache__" in root or "node_modules" in root:
                continue
            for f in filenames:
                if f.startswith("test_") or f.endswith(".test.ts") or f.endswith(".test.js") or f.endswith(".spec.ts"):
                    files.append(os.path.join(root, f))
    return len(files)


def get_git_commits():
    try:
        output = subprocess.check_output(["git", "rev-list", "--count", "HEAD"], stderr=subprocess.STDOUT)
        return int(output.decode("utf-8").strip())
    except Exception:
        return 0


def _credential_patterns():
    return [
        re.compile(r"gh[pousr]_[A-Za-z0-9_]{20,}"),
        re.compile(r"sk-[A-Za-z0-9]{20,}"),
        re.compile(r"AIza[0-9A-Za-z_-]{35}"),
        re.compile(r"AKIA[0-9A-Z]{16}"),
        re.compile(r"-----BEGIN [A-Z ]*PRIVATE " + r"KEY-----"),
    ]


def check_credentials(base_dir="."):
    patterns = _credential_patterns()
    found = 0
    skip = {".git", "__pycache__", "node_modules", "dist", ".venv", ".pytest_cache"}
    for root, dirs, filenames in os.walk(base_dir):
        dirs[:] = [d for d in dirs if d not in skip]
        for f in filenames:
            if not f.endswith((".py", ".ts", ".js", ".json", ".env", ".md")):
                continue
            if "verify_project" in f:
                continue
            filepath = os.path.join(root, f)
            try:
                with open(filepath, "r", encoding="utf-8", errors="ignore") as file:
                    content = file.read()
                    for pattern in patterns:
                        if pattern.search(content):
                            found += 1
            except OSError:
                pass
    return found


def evaluate(base_dir="."):
    src_dirs = [os.path.join(base_dir, d) for d in ("python_app", "src", "dist")]
    test_dirs = [os.path.join(base_dir, d) for d in ("tests", "src")]
    num_files, loc = get_files_and_loc(src_dirs)
    num_test_files = get_test_files(test_dirs)
    commits = get_git_commits()
    leaks = check_credentials(base_dir)
    return {
        "production_loc": loc,
        "production_files": num_files,
        "git_commits": commits,
        "test_files": num_test_files,
        "credential_leaks": leaks,
    }


def main(argv=None):
    parser = argparse.ArgumentParser(description="Evaluate IdeaForge repository health metrics")
    parser.add_argument("--json", action="store_true", help="Print metrics as JSON")
    parser.add_argument("--strict", action="store_true", help="Exit non-zero if credential leaks are found")
    args = parser.parse_args(argv)

    report = evaluate(".")
    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print("========================================")
        print("PROJECT EVALUATION")
        print(f"Production LOC: {report['production_loc']}")
        print(f"Production files: {report['production_files']}")
        print(f"Git commits: {report['git_commits']}")
        print(f"Test specification files: {report['test_files']}")
        print(f"Credential leaks found: {report['credential_leaks']}")
        print("========================================")

    if args.strict and report["credential_leaks"] > 0:
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
