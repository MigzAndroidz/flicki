import { FlickiLogoMark } from "./Navbar";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <FlickiLogoMark size={24} />
          <span>
            <strong style={{ color: "var(--ink)" }}>Flicki by Miguel Cayetano</strong> · MIT License
          </span>
        </div>
        <div className="footer-links">
          <a href="https://github.com/MigzAndroidz/flicki" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.figma.com/design/FlvkfB1lMyHPak7ZAfM2q0"
            target="_blank"
            rel="noreferrer"
          >
            Figma
          </a>
        </div>
      </div>
    </footer>
  );
}
