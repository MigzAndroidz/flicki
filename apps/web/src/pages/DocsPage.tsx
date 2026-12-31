import { useState } from "react";
import {
  STYLES,
  STYLE_DESCRIPTIONS,
  PhSun,
  Jeepney,
  Deploy,
  Bell,
  Heart,
  Agent,
} from "flicki-react";

const NAV_ITEMS = [
  { id: "getting-started", label: "Getting started" },
  { id: "props", label: "Props reference" },
  { id: "styles", label: "The 10 styles" },
  { id: "cli", label: "Style Engine CLI" },
  { id: "contributing", label: "Contributing" },
  { id: "license", label: "License" },
];

const PROPS = [
  { name: "style", type: "StyleName", def: '"outline"', desc: "Visual finish: outline, solid, duotone, kulay, glass, clay, pixel, sticker, sketch, or neon." },
  { name: "weight", type: "number", def: "1.75", desc: "Stroke weight from 1.0 to 3.0 across 10 calibrated steps." },
  { name: "variant", type: '"stroke" | "fill"', def: "undefined", desc: "Legacy shorthand mapped to outline or duotone when style is omitted." },
  { name: "size", type: "number", def: "24", desc: "Rendered width and height in pixels." },
  { name: "color", type: "string", def: '"currentColor"', desc: "Primary stroke or fill ink color." },
  { name: "trigger", type: '"hover" | "click" | "loop" | "mount" | "none"', def: '"hover"', desc: "Interaction that triggers spring physics and the sun flick burst." },
  { name: "sound", type: "boolean", def: "false", desc: "Plays subtle synthesized Web Audio feedback. Always off by default." },
  { name: "volume", type: "number", def: "0.35", desc: "Gain level between 0 and 1." },
];

export function DocsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("getting-started");

  const jumpTo = (id: string) => {
    setActiveId(id);
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="wrap">
      <div className="docs-shell">
        <aside>
          <button
            type="button"
            className="docs-mobile-toggle"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
          >
            <span>On this page</span>
            <span>{menuOpen ? "▴" : "▾"}</span>
          </button>

          <nav className={`docs-sidebar ${menuOpen ? "open" : ""}`} aria-label="Documentation sections">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`docs-nav-item ${activeId === item.id ? "active" : ""}`}
                onClick={() => jumpTo(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="docs-content">
          <div>
            <span className="kicker">Documentation</span>
            <h1 className="h2">Build with Flicki</h1>
            <p className="lead">
              Everything you need to use animated Flicki icons in React or compile custom SVG builds with the Style Engine CLI.
            </p>
          </div>

          <section id="getting-started" className="docs-section">
            <h2>Getting started</h2>
            <p>
              Import any icon as a tree shakeable named component. Every icon runs with zero runtime dependencies and respects reduced motion preferences automatically.
            </p>

            <div className="docs-live-strip" aria-label="Interactive preview strip">
              <Jeepney style="kulay" size={30} trigger="hover" />
              <PhSun style="clay" size={30} trigger="hover" />
              <Deploy style="neon" size={30} trigger="hover" />
              <Bell style="glass" size={30} trigger="hover" />
              <Heart style="sticker" size={30} trigger="hover" />
              <Agent style="duotone" size={30} trigger="hover" />
            </div>

            <div className="install-chip" style={{ marginBottom: 16 }}>
              <code className="mono">npm i flicki-react</code>
              <span className="soon-tag">coming soon to npm</span>
            </div>

            <div className="code-window" style={{ borderRadius: 20 }}>
              <pre className="code-pre">
                <code className="mono">{`import { Jeepney, PhSun, Deploy } from "flicki-react";

export function NavIcons() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <Jeepney style="kulay" weight={1.75} size={28} trigger="hover" />
      <Deploy style="neon" weight={2.0} size={28} trigger="click" />
      <PhSun style="clay" weight={1.75} size={28} trigger="loop" />
    </div>
  );
}`}</code>
              </pre>
            </div>
          </section>

          <section id="props" className="docs-section">
            <h2>Props reference</h2>
            <p>Every Flicki React icon accepts these props in addition to standard SVG attributes.</p>
            <div className="table-scroll">
              <table className="clean-table">
                <thead>
                  <tr>
                    <th>Prop</th>
                    <th>Type</th>
                    <th>Default</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {PROPS.map((p) => (
                    <tr key={p.name}>
                      <td className="mono"><strong>{p.name}</strong></td>
                      <td className="mono">{p.type}</td>
                      <td className="mono">{p.def}</td>
                      <td>{p.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="styles" className="docs-section">
            <h2>The 10 styles</h2>
            <p>Switch visual styles with a single prop. Every finish preserves named motion groups.</p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(118px, 1fr))",
                gap: 12,
              }}
            >
              {STYLES.map((st) => (
                <div
                  key={st}
                  className={`lib-tile ${st === "sticker" ? "sticker-surface" : ""}`}
                  style={{ minHeight: 112, padding: 16 }}
                  title={STYLE_DESCRIPTIONS[st]}
                >
                  <PhSun style={st} weight={1.75} size={34} trigger="hover" />
                  <span className="lib-tile-name" style={{ textTransform: "capitalize" }}>{st}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="cli" className="docs-section">
            <h2>Style Engine CLI</h2>
            <p>Run the validator, SVG builder, and React code generator directly from the monorepo.</p>
            <div className="code-window" style={{ borderRadius: 20 }}>
              <pre className="code-pre">
                <code className="mono">{`flicki validate   # Enforce 24x24 grid, 2px safe padding, and data-part groups
flicki build      # Compile 40 base icons x 10 styles x 10 weights into dist-icons/
flicki codegen    # Sync deterministic style renderers into packages/react`}</code>
              </pre>
            </div>
          </section>

          <section id="contributing" className="docs-section">
            <h2>Contributing new base icons</h2>
            <p>
              Add a canonical 24×24 SVG in <code className="mono">engine/base/&lt;category&gt;/&lt;name&gt;.svg</code> alongside a matching <code className="mono">&lt;name&gt;.json</code> metadata file. Keep strokes inside the 20×20 safe area with 2px padding, use <code className="mono">currentColor</code> with round caps and joins, wrap animated parts in <code className="mono">&lt;g data-part="..."&gt;</code>, and confirm <code className="mono">npm run validate</code> passes with 0 errors and 0 warnings.
            </p>
          </section>

          <section id="license" className="docs-section">
            <h2>License</h2>
            <p>
              Flicki is free and open source under the <strong>MIT License</strong>. Copyright (c) 2027 Miguel Cayetano.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
