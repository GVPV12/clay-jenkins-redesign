// Usage:
//   node scripts/shots.mjs hero                 -> local `next start` (run `pnpm build` first)
//   node scripts/shots.mjs hero https://site    -> any URL (live checks)
// Writes PNGs to proof/<set>/ and prints console errors.
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const set = process.argv[2] ?? "hero";
let base = process.argv[3];
const outDir = `proof/${set}`;
await mkdir(outDir, { recursive: true });

let server;
if (!base) {
  const port = 3210;
  base = `http://localhost:${port}`;
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], {
    stdio: "ignore",
  });
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(base);
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
}

const sizes = {
  desktop: { width: 1440, height: 900 },
  laptop1280x720: { width: 1280, height: 720 },
  laptop1280x800: { width: 1280, height: 800 },
  laptop1366x768: { width: 1366, height: 768 },
  laptop1536x864: { width: 1536, height: 864 },
  phone: { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  phoneShort: { width: 390, height: 664, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  phoneSmall: { width: 360, height: 800, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};

const browser = await chromium.launch();
const errors = [];

async function open(sizeKey, opts = {}) {
  const { width, height, ...rest } = sizes[sizeKey];
  const ctx = await browser.newContext({
    viewport: { width, height },
    reducedMotion: opts.reduce ? "reduce" : "no-preference",
    ...rest,
  });
  // Skip the loader for screenshots that are not about the loader.
  await ctx.addInitScript(() => {
    try {
      sessionStorage.setItem("cj-loader-seen", "1");
    } catch {}
  });
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && errors.push(`[${sizeKey}] ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`[${sizeKey}] ${e.message}`));
  await page.goto(base, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  return { ctx, page };
}

async function scrollTo(page, y) {
  await page.evaluate((y) => {
    if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
  }, y);
  await page.waitForTimeout(500);
}

async function heroSet(sizeKey, label) {
  const { ctx, page } = await open(sizeKey);
  const h = await page.evaluate(() => document.querySelector("[data-hero]").offsetHeight);
  for (const p of [0, 25, 50, 75, 100]) {
    await scrollTo(page, Math.round((h * p) / 100));
    await page.screenshot({ path: `${outDir}/${label}-hero-${p}.png` });
  }
  await ctx.close();
}

async function firstScreen(sizeKey, label) {
  const { ctx, page } = await open(sizeKey);
  await page.screenshot({ path: `${outDir}/${label}-first.png` });
  await ctx.close();
}

async function fullPage(sizeKey, label, opts) {
  const { ctx, page } = await open(sizeKey, opts);
  // Walk down the page so lazy images and scroll effects settle.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 600) await scrollTo(page, y);
  await scrollTo(page, 0);
  await page.screenshot({ path: `${outDir}/${label}.png`, fullPage: true });
  await ctx.close();
}

async function sections(sizeKey, label) {
  const { ctx, page } = await open(sizeKey);
  const list = [
    ["trust", ".trust"],
    ["practice", "#practice-areas"],
    ["results", "#results"],
    ["team", ".ppl__team"],
    ["lawyers", ".ppl__intro"],
    ["two-lawyers", ".ppl__two"],
    ["since-1948", ".ppl__since"],
    ["no-win", ".nwf"],
    ["contact", "#contact"],
  ];
  for (const [name, sel] of list) {
    const el = await page.$(sel);
    if (!el) continue;
    const y = await el.evaluate((n) => n.getBoundingClientRect().top + window.scrollY);
    await scrollTo(page, Math.max(0, y - 72));
    await el.screenshot({ path: `${outDir}/${label}-${name}.png` });
  }
  await ctx.close();
}

async function heroAt(sizeKey, label, percents) {
  const { ctx, page } = await open(sizeKey);
  const h = await page.evaluate(() => document.querySelector("[data-hero]").offsetHeight);
  for (const p of percents) {
    await scrollTo(page, Math.round((h * p) / 100));
    await page.screenshot({ path: `${outDir}/${label}-hero-${p}.png` });
  }
  await ctx.close();
}

if (set === "laptop") {
  for (const k of ["laptop1280x720", "laptop1280x800", "laptop1366x768", "laptop1536x864"]) {
    await heroAt(k, k.replace("laptop", "laptop-"), [0, 50]);
  }
  await heroAt("desktop", "desktop-1440x900", [0, 50]);
} else if (set === "sections") {
  await sections("desktop", "desktop");
  await sections("phone", "phone");
} else if (set === "hero") {
  await heroSet("desktop", "desktop");
  await heroSet("phone", "phone");
  await firstScreen("phoneShort", "phone-390x664");
  await firstScreen("phoneSmall", "phone-360x800");
} else if (set === "full") {
  await fullPage("desktop", "desktop-1440");
  await fullPage("phone", "phone-390");
  await firstScreen("phoneShort", "phone-390x664");
  await firstScreen("phoneSmall", "phone-360x800");
  await fullPage("phone", "phone-390-reduced-motion", { reduce: true });
}

await browser.close();
server?.kill();
console.log(`Saved to ${outDir}/`);
console.log(errors.length ? `Console errors:\n${errors.join("\n")}` : "No console errors.");
