export type SoundFamily = "filipino" | "dev-ai" | "ui" | "3d";

export interface SoundSpec {
  family: SoundFamily;
  pitch?: number;      // base frequency in Hz
  panStart?: number;   // -0.5 to +0.5
  panEnd?: number;     // -0.5 to +0.5
  duration?: number;   // seconds (0.08 to 0.30)
  interval?: number;   // optional second note multiplier (e.g., 1.25)
}

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx) {
    sharedCtx = new Ctor();
  }
  return sharedCtx;
}

/**
 * Call synchronously inside a user tap/click handler to unlock iOS/mobile Safari audio.
 */
export function unlockAudio(): boolean {
  const ctx = getAudioContext();
  if (!ctx) return false;
  if (ctx.state === "suspended") {
    void ctx.resume();
  }
  try {
    const buffer = ctx.createBuffer(1, 1, 22050);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(ctx.destination);
    src.start(0);
  } catch {
    // ignore if already unlocked
  }
  return true;
}

function createStereoDestination(
  ctx: AudioContext,
  panStart: number,
  panEnd: number,
  now: number,
  dur: number
): AudioNode {
  if (typeof ctx.createStereoPanner === "function") {
    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(Math.max(-0.8, Math.min(0.8, panStart)), now);
    if (panEnd !== panStart) {
      panner.pan.linearRampToValueAtTime(Math.max(-0.8, Math.min(0.8, panEnd)), now + dur);
    }
    panner.connect(ctx.destination);
    return panner;
  }
  return ctx.destination;
}

export function playIconSound(spec: SoundSpec, volume = 0.25): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    void ctx.resume();
  }

  const now = ctx.currentTime;
  const vol = Math.max(0.01, Math.min(0.5, volume)) * 0.42;
  const dur = Math.max(0.08, Math.min(0.3, spec.duration ?? 0.18));
  const panStart = spec.panStart ?? 0;
  const panEnd = spec.panEnd ?? panStart;
  const dest = createStereoDestination(ctx, panStart, panEnd, now, dur);

  if (spec.family === "filipino") {
    // Warm wooden marimba & kulintang-inspired gong harmonics
    const base = spec.pitch ?? 440;
    const notes = spec.interval ? [base, base * spec.interval] : [base];
    notes.forEach((freq, idx) => {
      const t0 = now + idx * 0.065;
      const d = dur * (idx === 0 ? 1 : 0.85);

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator(); // kulintang/marimba overtone (~2.76x)
      const g1 = ctx.createGain();
      const g2 = ctx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(freq, t0);
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2.76, t0);

      g1.gain.setValueAtTime(0.0001, t0);
      g1.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
      g1.gain.exponentialRampToValueAtTime(0.0001, t0 + d);

      g2.gain.setValueAtTime(0.0001, t0);
      g2.gain.exponentialRampToValueAtTime(vol * 0.24, t0 + 0.005);
      g2.gain.exponentialRampToValueAtTime(0.0001, t0 + d * 0.45);

      osc1.connect(g1).connect(dest);
      osc2.connect(g2).connect(dest);
      osc1.start(t0);
      osc2.start(t0);
      osc1.stop(t0 + d + 0.02);
      osc2.stop(t0 + d + 0.02);
    });
  } else if (spec.family === "dev-ai") {
    // Clean digital blip & soft 2-op FM synthesis
    const base = spec.pitch ?? 560;
    const carrier = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    const outGain = ctx.createGain();

    carrier.type = "sine";
    carrier.frequency.setValueAtTime(base, now);
    if (spec.interval) {
      carrier.frequency.exponentialRampToValueAtTime(base * spec.interval, now + dur * 0.65);
    }

    mod.type = "sine";
    mod.frequency.setValueAtTime(base * 2, now);
    modGain.gain.setValueAtTime(base * 0.35, now);
    modGain.gain.exponentialRampToValueAtTime(1, now + dur * 0.6);

    outGain.gain.setValueAtTime(0.0001, now);
    outGain.gain.exponentialRampToValueAtTime(vol * 0.78, now + 0.006);
    outGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    mod.connect(modGain).connect(carrier.frequency);
    carrier.connect(outGain).connect(dest);
    mod.start(now);
    carrier.start(now);
    mod.stop(now + dur + 0.02);
    carrier.stop(now + dur + 0.02);
  } else if (spec.family === "ui") {
    // Gentle organic click / soft pop
    const base = spec.pitch ?? 620;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * (spec.interval ?? 0.62), now + dur);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol * 0.72, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain).connect(dest);
    osc.start(now);
    osc.stop(now + dur + 0.015);
  } else {
    // 3D hero warm studio chime (two-note harmonic swell)
    const base = spec.pitch ?? 392;
    [1, 1.5].forEach((mult, idx) => {
      const t0 = now + idx * 0.045;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(base * mult, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol * 0.65, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain).connect(dest);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    });
  }
}
