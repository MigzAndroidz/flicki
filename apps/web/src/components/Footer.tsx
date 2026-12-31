import { FlickiLogoMark } from "./Navbar";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <div className="footer-brand">
          <FlickiLogoMark size={18} />
          <span>
            <strong style={{ color: "var(--ink)", fontWeight: 500 }}>Flicki by Miguel Cayetano</strong> · MIT License
          </span>
        </div>
        <div className="footer-links">
          <a href="https://github.com/MigzAndroidz/flicki" target="_blank" rel="noreferrer" className="footer-link">
            GitHub
          </a>
          <a href="https://www.figma.com/design/FlvkfB1lMyHPak7ZAfM2q0" target="_blank" rel="noreferrer" className="footer-link">
            Figma
          </a>
        </div>
      </div>
    </footer>
  );
}
