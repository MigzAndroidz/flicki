import type { CategoryName, SoundPreset } from "./generatedStyleEngine";

export type SoundFamily = CategoryName | "filipino" | "dev-ai" | "ui" | "hero-3d";

export interface SoundSpec {
  preset?: SoundPreset;
  family: SoundFamily;
  pitch?: number;
  panStart?: number;
  panEnd?: number;
  duration?: number;
  interval?: number;
}

export const SOUND_DESCRIPTIONS: Record<SoundPreset, string> = {
  bell: "Metallic harmonic ding",
  honk: "Short warm jeepney two tone horn",
  buzz: "Soft insect flutter buzz",
  whoosh: "Airy launch whoosh sweep",
  thump: "Gentle double heartbeat thump",
  keyclick: "Crisp mechanical key click",
  rain: "Soft filtered rain and wind hiss",
  coin: "Bright metallic peso coin clink",
  chime: "Two note ascending success chime",
  crumple: "Short paper crumple noise burst",
  shutter: "Dual click camera shutter",
  lock: "Crisp metallic latch click",
  swoosh: "Light mail and send swoosh",
  pop: "Soft tactile bubble pop",
  sparkle: "Shimmering high AI arpeggio",
  water: "Gentle water droplet bloop",
  wood: "Warm bamboo marimba knock",
  zip: "Quick slider and toggle zip",
  ping: "Clean network sonar ping",
  tick: "Precise clock escapement tick",
  snap: "Crisp bookmark and pin snap",
  drum: "Soft fiesta percussive tap",
  chirp: "Gentle bird and nature chirp",
  flick: "Subtle spring flick tap",
};

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
  const len = Math.floor(ctx.sampleRate * 0.4);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buf;
  return buf;
}

export function unlockAudio(): void {
  getCtx();
}

function fallbackPresetForFamily(family: SoundFamily): SoundPreset {
  if (family === "filipino") return "wood";
  if (family === "dev-ai") return "keyclick";
  if (family === "weather-nature") return "water";
  if (family === "commerce-finance") return "coin";
  if (family === "education") return "wood";
  if (family === "health") return "thump";
  return "pop";
}

function tone(
  ctx: AudioContext,
  dest: AudioNode,
  type: OscillatorType,
  f0: number,
  f1: number,
  t0: number,
  dur: number,
  peak: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(Math.max(40, f0), t0);
  if (f1 !== f0) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t0 + dur);
  }
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + Math.min(0.012, dur * 0.2));
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(dest);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function filteredNoise(
  ctx: AudioContext,
  dest: AudioNode,
  filterType: BiquadFilterType,
  freq0: number,
  freq1: number,
  q: number,
  t0: number,
  dur: number,
  peak: number
) {
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.Q.setValueAtTime(q, t0);
  filter.frequency.setValueAtTime(freq0, t0);
  if (freq1 !== freq0) {
    filter.frequency.exponentialRampToValueAtTime(freq1, t0 + dur);
  }
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + Math.min(0.018, dur * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(gain).connect(dest);
  src.start(t0);
  src.stop(t0 + dur + 0.02);
}

export function playSoundPreset(preset: SoundPreset, volume = 0.22): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const v = Math.min(0.45, Math.max(0.02, volume));
  const dest = ctx.destination;

  switch (preset) {
    case "bell":
      tone(ctx, dest, "sine", 880, 876, now, 0.28, v * 0.55);
      tone(ctx, dest, "triangle", 1760, 1750, now, 0.16, v * 0.28);
      break;
    case "honk":
      tone(ctx, dest, "sawtooth", 340, 348, now, 0.11, v * 0.22);
      tone(ctx, dest, "triangle", 425, 430, now, 0.11, v * 0.25);
      tone(ctx, dest, "sawtooth", 340, 336, now + 0.13, 0.13, v * 0.2);
      tone(ctx, dest, "triangle", 425, 420, now + 0.13, 0.13, v * 0.22);
      break;
    case "buzz":
      tone(ctx, dest, "sawtooth", 190, 235, now, 0.09, v * 0.2);
      tone(ctx, dest, "sawtooth", 215, 175, now + 0.08, 0.1, v * 0.18);
      break;
    case "whoosh":
      filteredNoise(ctx, dest, "bandpass", 320, 2200, 1.4, now, 0.24, v * 0.55);
      tone(ctx, dest, "sine", 180, 520, now, 0.2, v * 0.18);
      break;
    case "thump":
      tone(ctx, dest, "sine", 135, 58, now, 0.11, v * 0.65);
      tone(ctx, dest, "sine", 118, 52, now + 0.12, 0.13, v * 0.5);
      break;
    case "keyclick":
      filteredNoise(ctx, dest, "highpass", 1800, 3200, 1.2, now, 0.032, v * 0.45);
      tone(ctx, dest, "triangle", 1100, 420, now, 0.035, v * 0.35);
      break;
    case "rain":
      filteredNoise(ctx, dest, "bandpass", 1600, 900, 0.8, now, 0.3, v * 0.42);
      break;
    case "coin":
      tone(ctx, dest, "sine", 1318, 1318, now, 0.12, v * 0.45);
      tone(ctx, dest, "sine", 1975, 1975, now + 0.055, 0.22, v * 0.42);
      break;
    case "chime":
      tone(ctx, dest, "sine", 587.3, 587.3, now, 0.16, v * 0.45);
      tone(ctx, dest, "sine", 880, 880, now + 0.07, 0.24, v * 0.48);
      break;
    case "crumple":
      filteredNoise(ctx, dest, "bandpass", 1400, 2600, 1.6, now, 0.07, v * 0.45);
      filteredNoise(ctx, dest, "bandpass", 2200, 900, 1.4, now + 0.06, 0.1, v * 0.4);
      break;
    case "shutter":
      filteredNoise(ctx, dest, "highpass", 2200, 4000, 1.0, now, 0.025, v * 0.5);
      filteredNoise(ctx, dest, "bandpass", 1500, 900, 1.2, now + 0.055, 0.035, v * 0.45);
      break;
    case "lock":
      tone(ctx, dest, "triangle", 680, 280, now, 0.04, v * 0.42);
      tone(ctx, dest, "sine", 980, 1180, now + 0.045, 0.06, v * 0.38);
      break;
    case "swoosh":
      filteredNoise(ctx, dest, "bandpass", 600, 2600, 1.8, now, 0.16, v * 0.42);
      break;
    case "pop":
      tone(ctx, dest, "sine", 340, 740, now, 0.065, v * 0.52);
      break;
    case "sparkle":
      tone(ctx, dest, "sine", 1046, 1046, now, 0.11, v * 0.32);
      tone(ctx, dest, "sine", 1318, 1318, now + 0.045, 0.12, v * 0.32);
      tone(ctx, dest, "sine", 1568, 1568, now + 0.09, 0.18, v * 0.35);
      break;
    case "water":
      tone(ctx, dest, "sine", 380, 880, now, 0.11, v * 0.48);
      break;
    case "wood":
      tone(ctx, dest, "triangle", 460, 220, now, 0.085, v * 0.55);
      tone(ctx, dest, "sine", 920, 620, now, 0.045, v * 0.25);
      break;
    case "zip":
      tone(ctx, dest, "triangle", 320, 1280, now, 0.09, v * 0.35);
      break;
    case "ping":
      tone(ctx, dest, "sine", 1180, 1175, now, 0.24, v * 0.42);
      break;
    case "tick":
      tone(ctx, dest, "triangle", 1500, 600, now, 0.028, v * 0.45);
      break;
    case "snap":
      filteredNoise(ctx, dest, "highpass", 2400, 4200, 1.5, now, 0.028, v * 0.45);
      tone(ctx, dest, "sine", 820, 440, now, 0.04, v * 0.35);
      break;
    case "drum":
      tone(ctx, dest, "sine", 190, 78, now, 0.13, v * 0.62);
      filteredNoise(ctx, dest, "lowpass", 650, 250, 0.9, now, 0.05, v * 0.25);
      break;
    case "chirp":
      tone(ctx, dest, "sine", 1250, 1950, now, 0.075, v * 0.38);
      tone(ctx, dest, "sine", 1650, 2250, now + 0.08, 0.085, v * 0.34);
      break;
    case "flick":
    default:
      tone(ctx, dest, "sine", 480, 760, now, 0.07, v * 0.42);
      break;
  }
}

export function playIconSound(spec: SoundSpec, volume = 0.22): void {
  const preset = spec.preset ?? fallbackPresetForFamily(spec.family);
  playSoundPreset(preset, volume);
}
