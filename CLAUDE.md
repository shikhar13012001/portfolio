# astralbuild.dev

Shikhar Gupta's portfolio. Next.js 16 (pages router), React 19, plain CSS modules.

- `data/`: all content (CommonJS, so scripts can read it). `profile.js`, `projects/*.js`,
  and `resume.js` (the resume’s own wording of experience and skills)
- `Components/`, `pages/`, `styles/`: presentation only
- `npm run dev`, `npm run build`, `npm run lint`; `npm run content`, `npm run og` and `npm run resume` after editing `data/`
- Videos for the site go in `public/works/<slug>/clips/` (H.264, under 10 MB). Files there skip
  Git LFS on purpose: Vercel served LFS files as broken text pointers.

Follow the skills in `.claude/skills/`: `portfolio-anti-slop` first for any visual or copy
change, `case-study-architect` for project pages. Where `frontend-design` or
`web-design-guidelines` disagree with it, `portfolio-anti-slop` wins.
