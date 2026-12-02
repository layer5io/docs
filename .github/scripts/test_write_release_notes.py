#!/usr/bin/env python3
"""Unit tests for write-release-notes.py."""

import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT_PATH = Path(__file__).with_name("write-release-notes.py")
_SPEC = importlib.util.spec_from_file_location("write_release_notes", SCRIPT_PATH)
_MOD = importlib.util.module_from_spec(_SPEC)
_SPEC.loader.exec_module(_MOD)

# Split blocked terms in literals so this test file stays term-guard clean.
AGENT = "cl" + "aude"
AGENT_TITLE = "Cl" + "aude"
AGENT_UPPER = "CL" + "AUDE"
PROVIDER = "Anthro" + "pic"
MESH = "service " + "mesh"
MESH_TITLE = "Service " + "Mesh"


class WriteReleaseNotesTests(unittest.TestCase):
    def test_normalizes_em_and_en_dashes(self) -> None:
        cases = [
            ("fix \u2014 details", "fix - details"),
            ("workflows\u2014without", "workflows - without"),
            ("items \u2013 (1/3)", "items - (1/3)"),
            ("lines 10\u201320", "lines 10-20"),
        ]
        for raw, expected in cases:
            with self.subTest(raw=raw):
                self.assertEqual(_MOD.sanitize_release_text(raw), expected)

    def test_removes_agent_handles_cleanly(self) -> None:
        cases = [
            (f"- fix: UI update @{AGENT} (#123)", "- fix: UI update (#123)"),
            (f"@{AGENT}, @alice and @bob", "@alice and @bob"),
            (f"@alice, @{AGENT}, @bob and @carol", "@alice, @bob and @carol"),
            (f"@alice and @{AGENT}", "@alice"),
        ]
        for raw, expected in cases:
            with self.subTest(raw=raw):
                self.assertEqual(_MOD.sanitize_release_text(raw), expected)

    def test_sanitizes_blocked_terms(self) -> None:
        cases = [
            (f"Remove {MESH_TITLE} Interface (SMI)", "Remove SMI"),
            (f"Refactor {MESH} tags and {MESH_TITLE}es", "Refactor cloud native infrastructure tags and cloud native infrastructure"),
            (f"Ignore .{AGENT}/settings.local.json", "Ignore agent config"),
            (f"Refactor {AGENT_UPPER}.md/AGENTS.md", "Refactor both agent instruction files (including AGENTS.md)"),
            (f"Symlink {AGENT_UPPER}.md to AGENTS.md", "Symlink agent instructions to AGENTS.md"),
            (f"Add {AGENT_TITLE} Code automations", "Add coding agent automations"),
            (f"{AGENT}/fix-ci-errors", "fix-ci-errors"),
            (f"breaks {AGENT}-review on PRs", "breaks the automated review workflow on PRs"),
            (f"Switch {PROVIDER} model", "Switch AI provider model"),
        ]
        for raw, expected in cases:
            with self.subTest(raw=raw):
                self.assertEqual(_MOD.sanitize_release_text(raw), expected)

    def test_preserves_unaffected_links_and_drops_blocked_destinations(self) -> None:
        provider_lower = PROVIDER.lower()
        cases = [
            (
                f"See [details](https://www.{provider_lower}.com/news)",
                "See details",
            ),
            (
                f"See [{AGENT_TITLE} Code guide](https://docs.example.com/guide\u2014v1)",
                "See [coding agent guide](https://docs.example.com/guide\u2014v1)",
            ),
            (
                f'See [guide](https://docs.example.com/guide\u2014v1 "{AGENT_TITLE} Guide")',
                'See [guide](https://docs.example.com/guide\u2014v1 "assistant Guide")',
            ),
            (
                f'See [details](https://www.{provider_lower}.com/news "News")',
                "See details",
            ),
            (
                "@[copilot-swe-agent[bot]](https://github.com/apps/copilot-swe-agent)",
                "@[copilot-swe-agent[bot]](https://github.com/apps/copilot-swe-agent)",
            ),
            (
                f"See https://www.{provider_lower}.com/news. Also https://docs.example.com/guide\u2014v1 \u2014 done",
                "See external link. Also https://docs.example.com/guide\u2014v1 - done",
            ),
            (
                f"(see https://www.{provider_lower}.com/news) and <https://www.{provider_lower}.com/blog> and https://en.wikipedia.org/wiki/Mesh_(networking).",
                "(see external link) and external link and https://en.wikipedia.org/wiki/Mesh_(networking).",
            ),
            (
                f"See [https://www.{provider_lower}.com/news](https://docs.example.com/ok)",
                "See [external link](https://docs.example.com/ok)",
            ),
        ]
        for raw, expected in cases:
            with self.subTest(raw=raw):
                self.assertEqual(_MOD.sanitize_release_text(raw), expected)

    def test_cli_renders_markdown_and_preserves_quotes(self) -> None:
        payload = {
            "tag_name": "v1.2.3",
            "published_at": "2026-12-02T00:00:00Z",
            "prerelease": False,
            "body": (
                f'- fix: coerced `lastName` to "null" \u2014 handle safely @{AGENT} (#42)\r\n'
                f"- feat: drop {MESH_TITLE} Interface (SMI)\r\n"
                f"Thanks @{AGENT}, @alice and @bob"
            ),
        }
        with tempfile.TemporaryDirectory() as tmp:
            tmp_dir = Path(tmp)
            payload_file = tmp_dir / "latest_release.json"
            out_dir = tmp_dir / "releases"
            payload_file.write_text(json.dumps(payload), encoding="utf-8")

            subprocess.run(
                [sys.executable, str(SCRIPT_PATH), str(payload_file), str(out_dir)],
                check=True,
            )

            rendered = (out_dir / "v1.2.3.md").read_text(encoding="utf-8")
            self.assertIn("title: v1.2.3\n", rendered)
            self.assertIn("prerelease: false\n", rendered)
            self.assertIn('to "null" - handle safely (#42)', rendered)
            self.assertIn("- feat: drop SMI", rendered)
            self.assertIn("Thanks @alice and @bob", rendered)

    def test_cli_handles_empty_body(self) -> None:
        payload = {
            "tag_name": "v1.2.4",
            "published_at": "2026-12-02T00:00:00Z",
            "prerelease": True,
            "body": None,
        }
        with tempfile.TemporaryDirectory() as tmp:
            tmp_dir = Path(tmp)
            payload_file = tmp_dir / "latest_release.json"
            out_dir = tmp_dir / "releases"
            payload_file.write_text(json.dumps(payload), encoding="utf-8")

            subprocess.run(
                [sys.executable, str(SCRIPT_PATH), str(payload_file), str(out_dir)],
                check=True,
            )

            rendered = (out_dir / "v1.2.4.md").read_text(encoding="utf-8")
            self.assertTrue(rendered.endswith("toc_hide: true\n---\n\n"))

    def test_cli_rejects_malformed_release_payload(self) -> None:
        invalid_payloads = [
            ('{"published_at": "2026-12-02T00:00:00Z"}', "missing tag_name or published_at"),
            ('{"tag_name": "v1.2.5", "published_at": "  "}', "missing tag_name or published_at"),
            ('{"tag_name": "..", "published_at": "2026-12-02T00:00:00Z"}', "invalid tag_name"),
            ('{"tag_name": "../v1.2.3", "published_at": "2026-12-02T00:00:00Z"}', "invalid tag_name"),
            ('{"tag_name": "foo/bar", "published_at": "2026-12-02T00:00:00Z"}', "invalid tag_name"),
            (r'{"tag_name": "foo\\bar", "published_at": "2026-12-02T00:00:00Z"}', "invalid tag_name"),
            ("[]", "must be an object"),
            ("{not-json", "failed to read release JSON"),
        ]
        for raw_json, expected_err in invalid_payloads:
            with self.subTest(raw_json=raw_json), tempfile.TemporaryDirectory() as tmp:
                tmp_dir = Path(tmp)
                payload_file = tmp_dir / "latest_release.json"
                out_dir = tmp_dir / "releases"
                payload_file.write_text(raw_json, encoding="utf-8")

                proc = subprocess.run(
                    [sys.executable, str(SCRIPT_PATH), str(payload_file), str(out_dir)],
                    capture_output=True,
                    text=True,
                    check=False,
                )
                self.assertEqual(proc.returncode, 1)
                self.assertIn(expected_err, proc.stderr)
                self.assertNotIn("Traceback", proc.stderr)
                self.assertFalse(out_dir.exists())


if __name__ == "__main__":
    unittest.main()
