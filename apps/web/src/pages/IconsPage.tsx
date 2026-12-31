import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { STYLES, WEIGHTS, type StyleName, type WeightValue } from "flicki-react";
import {
  ICON_COMPONENTS,
  MANIFEST,
  getCategoryLabel,
  getCompiledSvg,
  toPascalCase,
  type ManifestIconEntry,
} from "../iconRegistry";

interface IconsPageProps {
  soundEnabled: boolean;
}

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "filipino", label: "Filipino" },
  { id: "dev-ai", label: "Dev & AI" },
  { id: "ui", label: "General UI" },
] as const;

export function IconsPage({ soundEnabled }: IconsPageProps) {
  const [searchParams] = useSearchParams();
  const initialIcon = searchParams.get("icon");
  const searchRef = useRef<HTMLInputElement | null>(null);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [style, setStyle] = useState<StyleName>("outline");
  const [weightIdx, setWeightIdx] = useState<number>(4); // 1.75
  const [size, setSize] = useState<number>(26);
  const [selected, setSelected] = useState<ManifestIconEntry | null>(() =>
    initialIcon ? MANIFEST.icons.find((i) => i.name === initialIcon) ?? null : null
  );
  const [copiedState, setCopiedState] = useState<string>("");
  const [replayKey, setReplayKey] = useState<number>(0);

  const weight: WeightValue = WEIGHTS[weightIdx] ?? 1.75;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
      window.setTimeout(() => setCopiedState(""), 1500);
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
    <main className="container page-main">
      <div className="lib-header">
        <h1>All {MANIFEST.totalIcons.toLocaleString()} icons</h1>
        <p>
          Animated with spring physics across ten visual styles and ten stroke weights. Select any icon to copy SVG or React JSX.
        </p>
      </div>

      <div className="cmd-search-wrap">
        <input
          ref={searchRef}
          type="search"
          className="cmd-search"
          placeholder="Search icons by name or tag..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search icons"
        />
        <span className="cmd-kbd mono">⌘K</span>
      </div>

      <div className="seg-row" role="tablist" aria-label="Categories">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`seg-btn ${category === c.id ? "active" : ""}`}
            onClick={() => setCategory(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="seg-row" role="tablist" aria-label="Styles">
        {STYLES.map((st) => (
          <button
            key={st}
            type="button"
            className={`seg-btn ${style === st ? "active" : ""}`}
            onClick={() => setStyle(st)}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="sliders-inline">
        <label className="slider-chip">
          <span>Weight</span>
          <input
            type="range"
            min={0}
            max={WEIGHTS.length - 1}
            step={1}
            value={weightIdx}
            onChange={(e) => setWeightIdx(Number(e.target.value))}
          />
          <span className="mono">{weight}</span>
        </label>

        <label className="slider-chip">
          <span>Size</span>
          <input
            type="range"
            min={18}
            max={44}
            step={2}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          />
          <span className="mono">{size}px</span>
        </label>
      </div>

      <div className="dense-grid">
        {filtered.map((ic) => {
          const Icon = ICON_COMPONENTS[ic.name];
          if (!Icon) return null;
          return (
            <button
              key={ic.name}
              type="button"
              className="dense-tile"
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
              <span>{ic.name.replace(/-/g, " ")}</span>
            </button>
          );
        })}
      </div>

      {selected && SelectedIcon && (
        <div
          className="sheet-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>{toPascalCase(selected.name)}</div>
                <div style={{ fontSize: 12, color: "var(--ink-secondary)", marginTop: 2 }}>
                  {getCategoryLabel(selected.category)} · {selected.motion}
                </div>
              </div>
              <button type="button" className="seg-btn" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>

            <div className="sheet-preview" onClick={() => setReplayKey((k) => k + 1)}>
              <SelectedIcon
                key={replayKey}
                style={style}
                weight={weight}
                size={68}
                trigger="mount"
                sound={soundEnabled}
              />
              <button
                type="button"
                className="seg-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setReplayKey((k) => k + 1);
                }}
              >
                Replay
              </button>
            </div>

            <div className="seg-row">
              {STYLES.map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`seg-btn ${style === st ? "active" : ""}`}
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
                className="pill-primary"
                style={{ justifyContent: "center", padding: "0 14px", height: 40 }}
                onClick={() => copyText("svg", getCompiledSvg(selected.name, style, weight))}
              >
                {copiedState === "svg" ? "Copied" : "Copy SVG"}
              </button>
              <button
                type="button"
                className="pill-secondary"
                style={{ justifyContent: "center", padding: "0 14px", height: 40 }}
                onClick={() => copyText("jsx", jsxSnippet)}
              >
                {copiedState === "jsx" ? "Copied" : "Copy JSX"}
              </button>
              <button
                type="button"
                className="pill-secondary"
                style={{ justifyContent: "center", padding: "0 14px", height: 40 }}
                onClick={() => downloadSvg(selected)}
              >
                Download
              </button>
            </div>

            <pre
              className="mono"
              style={{
                margin: 0,
                padding: 12,
                borderRadius: 12,
                background: "var(--bg)",
                border: "1px solid var(--border)",
                fontSize: 12,
                overflowX: "auto",
              }}
            >
              <code>{jsxSnippet}</code>
            </pre>
          </div>
        </div>
      )}
    </main>
  );
}
