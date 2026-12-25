---
name: case-study-architect
description: Structure for project pages at /works/[slug]. Use when adding or editing a case study in data/projects.
---

# Case studies

A page is data, not markup. Add `data/projects/<slug>.js`, list it in `data/projects/index.js`,
then run `npm run content`. `pages/works/[slug].js` renders the sections in this order and
leaves out any the data does not have:

1. `title`, `line` (one sentence: what it does and for whom), `links`, `role`, `dates`
2. `reports`, `videos`, `demo` or `cover`: the thing running, before any explanation
3. `results`: a table of measure, before, after
4. `flow`: the system diagram (see svg-system-diagram)
5. `notes`: two to four decisions or failures. The heading states the finding, and the body
   says why, including the cost of the choice
6. `gallery`, `stack`

## Rules
- No measured number? Leave `results` out. Do not estimate one, and do not fill a table with adjectives.
- State sample sizes next to rates ("20 rejected across 7 test renders").
- At least one note must be about something that broke or a limit that remains.
- Never publish employer internals beyond what is already on the site without Shikhar
  confirming that the employer approved it.
- Leave out placeholder testimonials, mock metrics and screenshots of pricing pages.
