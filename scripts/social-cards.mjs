import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
// Generate lightweight, crawler-ready cards using Playwright Chromium.
// Run from the project root after updating the gallery screenshots.
const { chromium } = require("playwright");
const fs = require("node:fs");
const blocks = require("../registry/blocks/meta.json");
const components = require("../registry/meta.json");
const templates = require("../registry/templates/meta.json");
const asset = (file, type = "image/jpeg") =>
  "data:" + type + ";base64," + fs.readFileSync(file).toString("base64");
const font = asset("lib/og/fonts/dm-sans-bold.ttf", "font/ttf");
const mono = asset("lib/og/fonts/geist-mono-medium.ttf", "font/ttf");
const cards = [
  [
    "home",
    "Animated React UI",
    "Flick UI",
    components.length + " components  /  " + blocks.length + " blocks",
  ],
  [
    "blocks",
    "React library",
    "Blocks",
    blocks.length + " interactive sections",
    "blocks/hero-island",
  ],
  [
    "illustrations",
    "SVG collection",
    "Illustrations",
    "Animated artwork for React",
  ],
  [
    "templates",
    "Next.js",
    "Templates",
    templates.length + " complete sites",
    "templates/fathom",
  ],
  ["builder", "Theme tools", "Brand builder", "Design your palette"],
  ...components.map((c) => [
    "components/" + c.slug,
    "Component",
    c.title,
    c.category,
  ]),
  ...blocks.map((b) => [
    "blocks/" + b.slug,
    "Block",
    b.title,
    b.group,
    "blocks/" + b.slug,
  ]),
  ...templates.map((t) => [
    "templates/" + t.dir,
    "Template",
    t.title.split(" — ")[0],
    "Next.js  /  Tailwind CSS",
    "templates/" + t.dir + "-1",
  ]),
];
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 630 },
    });
    await page.setContent(`<style>
@font-face{font-family:dm;src:url("${font}")}
@font-face{font-family:mono;src:url("${mono}")}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(circle at 80% 40%,#ccdeff,transparent 57%),#f5f7fd;font:40px dm;color:#10192f;padding:62px 68px}
body:before{position:absolute;inset:0;content:"";background:radial-gradient(#273b691f 1.4px,transparent 1.5px) 0 0/23px 23px;mask-image:linear-gradient(90deg,transparent 30%,black)}
header{display:flex;gap:15px;align-items:center;letter-spacing:-2.5px}
.logo{background:#386bff;width:56px;height:56px;border-radius:16px;display:grid;align-content:center;gap:7px;padding-left:14px}
i{display:block;background:white;width:25px;height:5px;border-radius:5px}i+i{width:18px}i+i+i{width:11px}
main{position:absolute;top:176px;height:298px;display:flex;flex-direction:column;justify-content:center;width:550px}
small,footer{font:24px mono;color:#3257ba}
small{text-transform:uppercase;letter-spacing:2px}
h1{margin:18px 0 0;font:92px/1 dm;letter-spacing:-.064em;text-wrap:balance}
footer{position:absolute;bottom:60px;color:#42506e}
aside{position:absolute;left:675px;top:105px;width:620px;height:424px;display:grid;place-items:center;transform:rotate(-7deg);background:#fff;border:9px solid white;box-shadow:0 42px 68px -20px #0e317655,0 5px 12px #183b641a;border-radius:31px;overflow:hidden}
img{width:100%;height:100%;object-fit:contain}
figure{position:absolute;top:112px;left:725px;margin:0;transform:rotate(-12deg)}
figure .logo{position:absolute;top:60px;width:309px;height:309px;border-radius:85px;gap:36px;padding-left:88px;background:linear-gradient(160deg,#549aff,#1041ed);border:2px solid #ffffffaa;box-shadow:inset 0 2px 2px #ffffff99,0 10px 30px #00278336}
figure i{width:135px;height:28px;border-radius:22px}figure i+i{width:98px}figure i+i+i{width:60px}
</style>
<header><div class="logo"><i></i><i></i><i></i></div>Flick UI</header>
<main><small></small><h1></h1></main><footer></footer><aside><img/></aside><figure></figure>`);
    await page.evaluate(async () => {
      for (let j = 5; j >= 0; j--) {
        const tile = document.querySelector(".logo").cloneNode(true);
        tile.style.transform =
          "translate(" +
          j * 15 +
          "px," +
          j * 17 +
          "px) rotate(" +
          j * 7 +
          "deg)";
        tile.style.opacity = j ? 0.24 : 1;
        document.querySelector("figure").append(tile);
      }
      await document.fonts.ready;
    });
    for (const [id, label, title, caption, preview] of cards) {
      if (
        process.argv.length > 2 &&
        !process.argv.slice(2).some((prefix) => id.startsWith(prefix))
      )
        continue;
      const data = preview ? asset("public/" + preview + ".jpg") : null;
      await page.evaluate(
        async ({ title, label, caption, data }) => {
          const el = (q) => document.querySelector(q);
          el("small").textContent = label;
          el("footer").textContent = caption;
          const h = el("h1");
          h.textContent = title;
          let size = title === "Flick UI" ? 142 : 96;
          do {
            h.style.fontSize = size-- + "px";
          } while ((h.offsetHeight > 256 || h.scrollWidth > 550) && size > 40);
          el("aside").hidden = !data;
          el("aside").style.display = data ? "grid" : "none";
          el("figure").hidden = !!data;
          if (data) {
            el("img").src = data;
            await el("img").decode();
          }
          await document.fonts.ready;
        },
        { title, label, caption, data },
      );
      await page.screenshot({
        path: "public/social/v1/" + id + ".jpg",
        quality: 86,
      });
    }
  } finally {
    await browser.close();
  }
})();
