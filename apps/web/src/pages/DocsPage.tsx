import { STYLES, STYLE_DESCRIPTIONS, PhSun, Jeepney, Deploy, Bell, Heart, Agent } from "flicki-react";

const PROPS = [
  { name: "style", type: "StyleName", def: '"outline"', desc: "Visual finish: outline, solid, duotone, kulay, glass, clay, pixel, sticker, sketch, or neon." },
  { name: "weight", type: "number", def: "1.75", desc: "Stroke weight from 1.0 to 3.0 across ten calibrated steps." },
  { name: "variant", type: '"stroke" | "fill"', def: "undefined", desc: "Legacy shorthand mapped to outline or duotone when style is omitted." },
  { name: "size", type: "number", def: "24", desc: "Rendered width and height in pixels." },
  { name: "color", type: "string", def: '"currentColor"', desc: "Primary stroke or fill color." },
  { name: "trigger", type: '"hover" | "click" | "loop" | "mount" | "none"', def: '"hover"', desc: "Interaction that starts spring motion." },
  { name: "sound", type: "boolean", def: "false", desc: "Plays each icon's tailored synthesized Web Audio recipe (under 350ms). Always off by default." },
  { name: "soundPreset", type: "SoundPreset", def: "icon default", desc: "Optional override choosing any of the 24 built in Web Audio recipes (bell, honk, coin, rain, chime, keyclick, and more)." },
  { name: "volume", type: "number", def: "0.35", desc: "Gain level between 0 and 1." },
];

export function DocsPage() {
  return (
    <main className="container container-prose page-main">
      <div className="lib-header">
        <h1>Documentation</h1>
        <p>
          Tree shakeable React components and a deterministic SVG Style Engine built for modern interfaces.
        </p>
      </div>

      <section style={{ marginTop: 20 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 10px" }}>Getting started</h2>
        <div
          style={{
            display: "flex",
            gap: 14,
            padding: 16,
            borderRadius: 12,
            background: "var(--bg)",
            border: "1px solid var(--border)",
            marginBottom: 14,
          }}
        >
          <Jeepney style="outline" size={24} trigger="hover" />
          <PhSun style="outline" size={24} trigger="hover" />
          <Deploy style="outline" size={24} trigger="hover" />
          <Bell style="outline" size={24} trigger="hover" />
          <Heart style="outline" size={24} trigger="hover" />
          <Agent style="outline" size={24} trigger="hover" />
        </div>

        <div className="install-input-bar" style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <code className="mono">npm i flicki-react</code>
            <span className="soon-pill">coming soon to npm</span>
          </div>
        </div>

        <pre
          className="mono"
          style={{
            margin: 0,
            padding: 16,
            borderRadius: 12,
            background: "var(--bg)",
            border: "1px solid var(--border)",
            fontSize: 12,
            lineHeight: 1.65,
            overflowX: "auto",
          }}
        >
          <code>{`import { Jeepney, PhSun, Deploy } from "flicki-react";

export function Actions() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <Jeepney style="outline" weight={1.75} size={24} trigger="hover" />
      <Deploy style="solid" weight={2.0} size={24} trigger="click" />
      <PhSun style="kulay" weight={1.75} size={24} trigger="loop" />
    </div>
  );
}`}</code>
        </pre>
      </section>

      <section style={{ marginTop: 36 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 10px" }}>Props reference</h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)", color: "var(--ink-secondary)", textAlign: "left" }}>
                <th style={{ padding: "8px 8px 8px 0" }}>Prop</th>
                <th style={{ padding: 8 }}>Default</th>
                <th style={{ padding: "8px 0 8px 8px" }}>Description</th>
              </tr>
            </thead>
            <tbody>
              {PROPS.map((p) => (
                <tr key={p.name} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td className="mono" style={{ padding: "10px 8px 10px 0", color: "var(--ink)" }}>{p.name}</td>
                  <td className="mono" style={{ padding: 10, color: "var(--ink-secondary)" }}>{p.def}</td>
                  <td style={{ padding: "10px 0 10px 8px", color: "var(--ink-secondary)" }}>{p.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section style={{ marginTop: 36 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 12px" }}>Ten styles</h2>
        <div className="dense-grid" style={{ paddingBottom: 0 }}>
          {STYLES.map((st) => (
            <div key={st} className="dense-tile" style={{ minHeight: 84 }} title={STYLE_DESCRIPTIONS[st]}>
              <PhSun style={st} weight={1.75} size={24} trigger="hover" />
              <span style={{ textTransform: "capitalize" }}>{st}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 36 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 10px" }}>Style Engine CLI</h2>
        <pre
          className="mono"
          style={{
            margin: 0,
            padding: 16,
            borderRadius: 12,
            background: "var(--bg)",
            border: "1px solid var(--border)",
            fontSize: 12,
            lineHeight: 1.65,
            overflowX: "auto",
          }}
        >
          <code>{`flicki validate   # Check 24x24 grid, 2px padding, and data-part groups
flicki build      # Compile 40 base icons x 10 styles x 10 weights
flicki codegen    # Sync style renderers into packages/react`}</code>
        </pre>
      </section>

      <section style={{ marginTop: 36 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 8px" }}>License</h2>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--ink-secondary)" }}>
          Free and open source under the MIT License. Copyright (c) 2027 Miguel Cayetano.
        </p>
      </section>
    </main>
  );
}
