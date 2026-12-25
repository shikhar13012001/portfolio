// Builds sitemap.xml, llms.txt and resume.md from data/. Run with `npm run content`.
const fs = require("fs");
const path = require("path");
const profile = require("../data/profile");
const resume = require("../data/resume");
const projects = require("../data/projects");

const SITE = "https://astralbuild.dev";
const EMAIL = "ishgupta2015@gmail.com";
const out = (name, text) =>
  fs.writeFileSync(path.join(__dirname, "../public", name), `${text.trim()}\n`);

const today = new Date().toISOString().slice(0, 10);
const urls = ["/", ...projects.map((p) => `/works/${p.slug}`)];
out(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join("\n")}
</urlset>`
);

const own = projects.filter((p) => !profile.experience.some((j) => j.project === p.slug));
const jobs = resume.experience
  .map(
    (j) =>
      `### ${j.company}: ${j.role}\n${j.dates}, ${j.place}\n\n${j.points
        .map((p) => `- **${p.name}.** ${p.text}`)
        .join("\n")}`
  )
  .join("\n\n");
const background = resume.background
  .map((b) => `- **${b.name}:** ${b.href ? `[${b.text}](${b.href})` : b.text}`)
  .join("\n");

out(
  "resume.md",
  `# ${profile.name}

${profile.intro}

${EMAIL} | ${SITE} | https://github.com/shikhar13012001 | https://www.linkedin.com/in/shikhar-gupta-71ab59201

## Experience

${jobs}

## Projects

${own.map((p) => `### ${p.title}\n${p.role}, ${p.dates}. ${SITE}/works/${p.slug}\n\n${p.line} ${p.summary}\n\nBuilt with ${p.stack.join(", ")}.`).join("\n\n")}

## Tools and background

${background}`
);

out(
  "llms.txt",
  `# ${profile.name}

> ${profile.headline} ${profile.intro}

## Projects

${projects.map((p) => `- [${p.title}](${SITE}/works/${p.slug}): ${p.line} ${p.summary}`).join("\n")}

## How the checks work

${profile.checks.map((c) => `- ${c.system} (${c.context}): ${c.generates}. Checked by: ${c.checks}. On failure: ${c.failure}.`).join("\n")}

## More

- [Resume in Markdown](${SITE}/resume.md): experience, projects and tools
- [Resume as a PDF](${SITE}/files/RESUME.pdf)`
);
console.log("Wrote sitemap.xml, resume.md and llms.txt");
