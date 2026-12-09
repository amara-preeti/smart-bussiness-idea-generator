import argparse
import os
import zipfile


def zip_project(output_filename="project_submission.zip"):
    exclude_dirs = {".venv", "node_modules", "__pycache__", ".pytest_cache", ".vscode"}
    output_abs = os.path.abspath(output_filename)

    file_entries = []
    for root, dirs, files in os.walk("."):
        dirs[:] = sorted(
            d for d in dirs if d not in exclude_dirs and not any(ex in os.path.join(root, d) for ex in exclude_dirs)
        )
        for file in sorted(files):
            if file.endswith(".zip") or file == os.path.basename(output_filename):
                continue
            file_path = os.path.join(root, file)
            if os.path.abspath(file_path) == output_abs:
                continue
            parts = os.path.normpath(file_path).split(os.sep)
            if any(p in exclude_dirs for p in parts):
                continue
            arcname = os.path.relpath(file_path, ".").replace("\\", "/")
            file_entries.append((file_path, arcname))

    file_entries.sort(key=lambda pair: pair[1])
    with zipfile.ZipFile(output_filename, "w", zipfile.ZIP_DEFLATED) as zipf:
        for file_path, arcname in file_entries:
            zipf.write(file_path, arcname)
    return len(file_entries)


def main(argv=None):
    parser = argparse.ArgumentParser(description="Create a clean project submission zip archive")
    parser.add_argument("--output", default="project_submission.zip", help="Output zip file path")
    args = parser.parse_args(argv)
    count = zip_project(args.output)
    print(f"Project zipped successfully to {args.output} ({count} files)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
