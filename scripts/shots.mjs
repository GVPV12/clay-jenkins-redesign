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
    ["testimonials", "#testimonials"],
    ["contact", "#contact"],
  ];
  for (const [name, sel] of list) {
    const el = await page.$(sel);
    if (!el) continue;
    const y = await el.evaluate((n) => n.getBoundingClientRect().top + window.scrollY);
    await scrollTo(page, Math.max(0, y - 72));
    await page.waitForTimeout(1200); // let a shader mount and draw
    const canvases = await page.evaluate(() => document.querySelectorAll(".fx-layer canvas").length);
    if (canvases > 1) errors.push(`[${label} ${name}] ${canvases} shader canvases at once`);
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

// Loader: a fresh session (no "seen" flag), captured during and after the 1.5s cap.
async function loaderSet(sizeKey, label) {
  const { width, height, ...rest } = sizes[sizeKey];
  const ctx = await browser.newContext({ viewport: { width, height }, ...rest });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(`[loader ${sizeKey}] ${e.message}`));
  const t0 = Date.now();
  await page.goto(base, { waitUntil: "commit" });
  for (const ms of [250, 900, 1700]) {
    await page.waitForTimeout(Math.max(0, ms - (Date.now() - t0)));
    const state = await page.evaluate(() => {
      const el = document.querySelector(".loader");
      if (!el) return "removed";
      const cs = getComputedStyle(el);
      return `opacity ${cs.opacity}, visibility ${cs.visibility}, text "${el.textContent?.trim()}"`;
    });
    console.log(`[loader ${label}] ${ms}ms: ${state}`);
    await page.screenshot({ path: `${outDir}/${label}-loader-${ms}ms.png` });
  }
  await ctx.close();
}

// Menu: open, check a11y behaviour, screenshot, Escape, check focus return.
async function menuSet(sizeKey, label) {
  const { ctx, page } = await open(sizeKey);
  const btn = page.locator(".menu-btn");
  await btn.click();
  await page.waitForTimeout(1300);
  const opened = await page.evaluate(() => ({
    expanded: document.querySelector(".menu-btn")?.getAttribute("aria-expanded"),
    scrollLocked: document.documentElement.style.overflow,
    focus: document.activeElement?.textContent?.trim().slice(0, 30),
  }));
  console.log(`[menu ${label}] open:`, JSON.stringify(opened));
  await page.screenshot({ path: `${outDir}/${label}-menu-open.png` });
  // Tab past the end must wrap inside the menu.
  for (let i = 0; i < 9; i++) await page.keyboard.press("Tab");
  const trapped = await page.evaluate(() => {
    const a = document.activeElement;
    return !!(a && (a.closest("#staggered-menu-panel") || a.classList.contains("menu-btn")));
  });
  console.log(`[menu ${label}] focus stays inside after 9 Tabs: ${trapped}`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(600);
  const closed = await page.evaluate(() => ({
    expanded: document.querySelector(".menu-btn")?.getAttribute("aria-expanded"),
    scrollLocked: document.documentElement.style.overflow,
    focusOnButton: document.activeElement?.classList.contains("menu-btn"),
  }));
  console.log(`[menu ${label}] after Escape:`, JSON.stringify(closed));
  // A link must close the menu and reach its section.
  await btn.click();
  await page.waitForTimeout(1300);
  await page.locator("#staggered-menu-panel a", { hasText: "Results" }).click();
  await page.waitForTimeout(1800);
  const jumped = await page.evaluate(() => ({
    expanded: document.querySelector(".menu-btn")?.getAttribute("aria-expanded"),
    resultsTop: Math.round(document.querySelector("#results").getBoundingClientRect().top),
  }));
  console.log(`[menu ${label}] after clicking Results:`, JSON.stringify(jumped));
  await ctx.close();
}

// Halo check: hold the loader on screen, report WebGL support, screenshot.
async function haloSet(sizeKey, label) {
  const { width, height, ...rest } = sizes[sizeKey];
  const ctx = await browser.newContext({ viewport: { width, height }, ...rest });
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && errors.push(`[halo ${sizeKey}] ${m.text()}`));
  await page.goto(`${base}/?hold-loader`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  const info = await page.evaluate(() => ({
    webgl2: !!document.createElement("canvas").getContext("webgl2"),
    canvases: document.querySelectorAll(".loader canvas").length,
  }));
  console.log(`[halo ${label}]`, JSON.stringify(info));
  await page.locator(".loader__mark").screenshot({ path: `${outDir}/${label}-halo.png` });
  await ctx.close();
}

// Carousel: arrow keys move it, aria-live text changes, height stays reserved.
async function carouselSet(sizeKey, label) {
  const { ctx, page } = await open(sizeKey);
  const read = () =>
    page.evaluate(() => ({
      name: document.querySelector(".rc__live .rc__name")?.textContent,
      panelH: Math.round(document.querySelector(".rc__panel").getBoundingClientRect().height),
      active: document.querySelector(".rc__btn[data-active]")?.textContent,
    }));
  await page.locator(".rc__btn[data-active]").focus();
  const a = await read();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(700);
  const b = await read();
  await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(700);
  const c = await read();
  console.log(`[carousel ${label}] start ${JSON.stringify(a)}`);
  console.log(`[carousel ${label}] after ArrowRight ${JSON.stringify(b)}`);
  console.log(`[carousel ${label}] after ArrowLeft ${JSON.stringify(c)}`);
  await page.locator(".rc__arrow--next").click();
  await page.waitForTimeout(700);
  console.log(`[carousel ${label}] after next arrow ${JSON.stringify(await read())}`);
  await page.locator(".rc__arrow--prev").click();
  await page.waitForTimeout(700);
  console.log(`[carousel ${label}] after prev arrow ${JSON.stringify(await read())}`);
  const box = await page.locator(".rc__panel").boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 - 160, box.y + box.height / 2, { steps: 8 });
  await page.mouse.up();
  await page.waitForTimeout(700);
  console.log(`[carousel ${label}] after dragging left ${JSON.stringify(await read())}`);
  await page.locator("#testimonials").screenshot({ path: `${outDir}/${label}-testimonials.png` });
  await ctx.close();
}

// Form: error state, success state, and the phone call bar's show/hide.
async function formSet(sizeKey, label) {
  const { ctx, page } = await open(sizeKey);
  const bar = () => page.evaluate(() => document.querySelector(".callbar")?.hasAttribute("data-show"));
  const barTop = await bar();
  const h = await page.evaluate(() => document.querySelector("[data-hero]").offsetHeight);
  await scrollTo(page, h + 400);
  const barMid = await bar();
  const form = page.locator("#contact form");
  await form.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const barForm = await bar();
  console.log(`[form ${label}] call bar shown: top ${barTop}, after hero ${barMid}, at form ${barForm}`);
  await page.screenshot({ path: `${outDir}/${label}-viewport-at-form.png` }); // real viewport, no stitching
  await page.locator(".cf__send").click();
  await page.waitForTimeout(300);
  const errs = await page.locator(".cf__err").allTextContents();
  console.log(`[form ${label}] errors: ${JSON.stringify(errs)}`);
  await page.locator(".ct__grid").screenshot({ path: `${outDir}/${label}-form-error.png` });
  await page.fill("#f-name", "Test Person");
  await page.fill("#f-email", "test@example.com");
  await page.fill("#f-phone", "(972) 555-0100");
  await page.locator(".cf__send").click();
  await page.waitForTimeout(1100);
  const done = await page.locator(".cf__done").textContent().catch(() => null);
  console.log(`[form ${label}] success: ${JSON.stringify(done)}`);
  await page.locator("#contact").screenshot({ path: `${outDir}/${label}-contact-success.png` });
  await ctx.close();
}

// TrueFocus: mid-cycle, then after two cycles both phrases must be sharp.
async function effectsSet(sizeKey, label) {
  const { ctx, page } = await open(sizeKey);
  const el = page.locator(".nwf");
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  await el.screenshot({ path: `${outDir}/${label}-truefocus-cycling.png` });
  await page.waitForTimeout(7000);
  const filters = await page.evaluate(() =>
    Array.from(document.querySelectorAll(".nwf__title > span > span:not([aria-hidden])")).map(
      (s) => `${s.textContent}: ${getComputedStyle(s).filter}`,
    ),
  );
  const frame = await page.locator(".nwf__title [aria-hidden=true]").count();
  console.log(`[truefocus ${label}] after 8s: ${JSON.stringify(filters)}, frame elements: ${frame}`);
  await el.screenshot({ path: `${outDir}/${label}-truefocus-done.png` });
  await ctx.close();
}

if (set === "effects") {
  await effectsSet("phone", "phone");
  await effectsSet("desktop", "desktop");
} else if (set === "form") {
  await formSet("phone", "phone");
  await formSet("desktop", "desktop");
} else if (set === "carousel") {
  await carouselSet("phone", "phone");
  await carouselSet("desktop", "desktop");
} else if (set === "loader") {
  await loaderSet("phone", "phone");
  await loaderSet("desktop", "desktop");
  await haloSet("phone", "phone");
  await haloSet("desktop", "desktop");
} else if (set === "menu") {
  await menuSet("phone", "phone");
  await menuSet("desktop", "desktop");
} else if (set === "laptop") {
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
