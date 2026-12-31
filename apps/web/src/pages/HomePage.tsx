import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  STYLES,
  WEIGHTS,
  STYLE_DESCRIPTIONS,
  unlockAudio,
  PhSun,
  type StyleName,
  type WeightValue,
} from "flicki-react";
import { ICON_COMPONENTS, MANIFEST } from "../iconRegistry";

const ORBIT_NODES: Array<{
  slug: string;
  style: StyleName;
  left: string;
  top: string;
  delay: string;
  neon?: boolean;
}> = [
  { slug: "jeepney", style: "kulay", left: "22%", top: "19%", delay: "0s" },
  { slug: "bahay-kubo", style: "duotone", left: "78%", top: "19%", delay: "0.9s" },
  { slug: "agent", style: "glass", left: "13%", top: "50%", delay: "0.4s" },
  { slug: "deploy", style: "neon", left: "87%", top: "50%", delay: "1.2s", neon: true },
  { slug: "bell", style: "clay", left: "22%", top: "79%", delay: "0.7s" },
  { slug: "heart", style: "sticker", left: "78%", top: "79%", delay: "1.6s" },
];

const MORPH_SLUGS = ["jeepney", "ph-sun", "deploy", "agent", "heart"];

const SOUND_SHOWCASE = [
  { slug: "bell", label: "Bell", note: "Warm chime" },
  { slug: "jeepney", label: "Jeepney", note: "Horn bounce" },
  { slug: "deploy", label: "Deploy", note: "Lift whoosh" },
  { slug: "heart", label: "Heart", note: "Soft pulse" },
  { slug: "bug", label: "Bug", note: "Playful tap" },
  { slug: "llm-sparkles", label: "Sparkles", note: "Bright shimmer" },
  { slug: "settings", label: "Settings", note: "Crisp tick" },
  { slug: "calendar", label: "Calendar", note: "Page flip" },
];

const PH_SET = [
  { slug: "jeepney", label: "Jeepney" },
  { slug: "bagyo", label: "Bagyo" },
  { slug: "sari-sari-store", label: "Sari sari store" },
  { slug: "bahay-kubo", label: "Bahay kubo" },
  { slug: "tricycle", label: "Tricycle" },
  { slug: "peso-sign", label: "Peso sign" },
  { slug: "barangay-hall", label: "Barangay hall" },
  { slug: "salakot", label: "Salakot" },
];

const DEV_SNIPPET = `import { Jeepney, Deploy, PhSun } from "flicki-react";

export function HeaderActions() {
  return (
    <div className="actions">
      <Jeepney style="kulay" weight={1.75} size={28} trigger="hover" />
      <Deploy style="neon" weight={2.0} size={28} trigger="click" />
      <PhSun style="clay" weight={1.75} size={28} trigger="loop" />
    </div>
  );
}`;

interface HomePageProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function HomePage({ soundEnabled, onToggleSound }: HomePageProps) {
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [morphStyleIdx, setMorphStyleIdx] = useState(3); // start on kulay
  const [morphSlug, setMorphSlug] = useState("jeepney");
  const [morphWeightIdx, setMorphWeightIdx] = useState(4); // 1.75
  const [morphPaused, setMorphPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeStyle: StyleName = STYLES[morphStyleIdx];
  const activeWeight: WeightValue = WEIGHTS[morphWeightIdx] ?? 1.75;
  const MorphIcon = ICON_COMPONENTS[morphSlug] ?? PhSun;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || morphPaused) return;
    const id = window.setInterval(() => {
      setMorphStyleIdx((i) => (i + 1) % STYLES.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [morphPaused]);

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setTilt({ x: nx, y: ny });
  };

  const copyInstall = async () => {
    try {
      await navigator.clipboard.writeText("npm i flicki-react");
      setCopiedInstall(true);
      window.setTimeout(() => setCopiedInstall(false), 1600);
    } catch {
      setCopiedInstall(false);
    }
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(DEV_SNIPPET);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1600);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="hero-sun-wash" aria-hidden="true" />
        <div className="wrap hero-content">
          <div className="origin-badge">
            <span className="spark-dots" aria-hidden="true">
              <i style={{ background: "#F5B700" }} />
              <i style={{ background: "#1D4ED8" }} />
              <i style={{ background: "#DC2626" }} />
            </span>
            <span>Open source · Made in the Philippines</span>
          </div>

          <h1 className="hero-h1">
            Icons that flick<span className="sun-period">.</span>
          </h1>

          <p className="hero-sub">
            Free, open source animated icons for devs. Built with spring physics, 10 deterministic styles, and gentle Web Audio sound.
          </p>

          <div className="hero-actions">
            <Link to="/icons" className="cta cta-primary">
              Browse 4,000 icons
            </Link>
            <a
              href="https://github.com/MigzAndroidz/flicki"
              target="_blank"
              rel="noreferrer"
              className="cta cta-ghost"
            >
              GitHub
            </a>
          </div>

          <div className="install-chip">
            <code className="mono">npm i flicki-react</code>
            <span className="soon-tag">soon</span>
            <button type="button" className="copy-mini" onClick={copyInstall}>
              {copiedInstall ? "Copied" : "Copy"}
            </button>
          </div>

          {/* Living Solar Orbit Centerpiece */}
          <div
            ref={stageRef}
            className="orbit-stage"
            onPointerMove={handleStageMove}
            onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <div className="orbit-ring orbit-ring-1" aria-hidden="true" />
            <div className="orbit-ring orbit-ring-2" aria-hidden="true" />

            <div
              className="orbit-core"
              style={{ transform: `translate(${tilt.x * 0.45}px, ${tilt.y * 0.45}px)` }}
              title="Tap PhSun"
            >
              <PhSun style="outline" weight={2.25} size={46} trigger="hover" sound={soundEnabled} />
            </div>

            {ORBIT_NODES.map((node) => {
              const Icon = ICON_COMPONENTS[node.slug];
              if (!Icon) return null;
              return (
                <div
                  key={node.slug}
                  className={`orbit-node ${node.neon ? "neon-node" : ""}`}
                  style={{
                    left: node.left,
                    top: node.top,
                    transform: `translate(-50%, -50%) translate(${tilt.x * 0.9}px, ${tilt.y * 0.9}px)`,
                    animationDelay: node.delay,
                  }}
                >
                  <Icon
                    style={node.style}
                    weight={1.75}
                    size={36}
                    trigger="hover"
                    sound={soundEnabled}
                  />
                </div>
              );
            })}

            <div className="orbit-hint">Hover or tap any icon to flick</div>
          </div>
        </div>
      </section>

      {/* STYLE MORPH SHOWCASE */}
      <section className="band band-soft">
        <div className="wrap">
          <span className="kicker">Style Engine</span>
          <h2 className="h2">One base icon, ten distinct finishes</h2>
          <p className="lead">
            Every canonical 24px vector compiles into 10 styles and 10 stroke weights without losing its spring animation parts.
          </p>

          <div
            className="morph-grid"
            onMouseEnter={() => setMorphPaused(true)}
            onMouseLeave={() => setMorphPaused(false)}
          >
            <div className={`morph-stage ${activeStyle === "sticker" ? "sticker-surface" : ""}`}>
              <MorphIcon
                style={activeStyle}
                weight={activeWeight}
                size={96}
                trigger="hover"
                sound={soundEnabled}
              />
              <div style={{ textAlign: "center" }}>
                <div
                  className="display"
                  style={{ fontSize: 22, fontWeight: 700, textTransform: "capitalize" }}
                >
                  {activeStyle}
                </div>
                <div style={{ fontSize: 13, color: "var(--ink-secondary)", marginTop: 4 }}>
                  {STYLE_DESCRIPTIONS[activeStyle]}
                </div>
              </div>
              <div className="morph-icon-switcher">
                {MORPH_SLUGS.map((slug) => (
                  <button
                    key={slug}
                    type="button"
                    className={`chip ${morphSlug === slug ? "active" : ""}`}
                    onClick={() => setMorphSlug(slug)}
                  >
                    {slug.replace("-", " ")}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {STYLES.map((st, idx) => (
                  <button
                    key={st}
                    type="button"
                    className={`chip sun-chip ${st === activeStyle ? "active" : ""}`}
                    onClick={() => {
                      setMorphStyleIdx(idx);
                      setMorphPaused(true);
                    }}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <label className="slider-pill">
                <span>Stroke weight</span>
                <input
                  type="range"
                  min={0}
                  max={WEIGHTS.length - 1}
                  step={1}
                  value={morphWeightIdx}
                  onChange={(e) => setMorphWeightIdx(Number(e.target.value))}
                  aria-label="Stroke weight slider"
                />
                <span className="mono" style={{ minWidth: 36, textAlign: "right" }}>
                  {activeWeight}
                </span>
              </label>

              <p style={{ fontSize: 14, color: "var(--ink-muted)", marginTop: 14, lineHeight: 1.6 }}>
                Weights ramp smoothly from 1.0 to 3.0 across all 10 styles. Default weight is 1.75 for crisp legibility on mobile and desktop screens.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MOTION & SOUND */}
      <section className="band">
        <div className="wrap">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 16 }}>
            <div>
              <span className="kicker">Motion & Sound</span>
              <h2 className="h2">Tap to hear the flick</h2>
              <p className="lead">
                Every icon runs a lightweight spring solver with a tiny sun yellow burst and optional synthesized Web Audio sound.
              </p>
            </div>

            <button
              type="button"
              className={`cta ${soundEnabled ? "cta-sun" : "cta-ghost"}`}
              onClick={() => {
                if (!soundEnabled) unlockAudio();
                onToggleSound();
              }}
            >
              <span>{soundEnabled ? "🔊 Sound is on" : "🔇 Enable sound"}</span>
            </button>
          </div>

          <div className="sound-grid">
            {SOUND_SHOWCASE.map((item) => {
              const Icon = ICON_COMPONENTS[item.slug];
              if (!Icon) return null;
              return (
                <div
                  key={item.slug}
                  className="sound-tile"
                  onClick={() => {
                    if (soundEnabled) unlockAudio();
                  }}
                >
                  <Icon
                    style="clay"
                    weight={1.75}
                    size={44}
                    trigger="hover"
                    sound={soundEnabled}
                  />
                  <div style={{ textAlign: "center" }}>
                    <div className="sound-tile-name">{item.label}</div>
                    <div className="sound-tile-note">{item.note}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MADE IN THE PHILIPPINES */}
      <section className="band band-soft">
        <div className="wrap">
          <span className="kicker">Cultural Collection</span>
          <h2 className="h2">Made in the Philippines</h2>
          <p className="lead">
            Built with pride in Manila. Alongside dev and UI essentials, Flicki ships a signature Filipino collection designed big and joyful.
          </p>

          <div className="ph-grid">
            {PH_SET.map((item) => {
              const Icon = ICON_COMPONENTS[item.slug];
              if (!Icon) return null;
              return (
                <Link key={item.slug} to={`/icons?icon=${item.slug}`} className="ph-tile">
                  <Icon
                    style="kulay"
                    weight={1.75}
                    size={48}
                    trigger="hover"
                    sound={soundEnabled}
                  />
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* DEVELOPER SECTION */}
      <section className="band">
        <div className="wrap dev-split">
          <div>
            <span className="kicker">Built for React</span>
            <h2 className="h2">Drop in any icon in two lines</h2>
            <p className="lead" style={{ marginBottom: 22 }}>
              Tree shakeable named exports, zero runtime dependencies, full TypeScript props, and automatic reduced motion support.
            </p>
            <div className="install-chip" style={{ marginBottom: 20 }}>
              <code className="mono">npm i flicki-react</code>
              <span className="soon-tag">coming soon to npm</span>
            </div>
            <div>
              <Link to="/docs" className="cta cta-ghost">
                Read the docs
              </Link>
            </div>
          </div>

          <div className="code-window">
            <div className="code-bar">
              <div className="code-bar-dots">
                <span style={{ background: "#DC2626" }} />
                <span style={{ background: "#F5B700" }} />
                <span style={{ background: "#1D4ED8" }} />
              </div>
              <span className="mono">HeaderActions.tsx</span>
              <button
                type="button"
                onClick={copyCode}
                style={{
                  padding: "4px 10px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.12)",
                  color: "#fff",
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {copiedCode ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="code-pre">
              <code className="mono">{DEV_SNIPPET}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* STATS & ROADMAP */}
      <section className="band">
        <div className="wrap">
          <div className="stats-hero">
            <div>
              <span className="kicker" style={{ color: "var(--sun)" }}>
                Roadmap to 250,000
              </span>
              <div className="stats-big">{MANIFEST.totalIcons.toLocaleString()} icons today</div>
              <p style={{ fontSize: 17, opacity: 0.8, margin: "12px 0 0", maxWidth: 560, lineHeight: 1.6 }}>
                {MANIFEST.baseCount} base icons × {MANIFEST.styleCount} styles × {MANIFEST.weightCount} weights. Every new base icon automatically multiplies by 100.
              </p>
            </div>

            <div className="roadmap-row">
              <div className="roadmap-step now">
                <div style={{ fontSize: 12, opacity: 0.75, fontWeight: 700 }}>v0.3 Now</div>
                <div className="display" style={{ fontSize: 28, fontWeight: 800, margin: "4px 0" }}>4,000</div>
                <div style={{ fontSize: 13, opacity: 0.75 }}>40 base icons</div>
              </div>
              <div className="roadmap-step">
                <div style={{ fontSize: 12, opacity: 0.75, fontWeight: 700 }}>v0.5 Next</div>
                <div className="display" style={{ fontSize: 28, fontWeight: 800, margin: "4px 0" }}>25,000</div>
                <div style={{ fontSize: 13, opacity: 0.75 }}>250 base icons</div>
              </div>
              <div className="roadmap-step">
                <div style={{ fontSize: 12, opacity: 0.75, fontWeight: 700 }}>v1.0 Release</div>
                <div className="display" style={{ fontSize: 28, fontWeight: 800, margin: "4px 0" }}>100,000</div>
                <div style={{ fontSize: 13, opacity: 0.75 }}>1,000 base icons</div>
              </div>
              <div className="roadmap-step">
                <div style={{ fontSize: 12, opacity: 0.75, fontWeight: 700 }}>v2.0 Horizon</div>
                <div className="display" style={{ fontSize: 28, fontWeight: 800, margin: "4px 0" }}>250,000</div>
                <div style={{ fontSize: 13, opacity: 0.75 }}>2,500 base icons</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OPEN SOURCE CTA */}
      <section className="band" style={{ paddingTop: 16 }}>
        <div className="wrap">
          <div className="oss-box">
            <span className="kicker">Open source forever</span>
            <h2 className="h2" style={{ marginBottom: 12 }}>Star Flicki on GitHub</h2>
            <p className="lead" style={{ margin: "0 auto 28px" }}>
              MIT licensed, community friendly, and ready for your next project. Contribute a base SVG and watch it multiply into 100 icons.
            </p>
            <div className="hero-actions" style={{ marginBottom: 0 }}>
              <a
                href="https://github.com/MigzAndroidz/flicki"
                target="_blank"
                rel="noreferrer"
                className="cta cta-sun"
              >
                ★ Star on GitHub
              </a>
              <Link to="/icons" className="cta cta-primary">
                Explore the library
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
