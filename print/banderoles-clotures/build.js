// Génère les banderoles Baby Éveil (PDF taille réelle, vectoriel) + aperçus PNG.
// Usage : node build.js [filtre] [--sans-photo]
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path'); const { execSync } = require('child_process');

const BANDEROLES = [
  { slug: 'pres-d-arenes-cloture',     creche: "Montpellier Près d'Arènes", w: 380, h: 130, type: 'cloture' },
  { slug: 'saint-clement-cloture',     creche: 'Saint-Clément-de-Rivière',  w: 320, h: 100, type: 'cloture' },
  { slug: 'saint-gely-cloture',        creche: 'Saint-Gély-du-Fesc',        w: 220, h: 120, type: 'cloture' },
  { slug: 'saint-gely-portillon',      creche: 'Saint-Gély-du-Fesc',        w: 90,  h: 160, type: 'portillon' },
  { slug: 'grabels-cloture',           creche: 'Grabels',                   w: 300, h: 120, type: 'cloture' },
  { slug: 'grabels-portillon',         creche: 'Grabels',                   w: 90,  h: 130, type: 'portillon' },
];

const NOPHOTO = process.argv.includes('--sans-photo');
const A = 'file://' + path.resolve(__dirname, 'assets');
const ICON_FAMILLE = `<svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="23" cy="20" r="8"/><circle cx="43" cy="24" r="6"/><path d="M8 52c0-10 7-16 15-16s15 6 15 16"/><path d="M38 50c1-7 5-11 11-11 5 0 9 3 10 9"/></svg>`;
const ICON_ENTREPRISE = `<svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 56V14a3 3 0 0 1 3-3h20a3 3 0 0 1 3 3v42"/><path d="M38 28h11a3 3 0 0 1 3 3v25"/><path d="M8 56h48"/><path d="M20 20h6M20 29h6M20 38h6M44 37h3M44 46h3"/><path d="M22 56v-9h6v9"/></svg>`;
const ICON_PHONE = `<svg viewBox="0 0 24 24" fill="#fff"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z"/></svg>`;

function css(u, W, H) { return `
  @page { size: ${W}cm ${H}cm; margin: 0; }
  html, body { margin:0; padding:0; width:${W}cm; height:${H}cm; overflow:hidden; }
  body { background:#fdf6ee; font-family:'Fredoka', sans-serif; color:#3b3b3b; position:relative; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
  * { box-sizing:border-box; }
  .blob { position:absolute; border-radius:50%; z-index:0; }
  .ring { position:absolute; border-radius:50%; border:calc(${u} * 0.7) solid #e2702b; z-index:0; }
  .pop { font-family:'Poppins', sans-serif; font-weight:800; }
  .pill { display:inline-block; border-radius:99cm; background:#e6f0d9; color:#4f7f33; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; }
  .head { display:inline-block; background:#e2702b; color:#fff; border-radius:calc(${u} * 1.2); }
  .green { display:inline-block; background:#6fae4e; color:#fff; border-radius:99cm; }
  .pt { display:flex; align-items:center; }
  .ico { flex:0 0 auto; border-radius:50%; display:flex; align-items:center; justify-content:center; }
  .ico svg { width:62%; height:62%; }
  .photo { object-fit:cover; border-radius:calc(${u} * 3); box-shadow: 0 calc(${u}*0.8) calc(${u}*2.5) rgba(120,70,20,0.18); }
  .qrbox { background:#fff; border-radius:calc(${u} * 2.2); box-shadow: 0 calc(${u}*0.8) calc(${u}*2.5) rgba(120,70,20,0.15); }
  .qrbox img { display:block; width:100%; height:auto; }
  .phone { display:inline-flex; align-items:center; background:#5e9a3f; color:#fff; border-radius:99cm; }
  .phone svg { flex:0 0 auto; }
  .z { position:relative; z-index:1; }
`; }

function htmlCloture(b) {
  const { w: W, h: H } = b;
  const uN = Math.min(H / 88, W / 300);           // unité d'échelle (cm)
  const u = `${uN.toFixed(3)}cm`;
  const m = `calc(${u} * 7)`;                     // marge de sécurité (œillets)
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600&family=Poppins:wght@700;800&display=swap" rel="stylesheet">
<style>${css(u, W, H)}
  .wrap { position:absolute; inset:0; padding:${m}; display:grid; grid-template-columns: calc(${u}*56) 1fr auto; column-gap:calc(${u}*6); align-items:center; }
  .logo { width:100%; display:block; }
  .pill { font-size:calc(${u}*3.3); padding:calc(${u}*1.3) calc(${u}*3); white-space:nowrap; }
  .head { font-size:calc(${u}*8.6); line-height:1.1; padding:calc(${u}*1.6) calc(${u}*3.4); margin-top:calc(${u}*2.6); }
  .pt { margin-top:calc(${u}*3); gap:calc(${u}*2.2); }
  .ico { width:calc(${u}*8.5); height:calc(${u}*8.5); }
  .pt p { margin:0; font-size:calc(${u}*4.6); line-height:1.2; font-weight:500; color:#2f2f2f; }
  .pt p b { font-family:'Poppins',sans-serif; font-weight:800; }
  .right { display:flex; align-items:center; gap:calc(${u}*5); }
  .photo { width:calc(${u}*54); height:calc(${u}*66); transform:rotate(-3deg); }
  .qrcol { display:flex; flex-direction:column; align-items:center; gap:calc(${u}*2.2); }
  .qrbox { width:calc(${u}*34); padding:calc(${u}*2); }
  .scan { font-family:'Poppins',sans-serif; font-weight:800; font-size:calc(${u}*3.6); line-height:1.15; color:#c25a17; text-align:center; width:calc(${u}*40); }
  .phone { font-family:'Poppins',sans-serif; font-weight:800; font-size:calc(${u}*5.2); padding:calc(${u}*1.3) calc(${u}*3.2); gap:calc(${u}*1.6); white-space:nowrap; }
  .phone svg { width:calc(${u}*4.6); height:calc(${u}*4.6); }
  .site { font-weight:600; font-size:calc(${u}*3.8); color:#4f8a32; }
  ${NOPHOTO ? `
  .right2 { display:grid; grid-template-columns:auto auto; column-gap:calc(${u}*4); row-gap:calc(${u}*3); align-items:center; justify-items:center; }
  .right2 .qrbox { width:calc(${u}*52); padding:calc(${u}*2.8); }
  .scancol { display:flex; flex-direction:column; gap:calc(${u}*2.5); align-items:center; }
  .right2 .scan { font-size:calc(${u}*5.2); width:calc(${u}*48); }
  .right2 .site { font-size:calc(${u}*5.8); }
  .right2 .phone { grid-column:1 / 3; font-size:calc(${u}*8); padding:calc(${u}*1.7) calc(${u}*4.6); gap:calc(${u}*2.4); }
  .right2 .phone svg { width:calc(${u}*7); height:calc(${u}*7); }` : ``}
</style></head><body>
  <div class="blob" style="width:calc(${u}*70);height:calc(${u}*70);left:calc(${u}*-25);bottom:calc(${u}*-38);background:#e6f0d9"></div>
  <div class="blob" style="width:calc(${u}*52);height:calc(${u}*52);right:calc(${u}*-18);top:calc(${u}*-26);background:#fbe6d6"></div>
  <div class="ring" style="width:calc(${u}*40);height:calc(${u}*40);right:calc(${u}*-18);bottom:calc(${u}*-26)"></div>
  <div class="wrap z">
    <div><img class="logo" src="${A}/logo-baby-eveil-empile.png" alt="Baby Éveil"></div>
    <div>
      <span class="pill">Des places sont disponibles</span><br>
      <span class="head pop">Rejoignez les crèches Baby&nbsp;Éveil&nbsp;!</span>
      <div class="pt"><div class="ico" style="background:#e2702b">${ICON_FAMILLE}</div><p><b>Le 1<sup>er</sup> partenaire des familles</b> du Languedoc</p></div>
      <div class="pt"><div class="ico" style="background:#6fae4e">${ICON_ENTREPRISE}</div><p><b>Le 1<sup>er</sup> partenaire des entreprises</b> pour accueillir les enfants de leurs salariés</p></div>
    </div>
    ${NOPHOTO ? `<div class="right2">
      <div class="qrbox"><img src="${A}/qr-code.png" alt="QR code"></div>
      <div class="scancol"><div class="scan">Scannez pour réserver une place</div><div class="site">crechebabyeveil.fr</div></div>
      <div class="phone">${ICON_PHONE}04 34 35 19 15</div>
    </div>` : `<div class="right">
      <img class="photo" src="${A}/photo-bebe.jpg" alt="">
      <div class="qrcol">
        <div class="qrbox"><img src="${A}/qr-code.png" alt="QR code"></div>
        <div class="scan">Scannez pour réserver une place</div>
        <div class="phone">${ICON_PHONE}04 34 35 19 15</div>
        <div class="site">crechebabyeveil.fr</div>
      </div>
    </div>`}
  </div>
</body></html>`;
}

function htmlClotureCompact(b) {
  const { w: W, h: H } = b;
  const uN = Math.min(H / 100, W / 190);
  const u = `${uN.toFixed(3)}cm`;
  const m = `calc(${u} * 6)`;
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600&family=Poppins:wght@700;800&display=swap" rel="stylesheet">
<style>${css(u, W, H)}
  .wrap { position:absolute; inset:0; padding:${m}; display:grid; grid-template-columns: calc(${u}*46) minmax(0,1fr) auto; column-gap:calc(${u}*5); align-items:center; }
  .logo { width:100%; display:block; }
  .pill { font-size:calc(${u}*2.8); padding:calc(${u}*1.1) calc(${u}*2.4); white-space:nowrap; }
  .head { font-size:calc(${u}*6.8); line-height:1.1; padding:calc(${u}*1.4) calc(${u}*2.8); margin-top:calc(${u}*2.2); }
  .pt { margin-top:calc(${u}*2.6); gap:calc(${u}*2); }
  .ico { width:calc(${u}*7.4); height:calc(${u}*7.4); }
  .pt p { margin:0; font-size:calc(${u}*4); line-height:1.2; font-weight:500; color:#2f2f2f; }
  .pt p b { font-family:'Poppins',sans-serif; font-weight:800; }
  .right { display:flex; flex-direction:column; align-items:center; gap:calc(${u}*4); }
  .photo { width:calc(${u}*56); height:calc(${u}*42); transform:rotate(-2deg); }
  .qrrow { display:flex; align-items:center; gap:calc(${u}*3); }
  .qrbox { width:calc(${u}*24); padding:calc(${u}*1.5); flex:0 0 auto; }
  .bcol { display:flex; flex-direction:column; gap:calc(${u}*1.4); align-items:flex-start; }
  .scan { font-family:'Poppins',sans-serif; font-weight:800; font-size:calc(${u}*3); line-height:1.15; color:#c25a17; width:calc(${u}*30); }
  .phone { font-family:'Poppins',sans-serif; font-weight:800; font-size:calc(${u}*3.8); padding:calc(${u}*1) calc(${u}*2.3); gap:calc(${u}*1.2); white-space:nowrap; }
  .phone svg { width:calc(${u}*3.8); height:calc(${u}*3.8); }
  .site { font-weight:600; font-size:calc(${u}*3.4); color:#4f8a32; }
  ${NOPHOTO ? `
  .right2 { display:flex; flex-direction:column; align-items:center; gap:calc(${u}*2.6); text-align:center; }
  .right2 .qrbox { width:calc(${u}*46); padding:calc(${u}*2.4); }
  .right2 .scan { font-size:calc(${u}*3.8); width:calc(${u}*46); text-align:center; }
  .right2 .phone { font-size:calc(${u}*5.4); padding:calc(${u}*1.3) calc(${u}*3.2); gap:calc(${u}*1.6); }
  .right2 .phone svg { width:calc(${u}*4.8); height:calc(${u}*4.8); }
  .right2 .site { font-size:calc(${u}*4.4); }` : ``}
</style></head><body>
  <div class="blob" style="width:calc(${u}*60);height:calc(${u}*60);left:calc(${u}*-28);bottom:calc(${u}*-34);background:#e6f0d9"></div>
  <div class="blob" style="width:calc(${u}*48);height:calc(${u}*48);right:calc(${u}*-20);top:calc(${u}*-26);background:#fbe6d6"></div>
  <div class="ring" style="width:calc(${u}*34);height:calc(${u}*34);right:calc(${u}*-14);bottom:calc(${u}*-18)"></div>
  <div class="wrap z">
    <div><img class="logo" src="${A}/logo-baby-eveil-empile.png" alt="Baby Éveil"></div>
    <div>
      <span class="pill">Des places sont disponibles</span><br>
      <span class="head pop">Rejoignez les crèches Baby&nbsp;Éveil&nbsp;!</span>
      <div class="pt"><div class="ico" style="background:#e2702b">${ICON_FAMILLE}</div><p><b>Le 1<sup>er</sup> partenaire des familles</b> du Languedoc</p></div>
      <div class="pt"><div class="ico" style="background:#6fae4e">${ICON_ENTREPRISE}</div><p><b>Le 1<sup>er</sup> partenaire des entreprises</b> pour accueillir les enfants de leurs salariés</p></div>
    </div>
    ${NOPHOTO ? `<div class="right2">
      <div class="qrbox"><img src="${A}/qr-code.png" alt="QR code"></div>
      <div class="scan">Scannez pour réserver une place</div>
      <div class="phone">${ICON_PHONE}04 34 35 19 15</div>
      <div class="site">crechebabyeveil.fr</div>
    </div>` : `<div class="right">
      <img class="photo" src="${A}/photo-bebe.jpg" alt="">
      <div class="qrrow">
        <div class="qrbox"><img src="${A}/qr-code.png" alt="QR code"></div>
        <div class="bcol">
          <div class="scan">Scannez pour réserver une place</div>
          <div class="phone">${ICON_PHONE}04 34 35 19 15</div>
          <div class="site">crechebabyeveil.fr</div>
        </div>
      </div>
    </div>`}
  </div>
</body></html>`;
}

function htmlPortillon(b) {
  const { w: W, h: H } = b;
  const uN = Math.min(W / 90, H / 160);
  const u = `${uN.toFixed(3)}cm`;
  const m = `calc(${u} * 6)`;
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600&family=Poppins:wght@700;800&display=swap" rel="stylesheet">
<style>${css(u, W, H)}
  .wrap { position:absolute; inset:0; padding:${m}; display:flex; flex-direction:column; align-items:center; justify-content:space-between; text-align:center; }
  .logo { width:calc(${u}*36); display:block; }
  .pill { font-size:calc(${u}*2.8); padding:calc(${u}*1) calc(${u}*2.4); white-space:nowrap; }
  .head { font-size:calc(${u}*5.6); line-height:1.1; padding:calc(${u}*1.2) calc(${u}*2.4); margin-top:calc(${u}*1.6); }
  .photo { width:calc(${u}*58); height:calc(${u}*28); transform:rotate(-2deg); margin:calc(${u}*0.5) 0; }
  .pts { width:100%; text-align:left; }
  .pt { margin-top:calc(${u}*1.6); gap:calc(${u}*1.8); }
  .ico { width:calc(${u}*6.4); height:calc(${u}*6.4); }
  .pt p { margin:0; font-size:calc(${u}*3.4); line-height:1.2; font-weight:500; color:#2f2f2f; }
  .pt p b { font-family:'Poppins',sans-serif; font-weight:800; }
  .bottom { display:flex; align-items:center; gap:calc(${u}*3.5); width:100%; }
  .qrbox { width:calc(${u}*27); padding:calc(${u}*1.7); flex:0 0 auto; }
  .bcol { text-align:left; display:flex; flex-direction:column; gap:calc(${u}*1.6); align-items:flex-start; }
  .scan { font-family:'Poppins',sans-serif; font-weight:800; font-size:calc(${u}*3.4); line-height:1.15; color:#c25a17; }
  .phone { font-family:'Poppins',sans-serif; font-weight:800; font-size:calc(${u}*4); padding:calc(${u}*1) calc(${u}*2.4); gap:calc(${u}*1.2); white-space:nowrap; }
  .phone svg { width:calc(${u}*3.6); height:calc(${u}*3.6); }
  .site { font-weight:600; font-size:calc(${u}*3.2); color:#4f8a32; }
  ${NOPHOTO ? `
  .wrap .logo { width:calc(${u}*31); }
  .bottom2 { display:flex; flex-direction:column; align-items:center; gap:calc(${u}*1.8); width:100%; }
  .bottom2 .qrbox { width:calc(${u}*36); padding:calc(${u}*2); }
  .bottom2 .scan { font-size:calc(${u}*3.8); width:calc(${u}*64); text-align:center; }
  .bottom2 .phone { font-size:calc(${u}*5.4); padding:calc(${u}*1.3) calc(${u}*3.2); gap:calc(${u}*1.6); }
  .bottom2 .phone svg { width:calc(${u}*4.8); height:calc(${u}*4.8); }
  .bottom2 .site { font-size:calc(${u}*4.4); }` : ``}
</style></head><body>
  <div class="blob" style="width:calc(${u}*60);height:calc(${u}*60);left:calc(${u}*-30);bottom:calc(${u}*-30);background:#e6f0d9"></div>
  <div class="blob" style="width:calc(${u}*46);height:calc(${u}*46);right:calc(${u}*-22);top:calc(${u}*-18);background:#fbe6d6"></div>
  <div class="ring" style="width:calc(${u}*30);height:calc(${u}*30);right:calc(${u}*-14);top:calc(${u}*52)"></div>
  <div class="wrap z">
    <img class="logo" src="${A}/logo-baby-eveil-empile.png" alt="Baby Éveil">
    <div>
      <span class="pill">Des places sont disponibles</span><br>
      <span class="head pop">Rejoignez les crèches Baby&nbsp;Éveil&nbsp;!</span>
    </div>
    ${NOPHOTO ? `` : `<img class="photo" src="${A}/photo-bebe.jpg" alt="">`}
    <div class="pts">
      <div class="pt"><div class="ico" style="background:#e2702b">${ICON_FAMILLE}</div><p><b>Le 1<sup>er</sup> partenaire des familles</b> du Languedoc</p></div>
      <div class="pt"><div class="ico" style="background:#6fae4e">${ICON_ENTREPRISE}</div><p><b>Le 1<sup>er</sup> partenaire des entreprises</b> pour accueillir les enfants de leurs salariés</p></div>
    </div>
    ${NOPHOTO ? `<div class="bottom2">
      <div class="qrbox"><img src="${A}/qr-code.png" alt="QR code"></div>
      <div class="scan">Scannez pour réserver une place</div>
      <div class="phone">${ICON_PHONE}04 34 35 19 15</div>
      <div class="site">crechebabyeveil.fr</div>
    </div>` : `<div class="bottom">
      <div class="qrbox"><img src="${A}/qr-code.png" alt="QR code"></div>
      <div class="bcol">
        <div class="scan">Scannez pour réserver une place</div>
        <div class="phone">${ICON_PHONE}04 34 35 19 15</div>
        <div class="site">crechebabyeveil.fr</div>
      </div>
    </div>`}
  </div>
</body></html>`;
}

(async () => {
  const only = process.argv.slice(2).find(a => !a.startsWith('--'));
  const OUT = NOPHOTO ? 'sortie-sans-photo' : 'sortie'; const PREV = NOPHOTO ? 'apercus-sans-photo' : 'apercus';
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const b of BANDEROLES) {
    if (only && !b.slug.includes(only)) continue;
    const html = b.type === 'portillon' ? htmlPortillon(b) : (b.w / b.h < 2.2 ? htmlClotureCompact(b) : htmlCloture(b));
    const tmp = path.join(__dirname, OUT, `${b.slug}.html`);
    fs.writeFileSync(tmp, html);
    await page.goto('file://' + tmp, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    const name = `Baby-Eveil_${b.slug}_${b.w}x${b.h}cm${NOPHOTO ? '_sans-photo' : ''}`;
    const pdf = path.join(__dirname, OUT, `${name}.pdf`);
    await page.pdf({ path: pdf, width: `${b.w}cm`, height: `${b.h}cm`, printBackground: true, preferCSSPageSize: true, pageRanges: '1' });
    fs.unlinkSync(tmp);
    // aperçu PNG (≈ 2000 px de large) rendu depuis le PDF
    const dpi = Math.round(2000 / (b.w / 2.54));
    execSync(`pdftoppm -r ${dpi} -png -singlefile "${pdf}" "${path.join(__dirname, PREV, name)}"`);
    console.log('OK', name);
  }
  await browser.close();
})();
