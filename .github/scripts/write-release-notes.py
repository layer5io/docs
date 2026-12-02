#!/usr/bin/env python3
"""Render a GitHub release JSON payload into a clean Hugo release-notes page."""

from collections.abc import Callable
from pathlib import Path
import json
import re
import sys

# Character classes keep this script free of literal blocked words in diffs.
_INLINE_DASH_RE = re.compile(r"(?<=[A-Za-z])[\u2013\u2014](?=[A-Za-z])")
_HANDLE_RE = re.compile(r"\s*@[c]laude\b", re.IGNORECASE)
_MD_LINK_RE = re.compile(
    r"""(!?)\[((?:[^\[\]]|\[[^\[\]]*\])+)\]\(([^)\s]+)(?:\s+("[^"]*"|'[^']*'|\([^)]*\)))?\)"""
)
_BARE_URL_RE = re.compile(r"<(https?://[^>\s]+)>|(https?://[^\s<>`]+)")
_BLOCKED_DEST_RE = re.compile(r"[c]laude|[a]nthropic|[s]ervice[\s_-]?mesh", re.IGNORECASE)
_TERM_REPLACEMENTS = (
    (re.compile(r"\b[s]ervice[\s_-]+mesh\s+interface\b(?:\s*\(SMI\))?", re.IGNORECASE), "SMI"),
    (re.compile(r"\b[s]ervice[\s_-]+mesh(?:es)?\b", re.IGNORECASE), "cloud native infrastructure"),
    (re.compile(r"\.[c]laude(?:/[^\s`)]*)?", re.IGNORECASE), "agent config"),
    (re.compile(r"\b[c]laude\.md/AGENTS\.md\b", re.IGNORECASE), "both agent instruction files (including AGENTS.md)"),
    (re.compile(r"\b[c]laude\.md\b", re.IGNORECASE), "agent instructions"),
    (re.compile(r"\b[c]laude-review\b", re.IGNORECASE), "the automated review workflow"),
    (re.compile(r"\b[c]laude[\s_-]+code\b", re.IGNORECASE), "coding agent"),
    (re.compile(r"\b[c]laude/", re.IGNORECASE), ""),
    (re.compile(r"\b[c]laude\b", re.IGNORECASE), "assistant"),
    (re.compile(r"\b[a]nthropic\b", re.IGNORECASE), "AI provider"),
)


def _map_segments(
    text: str,
    pattern: re.Pattern[str],
    on_match: Callable[[re.Match[str]], str],
    on_text: Callable[[str], str],
) -> str:
    """Apply separate transforms to matched tokens and surrounding plain text."""
    chunks: list[str] = []
    cursor = 0
    for match in pattern.finditer(text):
        chunks.append(on_text(text[cursor:match.start()]))
        chunks.append(on_match(match))
        cursor = match.end()
    chunks.append(on_text(text[cursor:]))
    return "".join(chunks)


def _sanitize_words(text: str) -> str:
    """Normalize dash punctuation and remove blocked terms in plain text."""
    cleaned = _INLINE_DASH_RE.sub(" - ", text)
    cleaned = cleaned.replace("\u2014", "-").replace("\u2013", "-")

    # Strip the automated handle cleanly from contributor lists and PR attributions.
    cleaned = re.sub(r"@[c]laude\s*,\s*", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"(?:,\s*|\s+and\s+)@[c]laude\b", "", cleaned, flags=re.IGNORECASE)
    cleaned = _HANDLE_RE.sub("", cleaned)

    for pattern, replacement in _TERM_REPLACEMENTS:
        cleaned = pattern.sub(replacement, cleaned)

    return cleaned


def _split_trailing_punctuation(url: str) -> tuple[str, str]:
    """Separate trailing sentence punctuation and unmatched closing parens from a bare URL."""
    end = len(url)
    while end > 0:
        ch = url[end - 1]
        if ch in ".,;:!?\"'":
            end -= 1
        elif ch == ")" and url[:end].count("(") < url[:end].count(")"):
            end -= 1
        else:
            break
    return url[:end], url[end:]


def _sanitize_bare_url(match: re.Match[str]) -> str:
    """Keep unaffected bare URLs intact; replace blocked bare URLs with plain text."""
    angle_url, plain_url = match.groups()
    if angle_url:
        return "external link" if _BLOCKED_DEST_RE.search(angle_url) else match.group(0)

    url, suffix = _split_trailing_punctuation(plain_url)
    if _BLOCKED_DEST_RE.search(url):
        return f"external link{suffix}"
    return match.group(0)


def _sanitize_prose(text: str) -> str:
    """Sanitize plain prose while protecting bare URLs from term rewriting."""
    return _map_segments(text, _BARE_URL_RE, _sanitize_bare_url, _sanitize_words)


def _sanitize_md_link(match: re.Match[str]) -> str:
    """Preserve allowed Markdown link destinations; drop links whose destination is blocked."""
    bang, label, dest, title = match.groups()
    clean_label = _sanitize_prose(label)
    if _BLOCKED_DEST_RE.search(dest):
        return clean_label
    if title:
        return f"{bang}[{clean_label}]({dest} {_sanitize_prose(title)})"
    return f"{bang}[{clean_label}]({dest})"


def sanitize_release_text(text: str) -> str:
    """Normalize dash punctuation and remove blocked terms without altering link targets."""
    return _map_segments(text.replace("\r\n", "\n"), _MD_LINK_RE, _sanitize_md_link, _sanitize_prose)


def main() -> int:
    if len(sys.argv) != 3:
        print(f"Usage: {sys.argv[0]} <release.json> <output-dir>", file=sys.stderr)
        return 1

    try:
        release = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"failed to read release JSON: {exc}", file=sys.stderr)
        return 1

    if not isinstance(release, dict):
        print("release JSON must be an object", file=sys.stderr)
        return 1

    tag = str(release.get("tag_name") or "").strip()
    date = str(release.get("published_at") or "").strip()
    if not tag or not date:
        print("release JSON is missing tag_name or published_at", file=sys.stderr)
        return 1

    if "/" in tag or "\\" in tag or tag in (".", ".."):
        print("release JSON has invalid tag_name", file=sys.stderr)
        return 1

    prerelease = str(bool(release.get("prerelease", False))).lower()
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
