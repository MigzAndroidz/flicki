import { STYLES, STYLE_DESCRIPTIONS, PhSun } from "flicki-react";

const PROPS = [
  { name: "style", type: "StyleName", def: '"outline"', desc: "Visual finish: outline, solid, duotone, kulay, glass, clay, pixel, sticker, sketch, or neon." },
  { name: "weight", type: "number", def: "1.75", desc: "Stroke weight from 1.0 to 3.0 across 10 calibrated steps." },
  { name: "variant", type: '"stroke" | "fill"', def: "undefined", desc: "Legacy shorthand mapped to outline or duotone when style is omitted." },
  { name: "size", type: "number", def: "24", desc: "Rendered width and height in pixels." },
  { name: "color", type: "string", def: '"currentColor"', desc: "Primary stroke or fill ink color." },
  { name: "trigger", type: '"hover" | "click" | "loop" | "mount" | "none"', def: '"hover"', desc: "Interaction that fires the spring motion and sun flick burst." },
  { name: "sound", type: "boolean", def: "false", desc: "Enables subtle Web Audio micro sound effects. Always off by default." },
  { name: "volume", type: "number", def: "0.35", desc: "Web Audio gain level between 0 and 1." },
];

export function DocsPage() {
  return (
    <main className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">Documentation</span>
          <h1 className="section-title">Build with Flicki</h1>
          <p className="section-desc">
            Zero runtime dependencies, tree shakeable React components, deterministic SVG styles, and a strict validator CLI for contributors.
          </p>
        </div>

        <div className="docs-layout">
          <section className="docs-card">
            <h2>Getting started</h2>
            <p>Install the React package and import only the icons you need as named exports.</p>
            <pre className="code-block" style={{ marginBottom: 14 }}>
              <code>npm i flicki-react</code>
            </pre>
            <pre className="code-block">
              <code>{`import { Jeepney, PhSun, Deploy } from "flicki-react";

export function Toolbar() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <Jeepney style="kulay" weight={1.75} size={28} trigger="hover" />
      <Deploy style="neon" weight={2.0} size={28} trigger="click" />
      <PhSun style="clay" weight={1.75} size={28} trigger="loop" />
    </div>
  );
}`}</code>
            </pre>
          </section>

          <section className="docs-card">
            <h2>Props reference</h2>
            <p>Every Flicki React icon accepts these props plus standard SVG attributes.</p>
            <div className="table-wrap">
              <table className="props-table">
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

          <section className="docs-card">
            <h2>The 10 styles</h2>
            <p>Each base icon automatically renders into all 10 styles while keeping its spring animation groups intact.</p>
            <div className="docs-styles-grid">
              {STYLES.map((st) => (
                <div
                  key={st}
                  className={`showcase-tile ${st === "sticker" ? "sticker-bg" : ""}`}
                  title={STYLE_DESCRIPTIONS[st]}
                >
                  <PhSun style={st} weight={1.75} size={32} trigger="hover" />
                  <strong className="mono" style={{ fontSize: 12 }}>{st}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="docs-card">
            <h2>Style Engine CLI</h2>
            <p>Validate canonical base SVGs, compile all 4,000 styled SVGs with icons.json, or regenerate React engine code.</p>
            <pre className="code-block">
              <code>{`flicki validate   # Check 24x24 grid, 2px padding, primitives, and data-part groups
flicki build      # Compile 40 base icons x 10 styles x 10 weights into dist-icons/
flicki codegen    # Sync deterministic style renderers into packages/react`}</code>
            </pre>
          </section>

          <section className="docs-card">
            <h2>Contributing new base icons</h2>
            <p>
              Add a canonical 24×24 SVG in <code className="mono">engine/base/&lt;category&gt;/&lt;name&gt;.svg</code> and a matching metadata file <code className="mono">&lt;name&gt;.json</code>. Keep all strokes inside the 20×20 safe area (2px padding), use <code className="mono">currentColor</code> with round caps and joins, group moving geometry inside <code className="mono">&lt;g data-part="..."&gt;</code>, and confirm <code className="mono">npm run validate</code> passes with 0 errors and 0 warnings before opening a pull request.
            </p>
          </section>

          <section className="docs-card">
            <h2>License</h2>
            <p>
              Flicki is free and open source under the <strong>MIT License</strong>. Copyright (c) 2027 Miguel Cayetano. Use it freely in personal, commercial, and open source software.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
