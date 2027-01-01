import React, { useCallback, useEffect, useMemo, useRef } from "react";
import type { IconDefinition } from "./iconData";
import { prefersReducedMotion, runFlickBurst, runPartAnimation } from "./spring";
import { playIconSound, playSoundPreset, unlockAudio } from "./sound";
import {
  renderStyledSvg,
  type ParsedBaseIcon,
  type ParsedEl,
  type ParsedPart,
  type StyleName,
  type SoundPreset,
  type WeightValue,
} from "./generatedStyleEngine";

export type WiggleconStyle = StyleName;
export type WiggleconWeight = WeightValue | number;

export interface WiggleconIconProps extends Omit<React.SVGProps<SVGSVGElement>, "color" | "style"> {
  /** One of the 11 Wigglecon style renderers (default: "outline", or mapped from variant). */
  style?: WiggleconStyle;
  /** Stroke / contour weight from 1.0 to 3.0 (default: 1.75). */
  weight?: WiggleconWeight;
  /** Backwards-compatible v0.2 prop: "stroke" -> "outline", "fill" -> "duotone". */
  variant?: "stroke" | "fill";
  size?: number;
  color?: string;
  trigger?: "hover" | "tap" | "mount" | "none";
  sound?: boolean;
  /** Optional override for the synthesized Web Audio sound preset. */
  soundPreset?: SoundPreset;
  volume?: number;
  /** Optional inline CSS style for the root SVG element. */
  cssStyle?: React.CSSProperties;
}

const ACCENT_PART_NAMES = new Set([
  "lights", "wheel-l", "wheel-r", "bars", "awning", "counter", "roof", "eye",
  "cross", "flag", "cord", "coconuts", "rays", "clasp", "peso", "nodes",
  "antenna", "eyes", "cursor", "flame", "top", "branch-node", "arrow",
  "head", "s1", "s2", "core", "bolt", "node", "dot", "clapper", "mid", "pins",
]);

export function toParsedBase(def: IconDefinition): ParsedBaseIcon {
  const parts: ParsedPart[] = def.parts
    .filter((p) => p.stroke.length > 0)
    .map((p) => {
      const elements: ParsedEl[] = p.stroke.map(([tag, attrs]) => ({
        tag: tag as ParsedEl["tag"],
        attrs: Object.fromEntries(
          Object.entries(attrs).map(([k, v]) => [k === "fillOpacity" ? "fill-opacity" : k, String(v)])
        ),
      }));
      const fillable = elements.some((el) => {
        if (el.tag === "circle" && Number(el.attrs.r ?? 0) <= 1.65) return false;
        if (el.tag === "rect" || el.tag === "circle" || el.tag === "ellipse") return true;
        return /[zZ]\s*$/.test((el.attrs.d ?? "").trim());
      });
      return {
        part: p.part,
        role: ACCENT_PART_NAMES.has(p.part) ? "accent" : "primary",
        fillable,
        elements,
      };
    });

  return {
    meta: {
      name: def.name,
      pascal: def.pascal,
      category: def.category,
      label: def.label,
      tags: [def.category],
      primaryParts: parts.filter((p) => p.role === "primary").map((p) => p.part),
      accentParts: parts.filter((p) => p.role === "accent").map((p) => p.part),
      fillableParts: parts.filter((p) => p.fillable).map((p) => p.part),
      motion: def.motionDesc,
      soundFamily: def.sound.family as "filipino" | "dev-ai" | "ui",
    },
    viewBox: "0 0 24 24",
    width: "24",
    height: "24",
    parts,
  };
}

function extractInnerSvg(svgStr: string): string {
  const start = svgStr.indexOf(">");
  const end = svgStr.lastIndexOf("</svg>");
  return start >= 0 && end > start ? svgStr.slice(start + 1, end) : "";
}

export function createWiggleconIcon(def: IconDefinition): React.FC<WiggleconIconProps> {
  let cachedBase: ParsedBaseIcon | null = null;

  const WiggleconIcon: React.FC<WiggleconIconProps> = ({
    style,
    weight = 1.75,
    variant = "stroke",
    size = 24,
    color = "currentColor",
    trigger = "hover",
    sound = false,
    soundPreset,
    volume = 0.25,
    cssStyle,
    onMouseEnter,
    onClick,
    ...rest
  }) => {
    const svgRef = useRef<SVGSVGElement | null>(null);
    const resolvedStyle: WiggleconStyle = style ?? (variant === "fill" ? "duotone" : "outline");

    const innerMarkup = useMemo(() => {
      if (!cachedBase) cachedBase = toParsedBase(def);
      const fullSvg = renderStyledSvg(cachedBase, resolvedStyle, weight);
      return extractInnerSvg(fullSvg);
    }, [resolvedStyle, weight]);

    const play = useCallback(() => {
      if (sound) {
        unlockAudio();
        if (soundPreset) playSoundPreset(soundPreset, volume);
        else playIconSound(def.sound, volume);
      }
      if (prefersReducedMotion()) return;
      const svg = svgRef.current;
      if (!svg) return;

      for (const m of def.motions) {
        const target = svg.querySelector(`[data-part="${m.part}"]`);
        if (target) runPartAnimation(target, m);
      }
      const burst = svg.querySelector('[data-part="flick-burst"]');
      if (burst) runFlickBurst(burst, 210);
    }, [sound, soundPreset, volume]);

    useEffect(() => {
      if (trigger === "mount") play();
    }, [trigger, play]);

    const handleMouseEnter = (e: React.MouseEvent<SVGSVGElement>) => {
      if (trigger === "hover") play();
      onMouseEnter?.(e);
    };

    const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
      if (trigger === "tap" || trigger === "hover") play();
      onClick?.(e);
    };

    return (
      <svg
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={weight}
        strokeLinecap="round"
        strokeLinejoin="round"
        shapeRendering={resolvedStyle === "pixel" ? "crispEdges" : undefined}
        onMouseEnter={handleMouseEnter}
        onClick={handleClick}
        style={{ overflow: "visible", color, ...cssStyle }}
        aria-label={rest["aria-label"] ?? def.label}
        {...rest}
      >
        <g dangerouslySetInnerHTML={{ __html: innerMarkup }} />
        <g
          data-part="flick-burst"
          stroke="#F5B700"
          strokeWidth={1.35}
          strokeLinecap="round"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <path d="M12 0.8v1.5M12 21.7v1.5M0.8 12h1.5M21.7 12h1.5M3.9 3.9l1.1 1.1M19 19l1.1 1.1M20.1 3.9L19 5M5 19l-1.1 1.1" />
        </g>
      </svg>
    );
  };

  WiggleconIcon.displayName = def.pascal;
  return WiggleconIcon;
}
