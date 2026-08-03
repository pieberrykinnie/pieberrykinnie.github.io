#!/usr/bin/env python3
"""Pre-deploy checks for a site with no build step.

Nothing here compiles, so a malformed content/*.json never fails loudly — the loader in
index.html swallows the error and the screen just renders empty. These checks are the
only thing standing between a bad commit and a silently broken page.

Run it the same way CI does:

    python .github/scripts/validate_site.py
"""

from __future__ import annotations

import html
import json
import re
import subprocess
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

sys.path.insert(0, str(ROOT / "tools"))
from icon_sources import ICON_MODULE, referenced_icons, vendored_icons  # noqa: E402
from route_map import SITE, generated_routes  # noqa: E402

errors: list[str] = []
warnings: list[str] = []


def err(msg: str) -> None:
    errors.append(msg)


def warn(msg: str) -> None:
    warnings.append(msg)


def load_json(rel: str):
    """Parse a JSON file, recording a precise error instead of raising."""
    path = ROOT / rel
    if not path.is_file():
        err(f"{rel}: missing")
        return None
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        err(f"{rel}: invalid JSON at line {e.lineno} column {e.colno} - {e.msg}")
        return None


# --------------------------------------------------------------------------------------
# Files that must ship
# --------------------------------------------------------------------------------------

# Without .nojekyll, Jekyll drops every underscore-prefixed path and the whole _ds/
# design system vanishes from the deploy. The site renders unstyled and nothing warns.
REQUIRED = [
    ".nojekyll",
    "index.html",
    "404.html",
    "support.js",
    "robots.txt",
    "sitemap.xml",
]

# Referenced by <head> in index.html and by site.webmanifest. A missing one is a 404 in
# production and, for og.jpg, a link preview that silently falls back to nothing.
REQUIRED_ASSETS = [
    "og.jpg",
    "favicon.ico",
    "favicon-16x16.png",
    "favicon-32x32.png",
    "apple-touch-icon.png",
    "android-chrome-192x192.png",
    "android-chrome-512x512.png",
    "site.webmanifest",
]

for rel in REQUIRED:
    if not (ROOT / rel).exists():
        err(f"{rel}: missing, but required to deploy")

for rel in REQUIRED_ASSETS:
    if not (ROOT / rel).is_file():
        err(f"{rel}: missing - referenced by index.html, would 404 in production")

if (ROOT / "_ds").is_dir() and not (ROOT / ".nojekyll").exists():
    err(".nojekyll is absent while _ds/ exists - Jekyll will drop the design system")

# Scrapers fetch og:image on every share. X and LinkedIn cap at 5 MB and several will
# give up well before that, falling back to no preview at all.
og_image = ROOT / "og.jpg"
if og_image.is_file():
    mb = og_image.stat().st_size / 1_000_000
    if mb > 5:
        err(f"og.jpg is {mb:.1f} MB, over the 5 MB limit X and LinkedIn enforce")
    elif mb > 1:
        warn(f"og.jpg is {mb:.1f} MB; a lower JPEG quality typically lands under 0.4 MB")

# The common favicon generators emit a manifest with empty names and #ffffff colours.
# Installed to a home screen that shows an unnamed icon and flashes white on a dark site.
manifest = load_json("site.webmanifest")
if isinstance(manifest, dict):
    for key in ("name", "short_name"):
        if not manifest.get(key):
            err(f"site.webmanifest: '{key}' is empty - the installed app would be unnamed")
    for key in ("theme_color", "background_color"):
        if str(manifest.get(key, "")).lower() in ("#ffffff", "#fff", "white"):
            err(f"site.webmanifest: {key} is still the generator's white default")
    for icon in manifest.get("icons") or []:
        src = (icon.get("src") or "").lstrip("/")
        if src and not (ROOT / src).is_file():
            err(f"site.webmanifest: icon '{icon.get('src')}' does not exist")


# --------------------------------------------------------------------------------------
# Content
# --------------------------------------------------------------------------------------

site = load_json("content/site.json")
load_json("content/record.json")
toolbox = load_json("content/toolbox.json")
projects = load_json("content/projects.json")
index = load_json("content/posts/index.json")

if isinstance(site, dict):
    for key in ("name", "headline", "intro", "contact"):
        if not site.get(key):
            err(f"content/site.json: '{key}' is missing or empty")
    contact = site.get("contact") or {}
    if isinstance(contact, dict) and not contact.get("email"):
        err("content/site.json: contact.email is missing - the Letter form needs it")

if projects is not None:
    if not isinstance(projects, list):
        err("content/projects.json: expected an array")
    else:
        seen: set[str] = set()
        for i, p in enumerate(projects):
            if not isinstance(p, dict):
                err(f"content/projects.json[{i}]: expected an object")
                continue
            slug = p.get("slug")
            if not slug:
                err(f"content/projects.json[{i}]: missing 'slug'")
            elif slug in seen:
                err(f"content/projects.json: duplicate slug '{slug}' - /works/{slug}/ is ambiguous")
            else:
                seen.add(slug)
            if not p.get("title"):
                err(f"content/projects.json[{i}]: missing 'title'")

if toolbox is not None and isinstance(toolbox, dict):
    tab_ids = {t.get("id") for t in (toolbox.get("tabs") or []) if isinstance(t, dict)}
    for i, tool in enumerate(toolbox.get("tools") or []):
        if isinstance(tool, dict) and tab_ids and tool.get("group") not in tab_ids:
            err(
                f"content/toolbox.json: tool '{tool.get('name', i)}' has group "
                f"'{tool.get('group')}', which is not one of {sorted(tab_ids)}"
            )


# --------------------------------------------------------------------------------------
# Journal entries
# --------------------------------------------------------------------------------------

FRONTMATTER = re.compile(r"\A---\r?\n(.*?)\r?\n---", re.DOTALL)

if index is not None:
    if not isinstance(index, list):
        err("content/posts/index.json: expected an array of slugs")
    else:
        if len(index) != len(set(index)):
            err("content/posts/index.json: contains duplicate slugs")

        for slug in index:
            rel = f"content/posts/{slug}.md"
            path = ROOT / rel
            if not path.is_file():
                err(f"{rel}: listed in posts/index.json but the file does not exist")
                continue

            raw = path.read_text(encoding="utf-8")
            m = FRONTMATTER.match(raw)
            if not m:
                err(f"{rel}: no frontmatter block - the reader will show it unparsed")
                continue

            keys = dict(
                re.match(r"([A-Za-z_]+)\s*:\s*(.*)", line).groups()
                for line in m.group(1).splitlines()
                if re.match(r"([A-Za-z_]+)\s*:\s*(.*)", line)
            )
            for required in ("title", "date", "category", "summary"):
                if not keys.get(required):
                    err(f"{rel}: frontmatter is missing '{required}'")

            raw_date = (keys.get("date") or "").strip().strip("\"'")
            if raw_date:
                try:
                    parsed = date.fromisoformat(raw_date)
                except ValueError:
                    err(f"{rel}: date '{raw_date}' is not YYYY-MM-DD - the Journal sorts on it")
                else:
                    if parsed > date.today():
                        warn(f"{rel}: date {parsed} is in the future")

        # Orphans are easy to create: write the file, forget the index line.
        listed = set(index)
        on_disk = {p.stem for p in (ROOT / "content" / "posts").glob("*.md")}
        for orphan in sorted(on_disk - listed):
            warn(f"content/posts/{orphan}.md: on disk but not in index.json, so it will not appear")


# --------------------------------------------------------------------------------------
# The <head> / router title duplication
# --------------------------------------------------------------------------------------

# index.html carries the title twice on purpose: once statically so crawlers that do not
# run JavaScript can read it, once as a constant so the router can restore it. They are
# only correct while they agree.

index_html = (ROOT / "index.html").read_text(encoding="utf-8") if (ROOT / "index.html").is_file() else ""

if index_html:
    static = re.search(r"<title>(.*?)</title>", index_html, re.DOTALL)
    constant = re.search(r'SITE_TITLE\s*=\s*"(.*?)"', index_html)

    if not static:
        err("index.html: no static <title> - social scrapers would see an untitled page")
    if not constant:
        err("index.html: SITE_TITLE constant not found")

    if static and constant:
        a = html.unescape(static.group(1)).strip()
        b = constant.group(1).strip()
        if a != b:
            err(
                "index.html: <title> and SITE_TITLE disagree, so the tab title will change "
                f"after hydration\n    <title>    {a!r}\n    SITE_TITLE {b!r}"
            )

    for name, pattern in [
        ("description", r'<meta\s+name="description"\s+content="([^"]*)"'),
        ("og:image", r'<meta\s+property="og:image"\s+content="([^"]*)"'),
        ("canonical", r'<link\s+rel="canonical"\s+href="([^"]*)"'),
    ]:
        if not re.search(pattern, index_html):
            err(f"index.html: <{name}> is missing")

    if "<noscript>" not in index_html:
        err("index.html: no <noscript> fallback - the page is blank without JavaScript")

    # An og:image must be absolute; several scrapers refuse to resolve a relative one.
    og = re.search(r'<meta\s+property="og:image"\s+content="([^"]*)"', index_html)
    if og and not og.group(1).startswith(("http://", "https://")):
        err(f"index.html: og:image '{og.group(1)}' must be an absolute URL")


# --------------------------------------------------------------------------------------

# --------------------------------------------------------------------------------------
# Vendored assets: nothing may be fetched from a third party at runtime
# --------------------------------------------------------------------------------------

missing_icons = referenced_icons(ROOT) - vendored_icons(ROOT)
if missing_icons:
    err(
        f"{len(missing_icons)} icon(s) referenced but not in {ICON_MODULE} - "
        "run: python tools/sync_icons.py\n    " + ", ".join(sorted(missing_icons))
    )

for rel in ("vendor/react/react.production.min.js", "vendor/react/react-dom.production.min.js"):
    if not (ROOT / rel).is_file():
        err(f"{rel}: missing - index.html maps the unpkg URL to it, so React would fall back to the CDN")

if not (ROOT / "vendor" / "fonts" / "fonts.css").is_file():
    err("vendor/fonts/fonts.css: missing - run: python tools/sync_fonts.py")

# The point of vendoring is that a third party cannot take the site down or watch its
# visitors. A stylesheet, script or @import pointing off-origin silently undoes that.
THIRD_PARTY = re.compile(
    r'(?:<(?:script|link)\b[^>]*?(?:src|href)=|@import\s+url\(\s*)["\']?(https?://[^"\')\s>]+)',
    re.I,
)
for rel in ["index.html", "404.html"] + [
    p.relative_to(ROOT).as_posix() for p in ROOT.glob("_ds/*/**/*.css")
]:
    path = ROOT / rel
    if not path.is_file():
        continue
    for url in THIRD_PARTY.findall(path.read_text(encoding="utf-8")):
        # rel="canonical" and friends point at our own origin by design; they are
        # metadata, not something the browser fetches from a third party.
        if url.startswith(SITE):
            continue
        err(f"{rel}: loads {url} at runtime - vendor it instead")

# Markup is not the only way back to a CDN. The design system reached Iconify through a
# bare string constant, which the tag pattern above cannot see, and _ds/ is vendored
# third-party code: re-syncing it from Claude Design overwrites the Icon patch and
# restores that constant with nothing to announce it. Match on the hosts instead.
CDN_HOSTS = (
    "api.iconify.design",
    "fonts.googleapis.com",
    "fonts.gstatic.com",
    "unpkg.com",
    "cdn.jsdelivr.net",
    "cdnjs.cloudflare.com",
    "esm.sh",
)
for path in sorted(ROOT.glob("_ds/**/*.js")) + sorted(ROOT.glob("vendor/**/*.js")):
    rel = path.relative_to(ROOT).as_posix()
    text = path.read_text(encoding="utf-8", errors="replace")
    for host in CDN_HOSTS:
        if host in text:
            err(f"{rel}: references {host} - vendor it, or the CDN is load-bearing again")

# support.js keeps the unpkg URLs as constants on purpose: they are the fallback used
# when window.__resources does not override them. That override is the whole reason
# React is served from this origin, so assert it rather than the absence of the URLs.
support = ROOT / "support.js"
index_html_text = (ROOT / "index.html").read_text(encoding="utf-8") if (ROOT / "index.html").is_file() else ""
if support.is_file() and index_html_text:
    for cdn_url in re.findall(r'"(https://unpkg\.com/react[^"]*\.js)"', support.read_text(encoding="utf-8")):
        mapped = re.search(
            rf'"{re.escape(cdn_url)}"\s*:\s*"(/[^"]+)"', index_html_text
        )
        if not mapped:
            err(f"index.html: __resources does not map {cdn_url} - React would load from unpkg")
        elif not (ROOT / mapped.group(1).lstrip("/")).is_file():
            err(f"index.html: __resources maps {cdn_url} to {mapped.group(1)}, which does not exist")


# --------------------------------------------------------------------------------------
# Generated route files
# --------------------------------------------------------------------------------------

# Pages has no rewrite: a route only answers 200 if a file sits at it. Deploy-from-branch
# publishes on push whether or not this check passed, so a stale build is a live 404.
for route in generated_routes(ROOT):
    page = ROOT / route.path.strip("/") / "index.html"
    if not page.is_file():
        err(f"{route.path}: no file at {page.relative_to(ROOT).as_posix()} - run: python tools/build_routes.py")

if (ROOT / "tools" / "build_routes.py").is_file():
    check = subprocess.run(
        [sys.executable, str(ROOT / "tools" / "build_routes.py"), "--check"],
        capture_output=True, text=True, cwd=ROOT,
    )
    if check.returncode != 0:
        detail = (check.stdout + check.stderr).strip().replace("\n", "\n    ")
        err(f"generated pages are out of date:\n    {detail}")


for w in warnings:
    print(f"warning: {w}")

if errors:
    print()
    for e in errors:
        print(f"error: {e}")
    print(f"\n{len(errors)} error(s), {len(warnings)} warning(s)")
    sys.exit(1)

print(f"all checks passed ({len(warnings)} warning(s))")
