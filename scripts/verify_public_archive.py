"""Audit the December 7 statement snapshot without extracting or running it."""
import argparse
import hashlib
from pathlib import Path
import tarfile


SHA256 = "8320c39d8c43ba74d4ba5d3b2e3bb87a6340764d1c2e5d923d3f99f848636796"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path, help="Local copy of https://alpo.ge/statements_only.tar.gz")
    args = parser.parse_args()
    digest = hashlib.sha256(args.archive.read_bytes()).hexdigest()
    if digest != SHA256:
        raise SystemExit(f"Different archive {digest}. Recheck the sources and theorem scopes.")
    with tarfile.open(args.archive, "r:gz") as archive:
        sources = {Path(m.name).name: archive.extractfile(m).read().decode()
                   for m in archive.getmembers() if m.isfile() and m.name.endswith(".lean")}
    statements = sum("theorem statement : Statement := sorry" in s for s in sources.values())
    lines = sum(len(s.splitlines()) for s in sources.values())
    if (len(sources), lines, statements) != (41, 7424, 41):
        raise SystemExit(f"Unexpected inventory: {len(sources)} files, {lines} lines, {statements} placeholders.")
    print(f"{digest}\n41 Lean files, {lines} lines, {statements} unproved final statements.")
    print("Files mentioning shtuk:", [name for name, s in sources.items() if "shtuk" in s.lower()])
    root = Path(__file__).resolve().parents[1]
    local = (root / "formal" / "SzpiroConstant.lean").read_text()
    source = sources["SzpiroConjecture.lean"]
    for name in ("tower", "sharpConstant", "szpiroIndex", "szpiroFieldSharpConst", "ConstantComputable"):
        start = source.index("def "+name+" ")
        text = source[start:source.index("\n\n", start)]
        if text not in local:
            raise SystemExit(f"Definition {name} differs from the pinned source.")
        print(f"Source definition matched: {name}")
    print("This checks provenance. Run Lean separately to check the computability proof.")


if __name__ == "__main__":
    main()
