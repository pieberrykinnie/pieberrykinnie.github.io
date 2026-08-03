---
title: Writing Entries
date: 2026-08-02
category: Notes
tags: [meta]
summary: How an entry gets into the Journal, and every piece of Markdown this reader understands.
featured: false
---
An entry is one Markdown file. Nothing else has to change except a single line in the index.

## Adding an entry

1. Write `content/posts/<slug>.md`. The slug becomes the URL: `#/journal/<slug>`.
2. Give it the frontmatter block below.
3. Add `"<slug>"` to the array in `content/posts/index.json`.

That is the whole workflow. The Journal sorts by `date`, builds its filter strip from
`category`, and collects `tags` into the topic list on its own.

### Frontmatter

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

`featured` is optional and defaults to false. Only one entry is shown in the featured
panel — the most recent one that carries the flag.

## What the reader understands

Headings `##` through `#####`, **bold**, *italic*, `inline code`, and [links](https://pieberrykinnie.github.io/).

- Unordered lists
- With as many items as needed

1. Ordered lists
2. Numbered from one

> Blockquotes, for the sentence worth setting apart.

```python
def fine_tune(model, dataset):
    return model.fit(dataset, epochs=3)
```

---

Images are written the usual way and resolve against the site root:
`![Alt text](images/journal/diagram.png)`.

## Deleting this entry

Remove `writing-entries` from `content/posts/index.json` and delete the file. The
frontmatter reference lives in `content/README.md` too.
