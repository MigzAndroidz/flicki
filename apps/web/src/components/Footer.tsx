import { FlickiLogoMark } from "./Navbar";

export function Footer() {
  return (
    <footer className="footer">
      <div className="col-wide footer-row">
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <FlickiLogoMark size={18} />
          <span>
            <strong style={{ color: "var(--ink)", fontWeight: 500 }}>Flicki by Miguel Cayetano</strong> · MIT License
          </span>
        </div>
        <div style={{ display: "flex", gap: 18 }}>
          <a href="https://github.com/MigzAndroidz/flicki" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.figma.com/design/FlvkfB1lMyHPak7ZAfM2q0" target="_blank" rel="noreferrer">
            Figma
          </a>
        </div>
      </div>
    </footer>
  );
}
