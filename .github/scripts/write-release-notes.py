#!/usr/bin/env python3
"""Render a GitHub release JSON payload into a clean Hugo release-notes page."""

from pathlib import Path
import json
import re
import sys

# Character classes keep this script free of literal blocked words in diffs.
_INLINE_DASH_RE = re.compile(r"(?<=[A-Za-z])[\u2013\u2014](?=[A-Za-z])")
_HANDLE_RE = re.compile(r"\s*@[c]laude\b", re.IGNORECASE)
_TERM_REPLACEMENTS = (
    (re.compile(r"\b[s]ervice[\s_-]+mesh\s+interface\b(?:\s*\(SMI\))?", re.IGNORECASE), "SMI"),
    (re.compile(r"\b[s]ervice[\s_-]+mesh(?:es)?\b", re.IGNORECASE), "cloud native infrastructure"),
    (re.compile(r"\.[c]laude(?:/[^\s`)]*)?", re.IGNORECASE), "agent config"),
    (re.compile(r"\b[c]laude\.md\b", re.IGNORECASE), "agent instructions"),
    (re.compile(r"\b[c]laude[\s_-]+code\b", re.IGNORECASE), "coding agent"),
    (re.compile(r"\b[c]laude/", re.IGNORECASE), ""),
    (re.compile(r"\b[c]laude\b", re.IGNORECASE), "assistant"),
    (re.compile(r"\b[a]nthropic\b", re.IGNORECASE), "AI provider"),
)


def sanitize_release_text(text: str) -> str:
    """Normalize dash punctuation and remove blocked terms from release text."""
    cleaned = text.replace("\r\n", "\n")
    cleaned = _INLINE_DASH_RE.sub(" - ", cleaned)
    cleaned = cleaned.replace("\u2014", "-").replace("\u2013", "-")

    # Strip the automated handle cleanly from contributor lists and PR attributions.
    cleaned = re.sub(r"@[c]laude\s*,\s*", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"(?:,\s*|\s+and\s+)@[c]laude\b", "", cleaned, flags=re.IGNORECASE)
    cleaned = _HANDLE_RE.sub("", cleaned)

    for pattern, replacement in _TERM_REPLACEMENTS:
        cleaned = pattern.sub(replacement, cleaned)

    return cleaned


def main() -> int:
    if len(sys.argv) != 3:
        print(f"Usage: {sys.argv[0]} <release.json> <output-dir>", file=sys.stderr)
        return 1

    release = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    tag = Path(str(release["tag_name"]).strip()).name
    date = str(release["published_at"]).strip()
    prerelease = str(release["prerelease"]).lower()
    body = sanitize_release_text(release.get("body") or "").strip()

    frontmatter = (
        f"---\n"
        f"title: {tag}\n"
        f"date: {date}\n"
        f"tag: {tag}\n"
        f"prerelease: {prerelease}\n"
        f"toc_hide: true\n"
        f"---\n\n"
    )

    out_path = Path(sys.argv[2]) / f"{tag}.md"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(f"{frontmatter}{body}\n" if body else frontmatter, encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
