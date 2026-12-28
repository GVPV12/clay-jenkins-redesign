// Compares the HTML that `next start` serves locally with what the live site
// serves, after removing build hashes. Run `pnpm build` first.
// Usage: node scripts/html-diff.mjs https://clay-jenkins-redesign.netlify.app
import { spawn } from "node:child_process";
import { writeFile } from "node:fs/promises";

const live = process.argv[2];
const port = 3212;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], { stdio: "ignore" });
let local = "";
for (let i = 0; i < 60; i++) {
  try {
    local = await (await fetch(`http://localhost:${port}/`)).text();
    break;
  } catch {
    await new Promise((r) => setTimeout(r, 500));
  }
}
server.kill();
const remote = await (await fetch(live, { cache: "no-store" })).text();

const norm = (h) =>
  h
    .replace(/<script\b[\s\S]*?<\/script>/g, "<script/>") // RSC payload and chunks differ per build
    .replace(/\/_next\/static\/[^"' )]+/g, "/_next/static/X")
    .replace(/[A-Za-z0-9_-]{6}_(variable|className)/g, "H_$1")
    .replace(/(media|chunks)\/[^"' )]+/g, "$1/X")
    .split(/(?=<)/);

const a = norm(local);
const b = norm(remote);
await writeFile("proof/html-local.txt", a.join("\n"));
await writeFile("proof/html-live.txt", b.join("\n"));
const out = [];
for (let i = 0, j = 0; (i < a.length || j < b.length) && out.length < 25; i++, j++) {
  if (a[i] !== b[j]) out.push(`#${i}\n  local: ${(a[i] ?? "").slice(0, 220)}\n  live : ${(b[j] ?? "").slice(0, 220)}`);
}
console.log(`local pieces ${a.length}, live pieces ${b.length}`);
console.log(out.length ? out.join("\n") : "Identical after removing build hashes.");
