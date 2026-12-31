#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "node:url";
import {
  STYLES,
  WEIGHTS,
  STYLE_DESCRIPTIONS,
  calculateIconCount,
  formatWeight,
  type BaseIconMeta,
  type ParsedBaseIcon,
} from "./schema.js";
import { parseBaseSvg } from "./svgParser.js";
import { validateBaseIcon } from "./validator.js";
import { renderStyledSvg } from "./renderers.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ENGINE_ROOT = path.resolve(__dirname, "..");
const LIB_ROOT = path.resolve(ENGINE_ROOT, "..");
const BASE_DIR = path.join(ENGINE_ROOT, "base");
const DIST_ICONS_DIR = path.join(LIB_ROOT, "dist-icons");
const REACT_PKG_SRC = path.join(LIB_ROOT, "packages", "react", "src");

function loadAllBaseIcons(): ParsedBaseIcon[] {
  const icons: ParsedBaseIcon[] = [];
  const categories = ["filipino", "dev-ai", "ui"];
  for (const cat of categories) {
    const dir = path.join(BASE_DIR, cat);
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
    for (const f of files) {
      const metaPath = path.join(dir, f);
      const svgPath = path.join(dir, f.replace(/\.json$/, ".svg"));
      const meta = JSON.parse(fs.readFileSync(metaPath, "utf8")) as BaseIconMeta;
      const svg = fs.readFileSync(svgPath, "utf8");
      icons.push(parseBaseSvg(svg, meta));
    }
  }
  return icons;
}

function cmdValidate(): boolean {
  const icons = loadAllBaseIcons();
  let errorCount = 0;
  let warnCount = 0;
  for (const ic of icons) {
    const issues = validateBaseIcon(ic);
    for (const iss of issues) {
      if (iss.severity === "error") errorCount++;
      else warnCount++;
      console.log(`[${iss.severity.toUpperCase()}] ${iss.icon} (${iss.rule}): ${iss.message}`);
    }
  }
  console.log(`Validated ${icons.length} base icons: ${errorCount} errors, ${warnCount} warnings.`);
  return errorCount === 0;
}

function cmdBuild(): void {
  const t0 = performance.now();
  const icons = loadAllBaseIcons();
  const valid = cmdValidate();
  if (!valid) {
    console.error("Validation failed. Fix base icon issues before building.");
    process.exit(1);
  }

  const counts = calculateIconCount(icons.length);
  const manifestIcons: Array<{
    name: string;
    category: string;
    tags: string[];
    style: string;
    weight: number;
    path: string;
  }> = [];

  let totalBytes = 0;
  let written = 0;

  // Pre-create directory tree
  for (const style of STYLES) {
    for (const weight of WEIGHTS) {
      const wStr = formatWeight(weight);
      for (const cat of ["filipino", "dev-ai", "ui"]) {
        fs.mkdirSync(path.join(DIST_ICONS_DIR, style, wStr, cat), { recursive: true });
      }
    }
  }

  for (const style of STYLES) {
    for (const weight of WEIGHTS) {
      const wStr = formatWeight(weight);
      for (const ic of icons) {
        const svg = renderStyledSvg(ic, style, weight);
        const relPath = `${style}/${wStr}/${ic.meta.category}/${ic.meta.name}.svg`;
        const outPath = path.join(DIST_ICONS_DIR, relPath);
        fs.writeFileSync(outPath, svg, "utf8");
        totalBytes += Buffer.byteLength(svg, "utf8");
        written++;
        manifestIcons.push({
          name: ic.meta.name,
          category: ic.meta.category,
          tags: ic.meta.tags,
          style,
          weight,
          path: relPath,
        });
      }
    }
  }

  const manifest = {
    library: "Flicki",
    version: "0.3.0",
    counts,
    roadmap: calculateIconCount(2500),
    styles: STYLES.map((s) => ({ name: s, description: STYLE_DESCRIPTIONS[s] })),
    weights: [...WEIGHTS],
    icons: manifestIcons,
  };
  const manifestPath = path.join(DIST_ICONS_DIR, "icons.json");
  const manifestStr = JSON.stringify(manifest);
  fs.writeFileSync(manifestPath, manifestStr, "utf8");

  const elapsedMs = performance.now() - t0;
  const avgBytes = totalBytes / written;
  const est250kSec = ((elapsedMs / written) * 250000) / 1000;
  const est250kMB = (avgBytes * 250000) / (1024 * 1024);

  console.log(`Built ${written.toLocaleString()} SVGs (${counts.formula}) in ${elapsedMs.toFixed(0)} ms.`);
  console.log(`Total SVG size: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB (avg ${avgBytes.toFixed(0)} B/icon), manifest: ${(Buffer.byteLength(manifestStr) / 1024).toFixed(1)} KB.`);
  console.log(`250,000 icon projection: ~${est250kSec.toFixed(1)} s single-threaded (~${(est250kSec / 8).toFixed(1)} s across 8 workers), ~${est250kMB.toFixed(0)} MB raw SVGs (~${(est250kMB * 0.25).toFixed(0)} MB gzipped).`);
}

function cmdCodegen(): void {
  // Copy deterministic runtime style renderer into packages/react/src/generatedStyleEngine.ts
  const schemaSrc = fs.readFileSync(path.join(ENGINE_ROOT, "src", "schema.ts"), "utf8");
  const parserSrc = fs
    .readFileSync(path.join(ENGINE_ROOT, "src", "svgParser.ts"), "utf8")
    .replace(/^import .*?;\n/gm, "");
  const renderSrc = fs
    .readFileSync(path.join(ENGINE_ROOT, "src", "renderers.ts"), "utf8")
    .replace(/^import .*?;\n/gm, "");

  const header = `// AUTO-GENERATED by flicki codegen from /workspace/icon-library/engine — do not edit manually.\n\n`;
  const outPath = path.join(REACT_PKG_SRC, "generatedStyleEngine.ts");
  fs.writeFileSync(outPath, header + schemaSrc + "\n" + parserSrc + "\n" + renderSrc, "utf8");
  console.log(`Codegen wrote ${outPath}`);
}

const cmd = process.argv[2] ?? "build";
if (cmd === "validate") {
  process.exit(cmdValidate() ? 0 : 1);
} else if (cmd === "build") {
  cmdBuild();
} else if (cmd === "codegen") {
  cmdCodegen();
} else {
  console.log("Usage: flicki <validate|build|codegen>");
  process.exit(1);
}
