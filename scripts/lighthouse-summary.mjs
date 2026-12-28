// Reads a Lighthouse JSON report and prints the three numbers DONE-REPORT needs.
// Usage: node scripts/lighthouse-summary.mjs proof/lighthouse-mobile.json
import { readFile } from "node:fs/promises";

const r = JSON.parse(await readFile(process.argv[2], "utf8"));
const lcp = r.audits["largest-contentful-paint"].numericValue / 1000;
const cls = r.audits["cumulative-layout-shift"].numericValue;
const a11y = Math.round(r.categories.accessibility.score * 100);
const perf = Math.round(r.categories.performance.score * 100);
const failed = Object.values(r.audits)
  .filter((a) => r.categories.accessibility.auditRefs.some((ref) => ref.id === a.id) && a.score === 0)
  .map((a) => `${a.id}: ${a.title}`);

console.log(`Form factor: ${r.configSettings.formFactor}, URL: ${r.finalDisplayedUrl}`);
console.log(`Mobile LCP: ${lcp.toFixed(2)}s  ${lcp < 2.5 ? "PASS" : "FAIL"} (target under 2.5s)`);
console.log(`CLS: ${cls.toFixed(3)}  ${cls < 0.05 ? "PASS" : "FAIL"} (target under 0.05)`);
console.log(`Accessibility: ${a11y}  ${a11y >= 95 ? "PASS" : "FAIL"} (target 95+)`);
console.log(`Performance score (for reference): ${perf}`);
console.log(failed.length ? `Accessibility audits failing:\n  ${failed.join("\n  ")}` : "No failing accessibility audits.");
