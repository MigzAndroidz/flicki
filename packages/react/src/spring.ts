export interface SpringConfig {
  stiffness?: number;
  damping?: number;
  mass?: number;
  velocity?: number;
}

export interface PartMotionSpec {
  part: string;
  origin?: string;
  duration?: number;
  delay?: number;
  spring?: SpringConfig;
  kind:
    | "translateX"
    | "translateY"
    | "launch"
    | "rotate"
    | "spin"
    | "pendulum"
    | "scalePulse"
    | "heartbeat"
    | "flicker"
    | "draw"
    | "blink"
    | "tilt";
  amount?: number;
  amountY?: number;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Integrates a damped harmonic oscillator (RK4) from 0 toward target=1
 * and returns normalized spring curve samples [0..1] (with natural overshoot).
 */
export function sampleSpringCurve(
  steps = 24,
  { stiffness = 360, damping = 18, mass = 1, velocity = 0 }: SpringConfig = {}
): number[] {
  const dt = 0.016;
  let x = 0;
  let v = velocity;
  const out: number[] = [];
  for (let i = 0; i <= steps; i++) {
    out.push(x);
    const a = (stiffness * (1 - x) - damping * v) / mass;
    v += a * dt;
    x += v * dt;
  }
  out[out.length - 1] = 1;
  return out;
}

/**
 * Generates an impulse-return spring curve (starts at 0, overshoots to peak, settles back to 0).
 */
export function sampleImpulseCurve(
  steps = 26,
  { stiffness = 340, damping = 16, mass = 1 }: SpringConfig = {}
): number[] {
  const dt = 0.016;
  let x = 0;
  let v = 14;
  const out: number[] = [];
  let maxAbs = 0.0001;
  for (let i = 0; i <= steps; i++) {
    out.push(x);
    if (Math.abs(x) > maxAbs) maxAbs = Math.abs(x);
    const a = (-stiffness * x - damping * v) / mass;
    v += a * dt;
    x += v * dt;
  }
  const normalized = out.map((val) => val / maxAbs);
  normalized[0] = 0;
  normalized[normalized.length - 1] = 0;
  return normalized;
}

export function runPartAnimation(el: Element, spec: PartMotionSpec): Animation | null {
  if (typeof (el as HTMLElement).animate !== "function") return null;
  const svgEl = el as SVGElement;
  svgEl.style.transformBox = "fill-box";
  svgEl.style.transformOrigin = spec.origin ?? "center";

  const duration = spec.duration ?? 460;
  const delay = spec.delay ?? 0;
  const amt = spec.amount ?? 1;
  const amtY = spec.amountY ?? 0;
  let keyframes: Keyframe[] = [];

  if (spec.kind === "translateX") {
    const curve = sampleImpulseCurve(24, spec.spring);
    keyframes = curve.map((c) => ({ transform: `translateX(${(c * amt).toFixed(2)}px)` }));
  } else if (spec.kind === "translateY") {
    const curve = sampleImpulseCurve(24, spec.spring);
    keyframes = curve.map((c) => ({ transform: `translateY(${(c * amt).toFixed(2)}px)` }));
  } else if (spec.kind === "launch") {
    const curve = sampleImpulseCurve(26, { stiffness: 280, damping: 14, ...spec.spring });
    keyframes = curve.map((c) => ({
      transform: `translate(${(c * amt).toFixed(2)}px, ${(c * amtY).toFixed(2)}px)`,
    }));
  } else if (spec.kind === "rotate") {
    const curve = sampleSpringCurve(24, spec.spring);
    keyframes = curve.map((c) => ({ transform: `rotate(${(c * amt).toFixed(2)}deg)` }));
  } else if (spec.kind === "spin") {
    const curve = sampleSpringCurve(28, { stiffness: 220, damping: 18, ...spec.spring });
    keyframes = curve.map((c) => ({ transform: `rotate(${(c * amt).toFixed(2)}deg)` }));
  } else if (spec.kind === "pendulum" || spec.kind === "tilt") {
    const curve = sampleImpulseCurve(28, { stiffness: 260, damping: 10, ...spec.spring });
    keyframes = curve.map((c) => ({ transform: `rotate(${(c * amt).toFixed(2)}deg)` }));
  } else if (spec.kind === "scalePulse") {
    const curve = sampleImpulseCurve(24, spec.spring);
    keyframes = curve.map((c) => ({ transform: `scale(${(1 + c * amt).toFixed(3)})` }));
  } else if (spec.kind === "heartbeat") {
    keyframes = [
      { transform: "scale(1)", offset: 0 },
      { transform: "scale(1.22)", offset: 0.16 },
      { transform: "scale(0.98)", offset: 0.32 },
      { transform: "scale(1.16)", offset: 0.52 },
      { transform: "scale(0.99)", offset: 0.74 },
      { transform: "scale(1)", offset: 1 },
    ];
  } else if (spec.kind === "flicker") {
    keyframes = [
      { opacity: 1, offset: 0 },
      { opacity: 0.2, offset: 0.14 },
      { opacity: 0.95, offset: 0.28 },
      { opacity: 0.15, offset: 0.44 },
      { opacity: 0.85, offset: 0.62 },
      { opacity: 1, offset: 1 },
    ];
  } else if (spec.kind === "blink") {
    keyframes = [
      { opacity: 1, offset: 0 },
      { opacity: 0.1, offset: 0.22 },
      { opacity: 1, offset: 0.46 },
      { opacity: 0.1, offset: 0.7 },
      { opacity: 1, offset: 1 },
    ];
  } else if (spec.kind === "draw") {
    const paths = Array.from(el.querySelectorAll("path, line, polyline"));
    const targets = paths.length > 0 ? paths : [el];
    let lastAnim: Animation | null = null;
    for (const p of targets) {
      const len = typeof (p as SVGGeometryElement).getTotalLength === "function"
        ? Math.ceil((p as SVGGeometryElement).getTotalLength())
        : 32;
      lastAnim = (p as HTMLElement).animate(
        [
          { strokeDasharray: `${len}`, strokeDashoffset: `${len}` },
          { strokeDasharray: `${len}`, strokeDashoffset: "0" },
        ],
        { duration, delay, easing: "cubic-bezier(0.22, 1.25, 0.36, 1)", fill: "none" }
      );
    }
    return lastAnim;
  }

  return (el as HTMLElement).animate(keyframes, {
    duration,
    delay,
    easing: "linear",
    fill: "none",
  });
}

export function runFlickBurst(el: Element, delay = 220): Animation | null {
  if (typeof (el as HTMLElement).animate !== "function") return null;
  const svgEl = el as SVGElement;
  svgEl.style.transformBox = "fill-box";
  svgEl.style.transformOrigin = "center";
  return (el as HTMLElement).animate(
    [
      { opacity: 0, transform: "scale(0.65) rotate(-10deg)", offset: 0 },
      { opacity: 0.58, transform: "scale(1.06) rotate(8deg)", offset: 0.45 },
      { opacity: 0, transform: "scale(1.22) rotate(18deg)", offset: 1 },
    ],
    {
      duration: 280,
      delay,
      easing: "cubic-bezier(0.2, 0.9, 0.3, 1)",
      fill: "none",
    }
  );
}
