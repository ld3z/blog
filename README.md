# blog

A blog-only [Fumapress](https://press.fumadocs.dev) site on Astro, deployed to GitHub Pages at
<https://ld3z.github.io/blog/>.

## Development

```sh
pnpm install
pnpm dev
```

## Writing posts

Add MDX files to `content/blog/`. The blog is the whole site: its index is the home page, posts
live at `/<slug>` and tag pages at `/tags/<tag>` (relative to the `/blog` base path).

```mdx
---
title: My Post
description: A short summary.
date: 2026-11-29
tags: [example]
authors: [ld3z]
image: /covers/example.png
---

Post content here.
```

Authors are registered in `press.config.tsx`.

## Rich content

**Steps** — add `[step]` to headings, or use `<Steps>` / `<Step>`:

```mdx
### Install [step]

Run `pnpm install`.

### Build [step]

Run `pnpm build`.
```

**Accordions** — available as `<Accordions>` and `<Accordion>`:

```mdx
<Accordions>
  <Accordion title="More info">Details go here.</Accordion>
</Accordions>
```

**Image captions** — add a title to a Markdown image; it renders as a `<figcaption>`:

```mdx
![A pipeline](/blog/sample.svg "Figure 1: A simple pipeline.")
```

Image paths include the `/blog` base path. Images zoom on click via Fumadocs' `ImageZoom`; the image
title is reused as the lightbox caption. The components are registered in `src/components/mdx.tsx`,
and the Markdown transformations are in `astro.config.mjs` and `src/plugins/`.

## Math and diagrams

KaTeX is enabled through Sätteri's math feature:

````mdx
Inline: $$E = mc^2$$

```math
c = \pm\sqrt{a^2 + b^2}
```
````

Mermaid code blocks are rendered to SVG at build time by [Pele](https://pele.run/) — no Mermaid.js
runtime is shipped. Diagrams follow the site's light/dark theme and use Allo; both are configured in
`src/app.css` and `src/plugins/pele-mermaid.ts`.

````mdx
```mermaid
flowchart LR
  A[Markdown] --> B[SVG]
```
````

## Font

The site uses [Allo](https://allo.joshpuckett.me/), a free variable font. It's imported in
`src/app.css`, which also sets `--default-font-family`. To use the smaller build with roundness
fixed at 50, change the import to `allo-font/friendly`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site with the official
Astro action and publishes it to GitHub Pages. In the repository settings, set
**Pages → Build and deployment → Source** to **GitHub Actions**.
