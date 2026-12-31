import type { ParsedBaseIcon } from "./schema.js";
import { isClosedElement, sampleElementPolylines } from "./svgParser.js";

export interface ValidationIssue {
  icon: string;
  severity: "error" | "warning";
  rule: string;
  message: string;
}

const ALLOWED_PATH_COMMANDS = new Set([
  "M","m","L","l","H","h","V","v","C","c","S","s","Q","q","T","t","A","a","Z","z"
]);

export function validateBaseIcon(icon: ParsedBaseIcon): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const id = `${icon.meta.category}/${icon.meta.name}`;

  // 1. Grid & viewBox
  if (icon.viewBox !== "0 0 24 24") {
    issues.push({ icon: id, severity: "error", rule: "grid-viewbox", message: `viewBox must be "0 0 24 24", got "${icon.viewBox}"` });
  }
  if (icon.width !== "24" || icon.height !== "24") {
    issues.push({ icon: id, severity: "error", rule: "grid-size", message: `width/height must be 24, got ${icon.width}x${icon.height}` });
  }

  // 2. Parts & naming
  if (icon.parts.length === 0) {
    issues.push({ icon: id, severity: "error", rule: "parts-required", message: "Base SVG must contain at least one <g data-part=\"...\"> group" });
  }
  const seenParts = new Set<string>();
  let minX = 999, maxX = -999, minY = 999, maxY = -999;

  for (const p of icon.parts) {
    if (!/^[a-z][a-z0-9-]*$/.test(p.part)) {
      issues.push({ icon: id, severity: "error", rule: "part-name", message: `Invalid data-part "${p.part}" (must be kebab-case)` });
    }
    if (seenParts.has(p.part)) {
      issues.push({ icon: id, severity: "error", rule: "part-unique", message: `Duplicate data-part "${p.part}"` });
    }
    seenParts.add(p.part);

    let hasClosed = false;
    for (const el of p.elements) {
      if (isClosedElement(el)) hasClosed = true;

      // 3. Allowed path commands
      if (el.tag === "path") {
        const cmds = (el.attrs.d ?? "").match(/[a-zA-Z]/g) ?? [];
        for (const c of cmds) {
          if (!ALLOWED_PATH_COMMANDS.has(c)) {
            issues.push({ icon: id, severity: "error", rule: "path-commands", message: `Disallowed path command "${c}" in part "${p.part}"` });
          }
        }
      }

      // 4. Stroke-only geometry in base (allow tiny dot accents r <= 1.6)
      const isTinyDot = el.tag === "circle" && Number(el.attrs.r ?? 0) <= 1.6;
      if (el.attrs.fill && el.attrs.fill !== "none" && !isTinyDot) {
        issues.push({ icon: id, severity: "error", rule: "stroke-only-base", message: `Non-dot element in part "${p.part}" has fill="${el.attrs.fill}"` });
      }

      // 5. Grid bounds & 2px padding check (live area 2..22)
      const polys = sampleElementPolylines(el);
      for (const poly of polys) {
        for (const [x, y] of poly) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    // 6. Closed shapes for fillable parts
    if (p.fillable && !hasClosed) {
      issues.push({ icon: id, severity: "error", rule: "fillable-closed", message: `Fillable part "${p.part}" has no closed shape (rect/circle/ellipse or Z-closed path)` });
    }
  }

  // Strict 2px padding check (2.0..22.0)
  if (minX < 1.99 || maxX > 22.01 || minY < 1.99 || maxY > 22.01) {
    issues.push({
      icon: id,
      severity: "error",
      rule: "padding-2px",
      message: `Geometry exceeds 2px safe padding [2..22]: bounds x=[${minX.toFixed(2)}, ${maxX.toFixed(2)}] y=[${minY.toFixed(2)}, ${maxY.toFixed(2)}]`,
    });
  }

  // 7. Metadata check
  if (!icon.meta.tags || icon.meta.tags.length === 0) {
    issues.push({ icon: id, severity: "error", rule: "meta-tags", message: "Metadata must include at least one tag" });
  }
  if (!icon.meta.motion) {
    issues.push({ icon: id, severity: "error", rule: "meta-motion", message: "Metadata must specify a motion description" });
  }

  return issues;
}
