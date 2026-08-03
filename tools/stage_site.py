#!/usr/bin/env python3
"""Copy the files that should be served into _site/, ready to upload as the Pages artifact.

    python tools/stage_site.py

Ships the site, not the repository. Everything at the root is copied except the names
below, which are development scaffolding and have no business being served.

The exclusion list is deliberately root-only and matched by exact name. An earlier
version of this used rsync with anchored --exclude patterns; the anchoring is subtle
enough that a small mistake would have silently dropped content/posts/*.md, which the
Journal fetches at runtime, and emptied it with every check still green. Doing it here
means it can be tested on the machine that wrote it.
"""

from __future__ import annotations

import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "_site"

# Root-level names that stay out of the artifact. Everything else ships, including
# content/ (the Markdown and JSON are fetched at runtime), vendor/, _ds/ and .nojekyll.
EXCLUDE = {
    ".git",
    ".github",
    ".claude",
    "tools",
    "_site",
    "README.md",
    "DEPLOY.md",
    ".gitignore",
    ".gitattributes",
    "__pycache__",
}

# If any of these is missing from the staged output, the deploy is broken in a way that
# is not obvious from the browser until someone clicks the wrong thing.
REQUIRED = [
    "index.html",
    "404.html",
    "support.js",
    ".nojekyll",
    "robots.txt",
    "sitemap.xml",
    "og.jpg",
    "content/posts",
    "content/site.json",
    "vendor/icons.js",
    "vendor/react/react.production.min.js",
    "vendor/fonts/fonts.css",
    "_ds",
    "works/index.html",
    "journal/index.html",
]


def main() -> int:
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)

    copied = 0
    for entry in sorted(ROOT.iterdir()):
        if entry.name in EXCLUDE:
            continue
        target = OUT / entry.name
        if entry.is_dir():
            shutil.copytree(entry, target, ignore=shutil.ignore_patterns("__pycache__"))
        else:
            shutil.copy2(entry, target)
        copied += 1

    missing = [rel for rel in REQUIRED if not (OUT / rel).exists()]
    if missing:
        print("error: staged output is missing:")
        for rel in missing:
            print(f"  {rel}")
        return 1

    files = sum(1 for p in OUT.rglob("*") if p.is_file())
    mb = sum(p.stat().st_size for p in OUT.rglob("*") if p.is_file()) / 1_000_000
    print(f"staged {copied} top-level entries, {files} files, {mb:.1f} MB")
    print("  " + "  ".join(sorted(p.name for p in OUT.iterdir())))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
