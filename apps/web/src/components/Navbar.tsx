import { Link, useLocation } from "react-router-dom";
import { unlockAudio } from "flicki-react";

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function FlickiMonoMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#EDEDED" />
      <circle cx="32" cy="32" r="9.5" fill="#0E0E0F" />
      <g stroke="#0E0E0F" strokeWidth="4.2" strokeLinecap="round">
        <line x1="32" y1="9" x2="32" y2="15.5" />
        <line x1="32" y1="48.5" x2="32" y2="55" />
        <line x1="9" y1="32" x2="15.5" y2="32" />
        <line x1="48.5" y1="32" x2="55" y2="32" />
        <line x1="15.7" y1="15.7" x2="20.4" y2="20.4" />
        <line x1="43.6" y1="43.6" x2="48.3" y2="48.3" />
        <line x1="48.3" y1="15.7" x2="43.6" y2="20.4" />
        <line x1="20.4" y1="43.6" x2="15.7" y2="48.3" />
      </g>
    </svg>
  );
}

export function Navbar({ soundEnabled, onToggleSound }: NavbarProps) {
  const { pathname } = useLocation();
  const containerClass = pathname === "/icons" ? "col-wide" : "col-narrow";

  return (
    <div className={containerClass}>
      <header className="j-nav">
        <Link to="/" className="j-brand" aria-label="Flicki home">
          <FlickiMonoMark size={24} />
          <span>Flicki</span>
        </Link>

        <nav className="j-nav-links" aria-label="Primary navigation">
          <Link to="/icons" className={pathname === "/icons" ? "active" : ""}>
            Icons
          </Link>
          <Link to="/docs" className={pathname === "/docs" ? "active" : ""}>
            Docs
          </Link>
          <button
            type="button"
            className={`j-sound-btn ${soundEnabled ? "on" : ""}`}
            onClick={() => {
              if (!soundEnabled) unlockAudio();
              onToggleSound();
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              {soundEnabled ? (
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              ) : (
                <line x1="22" y1="9" x2="16" y2="15" />
              )}
            </svg>
            <span>{soundEnabled ? "Sound on" : "Sound off"}</span>
          </button>
        </nav>
      </header>
    </div>
  );
}
