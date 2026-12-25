---
name: portfolio-anti-slop
description: Visual and copy rules for this portfolio. Use before changing any page, component, style or wording on the site.
---

# Portfolio design rules

The idea: the site is printed in one ink. Ultramarine on cool paper. Red means one
thing only, an output that failed a check. Each project brings its own colour block,
taken from that product's real interface.

## Tokens
Defined in `styles/globals.css`. Never hard-code a colour in a component.
- `--paper`, `--ink`, `--text`, `--muted`, `--line`: the base print.
- `--reject`: failed output only. Never for emphasis, links or errors in general.
- `--project`, `--on-project`: set per project from `data/projects`.
- Ginger is for h1, h2 and project names, at 32px or larger. Its hairlines vanish below that.
- Space Grotesk is for everything else. Use `tabular-nums` where digits line up.

## Do not add
- Glows, gradients, glass, blobs, drop shadows, particle backgrounds.
- Small labels above headings, all-caps labels, 01/02/03 markers, arrows after link text,
  strings joined with middle dots, monospace labels, icon or logo grids. The one-ink logo strip above the skills is the exception.
- One coloured or italic word inside a headline.
- Custom cursors, scroll-jacking, marquees, fade-up entrances.
- A third moving thing. The gate and the logo strip are the only two. Shikhar asked for the strip:
  keep it in one ink, slow, pausable, and still under reduced motion.

## Copy
- Say what the thing does and what happened. Plain verbs, sentence case, no slogans.
- Every number must exist in `data/` and be one Shikhar can defend. Never invent or round up.
- Keep lines under 70 characters wide.

## Before finishing
Screenshot 1440px and 390px, and check with reduced motion and with JavaScript off.
