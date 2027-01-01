import { WiggleconLogoMark } from "./Navbar";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <div className="footer-brand">
          <WiggleconLogoMark size={18} />
          <span>
            <strong style={{ color: "var(--ink)", fontWeight: 500 }}>Wigglecon by Miguel Cayetano</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}
