import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { STYLES, WEIGHTS, unlockAudio, type StyleName, type WeightValue } from "flicki-react";
import {
  ICON_COMPONENTS,
  MANIFEST,
  getCategoryLabel,
  getCompiledSvg,
  toPascalCase,
  type ManifestIconEntry,
} from "../iconRegistry";

interface IconsPageProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "filipino", label: "Filipino" },
  { id: "dev-ai", label: "Dev & AI" },
  { id: "ui", label: "General UI" },
] as const;

export function IconsPage({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
}: IconsPageProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [style, setStyle] = useState<StyleName>("outline");
  const [weightIdx, setWeightIdx] = useState<number>(4); // 1.75 default
  const [size, setSize] = useState<number>(28);
  const [searchParams] = useSearchParams();
  const initialIcon = searchParams.get("icon");
  const [selected, setSelected] = useState<ManifestIconEntry | null>(() =>
    initialIcon ? MANIFEST.icons.find((i) => i.name === initialIcon) ?? null : null
  );
  const [copiedState, setCopiedState] = useState<string>("");
  const [replayKey, setReplayKey] = useState<number>(0);

  const weight: WeightValue = WEIGHTS[weightIdx] ?? 1.75;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MANIFEST.icons.filter((ic) => {
      if (category !== "all" && ic.category !== category) return false;
      if (!q) return true;
      return (
        ic.name.toLowerCase().includes(q) ||
        ic.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  const copyText = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedState(label);
      window.setTimeout(() => setCopiedState(""), 1600);
    } catch {
      setCopiedState("");
    }
  };

  const downloadSvg = (icon: ManifestIconEntry) => {
    const svg = getCompiledSvg(icon.name, style, weight);
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${icon.name}-${style}-${weight}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const SelectedIcon = selected ? ICON_COMPONENTS[selected.name] : null;
  const jsxSnippet = selected
    ? `<${toPascalCase(selected.name)} style="${style}" weight={${weight}} size={${size}} trigger="hover"${soundEnabled ? " sound" : ""} />`
    : "";

  return (
    <main className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-kicker">Icon Library</span>
          <h1 className="section-title">Browse {MANIFEST.totalIcons.toLocaleString()} icons</h1>
          <p className="section-desc">
            Filter by category, switch between 10 styles, dial stroke weight from 1.0 to 3.0, and click any icon to copy SVG or React JSX.
          </p>
        </div>

        <div className="controls-bar">
          <div className="controls-top">
            <input
              type="search"
              className="search-input"
              placeholder="Search icons by name or tag (jeepney, deploy, sun, bell)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search icons"
            />

            <button
              type="button"
              className={`icon-btn ${soundEnabled ? "active-sun" : ""}`}
              onClick={() => {
                if (!soundEnabled) unlockAudio();
                onToggleSound();
              }}
            >
              {soundEnabled ? "🔊 Sound on" : "🔇 Sound off"}
            </button>

            <button type="button" className="icon-btn" onClick={onToggleTheme}>
              {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
            </button>
          </div>

          <div className="pill-strip" style={{ marginBottom: 0 }}>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`pill ${category === c.id ? "active" : ""}`}
                onClick={() => setCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="pill-strip" style={{ marginBottom: 0 }}>
            {STYLES.map((st) => (
              <button
                key={st}
                type="button"
                className={`pill ${style === st ? "active" : ""}`}
                onClick={() => setStyle(st)}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="sliders-row">
            <label className="slider-box">
              <span>Weight</span>
              <input
                type="range"
                min={0}
                max={WEIGHTS.length - 1}
                step={1}
                value={weightIdx}
                onChange={(e) => setWeightIdx(Number(e.target.value))}
                aria-label="Stroke weight"
              />
              <strong className="mono">{weight}</strong>
            </label>

            <label className="slider-box">
              <span>Size</span>
              <input
                type="range"
                min={16}
                max={48}
                step={2}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                aria-label="Icon size"
              />
              <strong className="mono">{size}px</strong>
            </label>
          </div>
        </div>

        <p style={{ fontSize: 13, color: "var(--ink-muted)", marginBottom: 14 }}>
          Showing {filtered.length} of {MANIFEST.baseCount} base icons in <strong style={{ color: "var(--ink)" }}>{style}</strong> style at weight <strong className="mono">{weight}</strong>
        </p>

        <div className="icons-grid">
          {filtered.map((ic) => {
            const Icon = ICON_COMPONENTS[ic.name];
            if (!Icon) return null;
            return (
              <button
                key={ic.name}
                type="button"
                className={`icon-card ${selected?.name === ic.name ? "selected" : ""}`}
                style={style === "sticker" ? { background: theme === "dark" ? "#20283a" : "#e5ebf3" } : undefined}
                onClick={() => {
                  setSelected(ic);
                  setReplayKey((k) => k + 1);
                }}
              >
                <Icon
                  style={style}
                  weight={weight}
                  size={size}
                  trigger="hover"
                  sound={soundEnabled}
                />
                <span className="icon-card-name mono">{ic.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {selected && SelectedIcon && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} icon details`}
          onClick={() => setSelected(null)}
        >
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <div>
                <h2 style={{ fontSize: 22 }}>{toPascalCase(selected.name)}</h2>
                <div style={{ fontSize: 12, color: "var(--ink-muted)" }} className="mono">
                  {selected.name} · {getCategoryLabel(selected.category)} · motion: {selected.motion}
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelected(null)}
                aria-label="Close detail panel"
              >
                Close
              </button>
            </div>

            <div
              className="drawer-preview"
              style={style === "sticker" ? { background: theme === "dark" ? "#20283a" : "#e5ebf3" } : undefined}
              onClick={() => setReplayKey((k) => k + 1)}
            >
              <SelectedIcon
                key={replayKey}
                style={style}
                weight={weight}
                size={76}
                trigger="mount"
                sound={soundEnabled}
              />
              <button
                type="button"
                className="icon-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setReplayKey((k) => k + 1);
                }}
              >
                Replay animation
              </button>
            </div>

            <div className="drawer-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => copyText("svg", getCompiledSvg(selected.name, style, weight))}
              >
                {copiedState === "svg" ? "Copied SVG" : "Copy SVG"}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => copyText("jsx", jsxSnippet)}
              >
                {copiedState === "jsx" ? "Copied JSX" : "Copy JSX"}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => downloadSvg(selected)}
              >
                Download SVG
              </button>
            </div>

            <pre className="code-block" style={{ marginBottom: 16 }}>
              <code>{jsxSnippet}</code>
            </pre>

            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-muted)", marginBottom: 8 }}>
                Tags
              </div>
              <div className="tag-list">
                {selected.tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className="tag-chip"
                    onClick={() => {
                      setQuery(tag);
                      setSelected(null);
                    }}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
