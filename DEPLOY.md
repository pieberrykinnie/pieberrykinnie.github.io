# Deploying to GitHub Pages

No build step. Commit the folder, turn Pages on, done.

## Files that must ship

```
index.html      <- rename Portfolio.dc.html to this
support.js      <- the runtime the page loads
_ds/            <- the Grimoire design system (tokens, components, bundle)
content/        <- projects.json and the Markdown journal
.nojekyll       <- REQUIRED
```

## Why .nojekyll is required

GitHub Pages runs Jekyll by default, and Jekyll refuses to publish any file or folder
whose name starts with an underscore. Without an empty `.nojekyll` at the repo root the
whole `_ds/` tree is dropped from the deploy and the site renders unstyled. The file is
already here — keep it.

## Setup

1. Rename `Portfolio.dc.html` to `index.html`.
2. Commit everything above to the branch you publish from.
3. Settings → Pages → Deploy from a branch → `/ (root)`.

Paths are all relative, so this works at `username.github.io` and at
`username.github.io/repo` without changes.

## Routing

One page, hash routes: `#/`, `#/works`, `#/works/<slug>`, `#/journal`,
`#/journal/<slug>`, `#/record`, `#/toolbox`, `#/letter`. Hash routing means deep links
survive a hard refresh with no 404 page or server rewrite — the reason it was chosen
over one HTML file per section.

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

## Artwork

Every cover position is a labelled placeholder. Drop images into the repo and list them
in a project’s `images` array to replace them.
