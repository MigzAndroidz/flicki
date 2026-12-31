import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { STYLES, STYLE_DESCRIPTIONS, unlockAudio, type StyleName } from "flicki-react";
import { ICON_COMPONENTS, MANIFEST } from "../iconRegistry";

const HERO_ICONS = [
  "jeepney",
  "ph-sun",
  "bahay-kubo",
  "peso-sign",
  "deploy",
  "agent",
  "bug",
  "llm-sparkles",
  "bell",
  "heart",
  "settings",
  "calendar",
];

const SHOWCASE_ICONS = ["jeepney", "ph-sun", "deploy", "agent", "bell", "heart"];

interface HomePageProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function HomePage({ soundEnabled, onToggleSound }: HomePageProps) {
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [activeStyleIdx, setActiveStyleIdx] = useState(0);
  const [pausedCycle, setPausedCycle] = useState(false);

  const activeStyle: StyleName = STYLES[activeStyleIdx];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || pausedCycle) return;
    const id = window.setInterval(() => {
      setActiveStyleIdx((prev) => (prev + 1) % STYLES.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [pausedCycle]);

  const handleCopyInstall = async () => {
    try {
      await navigator.clipboard.writeText("npm i flicki-react");
      setCopiedInstall(true);
      window.setTimeout(() => setCopiedInstall(false), 1800);
    } catch {
      setCopiedInstall(false);
    }
  };

  return (
    <main>
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">
              <span className="ph-dots" aria-hidden="true">
                <span style={{ background: "#F5B700" }} />
                <span style={{ background: "#1D4ED8" }} />
                <span style={{ background: "#DC2626" }} />
              </span>
              <span>Version {MANIFEST.version} · Open source MIT</span>
            </div>

            <h1 className="hero-title">Flicki</h1>
            <p className="hero-tagline">
              Free, open source icons for devs. Made in the Philippines.
            </p>

            <div className="hero-cta-row">
              <Link to="/icons" className="btn btn-primary">
                Browse icons
              </Link>
              <a
                href="https://github.com/MigzAndroidz/flicki"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                GitHub
              </a>
            </div>

            <div className="install-pill">
              <code className="mono">npm i flicki-react</code>
              <button type="button" onClick={handleCopyInstall}>
                {copiedInstall ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className="hero-stage">
            <div className="stage-header">
              <span className="stage-label">Hover or tap any icon to animate</span>
              <button
                type="button"
                className={`icon-btn ${soundEnabled ? "active-sun" : ""}`}
                onClick={() => {
                  if (!soundEnabled) unlockAudio();
                  onToggleSound();
                }}
              >
                <span>{soundEnabled ? "🔊 Sound on" : "🔇 Sound off"}</span>
              </button>
            </div>

            <div className="hero-icon-grid">
              {HERO_ICONS.map((slug) => {
                const Icon = ICON_COMPONENTS[slug];
                if (!Icon) return null;
                return (
                  <div key={slug} className="hero-icon-tile">
                    <Icon
                      style="kulay"
                      weight={1.75}
                      size={30}
                      trigger="hover"
                      sound={soundEnabled}
                    />
                    <span className="mono">{slug}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="formula-card">
            <div className="section-kicker" style={{ marginBottom: 8 }}>
              Deterministic Style Engine
            </div>
            <div className="formula-banner">
              {MANIFEST.baseCount} base icons × {MANIFEST.styleCount} styles × {MANIFEST.weightCount} weights ={" "}
              <span className="formula-highlight">{MANIFEST.totalIcons.toLocaleString()} icons</span>
            </div>
            <p className="section-desc">
              Every canonical 24px base SVG compiles cleanly into 10 visual styles and 10 stroke weights while keeping named motion parts intact. Built to scale from 4,000 icons today to 250,000 icons.
            </p>

            <div className="roadmap-grid">
              <div className="milestone current">
                <div className="milestone-ver">v0.3 Now</div>
                <div className="milestone-num">4,000</div>
                <div className="milestone-sub">40 base icons</div>
              </div>
              <div className="milestone">
                <div className="milestone-ver">v0.5 Next</div>
                <div className="milestone-num">25,000</div>
                <div className="milestone-sub">250 base icons</div>
              </div>
              <div className="milestone">
                <div className="milestone-ver">v1.0 Milestone</div>
                <div className="milestone-num">100,000</div>
                <div className="milestone-sub">1,000 base icons</div>
              </div>
              <div className="milestone">
                <div className="milestone-ver">v2.0 Goal</div>
                <div className="milestone-num">250,000</div>
                <div className="milestone-sub">2,500 base icons</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-kicker">10 Styles</span>
            <h2 className="section-title">One base icon, ten distinct finishes</h2>
            <p className="section-desc">
              Switch styles with a single React prop. Every finish preserves spring motion and optional Web Audio feedback.
            </p>
          </div>

          <div
            className="showcase-card"
            onMouseEnter={() => setPausedCycle(true)}
            onMouseLeave={() => setPausedCycle(false)}
          >
            <div className="pill-strip" role="tablist" aria-label="Icon styles">
              {STYLES.map((st, idx) => (
                <button
                  key={st}
                  type="button"
                  role="tab"
                  aria-selected={st === activeStyle}
                  className={`pill ${st === activeStyle ? "active" : ""}`}
                  onClick={() => {
                    setActiveStyleIdx(idx);
                    setPausedCycle(true);
                  }}
                >
                  {st}
                </button>
              ))}
            </div>

            <p className="section-desc" style={{ marginBottom: 18 }}>
              <strong style={{ textTransform: "capitalize", color: "var(--ink)" }}>{activeStyle}:</strong>{" "}
              {STYLE_DESCRIPTIONS[activeStyle]}
            </p>

            <div className="showcase-grid">
              {SHOWCASE_ICONS.map((slug) => {
                const Icon = ICON_COMPONENTS[slug];
                if (!Icon) return null;
                return (
                  <div
                    key={slug}
                    className={`showcase-tile ${activeStyle === "sticker" ? "sticker-bg" : ""}`}
                  >
                    <Icon
                      style={activeStyle}
                      weight={1.75}
                      size={36}
                      trigger="hover"
                      sound={soundEnabled}
                    />
                    <span className="mono" style={{ fontSize: 11, color: "var(--ink-muted)" }}>
                      {slug}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
