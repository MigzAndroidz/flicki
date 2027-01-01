import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");
const manifestSrc = path.join(repoRoot, "dist-icons", "icons.json");
const outDir = path.resolve(__dirname, "../src/generated");
const outPath = path.join(outDir, "icons-manifest.json");

if (!fs.existsSync(manifestSrc)) {
  console.log("[wigglecon-web] dist-icons/icons.json not found, running engine build...");
  execSync("npm run build:engine && npm run build:icons", { cwd: repoRoot, stdio: "inherit" });
}

const raw = JSON.parse(fs.readFileSync(manifestSrc, "utf8"));
const seen = new Map();
for (const entry of raw.icons || []) {
  if (!seen.has(entry.name)) {
    seen.set(entry.name, {
      name: entry.name,
      label: entry.label || entry.name,
      category: entry.category,
      tags: entry.tags || [],
      sound: entry.sound || "flick",
      defaultWeight: 1.75,
    });
  }
}

const styles = (raw.styles || []).map((s) => (typeof s === "string" ? s : s.name));
const weights = raw.weights || [1, 1.2, 1.4, 1.6, 1.75, 2, 2.25, 2.5, 2.75, 3];
const uniqueIcons = Array.from(seen.values());

const compact = {
  version: raw.version || "0.4.0",
  baseCount: raw.counts?.baseCount || uniqueIcons.length,
  styleCount: raw.counts?.styleCount || styles.length,
  weightCount: raw.counts?.weightCount || weights.length,
  totalIcons: raw.counts?.total || uniqueIcons.length * styles.length * weights.length,
  styles,
  weights,
  icons: uniqueIcons,
};

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(compact, null, 2) + "\n", "utf8");
console.log(`[wigglecon-web] Synced ${compact.baseCount} base icons (${compact.totalIcons} total variants) from engine icons.json`);
