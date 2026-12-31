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

function isInsideBBox(inner: BBox, outer: BBox, pad = 0.25): boolean {
  const innerW = inner.maxX - inner.minX;
  const innerH = inner.maxY - inner.minY;
  const outerW = outer.maxX - outer.minX;
  const outerH = outer.maxY - outer.minY;
  // Must be smaller than outer container and lie inside it
  if (innerW >= outerW - 0.1 && innerH >= outerH - 0.1) return false;
  return (
    inner.minX >= outer.minX - pad &&
    inner.maxX <= outer.maxX + pad &&
    inner.minY >= outer.minY - pad &&
    inner.maxY <= outer.maxY + pad
  );
}

// Deterministic seeded PRNG (Mulberry32) for Sketch style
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

// Rasterize polylines onto a 24x24 integer pixel grid with bolder default weight & gap-free Bresenham
function rasterizePart(part: ParsedPart, weight: number): Set<string> {
  const pixels = new Set<string>();
  const put = (ix: number, iy: number) => {
    if (ix >= 1 && ix <= 22 && iy >= 1 && iy <= 22) pixels.add(`${ix},${iy}`);
  };

  const stamp = (ix: number, iy: number) => {
    put(ix, iy);
    if (weight >= 1.6) {
      // Bold, crisp 2px-wide horizontal thickness at default 1.75 weight
      put(ix + 1, iy);
    }
    if (weight >= 2.25) {
      // Chunky 2x2 pixel block for heavy weights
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
      if (weight >= 1.6) {
        put(cx + 1, cy);
        put(cx, cy + 1);
        put(cx + 1, cy + 1);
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

const WARM_SUN_ICONS = new Set(["ph-sun", "peso-sign", "llm-sparkles", "salakot", "bahay-kubo", "bell"]);
const CRIMSON_ICONS = new Set(["heart", "brownout", "bug", "close"]);

function kulayPalette(iconName: string) {
  if (WARM_SUN_ICONS.has(iconName)) {
    return { primary: "#F5B700", accent: "#DC2626", stroke: "#0B0D12", darkPrimary: false };
  }
  if (CRIMSON_ICONS.has(iconName)) {
    return { primary: "#DC2626", accent: "#F5B700", stroke: "#0B0D12", darkPrimary: true };
  }
  return { primary: "#1D4ED8", accent: "#F5B700", stroke: "#0B0D12", darkPrimary: true };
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

  // 2. SOLID — True geometric containment: only elements strictly inside a filled silhouette become knockouts!
  if (style === "solid") {
    const filledBoxes = collectFilledBBoxes(icon);
    const hasFillable = filledBoxes.length > 0;
    const contourW = +(0.5 + (w - 1.0) * 0.72).toFixed(2);
    const boldW = +(w + 0.85).toFixed(2);
    const knockoutW = Math.max(1.25, +(w * 0.82).toFixed(2));

    const groups = icon.parts
      .map((p) => {
        const body = p.elements
          .map((el) => {
            const box = elementBBox(el);
            const insideSolid = filledBoxes.some((fb) => isInsideBBox(box, fb));

            if (isTinyDot(el)) {
              return renderEl(el, {
                fill: insideSolid ? "var(--flicki-cutout, #FFFFFF)" : "currentColor",
                stroke: "none",
              });
            }
            if (p.fillable && isClosedElement(el)) {
              // If a smaller closed shape sits strictly inside a larger filled shape (e.g. e-wallet clasp or window), give it a crisp knockout stroke!
              if (insideSolid) {
                return renderEl(el, {
                  fill: "var(--flicki-cutout, #FFFFFF)",
                  stroke: "currentColor",
                  "stroke-width": String(Math.max(1.0, contourW)),
                });
              }
              return renderEl(el, {
                fill: "currentColor",
                stroke: "currentColor",
                "stroke-width": String(contourW),
              });
            }
            if (insideSolid) {
              return renderEl(el, {
                fill: "none",
                stroke: "var(--flicki-cutout, #FFFFFF)",
                "stroke-width": String(knockoutW),
              });
            }
            return renderEl(el, {
              fill: "none",
              stroke: "currentColor",
              "stroke-width": String(hasFillable ? w : boldW),
            });
          })
          .join("");
        return `<g data-part="${p.part}">${body}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${groups}</svg>`;
  }

  // 3. DUOTONE
  if (style === "duotone") {
    const groups = icon.parts
      .map((p) => {
        const body = p.elements
          .map((el) => {
            if (isTinyDot(el)) return renderEl(el, { fill: "currentColor", stroke: "none" });
            if (p.fillable && isClosedElement(el)) {
              return renderEl(el, { fill: "currentColor", "fill-opacity": p.role === "accent" ? "0.38" : "0.2" });
            }
            return renderEl(el, { fill: "none" });
          })
          .join("");
        return `<g data-part="${p.part}">${body}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${groups}</svg>`;
  }

  // 4. KULAY (Philippine multicolor tokens with smart contrast on interior details)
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
              return renderEl(el, { fill: insideFill && pal.darkPrimary ? "#FEF08A" : pal.accent, stroke: "none" });
            }
            if (p.fillable && isClosedElement(el)) {
              return renderEl(el, { fill: fillCol, "fill-opacity": "0.9", stroke: pal.stroke });
            }
            const strokeCol = insideFill && pal.darkPrimary
              ? "#FFFFFF"
              : p.role === "accent"
              ? pal.accent
              : pal.stroke;
            return renderEl(el, { fill: "none", stroke: strokeCol });
          })
          .join("");
        return `<g data-part="${p.part}">${body}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${pal.stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${groups}</svg>`;
  }

  // 5. GLASS (Frosted gradient + top-left specular highlight, pure SVG)
  if (style === "glass") {
    const defs = `<defs><linearGradient id="${uid}-bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#60A5FA" stop-opacity="0.38"/><stop offset="60%" stop-color="#93C5FD" stop-opacity="0.18"/><stop offset="100%" stop-color="#F5B700" stop-opacity="0.24"/></linearGradient><linearGradient id="${uid}-hi" x1="0%" y1="0%" x2="70%" y2="70%"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.82"/><stop offset="55%" stop-color="#FFFFFF" stop-opacity="0.06"/></linearGradient></defs>`;
    const groups = icon.parts
      .map((p) => {
        const body = p.elements
          .map((el) => {
            if (isTinyDot(el)) return renderEl(el, { fill: "#F5B700", stroke: "none" });
            if (p.fillable && isClosedElement(el)) {
              const base = renderEl(el, { fill: `url(#${uid}-bg)`, stroke: "#1E40AF", "stroke-opacity": "0.8" });
              const sheen = renderEl(el, { fill: `url(#${uid}-hi)`, stroke: "none" });
              return base + sheen;
            }
            return renderEl(el, { fill: "none", stroke: p.role === "accent" ? "#D97706" : "#1E3A8A", "stroke-opacity": "0.86" });
          })
          .join("");
        return `<g data-part="${p.part}">${body}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${defs}${groups}</svg>`;
  }

  // 6. CLAY (Soft 3D radial shading + inner highlight + soft drop shadow, pure SVG)
  if (style === "clay") {
    const defs = `<defs><radialGradient id="${uid}-p" cx="30%" cy="25%" r="75%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="52%" stop-color="#D9E6FA"/><stop offset="100%" stop-color="#9BB7E8"/></radialGradient><radialGradient id="${uid}-a" cx="30%" cy="25%" r="75%"><stop offset="0%" stop-color="#FFF5C2"/><stop offset="55%" stop-color="#F5B700"/><stop offset="100%" stop-color="#C98A00"/></radialGradient><filter id="${uid}-sh" filterUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32"><feDropShadow dx="0" dy="1.15" stdDeviation="0.85" flood-color="#0F172A" flood-opacity="0.24"/></filter></defs>`;
    const clayW = +(w * 0.92).toFixed(2);
    const groups = icon.parts
      .map((p) => {
        const grad = p.role === "accent" ? `url(#${uid}-a)` : `url(#${uid}-p)`;
        const body = p.elements
          .map((el) => {
            if (isTinyDot(el)) return renderEl(el, { fill: `url(#${uid}-a)`, stroke: "#92400E", "stroke-width": "0.4" });
            if (p.fillable && isClosedElement(el)) {
              const shape = renderEl(el, { fill: grad, stroke: "#334155", "stroke-width": String(clayW) });
              const hi = renderEl(el, { fill: "none", stroke: "#FFFFFF", "stroke-opacity": "0.7", "stroke-width": "0.65", transform: "translate(-0.25,-0.25)" });
              return shape + hi;
            }
            return renderEl(el, { fill: "none", stroke: p.role === "accent" ? "#D97706" : "#334155", "stroke-width": String(+(w * 1.05).toFixed(2)) });
          })
          .join("");
        return `<g data-part="${p.part}" filter="url(#${uid}-sh)">${body}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#334155" stroke-width="${clayW}" stroke-linecap="round" stroke-linejoin="round">${defs}${groups}</svg>`;
  }

  // 7. PIXEL (Deterministic 24x24 pixel-art grid, crisp & bold at default 1.75 weight)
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

  // 8. STICKER (White die-cut outline + soft drop shadow over vibrant multicolor fills with smart contrast)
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
              return renderEl(el, { fill: insideFill && pal.darkPrimary ? "#FEF08A" : pal.accent, stroke: "none" });
            }
            if (p.fillable && isClosedElement(el)) {
              return renderEl(el, { fill: fillCol, "fill-opacity": "0.94", stroke: pal.stroke });
            }
            const strokeCol = insideFill && pal.darkPrimary
              ? "#FFFFFF"
              : p.role === "accent"
              ? pal.accent
              : pal.stroke;
            return renderEl(el, { fill: "none", stroke: strokeCol });
          })
          .join("");
        return `<g data-part="${p.part}">${body}</g>`;
      })
      .join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${pal.stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${defs}<g transform="translate(2.1 2.1) scale(0.825)"><g filter="url(#${uid}-st)">${backing}</g>${fgGroups}</g></svg>`;
  }

  // 9. SKETCH (Seeded hand-drawn wobble + double-pass pencil stroke)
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

  // 10. NEON (Electric glow stroke on dark obsidian backing)
  const defs = `<defs><filter id="${uid}-gl" filterUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36"><feGaussianBlur stdDeviation="0.95" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  const neonW = +(w * 0.85).toFixed(2);
  const groups = icon.parts
    .map((p) => {
      const col = p.role === "accent" ? "#F5B700" : "#38BDF8";
      const body = p.elements
        .map((el) => {
          if (isTinyDot(el)) return renderEl(el, { fill: "#F5B700", stroke: "none" });
          return renderEl(el, { fill: "none", stroke: col });
        })
        .join("");
      return `<g data-part="${p.part}">${body}</g>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="${neonW}" stroke-linecap="round" stroke-linejoin="round">${defs}<rect x="0.5" y="0.5" width="23" height="23" rx="5.5" fill="#0B0E17" stroke="#1E293B" stroke-width="0.6"/><g transform="translate(1.8 1.8) scale(0.85)" filter="url(#${uid}-gl)">${groups}</g></svg>`;
}
