// Renders the 1200x630 share images in public/og. Run with `npm run og`.
// Needs Playwright with Chromium, which is not a dependency of the site.
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const projects = require("../data/projects");
const profile = require("../data/profile");

const root = path.join(__dirname, "../public");
const uri = (file, type) =>
  `data:${type};base64,${fs.readFileSync(path.join(root, file)).toString("base64")}`;
const base = `<style>
@font-face{font-family:G;src:url(${uri("fonts/Ginger.otf", "font/otf")})}
@font-face{font-family:S;src:url(${uri("fonts/SpaceGrotesk-Variable.woff2", "font/woff2")});font-weight:300 700}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;display:flex;font:400 32px/1.38 S}
h1{font:400 96px/1 G}</style>`;

const home = `${base}<body style="background:#eceef6;color:#1f1cb0;flex-direction:column">
<div style="flex:1;padding:58px 64px 0"><h1 style="font-size:91px;max-width:1080px">${profile.headline}</h1></div>
<svg width="1200" height="150" style="background:#1f1cb0">${[32, 68, 118]
  .map((y, r) =>
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
      .map((i) => {
        const w = 34 + ((i * 37 + r * 23) % 44);
        const x = 20 + i * 98 + r * 17;
        if (x < 606 && x + w > 590) return "";
        // Bottom line: rejected outputs on their way back.
        if (r === 2) return x > 560 || i % 2 ? "" : `<rect x="${x}" y="109" width="18" height="18" fill="#ff6257"/>`;
        return `<rect x="${x}" y="${y - 9}" width="${w}" height="18" fill="${x > 600 ? "#eceef6" : "#8583e0"}"/>`;
      })
      .join("")
  )
  .join("")}<rect x="596" y="14" width="7" height="122" fill="#eceef6"/></svg></body>`;

// Right half of a card: a video still, a `share` image shown from its top, or the cover.
const art = (p) => {
  const file = p.videos ? p.videos[0].poster : p.share || p.cover.src;
  const position = p.videos ? "center" : p.share ? "top" : "80% center";
  return `url(${uri(file, /jpg$/.test(file) ? "image/jpeg" : "image/png")}) ${position}/cover`;
};
const card = (p) => `${base}<body style="background:${p.color};color:${p.onColor}">
<div style="width:${p.videos ? 740 : 600}px;padding:62px 40px 54px 64px;display:flex;flex-direction:column">
<h1 style="font-size:${p.title.length > 10 ? 100 : 92}px">${p.title}</h1><p style="margin-top:30px">${p.line}</p>
<p style="margin-top:auto;font-size:26px">Shikhar Gupta, astralbuild.dev</p></div>
<div style="flex:1;background:${art(p)}"></div></body>`;

(async () => {
  const browser = await chromium.launch();
  fs.mkdirSync(path.join(root, "og"), { recursive: true });
  await Promise.all(
    [["home", home], ...projects.map((p) => [p.slug, card(p)])].map(async ([name, html]) => {
      const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
      await page.setContent(html);
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(root, `og/${name}.jpg`), type: "jpeg", quality: 84 });
    })
  );
  // Site icons: the S from the display font, thickened so it survives small sizes.
  for (const [name, size] of [["icon-192.png", 192], ["apple-touch-icon.png", 180], ["icon-48.png", 48]]) {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    await page.setContent(
      `${base}<body style="width:${size}px;height:${size}px;background:#1f1cb0;color:#eceef6;align-items:center;justify-content:center"><span style="font:${size}px/1 G;-webkit-text-stroke:${size * 0.03}px #eceef6;transform:translateY(${size * 0.09}px)">S</span></body>`
    );
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(root, name) });
  }
  // An .ico file can simply wrap a PNG.
  const png = fs.readFileSync(path.join(root, "icon-48.png"));
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(1, 4);
  head.writeUInt8(48, 6);
  head.writeUInt8(48, 7);
  head.writeUInt16LE(1, 10);
  head.writeUInt16LE(32, 12);
  head.writeUInt32LE(png.length, 14);
  head.writeUInt32LE(22, 18);
  fs.writeFileSync(path.join(root, "favicon.ico"), Buffer.concat([head, png]));
  fs.unlinkSync(path.join(root, "icon-48.png"));
  await browser.close();
  console.log("Wrote share images");
})();
