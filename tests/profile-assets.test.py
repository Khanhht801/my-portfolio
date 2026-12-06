"""Offline checks for profile data, streak boundaries and failed-refresh safety."""

import importlib.util
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest.mock import patch
from xml.etree import ElementTree

spec = importlib.util.spec_from_file_location(
    "profile_assets", Path(__file__).resolve().parents[1] / "scripts/profile-assets.py"
)
profile = importlib.util.module_from_spec(spec)
spec.loader.exec_module(profile)


def calendar_html(counts):
    end = datetime.now(timezone.utc).date()
    parts = []
    for index, count in enumerate(counts):
        day = end - timedelta(days=len(counts) - index - 1)
        label = "No" if count == 0 else f"{count:,}"
        parts.append(
            f'<td id="day-{index}" data-date="{day}"></td>'
            f'<tool-tip for="day-{index}">{label} contributions on date.</tool-tip>'
        )
    return "".join(parts)


class ProfileAssetsTest(unittest.TestCase):
    def api(self, path):
        if path == f"users/{profile.USER}":
            return {"public_repos": 2, "followers": 9}
        if "/repos?" in path:
            return [
                {"name": "owned", "fork": False, "private": False, "stargazers_count": 4},
                {"name": "fork", "fork": True, "private": False, "stargazers_count": 100},
                {"name": "private", "fork": False, "private": True, "stargazers_count": 200},
            ]
        if path == f"repos/{profile.USER}/owned/languages":
            return {"Python": 300, "C&Test": 100}
        self.fail(f"Unexpected API call: {path}")

    def test_current_streak_pending_day_and_public_owned_languages(self):
        counts = [0] * 354 + [1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0]
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory)
            with patch.object(profile, "OUTPUT", output), patch.object(
                profile, "api", self.api
            ), patch.object(profile, "fetch", return_value=calendar_html(counts)):
                profile.main()
            self.assertEqual(len(list(output.glob("*.svg"))), 8)
            streak = ElementTree.parse(output / "streak-light.svg")
            description = streak.find("{http://www.w3.org/2000/svg}desc").text
            self.assertIn("Current 2 days, longest 4 days", description)
            languages = (output / "languages-light.svg").read_text(encoding="utf-8")
            self.assertIn("75.0%", languages)
            self.assertIn("C&amp;Test", languages)
            stats = (output / "stats-light.svg").read_text(encoding="utf-8")
            self.assertIn("STARS / NON-FORK&#x27;, 4", stats)

    def test_incomplete_calendar_keeps_existing_assets(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory)
            sentinel = output / "stats-light.svg"
            sentinel.write_text("previous snapshot", encoding="utf-8")
            with patch.object(profile, "OUTPUT", output), patch.object(
                profile, "api", self.api
            ), patch.object(profile, "fetch", return_value=calendar_html([0, 1])):
                with self.assertRaisesRegex(ValueError, "Incomplete calendar"):
                    profile.main()
            self.assertEqual(sentinel.read_text(encoding="utf-8"), "previous snapshot")
            self.assertEqual(len(list(output.iterdir())), 1)

    def test_changed_calendar_label_fails_instead_of_fabricating_zero(self):
        parser = profile.Calendar()
        with self.assertRaisesRegex(ValueError, "Unrecognized GitHub calendar label"):
            parser.feed('<td id="day" data-date="2026-01-01"></td>'
                        '<tool-tip for="day">Changed upstream format</tool-tip>')


if __name__ == "__main__":
    unittest.main()
