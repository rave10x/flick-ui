import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
// Run with a local dev server and Playwright Chromium on NODE_PATH.
const { chromium } = require("playwright");
const blocks = require("../registry/blocks/meta.json");
const queue =
  process.argv.length > 2 ? process.argv.slice(2) : blocks.map((b) => b.slug);

async function capture(browser) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  page.setDefaultTimeout(15000);
  await page.route(/^https?:\/\/(?!localhost:3000)/, (r) => r.abort());
  page.on("pageerror", (e) =>
    console.error(page.url(), e.message.slice(0, 100)),
  );
  while (queue.length) {
    const id = queue.shift();
    try {
      await page.goto("http://localhost:3000/blocks/" + id, {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      const stage = page.locator(".preview-stage").first();
      await stage.waitFor();
      await page.getByRole("tab", { name: "Code", exact: true }).waitFor();
      const progress =
        {
          "scroll-collage": 0.92,
          "path-journey": 0.5,
          "scroll-3d-tour": 0.31,
          "scroll-story": 0.42,
          "journey-path": 0.28,
        }[id] || 0;
      await stage.evaluate(
        (el, progress) =>
          window.scrollBy(
            0,
            el.getBoundingClientRect().top -
              80 +
              Math.max(0, el.clientHeight - innerHeight) * progress,
          ),
        progress,
      );
      await page.waitForTimeout(id === "scroll-3d-tour" ? 5200 : 2400);
      const box = await stage.boundingBox();
      const height = Math.min(box.height, 820);
      await page.screenshot({
        path: "public/blocks/" + id + ".jpg",
        quality: 85,
        clip: { x: box.x, y: Math.max(80, box.y), width: box.width, height },
      });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(260);
      const stats = await stage.evaluate((el) => [
        document.documentElement.scrollWidth,
        el.clientWidth,
        el.scrollWidth,
        Array.from(el.querySelectorAll("img")).filter(
          (i) => i.complete && !i.naturalWidth,
        ).length,
      ]);
      if (stats[0] > 390 || stats[2] > stats[1] + 5 || stats[3])
        console.warn(id, stats);
      console.log("ok", id);
      await page.setViewportSize({ width: 1440, height: 900 });
    } catch (e) {
      console.error(id, e.message.slice(0, 150));
      process.exitCode = 1;
    }
  }
  await page.close();
}
(async () => {
  const browser = await chromium.launch();
  try {
    await Promise.all([capture(browser), capture(browser)]);
  } finally {
    await browser.close();
  }
})();
