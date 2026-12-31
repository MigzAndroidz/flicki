import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  STYLES,
  WEIGHTS,
  unlockAudio,
  PhSun,
  type StyleName,
  type WeightValue,
} from "flicki-react";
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
  const [searchParams] = useSearchParams();
  const initialIcon = searchParams.get("icon");

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [style, setStyle] = useState<StyleName>("kulay");
  const [styleMenuOpen, setStyleMenuOpen] = useState(false);
  const [weightIdx, setWeightIdx] = useState<number>(4); // 1.75
  const [size, setSize] = useState<number>(34);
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
    <main style={{ paddingBottom: 80 }}>
      <div className="wrap" style={{ paddingTop: 32, paddingBottom: 12 }}>
        <span className="kicker">Icon Library</span>
        <h1 className="h2" style={{ marginBottom: 6 }}>
          {MANIFEST.totalIcons.toLocaleString()} animated icons
        </h1>
        <p className="lead">
          Search by name or tag, preview all 10 styles live, and grab clean SVG or React JSX.
        </p>
      </div>

      {/* Sticky Premium Toolbar */}
      <div className="library-toolbar">
        <div className="wrap">
          <div className="toolbar-row">
            <input
              type="search"
              className="search-box"
              placeholder="Search jeepney, deploy, sun, bell..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search icons"
            />

            <div className="style-dropdown-wrap">
              <button
                type="button"
                className="style-dropdown-trigger"
                onClick={() => setStyleMenuOpen((o) => !o)}
                aria-expanded={styleMenuOpen}
                aria-haspopup="listbox"
              >
                <PhSun style={style} weight={1.75} size={20} trigger="none" />
                <span>{style}</span>
                <span style={{ opacity: 0.6 }}>▾</span>
              </button>

              {styleMenuOpen && (
                <div className="style-dropdown-menu" role="listbox" aria-label="Choose style">
                  {STYLES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      role="option"
                      aria-selected={st === style}
                      className={`style-option ${st === style ? "active" : ""}`}
                      onClick={() => {
                        setStyle(st);
                        setStyleMenuOpen(false);
                      }}
                    >
                      <PhSun style={st} weight={1.75} size={18} trigger="none" />
                      <span>{st}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              className={`pill-icon-btn ${soundEnabled ? "sun-active" : ""}`}
              style={{ height: 46, padding: "0 14px" }}
              onClick={() => {
                if (!soundEnabled) unlockAudio();
                onToggleSound();
              }}
            >
              <span>{soundEnabled ? "🔊" : "🔇"}</span>
              <span className="desk-only">{soundEnabled ? "Sound on" : "Sound off"}</span>
            </button>

            <button
              type="button"
              className="pill-icon-btn"
              style={{ height: 46, padding: "0 14px" }}
              onClick={onToggleTheme}
              aria-label="Toggle theme"
            >
              <span>{theme === "dark" ? "☀️" : "🌙"}</span>
            </button>
          </div>

          <div className="toolbar-sub">
            <div className="chip-scroll">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`chip ${category === c.id ? "active" : ""}`}
                  onClick={() => setCategory(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="compact-sliders">
              <label className="mini-slider">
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
                <span className="mono">{weight}</span>
              </label>

              <label className="mini-slider">
                <span>Size</span>
                <input
                  type="range"
                  min={20}
                  max={48}
                  step={2}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  aria-label="Icon size"
                />
                <span className="mono">{size}px</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Airy Icon Grid */}
      <div className="wrap">
        <div style={{ fontSize: 13, color: "var(--ink-muted)", marginBottom: 16 }}>
          {filtered.length} icons · <strong style={{ color: "var(--ink)", textTransform: "capitalize" }}>{style}</strong> · weight <span className="mono">{weight}</span>
        </div>

        <div className="library-grid">
          {filtered.map((ic) => {
            const Icon = ICON_COMPONENTS[ic.name];
            if (!Icon) return null;
            return (
              <button
                key={ic.name}
                type="button"
                className={`lib-tile ${selected?.name === ic.name ? "selected" : ""} ${style === "sticker" ? "sticker-surface" : ""}`}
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
                <span className="lib-tile-name">{ic.name.replace(/-/g, " ")}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Polished Detail Drawer / Bottom Sheet */}
      {selected && SelectedIcon && (
        <div
          className="sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} details`}
          onClick={() => setSelected(null)}
        >
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <div>
                <h2 className="display" style={{ fontSize: 26, fontWeight: 800 }}>
                  {toPascalCase(selected.name)}
                </h2>
                <div style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 2 }}>
                  {getCategoryLabel(selected.category)} · {selected.motion}
                </div>
              </div>
              <button
                type="button"
                className="pill-icon-btn"
                onClick={() => setSelected(null)}
                aria-label="Close detail sheet"
              >
                Close
              </button>
            </div>

            <div
              className={`sheet-preview ${style === "sticker" ? "sticker-surface" : ""}`}
              onClick={() => setReplayKey((k) => k + 1)}
            >
              <SelectedIcon
                key={replayKey}
                style={style}
                weight={weight}
                size={84}
                trigger="mount"
                sound={soundEnabled}
              />
              <button
                type="button"
                className="pill-icon-btn"
                style={{ background: "var(--surface)", border: "1px solid var(--border-strong)" }}
                onClick={(e) => {
                  e.stopPropagation();
                  setReplayKey((k) => k + 1);
                }}
              >
                Replay flick
              </button>
            </div>

            {/* 10 Style Strip inside drawer */}
            <div className="style-strip" role="tablist" aria-label="Preview style">
              {STYLES.map((st) => (
                <button
                  key={st}
                  type="button"
                  role="tab"
                  aria-selected={st === style}
                  className={`chip sun-chip ${st === style ? "active" : ""}`}
                  onClick={() => {
                    setStyle(st);
                    setReplayKey((k) => k + 1);
                  }}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="sheet-actions">
              <button
                type="button"
                className="cta cta-primary"
                style={{ height: 46, padding: "0 16px" }}
                onClick={() => copyText("svg", getCompiledSvg(selected.name, style, weight))}
              >
                {copiedState === "svg" ? "Copied SVG" : "Copy SVG"}
              </button>
              <button
                type="button"
                className="cta cta-ghost"
                style={{ height: 46, padding: "0 16px" }}
                onClick={() => copyText("jsx", jsxSnippet)}
              >
                {copiedState === "jsx" ? "Copied JSX" : "Copy JSX"}
              </button>
              <button
                type="button"
                className="cta cta-ghost"
                style={{ height: 46, padding: "0 16px" }}
                onClick={() => downloadSvg(selected)}
              >
                Download
              </button>
            </div>

            <div className="code-window" style={{ borderRadius: 16, marginBottom: 16 }}>
              <pre className="code-pre" style={{ padding: "14px 16px", fontSize: 12 }}>
                <code className="mono">{jsxSnippet}</code>
              </pre>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {selected.tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="chip"
                  style={{ padding: "6px 12px", fontSize: 12 }}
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
      )}
    </main>
  );
}
