# pieberrykinnie.github.io

My portfolio — **[pieberrykinnie.github.io](https://pieberrykinnie.github.io/)**

A client-routed single page on a design system called Grimoire. No build step, no
framework CLI, no `package.json`: the page reads its own content from JSON and Markdown
at runtime, so a commit is a deploy.

## Layout

```
index.html      layout, routing and the Markdown reader — the source of every route file
support.js      the runtime the page loads
404.html        standalone, no dependencies
_ds/            the Grimoire design system (tokens, components, bundle)
content/        every word on the site — see content/README.md
vendor/         React, icons and webfonts, all self-hosted
tools/          the generators — routes, icons, fonts
works/ journal/ record/ toolbox/ letter/
                generated, one index.html per route
.nojekyll       REQUIRED, see below
```

## Editing

You should never open `index.html` to change words. Everything that changes over time
lives in `content/`:

[content/README.md](content/README.md) has the schema for every file and
[DEPLOY.md](DEPLOY.md) has the which-file-for-which-change table.

The one exception is the page title and description. Those live in `index.html`, not in
`content/`, and they are deliberately written twice — see [DEPLOY.md](DEPLOY.md#updating-content).

## Running it locally

It must be served over HTTP, not opened as a `file://` URL — the content loads over
`fetch`, which `file://` blocks.

```bash
python -m http.server 4321
```

That serves every route correctly, because each one is a real directory with an
`index.html`. The one thing it does not reproduce is Pages' 404 handling: it returns its
own plain 404 rather than `404.html`, so the redirect shim cannot be exercised locally
this way.

## Deploying

Settings → Pages → Source is **GitHub Actions**. Push to `main` and
[.github/workflows/deploy.yml](.github/workflows/deploy.yml) builds, validates and
publishes. A failing check means nothing is published, rather than a broken page going
live — on that setting Pages serves only what a workflow uploads, so a workflow that
merely validates leaves the site unpublished.

Do not delete `.nojekyll`. It is what stops Jekyll dropping the entire `_ds/` tree and
serving the site unstyled. Full reasoning, the file manifest and the routing notes are in
[DEPLOY.md](DEPLOY.md).

## Static assets

Referenced by `index.html` and `site.webmanifest`, and checked by CI — a missing one
fails the run rather than 404ing quietly in production.

| File | Size | Used for |
| --- | --- | --- |
| `og.jpg` | 2400×1260 | Link previews on LinkedIn, Slack, Discord, iMessage, X |
| `favicon.ico` | multi | Browser tabs, and the bare `/favicon.ico` every browser requests |
| `favicon-16x16.png`, `favicon-32x32.png` | 16, 32 | Modern browsers |
| `apple-touch-icon.png` | 180×180 | iOS home screen |
| `android-chrome-192x192.png`, `-512x512.png` | 192, 512 | Android install, via the manifest |
| `site.webmanifest` | — | Install metadata; name and colours, not the generator defaults |

The icon set is the standard output of a favicon generator. If you regenerate it, put
the real name and the site's colours back into `site.webmanifest` — generators leave
`name` empty and both colours `#ffffff`, which installs an unnamed icon that flashes
white. CI fails on both.

`og.jpg` is a page screenshot, so keep it in step with `content/site.json` — the stat
panel and intro paragraph are baked into the image, and a preview that contradicts the
page it opens is worse than no preview. JPEG, not PNG: scrapers refetch it on every
share and some give up on a large file, which costs you the preview entirely.

## Generated files

| Output | From | Committed? |
| --- | --- | --- |
| `works/`, `journal/`, `record/`, `toolbox/`, `letter/`, `sitemap.xml` | `index.html` + `content/` | No — built in CI |
| `vendor/icons.js` | icons named across `content/` and `index.html` | Yes |
| `vendor/fonts/` | the families in the design system's token sheet | Yes |

The route pages are a pure function of the repo with no network involved, so CI builds
them on every deploy. Nothing to run, nothing to forget, and one word in `index.html` no
longer touches sixteen files.

`vendor/` is committed because generating it needs the Iconify API and Google Fonts, and
a third party being down must never block a deploy — the reason it is vendored at all.
After referencing a new icon:

```bash
python tools/build.py
```

That fetches it and rebuilds the route pages locally. CI fails if an icon is referenced
but unvendored. Fonts change roughly never; `--fonts` includes them, `--check` reports
staleness without writing.

The route files exist because GitHub Pages cannot rewrite: a client-routed path only
answers 200 if a file sits at it. Each is a copy of `index.html` with its own title,
description and Open Graph tags — see [DEPLOY.md](DEPLOY.md#routing).

**Run `build_routes.py` after editing `index.html` or `content/`, and commit the
result.** Deploy-from-a-branch publishes on push regardless of CI, so stale output is a
live 404 that CI only reports afterwards.

## Nothing is fetched from a third party

React, every icon and both webfonts are vendored under `vendor/`. No CDN can take the
site down, slow it, or observe a visitor, and "commit the folder, turn Pages on, done" is
literally true. CI fails on any stylesheet or script pointing off-origin, so this cannot
regress by accident.

## Licence

Code is MIT. The writing, resume and personal material are all rights reserved. See
[LICENSE](LICENSE) — the split matters if you want to reuse the site.
