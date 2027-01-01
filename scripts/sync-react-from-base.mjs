import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(__dirname, "..");
const BASE_DIR = path.join(REPO, "engine", "base");
const REACT_SRC = path.join(REPO, "packages", "react", "src");
const ICONS_DIR = path.join(REACT_SRC, "icons");
const CATEGORIES = ["filipino", "dev-ai", "ui", "weather-nature", "commerce-finance", "education", "health"];

const SOUND_DESC = {
  bell: "Metallic harmonic ding",
  honk: "Short warm jeepney two tone horn",
  buzz: "Soft insect flutter buzz",
  whoosh: "Airy launch whoosh sweep",
  thump: "Gentle double heartbeat thump",
  keyclick: "Crisp mechanical key click",
  rain: "Soft filtered rain and wind hiss",
  coin: "Bright metallic peso coin clink",
  chime: "Two note ascending success chime",
  crumple: "Short paper crumple noise burst",
  shutter: "Dual click camera shutter",
  lock: "Crisp metallic latch click",
  swoosh: "Light mail and send swoosh",
  pop: "Soft tactile bubble pop",
  sparkle: "Shimmering high AI arpeggio",
  water: "Gentle water droplet bloop",
  wood: "Warm bamboo marimba knock",
  zip: "Quick slider and toggle zip",
  ping: "Clean network sonar ping",
  tick: "Precise clock escapement tick",
  snap: "Crisp bookmark and pin snap",
  drum: "Soft fiesta percussive tap",
  chirp: "Gentle bird and nature chirp",
  flick: "Subtle spring flick tap",
};

function parseAttrs(attrStr) {
  const attrs = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)="([^"]*)"/g;
  let m;
  while ((m = re.exec(attrStr)) !== null) {
    const k = m[1];
    const v = m[2];
    const num = Number(v);
    attrs[k] = v !== "" && !Number.isNaN(num) && !k.includes("d") ? num : v;
  }
  return attrs;
}

function parseSvgParts(svg) {
  const parts = [];
  const gRe = /<g\s+data-part="([^"]+)"[^>]*>([\s\S]*?)<\/g>/g;
  let gm;
  while ((gm = gRe.exec(svg)) !== null) {
    const part = gm[1];
    const inner = gm[2];
    const stroke = [];
    const elRe = /<(path|rect|circle|ellipse)\s+([^>]*?)\/>/g;
    let em;
    while ((em = elRe.exec(inner)) !== null) {
      stroke.push([em[1], parseAttrs(em[2])]);
    }
    parts.push({ part, stroke, fill: [] });
  }
  return parts;
}

const defs = [];
const soundRows = [];

for (const cat of CATEGORIES) {
  const dir = path.join(BASE_DIR, cat);
  if (!fs.existsSync(dir)) continue;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
  for (const f of files) {
    const meta = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    const svg = fs.readFileSync(path.join(dir, f.replace(/\.json$/, ".svg")), "utf8");
    const parts = parseSvgParts(svg);
    const primaryPart = parts[0]?.part || "main";
    const accentPart = parts[1]?.part;
    const mLower = (meta.motion || "").toLowerCase();
    let primaryKind = "scalePulse";
    let primaryAmount = 1.12;
    if (mLower.includes("heartbeat") || mLower.includes("pulse") || mLower.includes("thump")) { primaryKind = "heartbeat"; primaryAmount = 1.16; }
    else if (mLower.includes("spin") || mLower.includes("orbit") || mLower.includes("swirl")) { primaryKind = "spin"; primaryAmount = 360; }
    else if (mLower.includes("swing") || mLower.includes("sway") || mLower.includes("ring") || mLower.includes("pendulum") || mLower.includes("rock")) { primaryKind = "pendulum"; primaryAmount = 10; }
    else if (mLower.includes("shake") || mLower.includes("tilt") || mLower.includes("wobble") || mLower.includes("nod")) { primaryKind = "tilt"; primaryAmount = 10; }
    else if (mLower.includes("slide") || mLower.includes("glide") || mLower.includes("roll") || mLower.includes("drive")) { primaryKind = "translateX"; primaryAmount = 2.2; }
    else if (mLower.includes("launch") || mLower.includes("soar") || mLower.includes("fly")) { primaryKind = "launch"; primaryAmount = 2.2; }
    else if (mLower.includes("blink") || mLower.includes("flicker") || mLower.includes("glow") || mLower.includes("flash")) { primaryKind = "flicker"; primaryAmount = 1; }
    const motions = [
      {
        part: primaryPart,
        kind: primaryKind,
        amount: primaryAmount,
        duration: 380,
        spring: { stiffness: 360, damping: 16 },
      },
    ];
    if (accentPart) {
      motions.push({
        part: accentPart,
        kind: "translateY",
        amount: -1.4,
        duration: 340,
        delay: 30,
        spring: { stiffness: 380, damping: 15 },
      });
    }
    const preset = meta.sound || "flick";
    defs.push({
      category: meta.category,
      name: meta.name,
      pascal: meta.pascal,
      label: meta.label,
      tags: meta.tags || [],
      motionDesc: meta.motion,
      sound: {
        preset,
        family: meta.category,
      },
      motions,
      parts,
    });
    soundRows.push({ name: meta.name, category: meta.category, preset, desc: SOUND_DESC[preset] || "Subtle spring flick" });
  }
}

// Write packages/react/src/iconData.ts
const iconDataTs = `import type { PartMotionSpec } from "./spring";
import type { SoundSpec } from "./sound";
import type { CategoryName } from "./generatedStyleEngine";

export type SvgElSpec = [string, Record<string, string | number>];
export interface PartSpec {
  part: string;
  stroke: SvgElSpec[];
  fill: SvgElSpec[];
}
export interface IconDefinition {
  category: CategoryName;
  name: string;
  pascal: string;
  label: string;
  tags?: string[];
  motionDesc: string;
  sound: SoundSpec;
  motions: PartMotionSpec[];
  parts: PartSpec[];
}

export const ICON_DEFINITIONS: IconDefinition[] = ${JSON.stringify(defs, null, 2)};

export const ICON_BY_NAME: Record<string, IconDefinition> = Object.fromEntries(
  ICON_DEFINITIONS.map((d) => [d.name, d])
);
`;

fs.writeFileSync(path.join(REACT_SRC, "iconData.ts"), iconDataTs, "utf8");

// Write individual tree-shakeable icon files in packages/react/src/icons/
fs.mkdirSync(ICONS_DIR, { recursive: true });
for (const d of defs) {
  const content = `import { createWiggleconIcon } from "../createIcon";
import { ICON_BY_NAME } from "../iconData";

export const ${d.pascal} = /*#__PURE__*/ createWiggleconIcon(ICON_BY_NAME["${d.name}"]);
`;
  fs.writeFileSync(path.join(ICONS_DIR, `${d.pascal}.ts`), content, "utf8");
}

// Write packages/react/src/index.ts
const exportsList = defs.map((d) => `export { ${d.pascal} } from "./icons/${d.pascal}";`).join("\n");
const indexTs = `export { STYLES, WEIGHTS, CATEGORIES, SOUND_PRESETS, STYLE_DESCRIPTIONS, calculateIconCount, renderStyledSvg } from "./generatedStyleEngine";
export type { StyleName, WeightValue, CategoryName, SoundPreset } from "./generatedStyleEngine";
export type { WiggleconStyle, WiggleconWeight } from "./createIcon";
export { LIBRARY_CONFIG } from "./config";
export { unlockAudio, playIconSound, playSoundPreset, SOUND_DESCRIPTIONS } from "./sound";
export type { SoundFamily, SoundSpec } from "./sound";
export { createWiggleconIcon, toParsedBase } from "./createIcon";
export type { WiggleconIconProps } from "./createIcon";
export { ICON_DEFINITIONS, ICON_BY_NAME } from "./iconData";
export type { IconDefinition } from "./iconData";
${exportsList}
`;
fs.writeFileSync(path.join(REACT_SRC, "index.ts"), indexTs, "utf8");

// Write /workspace/wigglecon-screenshots/sound-map.md
const mdLines = [
  "# Wigglecon Per-Icon Sound Map",
  "",
  `Total icons mapped: **${soundRows.length}** across **${Object.keys(SOUND_DESC).length}** procedural Web Audio recipes (zero dependencies, under 350ms, gentle volume, off by default).`,
  "",
  "| Icon | Category | Sound Preset | Character |",
  "| :--- | :--- | :--- | :--- |",
  ...soundRows.map((r) => `| \`${r.name}\` | ${r.category} | \`${r.preset}\` | ${r.desc} |`),
  "",
];
fs.writeFileSync("/workspace/wigglecon-screenshots/sound-map.md", mdLines.join("\n"), "utf8");
console.log(`Synced ${defs.length} React icons and wrote /workspace/wigglecon-screenshots/sound-map.md!`);
