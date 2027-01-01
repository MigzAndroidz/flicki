import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  STYLES,
  WEIGHTS,
  SOUND_DESCRIPTIONS,
  playSoundPreset,
  unlockAudio,
  type StyleName,
  type WeightValue,
} from "wigglecon-react";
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
  { id: "weather-nature", label: "Weather & Nature" },
  { id: "commerce-finance", label: "Commerce & Finance" },
  { id: "education", label: "Education" },
  { id: "health", label: "Health" },
] as const;

const PAGE_CHUNK = 48;

export function IconsPage({ soundEnabled }: IconsPageProps) {
  const [searchParams] = useSearchParams();
  const initialIcon = searchParams.get("icon");
  const searchRef = useRef<HTMLInputElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [style, setStyle] = useState<StyleName>("outline");
  const [weightIdx, setWeightIdx] = useState<number>(4); // 1.75
  const [size, setSize] = useState<number>(26);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_CHUNK);
  const [selected, setSelected] = useState<ManifestIconEntry | null>(() =>
    initialIcon ? MANIFEST.icons.find((i) => i.name === initialIcon) ?? null : null
  );
  const [copiedState, setCopiedState] = useState<string>("");
  const [replayKey, setReplayKey] = useState<number>(0);

  const weight: WeightValue = WEIGHTS[weightIdx] ?? 1.75;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: MANIFEST.icons.length };
    for (const ic of MANIFEST.icons) {
      counts[ic.category] = (counts[ic.category] || 0) + 1;
    }
    return counts;
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === "Escape") setSelected(null);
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
        ic.label.toLowerCase().includes(q) ||
        ic.sound.toLowerCase().includes(q) ||
        ic.category.toLowerCase().includes(q) ||
        ic.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  useEffect(() => {
    setVisibleCount(PAGE_CHUNK);
  }, [query, category]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || visibleCount >= filtered.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(filtered.length, prev + PAGE_CHUNK));
        }
      },
      { rootMargin: "280px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [visibleCount, filtered.length]);

  const visibleIcons = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);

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
        <h1>Icon Library</h1>
        <p>
          {MANIFEST.baseCount} base icons × {MANIFEST.styleCount} styles × {MANIFEST.weightCount} weights ={" "}
          <strong style={{ color: "var(--ink)" }}>{MANIFEST.totalIcons.toLocaleString()} animated SVG icons</strong> with tailored Web Audio sounds. Select any icon to copy SVG or React JSX.
        </p>
      </div>

      {/* Command Search */}
      <div className="cmd-search-wrap">
        <input
          ref={searchRef}
          type="search"
          className="cmd-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 400 icons by name, keyword, or sound (e.g. parol, gpu, rain, heart)..."
          aria-label="Search icons"
        />
        <span className="cmd-kbd mono">⌘K</span>
      </div>

      {/* Category Pills with Live Counts */}
      <div className="seg-row" role="tablist" aria-label="Categories">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={category === c.id}
            className={`seg-btn ${category === c.id ? "active" : ""}`}
            onClick={() => setCategory(c.id)}
          >
            {c.label} <span className="mono" style={{ opacity: 0.72, marginLeft: 4 }}>{categoryCounts[c.id] ?? 0}</span>
          </button>
        ))}
      </div>

      {/* 10 Style Switcher */}
      <div className="seg-row" role="tablist" aria-label="Visual styles">
        {STYLES.map((st) => (
          <button
            key={st}
            type="button"
            role="tab"
            aria-selected={style === st}
            className={`seg-btn ${style === st ? "active" : ""}`}
            onClick={() => setStyle(st)}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Weight & Size Sliders */}
      <div className="sliders-inline">
        <label className="slider-chip">
          <span className="mono">Weight {weight}</span>
          <input
            type="range"
            min={0}
            max={WEIGHTS.length - 1}
            step={1}
            value={weightIdx}
            onChange={(e) => setWeightIdx(Number(e.target.value))}
          />
        </label>
        <label className="slider-chip">
          <span className="mono">Size {size}px</span>
          <input
            type="range"
            min={16}
            max={40}
            step={2}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="mono" style={{ fontSize: 12, color: "var(--ink-secondary)", marginBottom: 14 }}>
        Showing {visibleIcons.length} of {filtered.length} matching icons · {style} · weight {weight}
      </div>

      {/* Dense Responsive Grid with Lazy Rendering */}
      <div className="dense-grid">
        {visibleIcons.map((ic) => {
          const Icon = ICON_COMPONENTS[ic.name];
          if (!Icon) return null;
          return (
            <button
              key={ic.name}
              type="button"
              className="dense-tile"
              onClick={() => {
                setSelected(ic);
                setCopiedState("");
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
              <span className="mono">{ic.name}</span>
            </button>
          );
        })}
      </div>

      {visibleCount < filtered.length && (
        <div ref={sentinelRef} style={{ display: "flex", justifyContent: "center", paddingBottom: 48 }}>
          <button
            type="button"
            className="pill-secondary"
            onClick={() => setVisibleCount((prev) => Math.min(filtered.length, prev + PAGE_CHUNK))}
          >
            Load more icons ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* Inspector Modal / Bottom Sheet */}
      {selected && SelectedIcon && (
        <div className="sheet-backdrop" onClick={() => setSelected(null)} role="dialog" aria-modal="true" aria-label={selected.label}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{selected.label}</h2>
                <div className="mono" style={{ fontSize: 12, color: "var(--ink-secondary)", marginTop: 4 }}>
                  {selected.name} · {getCategoryLabel(selected.category)}
                </div>
              </div>
              <button
                type="button"
                className="pill-secondary"
                style={{ minHeight: 44, padding: "0 14px" }}
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>

            <div className="sheet-preview">
              <div key={replayKey}>
                <SelectedIcon
                  style={style}
                  weight={weight}
                  size={64}
                  trigger="mount"
                  sound={soundEnabled}
                />
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-secondary)", textAlign: "center" }}>
                {selected.motion}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                <button
                  type="button"
                  className="seg-btn"
                  onClick={() => setReplayKey((k) => k + 1)}
                >
                  Replay motion
                </button>
                <button
                  type="button"
                  className="seg-btn"
                  onClick={() => {
                    unlockAudio();
                    playSoundPreset(selected.sound, 0.25);
                  }}
                >
                  Play sound ({selected.sound})
                </button>
              </div>
              <div className="mono" style={{ fontSize: 11, color: "var(--ink-muted)" }}>
                Sound recipe: {SOUND_DESCRIPTIONS[selected.sound]}
              </div>
            </div>

            <div className="sheet-actions">
              <button
                type="button"
                className="seg-btn active"
                onClick={() => copyText("svg", getCompiledSvg(selected.name, style, weight))}
              >
                {copiedState === "svg" ? "Copied SVG" : "Copy SVG"}
              </button>
              <button
                type="button"
                className="seg-btn"
                onClick={() => copyText("jsx", jsxSnippet)}
              >
                {copiedState === "jsx" ? "Copied JSX" : "Copy JSX"}
              </button>
              <button
                type="button"
                className="seg-btn"
                onClick={() => downloadSvg(selected)}
              >
                Download
              </button>
            </div>

            <pre
              className="mono"
              style={{
                margin: 0,
                padding: 14,
                borderRadius: 12,
                background: "#000000",
                fontSize: 12,
                overflowX: "auto",
                color: "#FFFFFF",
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
