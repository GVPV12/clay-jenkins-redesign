// Simulates Netlify: serves the local production build, injects the same HTML
// comment Netlify adds after <meta charSet>, and reports React errors.
// Run `pnpm build` first. Usage: node scripts/netlify-sim.mjs
import { spawn } from "node:child_process";
import { chromium } from "playwright";

const port = 3214;
const base = `http://localhost:${port}`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], { stdio: "ignore" });
for (let i = 0; i < 60; i++) {
  try {
    if ((await fetch(base)).ok) break;
  } catch {}
  await new Promise((r) => setTimeout(r, 500));
}

const COMMENT = "<!-- This site is hosted on Netlify. (simulated comment, same position as the live site) -->";
const browser = await chromium.launch();
for (const inject of [false, true]) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 160)));
  page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
  await page.route(base + "/", async (route) => {
    const res = await route.fetch();
    let html = await res.text();
    if (inject) html = html.replace(/(<meta charSet="utf-8"\/>)/i, `$1${COMMENT}`);
    await route.fulfill({ response: res, body: html });
  });
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const injected = await page.evaluate(() => document.head.innerHTML.includes("hosted on Netlify"));
  console.log(`${inject ? "WITH" : "WITHOUT"} Netlify comment (present in head: ${injected}): ${errors.length ? errors.join(" | ") : "no console errors"}`);
  await page.close();
}
await browser.close();
server.kill();
