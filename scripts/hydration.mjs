// Runs `next dev` (readable React errors), loads the page at both sizes, and
// prints every console error in full. Usage: node scripts/hydration.mjs
import { spawn } from "node:child_process";
import { chromium } from "playwright";

const port = 3211;
const base = `http://localhost:${port}`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "-p", String(port)], { stdio: "ignore" });
for (let i = 0; i < 120; i++) {
  try {
    if ((await fetch(base)).ok) break;
  } catch {}
  await new Promise((r) => setTimeout(r, 500));
}
const browser = await chromium.launch();
for (const [label, viewport, mobile] of [
  ["desktop", { width: 1440, height: 900 }, false],
  ["phone", { width: 390, height: 844 }, true],
]) {
  for (const seen of [false, true]) {
    const ctx = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile });
    if (seen) await ctx.addInitScript(() => sessionStorage.setItem("cj-loader-seen", "1"));
    const page = await ctx.newPage();
    const out = [];
    page.on("console", (m) => m.type() === "error" && out.push(m.text().slice(0, 1500)));
    page.on("pageerror", (e) => out.push(e.message.slice(0, 1500)));
    await page.goto(base, { waitUntil: "networkidle" });
    await page.waitForTimeout(1500);
    console.log(`\n=== ${label}, loader ${seen ? "already seen" : "first visit"}: ${out.length} error(s)`);
    out.forEach((e) => console.log("---\n" + e));
    await ctx.close();
  }
}
await browser.close();
server.kill();
