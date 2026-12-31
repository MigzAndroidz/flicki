import { Link, useLocation } from "react-router-dom";
import { unlockAudio } from "flicki-react";

interface NavbarProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function FlickiLogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#0B0D12" />
      <circle cx="32" cy="32" r="10.5" fill="#F5B700" />
      <g stroke="#F5B700" strokeWidth="3.8" strokeLinecap="round">
        <line x1="32" y1="8" x2="32" y2="15" />
        <line x1="32" y1="49" x2="32" y2="56" />
        <line x1="8" y1="32" x2="15" y2="32" />
        <line x1="49" y1="32" x2="56" y2="32" />
        <line x1="15.03" y1="15.03" x2="20" y2="20" />
        <line x1="44" y1="44" x2="48.97" y2="48.97" />
        <line x1="48.97" y1="15.03" x2="44" y2="20" />
        <line x1="20" y1="44" x2="15.03" y2="48.97" />
      </g>
      <circle cx="48" cy="16" r="3.5" fill="#1D4ED8" />
      <circle cx="16" cy="48" r="3" fill="#DC2626" />
    </svg>
  );
}

export function Navbar({ theme, onToggleTheme, soundEnabled, onToggleSound }: NavbarProps) {
  const { pathname } = useLocation();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" aria-label="Flicki home">
          <FlickiLogoMark size={28} />
          <span>Flicki</span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          <Link to="/" className={`nav-link ${pathname === "/" ? "active" : ""}`}>
            Home
          </Link>
          <Link to="/icons" className={`nav-link ${pathname === "/icons" ? "active" : ""}`}>
            Icons
          </Link>
          <Link to="/docs" className={`nav-link ${pathname === "/docs" ? "active" : ""}`}>
            Docs
          </Link>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className={`icon-btn ${soundEnabled ? "active-sun" : ""}`}
            onClick={() => {
              if (!soundEnabled) unlockAudio();
              onToggleSound();
            }}
            aria-label={soundEnabled ? "Turn icon sound off" : "Turn icon sound on"}
            title={soundEnabled ? "Sound on" : "Sound off"}
          >
            <span>{soundEnabled ? "🔊" : "🔇"}</span>
            <span className="hide-mobile">{soundEnabled ? "Sound on" : "Sound off"}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            <span>{theme === "dark" ? "☀️" : "🌙"}</span>
          </button>

          <a
            href="https://github.com/MigzAndroidz/flicki"
            target="_blank"
            rel="noreferrer"
            className="icon-btn hide-mobile"
            aria-label="Flicki on GitHub"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
