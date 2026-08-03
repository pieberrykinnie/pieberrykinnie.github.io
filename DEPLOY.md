# Deploying to GitHub Pages

No build step. Commit the folder, turn Pages on, done.

## Files that must ship

```
index.html            the page itself
support.js            the runtime the page loads
404.html              standalone; no support.js, no design system, no CDN
_ds/                  the Grimoire design system (tokens, components, bundle)
content/              projects.json and the Markdown journal
robots.txt            crawl policy, points at the sitemap
sitemap.xml           one entry; see the Routing note below for why
og.jpg                2400x1260, the link preview image
site.webmanifest      install metadata
favicon.ico           multi-size
favicon-16x16.png     \
favicon-32x32.png      | the generated icon set, all referenced from <head>
apple-touch-icon.png   | or site.webmanifest
android-chrome-*.png  /
.nojekyll             REQUIRED
```

Plus the vendored runtime and the generated pages:

```
vendor/react/          React 18.3.1 + ReactDOM, byte-identical to unpkg's
vendor/icons.js        every icon, inlined as SVG
vendor/fonts/          Cormorant Garamond and Jost, woff2 + OFL.txt
works/ journal/        one index.html per route, generated
record/ toolbox/ letter/
```

Nothing is fetched from a third party at runtime. Run the checks locally before pushing:

```
python .github/scripts/validate_site.py
```

It verifies the files above exist, the content parses, the generated pages are current,
every referenced icon is vendored, and no stylesheet or script points off-origin.
`.github/workflows/validate.yml` runs the same thing on every push.

The route pages and `sitemap.xml` are built in CI and are not committed, so publishing a
post is: write the Markdown, add the slug to `index.json`, commit. Nothing to remember.

`vendor/` is the exception and **is** committed. Run this after referencing a new icon:

```
python tools/build.py
```

It fetches any newly vendored icon and rebuilds the route pages for local preview. CI
deliberately does not run `sync_icons.py`: it calls the Iconify API, and a third party
being down must never be able to block a deploy — which is the reason the icons are
vendored at all. The webfonts are the same, via `python tools/sync_fonts.py`, and change
roughly never.

## Why .nojekyll is required

GitHub Pages runs Jekyll by default, and Jekyll refuses to publish any file or folder
whose name starts with an underscore. Without an empty `.nojekyll` at the repo root the
whole `_ds/` tree is dropped from the deploy and the site renders unstyled. The file is
already here — keep it.

## Setup

Settings → Pages → Source must be **GitHub Actions**, not Deploy from a branch. On that
setting Pages serves exactly what a workflow uploads, so
`.github/workflows/deploy.yml` is the deploy — it builds the route pages, validates,
and publishes the artifact. Push to `main` and that runs; there is nothing to do by hand.

A workflow that only validates will leave the site **unpublished** on this setting. The
green check is not the deploy; the artifact is.

Also worth confirming: Settings → Pages → **Enforce HTTPS**, on by default for
`*.github.io`.

The consequence of Actions publishing is that the repository is no longer byte-for-byte
what is served. `tools/` and the docs stay out of the artifact, and the generated route
pages are built during the run rather than committed.

Paths in the page are root-absolute, so the site is tied to a root domain. The absolute
URLs in the `<head>`
(`og:image`, `og:url`, `canonical`) and in `robots.txt` and `sitemap.xml` are the
exception — they are hardcoded to `https://pieberrykinnie.github.io/` because social
scrapers will not resolve a relative `og:image`. Moving the site to another host or a
custom domain means updating those.

## Routing

Real paths, with a trailing slash: `/`, `/works/`, `/works/<slug>/`, `/journal/`,
`/journal/<slug>/`, `/record/`, `/record/<tab>/`, `/toolbox/`, `/letter/`.

GitHub Pages cannot rewrite, so a client-routed path only answers 200 if a file actually
sits at it. `tools/build_routes.py` writes one — `<route>/index.html`, a copy of
`index.html` with that route's own `<title>`, description, canonical and Open Graph tags.
The body is identical, because the router reads `location.pathname` and renders the right
screen on load. So every route is a genuine 200 with its own metadata, and still no build
step at deploy time.

Two consequences worth knowing:

**Regenerate after editing.** Adding a project or journal entry adds a route; editing
`index.html` changes all of them. Run `python tools/build_routes.py` and commit the
result. Deploy-from-a-branch publishes on push whether or not CI passed, so a forgotten
run is a live 404 — `validate_site.py` fails on stale output, but only after the fact.

**Trailing slashes are load-bearing.** Pages 301s `/works` to `/works/` when serving a
directory index, so every internal link, canonical and sitemap entry carries the slash to
avoid a redirect on every deep link.

Navigation is intercepted: a click on an internal link is handled with `history.pushState`
so the transition stays in-page, but the `href` is a real URL, so middle-click, ctrl-click
and "copy link address" all behave normally.

`404.html` covers the rest. If the first path segment is a known route, it stashes the
path in `sessionStorage` and bounces to `/`, which restores it — that is the safety net
for a route whose file has not been regenerated yet. Anything else is a genuine typo and
gets the not-found page. It refuses to act on a path that does not start with a single
`/`, since `//evil.com` would otherwise be an open redirect.

Because paths are now real, every asset reference in `index.html` is root-absolute. A
relative `src` would resolve against `/works/<slug>/` and 404. This is also what ties the
site to a root domain — see Setup.

## Updating content

All content lives in `content/` and is read at runtime — a commit is a deploy, and you
never edit `index.html` to change words. See `content/README.md` for every schema.

| Change | File |
| --- | --- |
| Name, bio, stats, About, contact | `content/site.json` |
| Jobs, education, research, coursework | `content/record.json` |
| The tool grid | `content/toolbox.json` |
| Projects | `content/projects.json` |
| A new blog post | `content/posts/<slug>.md` + one line in `index.json` |

`index.html` holds layout, routing and the Markdown reader only.

One exception. The page title and description are not in `content/` — they sit in the
static `<head>`, because the page renders client-side and every crawler that does not run
JavaScript sees only that block. They also exist as the `SITE_TITLE` / `SITE_NAME`
constants further down the same file, which is what the router restores when you navigate
back to `#/`. Change one, change the other; `validate_site.py` fails the build if they
drift apart.

## Artwork

Cover placeholders and the `images` array are documented with the rest of the project
schema in [content/README.md](content/README.md#artwork).
