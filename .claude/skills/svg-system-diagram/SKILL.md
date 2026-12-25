---
name: svg-system-diagram
description: Conventions for architecture and control-flow diagrams on project pages. Use when drawing or changing a system diagram.
---

# System diagrams

Use `Components/Flow.js` first. It draws columns of nodes joined by connectors from
`flow` data, stacks vertically on phones, and keeps the text selectable and readable to
screen readers. Write a one-off inline SVG only for shapes it cannot express, such as curves.

- Each column is a stage in time or a layer. Three to five columns.
- A connector with `gate: true` draws a solid bar across the line. A bar always means
  "this can be stopped here", so never use one as decoration.
- Node name first, then one short line on its job. Use the real component names.
- Orthogonal lines only, 1.5px, in the text colour. No icons, shadows or colour coding by type.
- Inline SVG: set a `viewBox`, no fixed width, colours from the CSS variables, text of at
  least 13px at the smallest rendered size, and `role="img"` with a label that says what it shows.
