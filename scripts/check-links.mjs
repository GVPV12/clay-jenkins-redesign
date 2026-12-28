// Usage: node scripts/check-links.mjs https://clay-jenkins-redesign.netlify.app
// Lists every link and button on the page with what it does, and checks each:
// in-page anchors must hit an element, tel: must be +19729381234, external
// pages must answer 2xx/3xx. Also clicks each in-page link and reports where it lands.
import { chromium } from "playwright";

const base = process.argv[2];
if (!base) throw new Error("Pass the site URL");
const browser = await chromium.launch();
const results = [];

for (const [label, viewport, mobile] of [
  ["desktop", { width: 1440, height: 900 }, false],
  ["phone", { width: 390, height: 844 }, true],
]) {
  const ctx = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile });
  await ctx.addInitScript(() => {
    try {
      sessionStorage.setItem("cj-loader-seen", "1");
    } catch {}
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(base, { waitUntil: "networkidle" });

  const links = await page.evaluate(() =>
    Array.from(document.querySelectorAll("a[href]")).map((a, i) => ({
      i,
      text: (a.getAttribute("aria-label") || a.textContent || "").trim().replace(/\s+/g, " ").slice(0, 50),
      href: a.getAttribute("href"),
      visible: !!(a.offsetWidth || a.offsetHeight) && getComputedStyle(a).visibility !== "hidden",
    })),
  );
  for (const l of links) {
    let result = "";
    if (l.href.startsWith("#")) {
      const ok = await page.evaluate((h) => !!document.querySelector(h), l.href);
      result = ok ? `in-page target ${l.href} exists` : `MISSING target ${l.href}`;
      if (ok && l.visible) {
        await page.evaluate((i) => document.querySelectorAll("a[href]")[i].click(), l.i);
        await page.waitForTimeout(1600);
        const top = await page.evaluate((h) => Math.round(document.querySelector(h).getBoundingClientRect().top), l.href);
        result += `, click lands with target at ${top}px from top`;
        await page.evaluate(() => (window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0)));
        await page.waitForTimeout(300);
      }
    } else if (l.href.startsWith("tel:")) {
      result = l.href === "tel:+19729381234" ? "tel link correct (+1 972 938 1234)" : `WRONG tel ${l.href}`;
    } else {
      try {
        const r = await fetch(new URL(l.href, base), { method: "GET", redirect: "follow" });
        result = `${r.status} ${r.ok ? "OK" : "FAIL"}`;
      } catch (e) {
        result = `FAIL ${e.message}`;
      }
    }
    results.push(`[${label}] ${l.visible ? "" : "(hidden at this size) "}"${l.text}" -> ${l.href} : ${result}`);
  }
  const buttons = await page.evaluate(() =>
    Array.from(document.querySelectorAll("button")).map((b) => (b.getAttribute("aria-label") || b.textContent || "").trim().slice(0, 40)),
  );
  results.push(`[${label}] buttons on page: ${JSON.stringify(buttons)}`);
  results.push(`[${label}] console errors: ${errors.length ? errors.join(" | ") : "none"}`);
  await ctx.close();
}

await browser.close();
console.log(results.join("\n"));
