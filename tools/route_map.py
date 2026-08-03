"""Enumerate every route the site can serve, with its metadata.

GitHub Pages has no server-side rewrite, so a client-routed path only returns HTTP 200
if a real file sits at it. This module is the single definition of what those paths are;
tools/build_routes.py writes the files, tools/build_sitemap.py lists them, and
.github/scripts/validate_site.py checks both are current.

Routes come from content/, so adding a project or a journal entry adds a route with no
change here.
"""

from __future__ import annotations

import json
import re
from dataclasses import dataclass, field
from pathlib import Path

SITE = "https://pieberrykinnie.github.io"

# Mirrors NAMES in index.html.
SCREENS = {
    "works": "Selected Works",
    "journal": "Journal",
    "record": "Record",
    "toolbox": "Toolbox",
    "letter": "Letter",
}

# The Record's tab strip, mirroring RECORD_SUBS in index.html. These are UI state rather
# than distinct documents, so they get a file (no redirect on refresh) but canonicalise
# back to /record so search engines do not see six near-identical pages.
RECORD_SUBS = ["work", "study", "research", "extracurriculars", "competitions", "coursework"]

FRONTMATTER = re.compile(r"\A---\r?\n(.*?)\r?\n---", re.DOTALL)


@dataclass
class Route:
    path: str           # "/journal/some-slug", "/" for the home page
    title: str          # full <title>
    description: str
    canonical: str = ""  # defaults to its own path
    in_sitemap: bool = True
    changefreq: str = "monthly"
    priority: str = "0.7"

    generated: bool = field(default=True)  # False for "/", which is index.html itself

    def __post_init__(self) -> None:
        if not self.canonical:
            self.canonical = self.path


def _load(root: Path, rel: str):
    path = root / rel
    if not path.is_file():
        return None
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return None


def _frontmatter(path: Path) -> dict[str, str]:
    m = FRONTMATTER.match(path.read_text(encoding="utf-8").replace("\r\n", "\n"))
    if not m:
        return {}
    out = {}
    for line in m.group(1).split("\n"):
        if ":" in line:
            k, v = line.split(":", 1)
            out[k.strip()] = v.strip().strip("\"'")
    return out


def site_meta(root: Path) -> tuple[str, str, str]:
    """(name, home title, home description) — read from index.html so it cannot drift."""
    html = (root / "index.html").read_text(encoding="utf-8")
    title = re.search(r"<title>(.*?)</title>", html, re.S)
    desc = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', html)
    name = re.search(r'SITE_NAME\s*=\s*"(.*?)"', html)
    return (
        name.group(1) if name else "Peter Vu",
        title.group(1).strip() if title else "",
        desc.group(1) if desc else "",
    )


def routes(root: Path) -> list[Route]:
    name, home_title, home_desc = site_meta(root)
    out: list[Route] = [
        Route("/", home_title, home_desc, generated=False, changefreq="monthly", priority="1.0")
    ]

    site = _load(root, "content/site.json") or {}
    works_intro = site.get("worksIntro") or f"Selected work by {name}."
    journal_intro = site.get("journalIntro") or f"Writing by {name}."

    blurbs = {
        "works": works_intro,
        "journal": journal_intro,
        "record": f"Work, study, research, extracurriculars, competitions and coursework for {name}.",
        "toolbox": f"Languages, frameworks and tools {name} works with.",
        "letter": f"Get in touch with {name}.",
    }

    for slug, label in SCREENS.items():
        out.append(Route(f"/{slug}/", f"{label} — {name}", blurbs[slug], priority="0.8"))

    for sub in RECORD_SUBS:
        out.append(
            Route(
                f"/record/{sub}/",
                f"{SCREENS['record']} — {name}",
                blurbs["record"],
                canonical="/record/",
                in_sitemap=False,  # canonicalises to /record; listing it would contradict that
            )
        )

    for project in _load(root, "content/projects.json") or []:
        if isinstance(project, dict) and project.get("slug"):
            out.append(
                Route(
                    f"/works/{project['slug']}/",
                    f"{project.get('title', project['slug'])} — {name}",
                    project.get("description") or works_intro,
                    priority="0.6",
                )
            )

    for slug in _load(root, "content/posts/index.json") or []:
        md = root / "content" / "posts" / f"{slug}.md"
        if not md.is_file():
            continue
        meta = _frontmatter(md)
        out.append(
            Route(
                f"/journal/{slug}/",
                f"{meta.get('title', slug)} — {name}",
                meta.get("summary") or journal_intro,
                priority="0.6",
            )
        )

    return out


def generated_routes(root: Path) -> list[Route]:
    return [r for r in routes(root) if r.generated]
