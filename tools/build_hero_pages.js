// Builds hero/<id>.html (one shareable page per role) and the link-preview images in hero/og/.
// Run after changing names, traits, odds or art:  node tools/build_hero_pages.js
// Needs Playwright with Chromium, and internet access for the Google Fonts.
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
global.window = {};
require("../data/heroes.js");
const ROOT = path.join(__dirname, ".."), SITE = "https://yvain13.github.io/ai_dungeon/";
const FONTS = '<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&family=Pixelify+Sans:wght@500;600;700&display=swap" rel="stylesheet">';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const img = (f) => "data:image/webp;base64," + fs.readFileSync(path.join(ROOT, "assets/heroes", f)).toString("base64");

const page = (h) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The ${esc(h.name)} · ServiceNow AI Dungeon</title>
  <meta name="description" content="${esc(h.trait)} Which dungeon hero are you?">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${SITE}hero/${h.id}.html">
  <meta property="og:title" content="I'm the ${esc(h.name)}. Which ServiceNow hero are you?">
  <meta property="og:description" content="${esc(h.trait)} Take the 1-minute quiz and get your card.">
  <meta property="og:image" content="${SITE}hero/og/${h.id}.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  ${FONTS}
  <link rel="stylesheet" href="../css/game.css">
</head>
<body>
  <main class="hero-page">
    <img src="../assets/heroes/${h.id}.webp" alt="Portrait of the ${esc(h.name)}" width="960" height="1280">
    <div>
      <p class="tag">${esc(h.job)}</p>
      <h1>The ${esc(h.name)}</h1>
      <p>${esc(h.trait)}</p>
      <p><b>Special move:</b> ${esc(h.move)}</p>
      <p>Only ${window.HERO_ODDS[h.id]}% of quiz paths lead here.</p>
      <p class="hq-actions"><a class="btn" href="../#hero-quiz">Which hero are you?</a> <a class="btn soft" href="../">Enter the dungeon</a></p>
    </div>
  </main>
</body>
</html>
`;
const og = (inner) => `<!DOCTYPE html><meta charset="utf-8">${FONTS}<style>
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#9A6431;padding:24px;font-family:Nunito;color:#3B2414}
.f{height:100%;border:8px solid #3B2414;background:#FFF4DA;display:flex;overflow:hidden}
.a{width:460px;border-right:8px solid #3B2414;background-size:cover;background-position:50% 22%}
.t{flex:1;padding:44px;display:flex;flex-direction:column;justify-content:center;gap:20px}
h1{font:800 80px/1 Nunito}p{font-size:34px;font-weight:700;line-height:1.3}.c{font:600 40px "Pixelify Sans"}
.g{flex:1;min-height:0;grid-template-rows:1fr 1fr;display:grid;grid-template-columns:repeat(6,1fr)}.g img{width:100%;height:100%;object-fit:cover;object-position:50% 18%;display:block;min-height:0}
</style><div class="f">${inner}</div>`;

(async () => {
  fs.mkdirSync(path.join(ROOT, "hero/og"), { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const shot = async (html, name) => {
    await p.setContent(html, { waitUntil: "networkidle" });
    await p.evaluate(() => document.fonts.ready);
    if (!(await p.evaluate(() => document.fonts.check("600 40px 'Pixelify Sans'")))) throw new Error("Fonts did not load");
    await p.screenshot({ path: path.join(ROOT, "hero/og", name), type: "jpeg", quality: 86 });
  };
  for (const h of window.HEROES) {
    fs.writeFileSync(path.join(ROOT, "hero", h.id + ".html"), page(h));
    await shot(og(`<div class="a" style="background-image:url(${img(h.id + ".webp")})"></div><div class="t"><h1 style="color:${h.color}">The ${esc(h.name)}</h1><p>${esc(h.trait)}</p><div class="c">Which ServiceNow hero are you?</div></div>`), h.id + ".jpg");
  }
  await shot(og(`<div style="flex:1;display:flex;flex-direction:column"><div class="g">${window.HEROES.map((h) => `<img src="${img(h.id + ".webp")}">`).join("")}</div><div style="padding:24px;text-align:center"><div class="c" style="font-size:64px">Which ServiceNow hero are you?</div></div></div>`), "all.jpg");
  await b.close();
  console.log("Built " + window.HEROES.length + " hero pages and previews.");
})();
