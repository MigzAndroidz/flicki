import { useState } from "react";
import { Link } from "react-router-dom";
import type { StyleName } from "wigglecon-react";
import { ICON_COMPONENTS } from "../iconRegistry";

const WALL_ICONS: string[] = ["jeepney","ph-sun","bahay-kubo","peso-sign","bagyo","tricycle","salakot","niyog","deploy","agent","bug","llm-sparkles","terminal","git-branch","database","webhook","bell","heart","settings","calendar","search","bookmark","home","sari-sari-store"];

const SAMPLER_STYLES: { id: StyleName; label: string }[] = [
  { id: "outline", label: "Outline" },
  { id: "solid", label: "Solid" },
  { id: "duotone", label: "Duotone" },
  { id: "kulay", label: "Kulay" },
  { id: "ios", label: "iOS" },
];

const SAMPLER_ICONS = [
  "jeepney", "ph-sun", "bahay-kubo", "bagyo", "peso-sign",
  "deploy", "agent", "bug", "llm-sparkles", "terminal",
];

interface HomePageProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function HomePage({ soundEnabled, onToggleSound }: HomePageProps) {
  const [showIncluded, setShowIncluded] = useState(false);

  return (
    <main>
      <section className="container hero-section">
        <div className="hero-grid">
          {/* Interactive Icon Wall (top on mobile/tablet, right column on desktop) */}
          <div className="hero-visual">
            <div className="wall-card">
              <div className="wall-grid">
                {WALL_ICONS.map((slug, idx) => {
                  const Icon = ICON_COMPONENTS[slug];
                  if (!Icon) return null;
                  return (
                    <button
                      key={slug}
                      type="button"
                      className={`wall-tile ${idx >= 20 ? "wall-tile--extra" : ""}`}
                      title={slug}
                      aria-label={slug}
                    >
                      <Icon
                        style="outline"
                        weight={1.75}
                        size={20}
                        trigger="tap"
                        sound={soundEnabled}
                      />
                    </button>
                  );
                })}
              </div>
              <div className="wall-card-foot">
                <button type="button" className="wall-hint" onClick={onToggleSound}>
                  <span className="status-dot" aria-hidden="true" />
                  {soundEnabled ? "Tap any icon for sound" : "Tap any icon to play"}
                </button>
                <span className="mono wall-count">24 live previews</span>
              </div>
            </div>
          </div>

          {/* Editorial Copy & CTAs (below wall on mobile/tablet, left column on desktop) */}
          <div className="hero-content">
            <h1 className="hero-title">Icons with a little life in them.</h1>

            <div className="hero-copy">
              <p>
                <strong>46,750 animated SVG icons</strong> across eleven styles and ten weights with gentle sound.{" "}
                <Link to="/icons" className="u-link">
                  Explore them in the library.
                </Link>
              </p>
              <p>
                <strong>Built in the Philippines for devs.</strong> Drop tree shakeable React icons straight into your UI with zero runtime dependencies.{" "}
                <Link to="/docs" className="u-link">
                  Read the docs.
                </Link>
              </p>
              <p>
                Free and open source forever under MIT. Growing from 46,750 icons today toward 250,000 icons.
              </p>
            </div>

            <div className="cta-row">
              <Link to="/icons" className="pill-primary">
                <span>Browse 46,750 icons</span>
                <span className="pill-badge">MIT</span>
              </Link>
            </div>

            <div className="meta-links">
              <button
                type="button"
                className="meta-btn"
                onClick={() => setShowIncluded((v) => !v)}
                aria-expanded={showIncluded}
              >
                {showIncluded ? "▾ Inside the library" : "▸ Inside the library"}
              </button>
            </div>

            {showIncluded && (
              <div className="included-box">
                425 canonical base icons across 7 categories (Filipino, Dev &amp; AI, General UI, Weather &amp; Nature, Commerce &amp; Finance, Education, Health) compiled into 11 styles and 10 stroke weights, 8 glossy 3D heroes, and the zero dependency React package.
              </div>
            )}

            <div className="status-line">
              <span className="status-dot" aria-hidden="true" />
              <span>425 base × 11 styles × 10 weights · Wigglecon by Miguel Cayetano</span>
            </div>
          </div>
        </div>
      </section>

      {/* Style Preview Sampler (inverted white zebra section) */}
      <section className="sampler-band">
        <div className="container sampler-section">
        <div className="sampler-head">
          <h2>Style preview</h2>
          <span className="mono">425 base · 46,750 total</span>
        </div>

        <div className="sampler-cols">
          {SAMPLER_STYLES.map((st) => (
            <div key={st.id} className="sampler-card">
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
                      aria-label={`${slug} in ${st.label} style`}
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
        </div>
      </section>
    </main>
  );
}
