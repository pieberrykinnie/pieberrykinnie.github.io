#!/usr/bin/env python3
"""Bring every generated file up to date.

    python tools/build.py

Run this after changing anything and commit what it writes. It is the only command you
need to remember; working out which of the individual scripts applies to which edit is
exactly the decision this exists to remove.

What it runs, in order:

  sync_icons.py    fetches any icon named in content/ or index.html that is not already
                   vendored. Touches the network only when something is missing, so the
                   usual case is instant and offline.
  build_routes.py  rewrites <route>/index.html and sitemap.xml from index.html and
                   content/. Never touches the network.

Fonts are deliberately not included: sync_fonts.py re-downloads every weight each time,
and the families change roughly never. Run it by hand if the design system's token sheet
starts asking for a weight that is not vendored.

    --fonts   run sync_fonts.py as well
    --check   report what is stale and exit non-zero, writing nothing
"""

from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent


def run(script: str, *args: str) -> int:
    # flush before handing the terminal to the child, or our buffered header lands
    # after the output it is supposed to introduce.
    print(f"\n=== {script} {' '.join(args)}".rstrip(), flush=True)
    result = subprocess.run([sys.executable, str(HERE / script), *args], cwd=ROOT)
    sys.stdout.flush()
    return result.returncode


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--fonts", action="store_true", help="also re-download the webfonts")
    ap.add_argument("--check", action="store_true", help="report staleness, write nothing")
    args = ap.parse_args()

    if args.check:
        # sync_icons has no --check; the validator covers icons, and this keeps the
        # single-command promise honest rather than inventing a second answer.
        code = run("build_routes.py", "--check")
        print()
        print("up to date" if code == 0 else "stale - run: python tools/build.py")
        return code

    steps = ["sync_icons.py"] + (["sync_fonts.py"] if args.fonts else []) + ["build_routes.py"]
    for script in steps:
        code = run(script)
        if code != 0:
            print(f"\n{script} failed - stopping")
            return code

    print("\nAll generated files are up to date. Commit what changed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
