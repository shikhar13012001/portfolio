// Builds public/files/RESUME.pdf from data/. Run with `npm run resume`.
// Needs Playwright with Chromium, which is not a dependency of the site.
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const profile = { ...require("../data/profile"), ...require("../data/resume") };
const projects = require("../data/projects");

const root = path.join(__dirname, "../public");
const uri = (file, type) =>
  `data:${type};base64,${fs.readFileSync(path.join(root, file)).toString("base64")}`;
const SITE = "https://astralbuild.dev";
const link = (href, text) => `<a href="${href}">${text}</a>`;

const row = (title, dates, sub, body) =>
  `<article><header><h3>${title}</h3><span>${dates}</span></header>${sub ? `<p class="sub">${sub}</p>` : ""}${body}</article>`;

const jobs = profile.experience
  .map((j) =>
    row(
      `${j.company}, ${j.role}`,
      j.dates,
      "",
      `<ul>${j.points.map((p) => `<li><b>${p.name}.</b> ${p.text}</li>`).join("")}</ul>`
    )
  )
  .join("");

const own = projects
  .filter((p) => !profile.experience.some((j) => j.project === p.slug))
  .map((p) =>
    row(
      [link(`${SITE}/works/${p.slug}`, p.title), ...p.links.map((l) => link(l.href, l.href.replace(/^https:\/\/(www\.)?|\/$/g, "")))].join(", "),
      p.dates,
      "",
      `<p>${p.resume || `${p.line} ${p.summary}`} Built with ${p.stack.join(", ")}.</p>`
    )
  )
  .join("");

const skills = profile.background
  .filter((b) => !["Education", "Competitive programming"].includes(b.name))
  .map((b) => `<p><b>${b.name}:</b> ${b.href ? link(b.href, b.text) : b.text}</p>`)
  .join("");

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${profile.name}, Software Engineer</title><style>
@font-face{font-family:G;src:url(${uri("fonts/Ginger.otf", "font/otf")})}
@font-face{font-family:S;src:url(${uri("fonts/SpaceGrotesk-Variable.woff2", "font/woff2")});font-weight:300 700}
@page{size:A4;margin:9mm 13mm 8mm}
*{margin:0;padding:0;box-sizing:border-box}
body{font:400 8.5pt/1.33 S;color:#17163f;font-variant-ligatures:none}
a{color:#1f1cb0;text-decoration:none}
.head{display:flex;justify-content:space-between;align-items:flex-end}
h1{font:400 31pt/1 G;color:#1f1cb0}
.contact{text-align:right;line-height:1.45}
h2{font:600 10.5pt/1 S;color:#1f1cb0;margin:7pt 0 3.5pt;padding-top:5.5pt;border-top:1pt solid #1f1cb0}
article{margin-bottom:3.5pt}
article header{display:flex;justify-content:space-between}
h3{font:600 9pt/1.4 S}
ul{padding-left:11pt}
b{font-weight:600}
</style></head><body>
<div class="head"><h1>${profile.name}</h1><div class="contact">
${link("mailto:ishgupta2015@gmail.com", "ishgupta2015@gmail.com")}<br>${link(SITE, "astralbuild.dev")}<br>
${link("https://github.com/shikhar13012001", "github.com/shikhar13012001")}<br>
${link("https://www.linkedin.com/in/shikhar-gupta-71ab59201", "linkedin.com/in/shikhar-gupta-71ab59201")}</div></div>
<p style="margin-top:6pt">${profile.intro}</p>
<h2>Experience</h2>${jobs}
<h2>Projects</h2>${own}
<h2>Skills</h2>${skills}
<h2>Education</h2>${profile.education.map((e) => `<article><header><p><b>${e.name}.</b> ${e.text}</p><span>${e.dates}</span></header></article>`).join("")}
<h2>Competitive programming</h2>${profile.achievements.map((a) => `<p><b>${a.href ? link(a.href, a.name) : a.name}:</b> ${a.text}</p>`).join("")}
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: path.join(root, "files/RESUME.pdf"),
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  });
  await browser.close();
  const pages = fs.readFileSync(path.join(root, "files/RESUME.pdf"), "latin1").match(/\/Type\s*\/Page\b/g).length;
  if (pages !== 1) throw new Error(`The resume is ${pages} pages long. Trim data/ until it fits on one.`);
  console.log("Wrote RESUME.pdf");
})();
