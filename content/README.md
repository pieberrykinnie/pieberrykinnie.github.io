# Content

Everything on the site that changes over time lives here. No build step — the pages
read these files at runtime, so a commit is a deploy. You should never have to open the
HTML to change content.

```
content/site.json            name, bio, stats, About, contact links
content/record.json          work, study, research, extracurriculars, competitions, coursework
content/toolbox.json         the tool grid, its tabs and the summary panel
content/projects.json        Selected Works
content/posts/index.json     ["slug-a", "slug-b"] — the journal index
content/posts/<slug>.md      one journal entry, frontmatter + Markdown
```

## Journal entries

Add an entry: write `content/posts/<slug>.md`, then add `"<slug>"` to the array in
`content/posts/index.json`. Order in the array does not matter; the Journal sorts by
`date` descending. The slug becomes the URL: `/journal/<slug>`. That is the whole
workflow — the Journal builds its filter strip from the distinct `category` values and
collects `tags` into the topic list on its own.

Frontmatter keys: `title`, `date` (YYYY-MM-DD), `category`, `tags` ([a, b]),
`summary`, `featured` (optional, defaults to false). Only the most recent entry with
`featured: true` appears in the featured panel.

```
---
title: Guide to Undergraduate Research in Computer Science
date: 2025-10-24
category: Research
tags: [guide, research]
summary: Finally, a guide to doing undergraduate research.
featured: true
---
```

Every key matters. The parser fails soft: an entry whose frontmatter it cannot read
still renders, but titled by its slug, dated nothing and categorised "Notes", with no
summary and no tags. `.github/scripts/validate_site.py` checks the block on every push
so that failure cannot reach the site quietly.

Supported Markdown: `##`–`#####` headings, lists (ordered and unordered), fenced code,
blockquotes, horizontal rules, images, links, bold, italic, inline code.

Images are written the usual way and resolve against the site root, not the entry:

```
![Alt text](images/journal/diagram.png)
```

## Projects

`content/projects.json` — an array. The schema matches the one documented in the Astro
repo, so entries port across without editing:

```json
{
  "slug": "cssa-website",
  "title": "CSSA Website",
  "category": "Web Development",
  "description": "One line for the card.",
  "detailedDescription": "Full prose for the detail screen.",
  "technologies": ["Next.js", "TypeScript"],
  "role": "Director of Student Affairs",
  "githubUrl": "",
  "deployedUrl": "https://example.com",
  "images": [],
  "featured": true,
  "date": "2025-07-05"
}
```

Empty `githubUrl` or `deployedUrl` hides that button. `images` is a list of paths
relative to the site root; an empty list leaves the labelled art placeholder in place.
The filter strip on Selected Works is built from the distinct `category` values.

## Record

`content/record.json` holds six keys. `work`, `study` and `extracurriculars` are arrays
of entries in one shape — the resume block used across the whole screen:

```json
{
  "title": "AI Research & Engineering Intern",
  "org": "PIXTA Vietnam",
  "location": "Hanoi, Vietnam",
  "dates": "May 2025 – Aug 2025",
  "bullets": ["What you did.", "What came of it."],
  "tech": ["PyTorch", "Python"],
  "link": { "label": "Open the sheet →", "href": "/works/cssa-website" }
}
```

`tech` and `link` are optional — omit or empty them and those rows disappear.

`competitions` is the same array shape. It renders "No entries yet." while empty.

`research` is an object: `interests` (array of paragraphs), an optional `link`, and
`publications` (array of `{ title, authors, venue }`, empty for now).

`coursework` is an object with `university` (`{ code, title, grade }`) and
`certificates` (`{ issuer, title, grade }`) — Coursera, DataCamp and the rest go in the
second list, with `grade` used for the date or status.

## Toolbox

`content/toolbox.json`. Each tool names its canonical brand icon as a Simple Icons slug:

```json
{ "name": "PyTorch", "icon": "pytorch", "group": "data" }
```

`group` must be one of the `tabs` ids (`web`, `data`, `other`). A technology with no icon
in the Simple Icons set does not go on the list — check
<https://simpleicons.org> before adding one. `summary` is the stat panel beside the grid;
its `glyph` values come from the design system glyph set, not Simple Icons.

## Site

`content/site.json` carries the wordmark, name, headline, intro, role chips, the Growth
Info stats, the Now and Recent Position paragraphs, the two screen intros, the About
paragraphs and the contact block. `stats` glyphs are design-system glyphs; `contact.links`
icons are Simple Icons ids.

## Artwork

Every cover position is a labelled placeholder. Drop images into the repo and list them
in a project’s `images` array to replace them.
