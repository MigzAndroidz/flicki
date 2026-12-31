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
] as const;

export type StyleName = (typeof STYLES)[number];

export const WEIGHTS = [
  1.0, 1.2, 1.4, 1.6, 1.75, 2.0, 2.25, 2.5, 2.75, 3.0,
] as const;

export type WeightValue = (typeof WEIGHTS)[number];

export const STYLE_DESCRIPTIONS: Record<StyleName, string> = {
  outline: "Clean monoline stroke on a 24px grid with round caps and joins",
  solid: "Bold filled silhouette with crisp knockout inner details and contour weight",
  duotone: "Soft translucent tinted fill paired with a sharp primary stroke",
  kulay: "Vibrant Filipino multicolor palette using Sun Yellow, Royal Blue, and Crimson Red",
  glass: "Pure SVG frosted translucent gradient with top-left specular sheen",
  clay: "Soft 3D claymorphism with radial shading, inner highlight, and drop shadow",
  pixel: "Deterministic 24x24 pixel-art grid rendered as crisp integer rects",
  sticker: "Die-cut white vinyl outline with soft shadow over vibrant multicolor fills",
  sketch: "Seeded hand-drawn fountain pen wobble with a subtle double-pass pencil stroke",
  neon: "Electric cyan and sun-yellow glowing strokes on a dark obsidian badge",
};

export interface BaseIconMeta {
  name: string;
  pascal: string;
  category: "filipino" | "dev-ai" | "ui";
  label: string;
  tags: string[];
  primaryParts: string[];
  accentParts: string[];
  fillableParts: string[];
  motion: string;
  soundFamily: "filipino" | "dev-ai" | "ui";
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
