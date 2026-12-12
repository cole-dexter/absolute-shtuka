"""Check local note links, the reading lists and the viewer's GitHub links offline."""
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
LIBRARY = ROOT / "research"
GITHUB = "https://github.com/cole-dexter/absolute-shtuka/blob/main/"


def destinations(source):
    text = source.read_text(encoding="utf-8")
    if source.suffix == ".md":
        # Multiplication by p in TeX, [p](z), looks like an inline link.
        text = re.sub(r"\$\$.*?\$\$|\$[^$\n]*?\$", "", text, flags=re.DOTALL)
        for href in re.findall(r"\]\(([^\s()]+)\)", text):
            url = urlsplit(href)
            if url.path and not (url.scheme or url.netloc):
                yield (source.parent / unquote(url.path)).resolve()
    for path in re.findall(re.escape(GITHUB) + r"([\w./-]+\.md)\b", text):
        yield ROOT / path


def main():
    notes = set(LIBRARY.rglob("*.md"))
    sources = [ROOT / "README.md", ROOT / "formal/README.md", *sorted(notes)]
    for pattern in ("*.js", "*.html"):
        sources.extend((ROOT / "docs").rglob(pattern))

    problems = []
    links = {source: set(destinations(source)) for source in sources}
    for note in sorted(notes):
        # Topic indexes belong to the parent index. Other notes belong to their own.
        folder = note.parent.parent if note.name == "README.md" else note.parent
        index = folder / "README.md"
        if note not in links.get(index, set()):
            problems.append(f"{index.relative_to(ROOT)} omits {note.relative_to(ROOT)}")
    for source, targets in links.items():
        for target in targets:
            if not target.exists():
                problems.append(f"{source.relative_to(ROOT)} links to missing {target}")
    if problems:
        raise SystemExit("\n".join(problems))
    print("Research indexes, local files and viewer references checked.")


if __name__ == "__main__":
    main()
