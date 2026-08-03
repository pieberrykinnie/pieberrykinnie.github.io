"""Derive the set of icons this site actually references.

Icons are named in four different places and two different vocabularies, so the answer
to "which icons does the site use" has to be computed, never maintained by hand:

  _ds/*/_ds_bundle.js   the GLYPHS map, aliasing short names to Iconify ids
  content/toolbox.json  tools carry a bare Simple Icons slug in "icon";
                        tabs and summary rows carry a GLYPHS alias in "glyph"
  content/site.json     stats carry a GLYPHS alias; contact links carry a full id
  index.html            the TOOLS array carries full ids, RECORD_SUBS and TOOL_TABS
                        carry aliases, and the markup names some icons directly

Both tools/sync_icons.py and .github/scripts/validate_site.py import this, so the
downloader and the CI guard can never disagree about what is required.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

ICON_MODULE = "vendor/icons.js"

_ID = re.compile(r"(?:simple|game)-icons:[a-z0-9][a-z0-9.-]*")


def _bundle(root: Path) -> Path | None:
    return next(iter(sorted(root.glob("_ds/*/_ds_bundle.js"))), None)


def glyph_aliases(root: Path) -> dict[str, str]:
    """The GLYPHS map from the design system bundle: short name -> Iconify id."""
    bundle = _bundle(root)
    if not bundle:
        return {}
    src = bundle.read_text(encoding="utf-8")
    m = re.search(r"const GLYPHS\s*=\s*\{(.*?)\n\};", src, re.S)
    if not m:
        return {}
    return dict(re.findall(r'(\w+)\s*:\s*"([^"]+)"', m.group(1)))


def referenced_icons(root: Path) -> set[str]:
    """Every Iconify id the site can ask for, resolved through the alias map."""
    aliases = glyph_aliases(root)
    found: set[str] = set(aliases.values())

    def resolve(value: str) -> str | None:
        if not isinstance(value, str) or not value:
            return None
        if ":" in value:
            return value if _ID.fullmatch(value) else None
        if value in aliases:
            return aliases[value]
        # A bare slug in an "icon" field is Simple Icons by convention.
        return f"simple-icons:{value}"

    def walk(node) -> None:
        if isinstance(node, dict):
            for key, value in node.items():
                if key in ("icon", "glyph"):
                    hit = resolve(value)
                    if hit:
                        found.add(hit)
                else:
                    walk(value)
        elif isinstance(node, list):
            for value in node:
                walk(value)

    for name in ("site.json", "toolbox.json", "record.json", "projects.json"):
        path = root / "content" / name
        if path.is_file():
            try:
                walk(json.loads(path.read_text(encoding="utf-8")))
            except json.JSONDecodeError:
                pass  # validate_site.py reports the parse error separately.

    index = root / "index.html"
    if index.is_file():
        html = index.read_text(encoding="utf-8")
        found |= set(_ID.findall(html))
        # glyph: "alias" and name="alias" forms that are not full ids
        for alias in re.findall(r'(?:glyph|name)\s*[:=]\s*"([a-z0-9-]+)"', html):
            if alias in aliases:
                found.add(aliases[alias])

    return {i for i in found if _ID.fullmatch(i)}


def vendored_icons(root: Path) -> set[str]:
    """Ids currently present in the generated module."""
    path = root / ICON_MODULE
    if not path.is_file():
        return set()
    m = re.search(r"=\s*(\{.*\});?\s*$", path.read_text(encoding="utf-8"), re.S)
    if not m:
        return set()
    try:
        return set(json.loads(m.group(1)))
    except json.JSONDecodeError:
        return set()
