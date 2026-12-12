# Andrii Tsaruk — personal website

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com) v4.

## Run it locally

Requires Node.js 22 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run check     # type-check pages and content
```

## Where things live

| What                         | Where                                  |
| ---------------------------- | -------------------------------------- |
| Design tokens (colors, type) | `src/styles/tokens.css`                |
| Dark mode                    | `[data-theme="dark"]` in tokens.css  |
| Global styles                | `src/styles/global.css`                |
| Name, nav, contact links     | `src/data/site.ts`                     |
| Resume PDF / portrait        | `resumeUrl` / `portrait` in site.ts    |
| Pages / routes               | `src/pages/`                           |
| Reusable components          | `src/components/`                      |
| Projects                     | `src/content/projects/*.md`            |
| Papers                       | `src/content/papers/*.md`              |
| Experience entries           | `src/content/experience/*.md`          |
| PDFs for papers              | `public/papers/`                       |
| Content field definitions    | `src/content.config.ts`                |

## Adding content

Create a Markdown file in the matching folder. The file name becomes the URL
(`src/content/papers/wfc-report.md` → `/papers/wfc-report`). Copy one of the
example files to get the frontmatter fields. Set `draft: true` to hide an entry
from the live site while you work on it, and `featured: true` to show it on
the home page.

### Projects

Optional `coverImage` (16:9, file in `public/projects/`) and `coverAlt`. Without a cover the card
shows a text-and-metric layout. `metric: { value, label }` adds a single outcome callout, and
`links.paper` links a project to its paper.

### Papers with a PDF

1. Put the PDF in `public/papers/`, for example `public/papers/wfc-report.pdf`.
2. Add `pdfUrl: /papers/wfc-report.pdf` to the paper's frontmatter.

Read time is computed from the body; set `readTime` to override it. The paper then gets "View PDF" and "Download PDF" links.

> Note: anything in `public/` is publicly downloadable once the site is live,
> and visible to anyone who can see this repository.
