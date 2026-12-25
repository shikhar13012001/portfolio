---
name: og-and-llms-spec
description: How share images, sitemap.xml, llms.txt and resume.md are produced. Use after changing anything in data/ or adding a route.
---

# Generated files

`data/` is the only source. These files are built from it, so never edit them by hand:

| File | Command |
|---|---|
| `public/sitemap.xml`, `public/llms.txt`, `public/resume.md` | `npm run content` |
| `public/og/*.jpg` (1200x630, under 200 KB) | `npm run og` (needs Playwright) |

- Run both after changing `data/`, and commit the results.
- Each route has its own canonical URL and share image. `Components/Layout.js` sets them.
- `llms.txt` is a convenience for AI tools. Google Search does not use it for ranking.
- `public/files/RESUME.pdf` is not generated. If experience or project facts change, tell
  Shikhar the PDF needs the same edit.
