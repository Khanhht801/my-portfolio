"""Generate profile SVGs from public GitHub data; Python standard library only.

Run from any directory: python scripts/profile-assets.py
An optional GH_TOKEN raises REST rate limits; it is never written to disk.
Calendar HTML is validated strictly: upstream markup changes fail the refresh.
All network reads finish before existing assets are replaced.
"""

import json
import os
import re
from collections import Counter
from datetime import date, datetime, timedelta, timezone
from html import escape
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, urlopen

USER = "Khanhht801"
OUTPUT = Path(__file__).resolve().parents[1] / "assets" / "profile"
THEMES = {
    "light": ("#F6F8FA", "#D1D9E0", "#1F2328", "#59636E", "#0969DA"),
    "dark": ("#0D1117", "#3D444D", "#F0F6FC", "#B1BAC4", "#58A6FF"),
}


def fetch(url):
    headers = {"User-Agent": "Khanhht801-profile", "Accept-Language": "en-US"}
    if url.startswith("https://api.github.com/") and os.getenv("GH_TOKEN"):
        headers["Authorization"] = "Bearer " + os.environ["GH_TOKEN"]
    with urlopen(Request(url, headers=headers), timeout=30) as response:
        return response.read().decode("utf-8")


def api(path):
    return json.loads(fetch("https://api.github.com/" + path))


class Calendar(HTMLParser):
    def __init__(self):
        super().__init__()
        self.cells = {}
        self.counts = {}
        self.target = None
        self.label = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "td" and "data-date" in attrs:
            self.cells[attrs["id"]] = attrs["data-date"]
        if tag == "tool-tip" and attrs.get("for") in self.cells:
            self.target = attrs["for"]
            self.label = []

    def handle_data(self, data):
        if self.target:
            self.label.append(data)

    def handle_endtag(self, tag):
        if tag == "tool-tip" and self.target:
            label = "".join(self.label).strip()
            match = re.match(r"(No|[\d,]+) contributions? on ", label)
            if not match:
                raise ValueError("Unrecognized GitHub calendar label")
            self.counts[self.cells[self.target]] = (
                0 if match[1] == "No" else int(match[1].replace(",", ""))
            )
            self.target = None


def text(x, y, value, size=16, fill="#59636E", weight=400):
    return (f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" '
            f'font-weight="{weight}">{escape(str(value))}</text>')


def svg(theme, title, desc, height, body, width=720):
    bg, border, _, _, _ = THEMES[theme]
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" '
            f'width="{width}" height="{height}" role="img" aria-labelledby="title desc">'
            f'<title id="title">{escape(title)}</title><desc id="desc">{escape(desc)}</desc>'
            f'<rect x="0.5" y="0.5" width="{width-1}" height="{height-1}" rx="16" '
            f'fill="{bg}" stroke="{border}"/>'
            '<g font-family="ui-monospace, SFMono-Regular, Consolas, monospace">'
            + body + '</g></svg>\n')


def main():
    profile = api(f"users/{USER}")
    repos = []
    page = 1
    while True:
        batch = api(f"users/{USER}/repos?per_page=100&type=owner&page={page}")
        repos.extend(batch)
        if len(batch) < 100:
            break
        page += 1
    repos = [repo for repo in repos if not repo["fork"] and not repo["private"]]
    languages = Counter()
    for repo in repos:
        languages.update(api(f"repos/{USER}/{repo['name']}/languages"))
    if not languages:
        raise ValueError("No language data returned")

    calendar = Calendar()
    calendar.feed(fetch(f"https://github.com/users/{USER}/contributions"))
    days = sorted(calendar.counts.items())
    if len(days) < 350 or len(calendar.cells) != len(days):
        raise ValueError("Incomplete calendar; keeping previous SVGs")
    for previous, current in zip(days, days[1:]):
        if date.fromisoformat(current[0]) - date.fromisoformat(previous[0]) != timedelta(days=1):
            raise ValueError("Non-contiguous calendar")
    last_date = date.fromisoformat(days[-1][0])
    if abs((datetime.now(timezone.utc).date() - last_date).days) > 2:
        raise ValueError("Stale calendar")
    longest = run = 0
    for _, count in days:
        run = run + 1 if count else 0
        longest = max(longest, run)
    ending = len(days) - 1 if days[-1][1] else len(days) - 2
    current = 0
    for _, count in reversed(days[:ending + 1]):
        if not count:
            break
        current += 1
    updated = datetime.now(timezone.utc).strftime("%Y-%m-%d UTC")
    generated = {}
    for theme, (_, border, fg, muted, accent) in THEMES.items():
        body = text(28, 35, "01 / GITHUB SNAPSHOT", 15, accent, 700)
        metrics = [("PUBLIC REPOS", profile["public_repos"]),
                   ("STARS / NON-FORK", sum(r["stargazers_count"] for r in repos)),
                   ("FOLLOWERS", profile["followers"])]
        for i, (label, value) in enumerate(metrics):
            x = 28 + i * 230
            body += text(x, 91, value, 36, fg, 700) + text(x, 124, label, 12, muted)
        body += text(28, 165, f"Public data only / updated {updated}", 12, muted)
        generated[f"stats-{theme}.svg"] = svg(theme, "GitHub Stats", str(metrics), 190, body)

        body = text(28, 35, "02 / MOST USED LANGUAGES", 15, accent, 700)
        total = sum(languages.values())
        for i, (language, count) in enumerate(languages.most_common(5)):
            y = 72 + i * 36
            percent = count / total * 100
            body += text(28, y, language, 16, fg)
            body += f'<rect x="210" y="{y-13}" width="370" height="14" rx="4" fill="{border}"/>'
            body += f'<rect x="210" y="{y-13}" width="{370*percent/100:.2f}" height="14" rx="4" fill="{accent}"/>'
            body += text(605, y, f"{percent:.1f}%", 15, fg)
        body += text(28, 260, "By bytes / public owned non-forks / not a skill rating", 12, muted)
        generated[f"languages-{theme}.svg"] = svg(theme, "Most Used Languages", ", ".join(languages), 285, body)

        body = text(28, 35, "03 / CONTRIBUTION STREAK", 15, accent, 700)
        for i, (label, value) in enumerate([("CURRENT / DAYS", current), ("LONGEST / WINDOW", longest), ("CONTRIBUTIONS", sum(c for _, c in days))]):
            x = 28 + i * 230
            body += text(x, 91, value, 36, fg, 700) + text(x, 124, label, 12, muted)
        body += text(28, 161, f"Window: {days[0][0]} to {days[-1][0]} / GitHub calendar", 12, muted)
        body += text(28, 183, "Current permits final day pending; longest is within this window.", 11, muted)
        generated[f"streak-{theme}.svg"] = svg(theme, "Contribution Streak", f"Current {current} days, longest {longest} days in calendar window", 207, body)

        recent = days[-31:]
        maximum = max(1, max(c for _, c in recent))
        body = text(28, 35, "04 / ACTIVITY / LAST 31 CALENDAR DAYS", 15, accent, 700)
        for i, (day, count) in enumerate(recent):
            height = count / maximum * 112
            body += (f'<rect x="{35+i*21}" y="{185-height:.2f}" width="13" height="{max(2,height):.2f}" '
                     f'rx="2" fill="{accent if count else border}"><title>{day}: {count} contributions</title></rect>')
        body += text(28, 62, f"Peak: {maximum if any(c for _, c in recent) else 0} contributions / day", 12, muted)
        body += text(28, 218, recent[0][0], 12, muted) + text(550, 218, recent[-1][0], 12, muted)
        body += text(28, 246, "Bar height = contributions / hover for daily counts", 12, muted)
        generated[f"activity-{theme}.svg"] = svg(theme, "Contribution Activity Graph", f"Daily contributions from {recent[0][0]} to {recent[-1][0]}", 270, body)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for name, content in generated.items():
        (OUTPUT / name).write_text(content, encoding="utf-8")
    print(f"Generated {len(generated)} SVGs for {USER}; updated {updated}")


if __name__ == "__main__":
    main()
