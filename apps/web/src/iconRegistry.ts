import type React from "react";
import {
  ICON_DEFINITIONS,
  ICON_BY_NAME,
  createWiggleconIcon,
  toParsedBase,
  renderStyledSvg,
  type CategoryName,
  type WiggleconIconProps,
  type SoundPreset,
  type StyleName,
  type WeightValue,
} from "wigglecon-react";
import manifest from "./generated/icons-manifest.json";

export interface ManifestIconEntry {
  name: string;
  label: string;
  category: CategoryName;
  tags: string[];
  sound: SoundPreset;
  defaultWeight: number;
  motion: string;
}

export interface IconsManifest {
  version: string;
  baseCount: number;
  styleCount: number;
  weightCount: number;
  totalIcons: number;
  styles: StyleName[];
  weights: WeightValue[];
  icons: ManifestIconEntry[];
}

const rawManifest = manifest as unknown as {
  version: string;
  baseCount: number;
  styleCount: number;
  weightCount: number;
  totalIcons: number;
  styles: StyleName[];
  weights: WeightValue[];
  icons: Array<{
    name: string;
    label?: string;
    category: CategoryName;
    tags: string[];
    sound?: SoundPreset;
    defaultWeight: number;
  }>;
};

// Include registered React icons even when the generated manifest is stale.
const galleryIcons = new Map<string, ManifestIconEntry>();
for (const ic of rawManifest.icons) {
  galleryIcons.set(ic.name, {
    ...ic,
    label: ic.label || ICON_BY_NAME[ic.name]?.label || ic.name,
    sound: ic.sound || ICON_BY_NAME[ic.name]?.sound?.preset || "flick",
    motion: ICON_BY_NAME[ic.name]?.motionDesc || "Spring bounce",
  });
}
for (const def of ICON_DEFINITIONS) {
  if (!galleryIcons.has(def.name)) {
    galleryIcons.set(def.name, {
      name: def.name,
      label: def.label,
      category: def.category,
      tags: def.tags || [],
      sound: def.sound.preset ?? "flick",
      defaultWeight: 1.75,
      motion: def.motionDesc || "Spring bounce",
    });
  }
}
const icons = Array.from(galleryIcons.values()).sort((a, b) => a.name.localeCompare(b.name));
export const MANIFEST: IconsManifest = {
  ...rawManifest,
  baseCount: icons.length,
  totalIcons: icons.length * rawManifest.styleCount * rawManifest.weightCount,
  icons,
};

export const ICON_COMPONENTS: Record<string, React.ComponentType<WiggleconIconProps>> =
  Object.fromEntries(ICON_DEFINITIONS.map((def) => [def.name, createWiggleconIcon(def)]));

export function toPascalCase(slug: string): string {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

export function getCompiledSvg(name: string, style: StyleName, weight: WeightValue): string {
  const def = ICON_BY_NAME[name];
  if (!def) return "";
  return renderStyledSvg(toParsedBase(def), style, weight);
}

export function getCategoryLabel(category: string): string {
  if (category === "filipino") return "Filipino";
  if (category === "dev-ai") return "Dev & AI";
  if (category === "weather-nature") return "Weather & Nature";
  if (category === "commerce-finance") return "Commerce & Finance";
  if (category === "education") return "Education";
  if (category === "health") return "Health";
  return "General UI";
}
