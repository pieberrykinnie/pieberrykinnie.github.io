repo: pieberrykinnie/pieberrykinnie.github.io
branch: main

## Last sync

date: 2026-08-02

### Updated in this project

- Rebuilt the portfolio as a single hash-routed page on the Grimoire design system.
- Content pulled from the live Astro site: bio, statistics, skills, experience, the CSSA Website project, and the two journal entries.
- Journal moved to runtime-read Markdown (`content/posts/*.md` + `index.json`), keeping the frontmatter schema the Astro content collection already uses.
- Projects keep the `src/content/projects/` JSON schema documented in the repo CLAUDE.md, so entries port across unedited.

## Screen map

| Screen | Route | Source |
| --- | --- | --- |
| The Studio | `#/` | `src/pages/index.astro` (bio, stats, skills) |
| Selected Works | `#/works`, `#/works/<slug>` | `src/pages/projects.astro`, `src/content/projects/` |
| Journal | `#/journal`, `#/journal/<slug>` | `src/pages/blog/index.astro`, `src/content/blog/` |
| Record | `#/record` | `src/pages/experience/*`, `src/pages/research.astro`, `src/pages/coursework.astro` |
| Toolbox | `#/toolbox` | `src/pages/index.astro` (tech stack section) |
| Letter | `#/letter` | `src/pages/index.astro` (about + contact) |
