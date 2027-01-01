export const STYLES = [
  "outline",
  "solid",
  "duotone",
  "kulay",
  "glass",
  "clay",
  "pixel",
  "sticker",
  "sketch",
  "neon",
  "ios",
] as const;

export type StyleName = (typeof STYLES)[number];

export const CATEGORIES = [
  "filipino",
  "dev-ai",
  "ui",
  "weather-nature",
  "commerce-finance",
  "education",
  "health",
] as const;

export type CategoryName = (typeof CATEGORIES)[number];

export const SOUND_PRESETS = [
  "bell",
  "honk",
  "buzz",
  "whoosh",
  "thump",
  "keyclick",
  "rain",
  "coin",
  "chime",
  "crumple",
  "shutter",
  "lock",
  "swoosh",
  "pop",
  "sparkle",
  "water",
  "wood",
  "zip",
  "ping",
  "tick",
  "snap",
  "drum",
  "chirp",
  "flick",
] as const;

export type SoundPreset = (typeof SOUND_PRESETS)[number];

export const WEIGHTS = [
  1.0, 1.2, 1.4, 1.6, 1.75, 2.0, 2.25, 2.5, 2.75, 3.0,
] as const;

export type WeightValue = (typeof WEIGHTS)[number];

export const STYLE_DESCRIPTIONS: Record<StyleName, string> = {
  outline: "Clean monoline stroke on a 24px grid with round caps and joins",
  solid: "Bold filled silhouette with true SVG mask knockout inner details",
  duotone: "Soft translucent tinted fill paired with a sharp primary stroke",
  kulay: "Vibrant Philippine multicolor fills with adaptive high contrast outlines",
  glass: "Pure SVG frosted translucent gradient with luminous ice strokes and sheen",
  clay: "Soft 3D claymorphism with radial shading, inner highlight, and crisp strokes",
  pixel: "Deterministic 24x24 pixel art grid with crisp 1px default stepping",
  sticker: "Die cut white vinyl outline with soft shadow over vibrant multicolor fills",
  sketch: "Seeded hand drawn fountain pen wobble with a subtle double pass pencil stroke",
  neon: "Electric cyan and sun yellow glowing strokes on a dark obsidian badge",
  ios: "Apple app-icon squircle tile with a vibrant vertical gradient, top gloss, soft shadow, and a white solid glyph",
};

export interface BaseIconMeta {
  name: string;
  pascal: string;
  category: CategoryName;
  label: string;
  tags: string[];
  primaryParts: string[];
  accentParts: string[];
  fillableParts: string[];
  motion: string;
  sound?: SoundPreset;
  soundFamily: CategoryName | "filipino" | "dev-ai" | "ui";
}

export interface ParsedEl {
  tag: "path" | "rect" | "circle" | "ellipse";
  attrs: Record<string, string>;
}

export interface ParsedPart {
  part: string;
  role: "primary" | "accent";
  fillable: boolean;
  elements: ParsedEl[];
}

export interface ParsedBaseIcon {
  meta: BaseIconMeta;
  viewBox: string;
  width: string;
  height: string;
  parts: ParsedPart[];
}

export function formatWeight(w: number): string {
  return Number.isInteger(w) ? `${w}.0` : String(w);
}

export function calculateIconCount(
  baseCount: number,
  styleCount = STYLES.length,
  weightCount = WEIGHTS.length
) {
  const total = baseCount * styleCount * weightCount;
  return {
    baseCount,
    styleCount,
    weightCount,
    total,
    formula: `${baseCount.toLocaleString()} base × ${styleCount} styles × ${weightCount} weights = ${total.toLocaleString()} icons`,
  };
}
