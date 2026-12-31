import { useState } from "react";
import { Link } from "react-router-dom";
import { unlockAudio, type StyleName } from "flicki-react";
import { ICON_COMPONENTS, MANIFEST } from "../iconRegistry";

const WALL_ICONS = [
  "jeepney", "ph-sun", "bahay-kubo", "peso-sign", "bagyo", "tricycle", "salakot", "niyog",
  "deploy", "agent", "bug", "llm-sparkles", "terminal", "git-branch", "database", "webhook",
  "bell", "heart", "settings", "calendar", "search", "bookmark", "share", "home",
  "barangay-hall", "sari-sari-store", "brownout", "e-wallet", "api", "prompt",
  "token", "vector-db", "edge-function", "pull-request", "check", "user",
];

const SAMPLER_ICONS = [
  "heart", "bell", "settings", "home", "deploy",
  "check", "prompt", "agent", "calendar", "bookmark",
  "jeepney", "ph-sun", "bahay-kubo", "bagyo", "peso-sign",
  "terminal", "git-branch", "bug", "database", "llm-sparkles",
];

const SAMPLER_STYLES: Array<{ id: StyleName; label: string }> = [
  { id: "outline", label: "Outline" },
  { id: "solid", label: "Solid" },
  { id: "duotone", label: "Duotone" },
  { id: "kulay", label: "Kulay" },
];

interface HomePageProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function HomePage({ soundEnabled, onToggleSound }: HomePageProps) {
  const [copied, setCopied] = useState(false);

  const copyInstall = async () => {
    try {
      await navigator.clipboard.writeText("npm i flicki-react");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main>
      <section className="col-narrow">
        {/* Interactive Monochrome Icon Wall (24 tiles mobile, 36 tiles desktop) */}
        <div className="wall-wrap">
          <div className="wall-grid">
            {WALL_ICONS.map((slug, idx) => {
              const Icon = ICON_COMPONENTS[slug];
              if (!Icon) return null;
              return (
                <button
                  key={slug}
                  type="button"
                  className={`wall-tile ${idx >= 24 ? "desktop-only" : ""}`}
                  aria-label={slug}
                  onClick={() => {
                    if (soundEnabled) unlockAudio();
                  }}
                >
                  <Icon
                    style="outline"
                    weight={1.75}
                    size={21}
                    trigger="hover"
                    sound={soundEnabled}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="wall-pill"
            onClick={() => {
              if (!soundEnabled) {
                unlockAudio();
                onToggleSound();
              }
            }}
          >
            {soundEnabled ? "Tap any icon for sound" : "Tap any icon to play"}
          </button>
        </div>

        {/* Tight editorial copy stack */}
        <div className="hero-copy">
          <p>
            <strong>Icons with a little life in them.</strong>{" "}
            {MANIFEST.totalIcons.toLocaleString()} animated SVG icons in ten styles and ten weights with gentle sound.{" "}
            <Link to="/icons" className="u-link">
              Explore them in the library.
            </Link>
          </p>

          <p>
            <strong>Built in the Philippines for devs.</strong>{" "}
            Drop tree shakeable React icons straight into your UI with zero runtime dependencies.{" "}
            <Link to="/docs" className="u-link">
              Read the docs.
            </Link>
          </p>

          <p>
            Free and open source forever under MIT. Growing from 4,000 icons today toward 250,000 icons.
          </p>
        </div>

        {/* Primary & Secondary Pill CTAs */}
        <div className="cta-row">
          <Link to="/icons" className="pill-primary">
            <span>Browse 4,000 icons</span>
            <span className="pill-badge">MIT</span>
          </Link>

          <a
            href="https://github.com/MigzAndroidz/flicki"
            target="_blank"
            rel="noreferrer"
            className="pill-secondary"
          >
            <span>Star on GitHub</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="meta-links">
          <Link to="/docs" className="u-link">
            ▸ Inside the library
          </Link>
          <a
            href="https://www.figma.com/design/FlvkfB1lMyHPak7ZAfM2q0"
            target="_blank"
            rel="noreferrer"
            className="u-link"
          >
            Figma design system
          </a>
        </div>

        <div className="status-line">
          <span className="status-dot" aria-hidden="true" />
          <span>
            <strong style={{ color: "var(--ink)", fontWeight: 500 }}>40 base × 10 styles × 10 weights</strong> · Flicki by Miguel Cayetano
          </span>
        </div>

        {/* Install snippet card */}
        <div className="install-card">
          <h3>Install for React</h3>
          <p>
            Tree shakeable named exports with spring physics and optional Web Audio feedback.
          </p>
          <div className="install-input-bar">
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <code className="mono">npm i flicki-react</code>
              <span className="soon-pill">soon</span>
            </div>
            <button
              type="button"
              onClick={copyInstall}
              style={{
                padding: "5px 10px",
                borderRadius: 8,
                background: "var(--surface-3)",
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </section>

      {/* 4-column Sampler (exact Jiggicons rhythm in monochrome graphite) */}
      <section className="col-wide sampler-section">
        <div className="sampler-head">
          <strong>Style preview</strong>
          <span className="mono">40 base · 4,000 total</span>
        </div>

        <div className="sampler-cols">
          {SAMPLER_STYLES.map((st) => (
            <div key={st.id}>
              <div className="sampler-col-label mono">{st.label}</div>
              <div className="sampler-mini-grid">
                {SAMPLER_ICONS.map((slug) => {
                  const Icon = ICON_COMPONENTS[slug];
                  if (!Icon) return null;
                  return (
                    <Link
                      key={slug}
                      to={`/icons?icon=${slug}`}
                      className="sampler-cell"
                      title={`${slug} (${st.label})`}
                    >
                      <Icon
                        style={st.id}
                        weight={1.75}
                        size={20}
                        trigger="hover"
                        sound={soundEnabled}
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
