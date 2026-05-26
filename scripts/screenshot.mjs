import { mkdir, watch as fsWatch } from "node:fs/promises";
import { resolve } from "node:path";
import puppeteer from "puppeteer";

const URL = process.env.SHOOT_URL ?? "http://localhost:3000";
const OUT_DIR = resolve(process.cwd(), "screenshots");
const WATCH = process.argv.includes("--watch");

const VIEWPORTS = [
  { name: "mobile", width: 375, height: 812, deviceScaleFactor: 2 },
  { name: "tablet", width: 768, height: 1024, deviceScaleFactor: 2 },
  { name: "desktop", width: 1440, height: 900, deviceScaleFactor: 1 },
];

async function shoot(browser) {
  await mkdir(OUT_DIR, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");

  for (const vp of VIEWPORTS) {
    const page = await browser.newPage();
    await page.setViewport({
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: vp.deviceScaleFactor,
    });
    try {
      await page.goto(URL, { waitUntil: "networkidle0", timeout: 30_000 });
      const file = resolve(OUT_DIR, `${vp.name}-${stamp}.png`);
      const latest = resolve(OUT_DIR, `${vp.name}-latest.png`);
      await page.screenshot({ path: file, fullPage: true });
      await page.screenshot({ path: latest, fullPage: true });
      console.log(`✓ ${vp.name.padEnd(7)} ${file}`);
    } catch (err) {
      console.error(`✗ ${vp.name}: ${err.message}`);
    } finally {
      await page.close();
    }
  }
}

async function main() {
  const browser = await puppeteer.launch({ headless: "new" });
  await shoot(browser);

  if (WATCH) {
    console.log("\nWatching app/ and components/ for changes…");
    const watchPaths = ["app", "components"].map((p) => resolve(process.cwd(), p));
    const ac = new AbortController();
    let timer = null;

    const onChange = () => {
      clearTimeout(timer);
      timer = setTimeout(async () => {
        console.log("\nChange detected — re-shooting…");
        await shoot(browser).catch((e) => console.error(e));
      }, 800);
    };

    process.on("SIGINT", () => {
      ac.abort();
      browser.close().finally(() => process.exit(0));
    });

    await Promise.all(
      watchPaths.map(async (p) => {
        try {
          const w = fsWatch(p, { recursive: true, signal: ac.signal });
          for await (const _ of w) onChange();
        } catch (err) {
          if (err.name !== "AbortError") throw err;
        }
      })
    );
  } else {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
