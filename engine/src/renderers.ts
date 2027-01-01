import type { ParsedBaseIcon, ParsedEl, ParsedPart, StyleName } from "./schema.js";
import { isClosedElement, sampleElementPolylines, type Point } from "./svgParser.js";

function escapeAttr(v: string): string {
  return v.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function renderEl(el: ParsedEl, overrides: Record<string, string | undefined> = {}): string {
  const merged: Record<string, string> = { ...el.attrs };
  for (const [k, v] of Object.entries(overrides)) {
    if (v === undefined) delete merged[k];
    else merged[k] = v;
  }
  const attrStr = Object.entries(merged)
    .map(([k, v]) => `${k}="${escapeAttr(v)}"`)
    .join(" ");
  return `<${el.tag} ${attrStr}/>`;
}

function isTinyDot(el: ParsedEl): boolean {
  return el.tag === "circle" && Number(el.attrs.r ?? 0) <= 1.65;
}

interface BBox {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

function elementBBox(el: ParsedEl): BBox {
  if (el.tag === "circle") {
    const cx = Number(el.attrs.cx ?? 0);
    const cy = Number(el.attrs.cy ?? 0);
    const r = Number(el.attrs.r ?? 0);
    return { minX: cx - r, maxX: cx + r, minY: cy - r, maxY: cy + r };
  }
  if (el.tag === "rect") {
    const x = Number(el.attrs.x ?? 0);
    const y = Number(el.attrs.y ?? 0);
    const w = Number(el.attrs.width ?? 0);
    const h = Number(el.attrs.height ?? 0);
    return { minX: x, maxX: x + w, minY: y, maxY: y + h };
  }
  const polys = sampleElementPolylines(el);
  let minX = 999, maxX = -999, minY = 999, maxY = -999;
  for (const poly of polys) {
    for (const [x, y] of poly) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  return { minX, maxX, minY, maxY };
}

function isInsideBBox(inner: BBox, outer: BBox, pad = 0.35): boolean {
  const innerW = inner.maxX - inner.minX;
  const innerH = inner.maxY - inner.minY;
  const outerW = outer.maxX - outer.minX;
  const outerH = outer.maxY - outer.minY;
  // Must be strictly smaller in at least one dimension and lie inside outer
  if (innerW >= outerW - 0.15 && innerH >= outerH - 0.15) return false;
  return (
    inner.minX >= outer.minX - pad &&
    inner.maxX <= outer.maxX + pad &&
    inner.minY >= outer.minY - pad &&
    inner.maxY <= outer.maxY + pad
  );
}

function hashSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function subdividePolyline(pts: Point[], maxSeg = 2.6): Point[] {
  if (pts.length < 2) return pts;
  const out: Point[] = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(1, Math.ceil(dist / maxSeg));
    for (let j = 1; j <= n; j++) {
      const t = j / n;
      out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]);
    }
  }
  return out;
}

function wobblePath(pts: Point[], rand: () => number, amp = 0.36): string {
  const sub = subdividePolyline(pts, 2.5);
  if (sub.length === 0) return "";
  const wobbled = sub.map(([x, y], idx) => {
    const scale = idx === 0 || idx === sub.length - 1 ? 0.45 : 1;
    const jx = (rand() - 0.5) * 2 * amp * scale;
    const jy = (rand() - 0.5) * 2 * amp * scale;
    return [+(x + jx).toFixed(2), +(y + jy).toFixed(2)] as Point;
  });
  return (
    `M${wobbled[0][0]} ${wobbled[0][1]}` +
    wobbled
      .slice(1)
      .map(([x, y]) => `L${x} ${y}`)
      .join("")
  );
}

// Crisp 24x24 pixel-art rasterizer: 1px clean stepping at default weight (<= 1.85), bolder only at heavy weights
function rasterizePart(part: ParsedPart, weight: number): Set<string> {
  const pixels = new Set<string>();
  const put = (ix: number, iy: number) => {
    if (ix >= 1 && ix <= 22 && iy >= 1 && iy <= 22) pixels.add(`${ix},${iy}`);
  };

  const stamp = (ix: number, iy: number) => {
    put(ix, iy);
    if (weight >= 2.25) {
      put(ix + 1, iy);
    }
    if (weight >= 2.75) {
      put(ix, iy + 1);
      put(ix + 1, iy + 1);
    }
  };

  const bresenham = (x0: number, y0: number, x1: number, y1: number) => {
    let ix0 = Math.round(x0 - 0.5);
    let iy0 = Math.round(y0 - 0.5);
    const ix1 = Math.round(x1 - 0.5);
    const iy1 = Math.round(y1 - 0.5);
    const dx = Math.abs(ix1 - ix0);
    const dy = Math.abs(iy1 - iy0);
    const sx = ix0 < ix1 ? 1 : -1;
    const sy = iy0 < iy1 ? 1 : -1;
    let err = dx - dy;
    while (true) {
      stamp(ix0, iy0);
      if (ix0 === ix1 && iy0 === iy1) break;
      const e2 = 2 * err;
      if (e2 > -dy) { err -= dy; ix0 += sx; }
      if (e2 < dx) { err += dx; iy0 += sy; }
    }
  };

  for (const el of part.elements) {
    if (isTinyDot(el)) {
      const cx = Math.round(Number(el.attrs.cx ?? 12) - 0.5);
      const cy = Math.round(Number(el.attrs.cy ?? 12) - 0.5);
      put(cx, cy);
      if (weight >= 2.25) {
        put(cx + 1, cy);
        put(cx, cy + 1);
      }
      continue;
    }
    const polys = sampleElementPolylines(el);
    for (const poly of polys) {
      for (let i = 1; i < poly.length; i++) {
        bresenham(poly[i - 1][0], poly[i - 1][1], poly[i][0], poly[i][1]);
      }
    }
  }
  return pixels;
}

const WARM_SUN_ICONS = new Set([
  "ph-sun", "sun", "sunrise", "sunset", "peso-sign", "coins", "dollar-sign",
  "llm-sparkles", "salakot", "bahay-kubo", "bell", "parol", "mango", "star",
  "award", "flame", "kubo-lamp", "sampaguita", "sorbetes-cart", "trophy",
]);
const CRIMSON_ICONS = new Set([
  "heart", "brownout", "bug", "close", "alert-triangle", "trash",
  "trending-down", "gift", "jeepney-stop", "halo-halo", "vinta",
]);

function kulayPalette(iconName: string) {
  if (WARM_SUN_ICONS.has(iconName)) {
    return { primary: "#FACC15", accent: "#EF4444", innerOnPrimary: "#0F172A", darkPrimary: false };
  }
  if (CRIMSON_ICONS.has(iconName)) {
    return { primary: "#EF4444", accent: "#FACC15", innerOnPrimary: "#FFFFFF", darkPrimary: true };
  }
  return { primary: "#2563EB", accent: "#FACC15", innerOnPrimary: "#FFFFFF", darkPrimary: true };
}

function collectFilledBBoxes(icon: ParsedBaseIcon): BBox[] {
  const boxes: BBox[] = [];
  for (const p of icon.parts) {
    if (!p.fillable) continue;
    for (const el of p.elements) {
      if (!isTinyDot(el) && isClosedElement(el)) {
        boxes.push(elementBBox(el));
      }
    }
  }
  return boxes;
}

// iOS app-icon tile helpers -------------------------------------------------
const IOS_PALETTES: [string, string][] = [
  ["#5AC8FA", "#007AFF"], // sky blue
  ["#64D2FF", "#0A6CFF"], // blue
  ["#7D7AFF", "#5856D6"], // indigo
  ["#BF5AF2", "#8944E0"], // purple
  ["#FF6482", "#FF2D55"], // pink
  ["#FF6961", "#FF3B30"], // red
  ["#FFB340", "#FF7A00"], // orange
  ["#FFD60A", "#FFB300"], // yellow
  ["#5BE37A", "#28B14C"], // green
  ["#63E6E2", "#1FA8B8"], // teal
  ["#5AD2F4", "#2E8BC0"], // cyan
  ["#A8B0BC", "#5C6672"], // graphite
];

function iosHash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

/** Continuous-corner squircle: superellipse |x/a|^n + |y/a|^n = 1, n = 5. */
function squirclePath(x: number, y: number, size: number, n = 5, steps = 96): string {
  const a = size / 2;
  const cx = x + a;
  const cy = y + a;
  const pts: string[] = [];
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const c = Math.cos(t);
    const sn = Math.sin(t);
    const px = cx + a * Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
    const py = cy + a * Math.sign(sn) * Math.pow(Math.abs(sn), 2 / n);
    pts.push((i === 0 ? "M" : "L") + px.toFixed(2) + " " + py.toFixed(2));
  }
  return pts.join("") + "Z";
}

export function renderStyledSvg(icon: ParsedBaseIcon, style: StyleName, weight: number): string {
  const w = Number(weight.toFixed(2));
  const uid = `${icon.meta.name.replace(/[^a-z0-9]/gi, "")}-${style}`;

  // 1. OUTLINE
  if (style === "outline") {
    const groups = icon.parts
      .map((p) => {
        const body = p.elements
          .map((el) => (isTinyDot(el) ? renderEl(el, { fill: "currentColor", stroke: "none" }) : renderEl(el, { fill: "none" })))
          .join("");
        return `<g data-part="${p.part}">${body}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${groups}</svg>`;
  }

  // 2. SOLID — True SVG <mask> transparent knockout so inner details punch clean negative space on ANY background (#000 or #FFF)!
  if (style === "solid") {
    const filledBoxes = collectFilledBBoxes(icon);
    const hasFillable = filledBoxes.length > 0;
    const contourW = +(0.5 + (w - 1.0) * 0.65).toFixed(2);
    const boldW = +(w + 0.75).toFixed(2);
    const knockoutW = Math.max(1.45, +(w * 0.88).toFixed(2));

    const maskCutouts: string[] = [];
    const fgGroups: string[] = [];

    for (const p of icon.parts) {
      const partEls: string[] = [];
      for (const el of p.elements) {
        const box = elementBBox(el);
        const insideSolid = filledBoxes.some((fb) => isInsideBBox(box, fb));

        if (isTinyDot(el)) {
          if (insideSolid) {
            maskCutouts.push(renderEl(el, { fill: "#000000", stroke: "#000000", "stroke-width": "0.6" }));
          } else {
            partEls.push(renderEl(el, { fill: "currentColor", stroke: "none" }));
          }
          continue;
        }
        if (p.fillable && isClosedElement(el)) {
          if (insideSolid) {
            // Smaller closed shape inside a larger filled silhouette punches a crisp negative-space cutout!
            maskCutouts.push(renderEl(el, { fill: "#000000", stroke: "#000000", "stroke-width": String(Math.max(0.8, contourW)) }));
          } else {
            partEls.push(renderEl(el, { fill: "currentColor", stroke: "currentColor", "stroke-width": String(contourW) }));
          }
          continue;
        }
        if (insideSolid) {
          // Open path or stroke strictly inside a filled silhouette punches a crisp transparent knockout stroke!
          maskCutouts.push(renderEl(el, { fill: "none", stroke: "#000000", "stroke-width": String(knockoutW), "stroke-linecap": "round", "stroke-linejoin": "round" }));
        } else {
          partEls.push(renderEl(el, { fill: "none", stroke: "currentColor", "stroke-width": String(hasFillable ? w : boldW) }));
        }
      }
      if (partEls.length > 0) {
        fgGroups.push(`<g data-part="${p.part}">${partEls.join("")}</g>`);
      }
    }

    if (maskCutouts.length > 0) {
      const maskDef = `<defs><mask id="${uid}-m" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect x="0" y="0" width="24" height="24" fill="#FFFFFF"/>${maskCutouts.join("")}</mask></defs>`;
      return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${maskDef}<g mask="url(#${uid}-m)">${fgGroups.join("")}</g></svg>`;
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${fgGroups.join("")}</svg>`;
  }

  // 3. DUOTONE — Outer silhouettes only get translucent fill; interior details stay crisp strokes
  if (style === "duotone") {
    const filledBoxes = collectFilledBBoxes(icon);
    const groups = icon.parts
      .map((p) => {
        const body = p.elements
          .map((el) => {
            if (isTinyDot(el)) return renderEl(el, { fill: "currentColor", stroke: "none" });
            if (p.fillable && isClosedElement(el)) {
              const box = elementBBox(el);
              const insideOuter = filledBoxes.some((fb) => isInsideBBox(box, fb));
              return renderEl(el, {
                fill: insideOuter ? "none" : "currentColor",
                "fill-opacity": insideOuter ? undefined : p.role === "accent" ? "0.36" : "0.22",
              });
            }
            return renderEl(el, { fill: "none" });
          })
          .join("");
        return `<g data-part="${p.part}">${body}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${groups}</svg>`;
  }

  // 4. KULAY — Adaptive currentColor outer strokes + vibrant Philippine palette fills + high-contrast interior strokes
  //    Legible on BOTH #000000 black and #FFFFFF white!
  if (style === "kulay") {
    const pal = kulayPalette(icon.meta.name);
    const filledBoxes = collectFilledBBoxes(icon);
    const groups = icon.parts
      .map((p) => {
        const fillCol = p.role === "accent" ? pal.accent : pal.primary;
        const body = p.elements
          .map((el) => {
            const box = elementBBox(el);
            const insideFill = filledBoxes.some((fb) => isInsideBBox(box, fb));
            if (isTinyDot(el)) {
              return renderEl(el, { fill: insideFill ? pal.innerOnPrimary : pal.accent, stroke: "none" });
            }
            if (p.fillable && isClosedElement(el)) {
              if (insideFill) {
                return renderEl(el, { fill: pal.accent, "fill-opacity": "0.95", stroke: pal.innerOnPrimary });
              }
              return renderEl(el, { fill: fillCol, "fill-opacity": "0.92", stroke: "currentColor" });
            }
            const strokeCol = insideFill
              ? pal.innerOnPrimary
              : p.role === "accent"
              ? pal.accent
              : "currentColor";
            return renderEl(el, { fill: "none", stroke: strokeCol });
          })
          .join("");
        return `<g data-part="${p.part}">${body}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${groups}</svg>`;
  }

  // 5. GLASS — Luminous frosted ice strokes & translucent specular sheen (legible on dark AND light)
  if (style === "glass") {
    const filledBoxes = collectFilledBBoxes(icon);
    const defs = `<defs><linearGradient id="${uid}-bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#60A5FA" stop-opacity="0.48"/><stop offset="55%" stop-color="#93C5FD" stop-opacity="0.24"/><stop offset="100%" stop-color="#FACC15" stop-opacity="0.32"/></linearGradient><linearGradient id="${uid}-hi" x1="0%" y1="0%" x2="70%" y2="70%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/><stop offset="55%" stop-color="#FFFFFF" stop-opacity="0.06"/></linearGradient></defs>`;
    const groups = icon.parts
      .map((p) => {
        const body = p.elements
          .map((el) => {
            const box = elementBBox(el);
            const insideFill = filledBoxes.some((fb) => isInsideBBox(box, fb));
            if (isTinyDot(el)) return renderEl(el, { fill: "#FDE047", stroke: "none" });
            if (p.fillable && isClosedElement(el)) {
              if (insideFill) {
                return renderEl(el, { fill: "none", stroke: "#FFFFFF", "stroke-opacity": "0.92" });
              }
              const base = renderEl(el, { fill: `url(#${uid}-bg)`, stroke: "#93C5FD", "stroke-opacity": "0.95" });
              const sheen = renderEl(el, { fill: `url(#${uid}-hi)`, stroke: "none" });
              return base + sheen;
            }
            return renderEl(el, {
              fill: "none",
              stroke: insideFill ? "#FFFFFF" : p.role === "accent" ? "#FDE047" : "#93C5FD",
              "stroke-opacity": "0.95",
            });
          })
          .join("");
        return `<g data-part="${p.part}">${body}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#93C5FD" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${defs}${groups}</svg>`;
  }

  // 6. CLAY — Bright sculpted 3D clay with radial shading & high-contrast interior strokes
  if (style === "clay") {
    const filledBoxes = collectFilledBBoxes(icon);
    const defs = `<defs><radialGradient id="${uid}-p" cx="30%" cy="25%" r="75%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="52%" stop-color="#DBEAFE"/><stop offset="100%" stop-color="#93C5FD"/></radialGradient><radialGradient id="${uid}-a" cx="30%" cy="25%" r="75%"><stop offset="0%" stop-color="#FEF9C3"/><stop offset="55%" stop-color="#FACC15"/><stop offset="100%" stop-color="#CA8A04"/></radialGradient><filter id="${uid}-sh" filterUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32"><feDropShadow dx="0" dy="1.1" stdDeviation="0.8" flood-color="#000000" flood-opacity="0.28"/></filter></defs>`;
    const clayW = +(w * 0.92).toFixed(2);
    const groups = icon.parts
      .map((p) => {
        const grad = p.role === "accent" ? `url(#${uid}-a)` : `url(#${uid}-p)`;
        const body = p.elements
          .map((el) => {
            const box = elementBBox(el);
            const insideFill = filledBoxes.some((fb) => isInsideBBox(box, fb));
            if (isTinyDot(el)) return renderEl(el, { fill: insideFill ? "#1E293B" : `url(#${uid}-a)`, stroke: "none" });
            if (p.fillable && isClosedElement(el)) {
              if (insideFill) {
                return renderEl(el, { fill: `url(#${uid}-a)`, stroke: "#1E293B", "stroke-width": String(clayW) });
              }
              const shape = renderEl(el, { fill: grad, stroke: "#64748B", "stroke-width": String(clayW) });
              const hi = renderEl(el, { fill: "none", stroke: "#FFFFFF", "stroke-opacity": "0.75", "stroke-width": "0.65", transform: "translate(-0.25,-0.25)" });
              return shape + hi;
            }
            // Interior strokes over light clay gradient use crisp dark slate #1E293B; outer open paths use bright clay #E2E8F0 / #FACC15!
            const strokeCol = insideFill
              ? "#1E293B"
              : p.role === "accent"
              ? "#FACC15"
              : "#E2E8F0";
            return renderEl(el, { fill: "none", stroke: strokeCol, "stroke-width": String(+(w * 1.05).toFixed(2)) });
          })
          .join("");
        return `<g data-part="${p.part}" filter="url(#${uid}-sh)">${body}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E2E8F0" stroke-width="${clayW}" stroke-linecap="round" stroke-linejoin="round">${defs}${groups}</svg>`;
  }

  // 7. PIXEL — Crisp 24x24 pixel-art grid
  if (style === "pixel") {
    const groups = icon.parts
      .map((p) => {
        const pxSet = rasterizePart(p, w);
        const rects = Array.from(pxSet)
          .map((k) => {
            const [x, y] = k.split(",");
            return `<rect x="${x}" y="${y}" width="1" height="1" fill="currentColor" stroke="none"/>`;
          })
          .join("");
        return `<g data-part="${p.part}">${rects}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" shape-rendering="crispEdges">${groups}</svg>`;
  }

  // 8. STICKER — White die-cut vinyl outline + crisp dark ink + high-contrast interior strokes
  if (style === "sticker") {
    const pal = kulayPalette(icon.meta.name);
    const filledBoxes = collectFilledBBoxes(icon);
    const defs = `<defs><filter id="${uid}-st" filterUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36"><feDropShadow dx="0" dy="1.1" stdDeviation="0.95" flood-color="#0F172A" flood-opacity="0.25"/></filter></defs>`;
    const dieW = +(w + 4.2).toFixed(2);
    const backing = icon.parts
      .map((p) =>
        p.elements
          .map((el) =>
            renderEl(el, {
              fill: "#FFFFFF",
              stroke: "#FFFFFF",
              "stroke-width": String(dieW),
              "stroke-linejoin": "round",
              "stroke-linecap": "round",
            })
          )
          .join("")
      )
      .join("");
    const fgGroups = icon.parts
      .map((p) => {
        const fillCol = p.role === "accent" ? pal.accent : pal.primary;
        const body = p.elements
          .map((el) => {
            const box = elementBBox(el);
            const insideFill = filledBoxes.some((fb) => isInsideBBox(box, fb));
            if (isTinyDot(el)) {
              return renderEl(el, { fill: insideFill ? pal.innerOnPrimary : pal.accent, stroke: "none" });
            }
            if (p.fillable && isClosedElement(el)) {
              if (insideFill) {
                return renderEl(el, { fill: pal.accent, "fill-opacity": "0.95", stroke: pal.innerOnPrimary });
              }
              return renderEl(el, { fill: fillCol, "fill-opacity": "0.95", stroke: "#0F172A" });
            }
            const strokeCol = insideFill
              ? pal.innerOnPrimary
              : p.role === "accent"
              ? pal.accent
              : "#0F172A";
            return renderEl(el, { fill: "none", stroke: strokeCol });
          })
          .join("");
        return `<g data-part="${p.part}">${body}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F172A" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${defs}<g transform="translate(2.1 2.1) scale(0.825)"><g filter="url(#${uid}-st)">${backing}</g>${fgGroups}</g></svg>`;
  }

  // 9. SKETCH — Seeded hand-drawn fountain pen wobble + double-pass pencil stroke
  if (style === "sketch") {
    const mainW = +(w * 0.88).toFixed(2);
    const echoW = +(w * 0.5).toFixed(2);
    const groups = icon.parts
      .map((p) => {
        const body = p.elements
          .map((el, idx) => {
            if (isTinyDot(el)) return renderEl(el, { fill: "currentColor", stroke: "none" });
            const rand1 = mulberry32(hashSeed(`${icon.meta.name}:${p.part}:${idx}:1`));
            const rand2 = mulberry32(hashSeed(`${icon.meta.name}:${p.part}:${idx}:2`));
            const polys = sampleElementPolylines(el);
            return polys
              .map((poly) => {
                const d1 = wobblePath(poly, rand1, 0.34);
                const d2 = wobblePath(poly, rand2, 0.48);
                return `<path d="${d1}" stroke-width="${mainW}"/><path d="${d2}" stroke-width="${echoW}" stroke-opacity="0.34"/>`;
              })
              .join("");
          })
          .join("");
        return `<g data-part="${p.part}">${body}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${mainW}" stroke-linecap="round" stroke-linejoin="round">${groups}</svg>`;
  }

  // 11. iOS — Apple app-icon tile: superellipse squircle, two-stop vertical gradient,
  // top gloss, soft drop shadow, and the Solid glyph in white (data-part groups kept).
  if (style === "ios") {
    const solidSvg = renderStyledSvg(icon, "solid", weight);
    const inner = solidSvg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
    const glyph = inner.split("currentColor").join("#FFFFFF");
    const pal = IOS_PALETTES[iosHash(icon.meta.name) % IOS_PALETTES.length];
    const top = pal[0];
    const bottom = pal[1];
    const tile = squirclePath(1.1, 0.9, 21.8);
    const scale = 0.64;
    const off = +(12 - 12 * scale).toFixed(3);
    const defs =
      "<defs>" +
      "<linearGradient id=\"" + uid + "-bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"" + top + "\"/><stop offset=\"100%\" stop-color=\"" + bottom + "\"/></linearGradient>" +
      "<linearGradient id=\"" + uid + "-gloss\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#FFFFFF\" stop-opacity=\"0.34\"/><stop offset=\"46%\" stop-color=\"#FFFFFF\" stop-opacity=\"0.05\"/><stop offset=\"60%\" stop-color=\"#FFFFFF\" stop-opacity=\"0\"/></linearGradient>" +
      "<clipPath id=\"" + uid + "-clip\"><path d=\"" + tile + "\"/></clipPath>" +
      "<filter id=\"" + uid + "-sh\" filterUnits=\"userSpaceOnUse\" x=\"-2\" y=\"-2\" width=\"28\" height=\"28\"><feDropShadow dx=\"0\" dy=\"0.55\" stdDeviation=\"0.5\" flood-color=\"#000000\" flood-opacity=\"0.26\"/></filter>" +
      "</defs>";
    const tileGroup =
      "<g data-part=\"ios-tile\" aria-hidden=\"true\">" +
      "<path stroke=\"none\" d=\"" + tile + "\" fill=\"url(#" + uid + "-bg)\" filter=\"url(#" + uid + "-sh)\"/>" +
      "<path stroke=\"none\" d=\"" + tile + "\" fill=\"url(#" + uid + "-gloss)\" clip-path=\"url(#" + uid + "-clip)\"/>" +
      "</g>";
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"" + w + "\" stroke-linecap=\"round\" stroke-linejoin=\"round\">" + defs + tileGroup + "<g transform=\"translate(" + off + " " + off + ") scale(" + scale + ")\" color=\"#FFFFFF\">" + glyph + "</g></svg>";
  }

  // 10. NEON — Electric glow stroke on dark obsidian backing
  const defs = `<defs><filter id="${uid}-gl" filterUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36"><feGaussianBlur stdDeviation="0.85" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  const neonW = +(w * 0.85).toFixed(2);
  const groups = icon.parts
    .map((p) => {
      const col = p.role === "accent" ? "#FACC15" : "#38BDF8";
      const body = p.elements
        .map((el) => {
          if (isTinyDot(el)) return renderEl(el, { fill: "#FACC15", stroke: "none" });
          return renderEl(el, { fill: "none", stroke: col });
        })
        .join("");
      return `<g data-part="${p.part}">${body}</g>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="${neonW}" stroke-linecap="round" stroke-linejoin="round">${defs}<rect x="0.5" y="0.5" width="23" height="23" rx="5.5" fill="#0B0E17" stroke="#334155" stroke-width="0.65"/><g transform="translate(1.8 1.8) scale(0.85)" filter="url(#${uid}-gl)">${groups}</g></svg>`;
}
