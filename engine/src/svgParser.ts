import type { BaseIconMeta, ParsedBaseIcon, ParsedEl, ParsedPart } from "./schema.js";

export type Point = [number, number];

export function parseAttrs(attrStr: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)\s*=\s*"([^"]*)"/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(attrStr)) !== null) {
    out[m[1]] = m[2];
  }
  return out;
}

export function parseBaseSvg(svgContent: string, meta: BaseIconMeta): ParsedBaseIcon {
  const svgOpenMatch = svgContent.match(/<svg\s+([^>]*)>/i);
  const svgAttrs = svgOpenMatch ? parseAttrs(svgOpenMatch[1]) : {};

  const parts: ParsedPart[] = [];
  const groupRe = /<g\s+[^>]*data-part="([^"]+)"[^>]*>([\s\S]*?)<\/g>/gi;
  let gm: RegExpExecArray | null;
  while ((gm = groupRe.exec(svgContent)) !== null) {
    const partName = gm[1];
    const inner = gm[2];
    const elements: ParsedEl[] = [];
    const elRe = /<(path|rect|circle|ellipse)\s+([^>]*?)\/?\s*>/gi;
    let em: RegExpExecArray | null;
    while ((em = elRe.exec(inner)) !== null) {
      elements.push({
        tag: em[1].toLowerCase() as ParsedEl["tag"],
        attrs: parseAttrs(em[2]),
      });
    }
    const role: "primary" | "accent" = meta.accentParts.includes(partName) ? "accent" : "primary";
    const fillable = meta.fillableParts.includes(partName);
    parts.push({ part: partName, role, fillable, elements });
  }

  return {
    meta,
    viewBox: svgAttrs.viewBox ?? "",
    width: svgAttrs.width ?? "",
    height: svgAttrs.height ?? "",
    parts,
  };
}

export function isClosedElement(el: ParsedEl): boolean {
  if (el.tag === "rect" || el.tag === "circle" || el.tag === "ellipse") return true;
  const d = (el.attrs.d ?? "").trim();
  return /[zZ]\s*$/.test(d);
}

/**
 * Samples an SVG path string into an array of polylines (one per subpath).
 * Supports M/m, L/l, H/h, V/v, C/c, S/s, Q/q, A/a, Z/z cleanly on 24x24 icons.
 */
export function samplePathPolylines(d: string, curveSteps = 10): Point[][] {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+)(?:[eE][-+]?\d+)?/g) ?? [];
  const polylines: Point[][] = [];
  let cur: Point[] = [];
  let idx = 0;
  let cmd = "";
  let cx = 0, cy = 0, sx = 0, sy = 0;
  let lastCpx = 0, lastCpy = 0;

  const num = () => Number(tokens[idx++] ?? 0);
  const isNum = () => idx < tokens.length && !/^[a-zA-Z]$/.test(tokens[idx]);

  while (idx < tokens.length) {
    if (/^[a-zA-Z]$/.test(tokens[idx])) {
      cmd = tokens[idx++];
    }
    switch (cmd) {
      case "M":
      case "m": {
        const rel = cmd === "m";
        const nx = (rel ? cx : 0) + num();
        const ny = (rel ? cy : 0) + num();
        if (cur.length > 0) polylines.push(cur);
        cur = [[nx, ny]];
        cx = sx = lastCpx = nx;
        cy = sy = lastCpy = ny;
        cmd = rel ? "l" : "L";
        break;
      }
      case "L":
      case "l": {
        const rel = cmd === "l";
        const nx = (rel ? cx : 0) + num();
        const ny = (rel ? cy : 0) + num();
        cur.push([nx, ny]);
        cx = nx; cy = ny;
        break;
      }
      case "H":
      case "h": {
        const rel = cmd === "h";
        const nx = (rel ? cx : 0) + num();
        cur.push([nx, cy]);
        cx = nx;
        break;
      }
      case "V":
      case "v": {
        const rel = cmd === "v";
        const ny = (rel ? cy : 0) + num();
        cur.push([cx, ny]);
        cy = ny;
        break;
      }
      case "C":
      case "c": {
        const rel = cmd === "c";
        const x1 = (rel ? cx : 0) + num();
        const y1 = (rel ? cy : 0) + num();
        const x2 = (rel ? cx : 0) + num();
        const y2 = (rel ? cy : 0) + num();
        const x = (rel ? cx : 0) + num();
        const y = (rel ? cy : 0) + num();
        for (let i = 1; i <= curveSteps; i++) {
          const t = i / curveSteps;
          const mt = 1 - t;
          const px = mt*mt*mt*cx + 3*mt*mt*t*x1 + 3*mt*t*t*x2 + t*t*t*x;
          const py = mt*mt*mt*cy + 3*mt*mt*t*y1 + 3*mt*t*t*y2 + t*t*t*y;
          cur.push([px, py]);
        }
        lastCpx = x2; lastCpy = y2;
        cx = x; cy = y;
        break;
      }
      case "S":
      case "s": {
        const rel = cmd === "s";
        const x1 = 2 * cx - lastCpx;
        const y1 = 2 * cy - lastCpy;
        const x2 = (rel ? cx : 0) + num();
        const y2 = (rel ? cy : 0) + num();
        const x = (rel ? cx : 0) + num();
        const y = (rel ? cy : 0) + num();
        for (let i = 1; i <= curveSteps; i++) {
          const t = i / curveSteps;
          const mt = 1 - t;
          cur.push([
            mt*mt*mt*cx + 3*mt*mt*t*x1 + 3*mt*t*t*x2 + t*t*t*x,
            mt*mt*mt*cy + 3*mt*mt*t*y1 + 3*mt*t*t*y2 + t*t*t*y,
          ]);
        }
        lastCpx = x2; lastCpy = y2;
        cx = x; cy = y;
        break;
      }
      case "Q":
      case "q": {
        const rel = cmd === "q";
        const x1 = (rel ? cx : 0) + num();
        const y1 = (rel ? cy : 0) + num();
        const x = (rel ? cx : 0) + num();
        const y = (rel ? cy : 0) + num();
        for (let i = 1; i <= curveSteps; i++) {
          const t = i / curveSteps;
          const mt = 1 - t;
          cur.push([mt*mt*cx + 2*mt*t*x1 + t*t*x, mt*mt*cy + 2*mt*t*y1 + t*t*y]);
        }
        lastCpx = x1; lastCpy = y1;
        cx = x; cy = y;
        break;
      }
      case "A":
      case "a": {
        const rel = cmd === "a";
        let rx = Math.abs(num());
        let ry = Math.abs(num());
        const rot = (num() * Math.PI) / 180;
        const largeArc = num() !== 0;
        const sweep = num() !== 0;
        const x = (rel ? cx : 0) + num();
        const y = (rel ? cy : 0) + num();
        if (rx < 1e-4 || ry < 1e-4) {
          cur.push([x, y]);
        } else {
          // Exact SVG arc center parameterization
          const dx2 = (cx - x) / 2;
          const dy2 = (cy - y) / 2;
          const cosR = Math.cos(rot), sinR = Math.sin(rot);
          const x1p = cosR * dx2 + sinR * dy2;
          const y1p = -sinR * dx2 + cosR * dy2;
          let lambda = (x1p*x1p)/(rx*rx) + (y1p*y1p)/(ry*ry);
          if (lambda > 1) { const s = Math.sqrt(lambda); rx *= s; ry *= s; }
          const numTerm = Math.max(0, rx*rx*ry*ry - rx*rx*y1p*y1p - ry*ry*x1p*x1p);
          const denTerm = rx*rx*y1p*y1p + ry*ry*x1p*x1p;
          const factor = denTerm > 1e-9 ? Math.sqrt(numTerm / denTerm) * (largeArc === sweep ? -1 : 1) : 0;
          const cxp = factor * ((rx * y1p) / ry);
          const cyp = factor * (-(ry * x1p) / rx);
          const centerX = cosR * cxp - sinR * cyp + (cx + x) / 2;
          const centerY = sinR * cxp + cosR * cyp + (cy + y) / 2;
          const angle = (ux: number, uy: number, vx: number, vy: number) => {
            const dot = ux*vx + uy*vy;
            const len = Math.hypot(ux, uy) * Math.hypot(vx, vy);
            const a = Math.acos(Math.max(-1, Math.min(1, dot / (len || 1))));
            return ux*vy - uy*vx < 0 ? -a : a;
          };
          const theta1 = angle(1, 0, (x1p - cxp)/rx, (y1p - cyp)/ry);
          let dTheta = angle((x1p - cxp)/rx, (y1p - cyp)/ry, (-x1p - cxp)/rx, (-y1p - cyp)/ry);
          if (!sweep && dTheta > 0) dTheta -= 2 * Math.PI;
          if (sweep && dTheta < 0) dTheta += 2 * Math.PI;
          const steps = Math.max(curveSteps, Math.ceil((Math.abs(dTheta) / (Math.PI / 2)) * 6));
          for (let i = 1; i <= steps; i++) {
            const th = theta1 + (dTheta * i) / steps;
            const px = centerX + rx * Math.cos(th) * cosR - ry * Math.sin(th) * sinR;
            const py = centerY + rx * Math.cos(th) * sinR + ry * Math.sin(th) * cosR;
            cur.push([px, py]);
          }
        }
        cx = x; cy = y;
        break;
      }
      case "Z":
      case "z": {
        if (cur.length > 0) cur.push([sx, sy]);
        cx = sx; cy = sy;
        if (!isNum()) break;
        break;
      }
      default:
        idx++;
    }
  }
  if (cur.length > 0) polylines.push(cur);
  return polylines;
}

export function sampleElementPolylines(el: ParsedEl): Point[][] {
  if (el.tag === "path") {
    return samplePathPolylines(el.attrs.d ?? "");
  }
  if (el.tag === "rect") {
    const x = Number(el.attrs.x ?? 0);
    const y = Number(el.attrs.y ?? 0);
    const w = Number(el.attrs.width ?? 0);
    const h = Number(el.attrs.height ?? 0);
    const r = Math.min(Number(el.attrs.rx ?? 0), w / 2, h / 2);
    if (r <= 0.1) {
      return [[[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]];
    }
    const pts: Point[] = [];
    const arc = (cx: number, cy: number, a0: number, a1: number) => {
      for (let i = 0; i <= 4; i++) {
        const a = a0 + ((a1 - a0) * i) / 4;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
    };
    arc(x + w - r, y + r, -Math.PI / 2, 0);
    arc(x + w - r, y + h - r, 0, Math.PI / 2);
    arc(x + r, y + h - r, Math.PI / 2, Math.PI);
    arc(x + r, y + r, Math.PI, (3 * Math.PI) / 2);
    pts.push(pts[0]);
    return [pts];
  }
  if (el.tag === "circle" || el.tag === "ellipse") {
    const cx = Number(el.attrs.cx ?? 0);
    const cy = Number(el.attrs.cy ?? 0);
    const rx = Number(el.tag === "circle" ? el.attrs.r ?? 0 : el.attrs.rx ?? 0);
    const ry = Number(el.tag === "circle" ? el.attrs.r ?? 0 : el.attrs.ry ?? 0);
    const steps = rx <= 1.5 ? 8 : 20;
    const pts: Point[] = [];
    for (let i = 0; i <= steps; i++) {
      const a = (2 * Math.PI * i) / steps;
      pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return [pts];
  }
  return [];
}
