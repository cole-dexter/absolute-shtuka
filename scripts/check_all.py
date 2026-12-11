"""Run the Observatory arithmetic and viewer checks in a clean checkout."""
from pathlib import Path
import shutil
import subprocess
import sys


def main():
    root = Path(__file__).resolve().parent.parent
    node = shutil.which("node")
    if not node:
        raise SystemExit("The viewer tests require Node.js 22.7 or newer.")
    for script in sorted((root / "scripts").glob("check_*.py")):
        if script.name == "check_all.py":
            continue
        print(f"Running {script.name}", flush=True)
        subprocess.run([sys.executable, str(script)], cwd=root, check=True)
    tests = sorted((root / "tests").glob("*.test.mjs"))
    if not tests:
        raise SystemExit("No viewer tests found.")
    subprocess.run([node, "--test", *map(str, tests)], cwd=root, check=True)


if __name__ == "__main__":
    main()
