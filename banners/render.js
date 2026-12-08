// Génère les bannières LinkedIn des 5 écoles KLF.
// Usage : node render.js   → PNG dans output/
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const root = __dirname;
const config = JSON.parse(fs.readFileSync(path.join(root, "config.json"), "utf8"));

const mime = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const dataUri = (rel) => {
  const file = path.join(root, rel);
  return `data:${mime[path.extname(file).toLowerCase()]};base64,${fs.readFileSync(file).toString("base64")}`;
};

const font = (family, weight, file) =>
  `@font-face{font-family:"${family}";font-weight:${weight};src:url(${dataUri("fonts/" + file)}) format("woff2");}`;
const fonts = [
  font("Poppins", 400, "poppins-latin-400-normal.woff2"),
  font("Poppins", 600, "poppins-latin-600-normal.woff2"),
  font("Poppins", 800, "poppins-latin-800-normal.woff2"),
  font("Fredoka", 600, "fredoka-latin-600-normal.woff2"),
  font("Fredoka", 700, "fredoka-latin-700-normal.woff2"),
].join("");

// Réglages de mise en page par format (px CSS).
const layouts = {
  "page-entreprise": { panelLeft: 560, slant: 46, stripe: 8, padL: 20, padR: 20, logoH: 116, logoW: 420, head: 14.5, gap: 10, bar: 3, barW: 34, klfH: 40, klfM: 14 },
  profil: { panelLeft: 900, slant: 80, stripe: 12, padL: 46, padR: 64, logoH: 150, logoW: 500, head: 24, gap: 18, bar: 5, barW: 56, klfH: 74, klfM: 26 },
};

function html(s, f) {
  const L = layouts[f.id];
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
${fonts}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${f.width}px;height:${f.height}px;overflow:hidden;background:${s.panelDark}}
.banner{position:relative;width:100%;height:100%;overflow:hidden;font-family:Poppins,sans-serif}
.photo{position:absolute;inset:0 ${f.width - L.panelLeft - L.slant}px 0 0;width:auto;display:flex;gap:${L.stripe / 2}px;background:#fff;
  ${s.photo ? `background:url(${dataUri(s.photo)}) ${s.photoPosition}/cover no-repeat;` : ""}}
.tile{flex:1;height:100%}
.photo::after{content:"";position:absolute;inset:0;
  background:radial-gradient(ellipse at 0% 0%,rgba(0,0,0,.45) 0%,rgba(0,0,0,0) 45%),
             linear-gradient(90deg,rgba(0,0,0,0) 60%,${s.panelDark}40 100%)}
.stripe,.panel{position:absolute;top:0;bottom:0;right:0;clip-path:polygon(${L.slant}px 0,100% 0,100% 100%,0 100%)}
.stripe{left:${L.panelLeft - L.stripe}px;background:${s.accent}}
.panel{left:${L.panelLeft}px;background:linear-gradient(135deg,${s.panel} 0%,${s.panelDark} 100%);
  display:flex;flex-direction:column;justify-content:center;align-items:center;
  padding:0 ${L.padR}px 0 ${L.slant / 2 + L.padL}px;gap:${L.gap}px}
.logo{height:${L.logoH}px;max-width:${L.logoW}px;object-fit:contain;object-position:center}
.bar{width:${L.barW}px;height:${L.bar}px;border-radius:${L.bar}px;background:${s.accent}}
.head{color:#fff;font-family:Fredoka,Poppins,sans-serif;font-weight:600;font-size:${L.head}px;line-height:1.25;letter-spacing:.01em}
.klf{position:absolute;top:${L.klfM}px;left:${L.klfM}px;height:${L.klfH}px;filter:drop-shadow(0 1px 6px rgba(0,0,0,.35))}
</style></head><body><div class="banner">
  <div class="photo">${(s.photos || []).map(([src, pos]) => `<div class="tile" style="background:url(${dataUri(src)}) ${pos}/cover no-repeat"></div>`).join("")}</div>
  <div class="stripe"></div>
  <div class="panel">
    <img class="logo" src="${dataUri(s.logo)}" alt="KLF ${s.city}">
  </div>
  ${s.hideCornerLogo ? "" : `<img class="klf" src="${dataUri(config.klfLogo)}" alt="KLF">`}
</div></body></html>`;
}

(async () => {
  const out = path.join(root, "output");
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  for (const f of config.formats) {
    const page = await browser.newPage({ viewport: { width: f.width, height: f.height }, deviceScaleFactor: f.scale });
    for (const s of config.schools) {
      await page.setContent(html(s, f), { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      const file = path.join(out, `${s.id}_linkedin-${f.id}.png`);
      await page.screenshot({ path: file });
      console.log("✓", path.relative(root, file));
    }
    await page.close();
  }
  await browser.close();
})();
