import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { unlockAudio } from "wigglecon-react";

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const W_PATH =
  "M8.2 12.2H17.7L24.05 40.05C24.48 41.95 27.02 41.95 27.45 40.05L31.95 20.35L36.45 40.05C36.88 41.95 39.42 41.95 39.85 40.05L46.2 12.2H55.7L43.55 50.7C42.82 53.05 39.48 53.05 38.75 50.7L33.15 31.55L27.55 50.7C26.82 53.05 23.48 53.05 22.75 50.7Z";

export function WiggleconLogoMark({
  size = 26,
  animate = false,
}: {
  size?: number;
  animate?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={animate ? "wigglecon-logo-mark wigglecon-logo-mark--interactive" : "wigglecon-logo-mark"}
    >
      <g className="wigglecon-mark-letter">
        <g transform="translate(-1.2 0) scale(0.76)">
          <path d={W_PATH} fill="currentColor" />
        </g>
      </g>
      <g className="wigglecon-mark-dot">
        <circle cx="47.4" cy="29.1" r="3.85" fill="currentColor" />
      </g>
      <g className="wigglecon-mark-wave">
        <path
          d="M52.55 25.15C54.65 23.05 56.45 23.05 58.25 25.15"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
        />
        <path
          d="M52.75 30.95C54.75 33.05 56.55 33.05 58.35 30.95"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function Navbar({ soundEnabled, onToggleSound }: NavbarProps) {
  const { pathname } = useLocation();
  const [tapped, setTapped] = useState(false);

  return (
    <div className="nav-sticky">
      <div className="container">
        <header className="j-nav">
          <Link
            to="/"
            className={`j-brand ${tapped ? "is-wiggled" : ""}`}
            aria-label="Wigglecon home"
            onClick={() => {
              setTapped(true);
              window.setTimeout(() => setTapped(false), 420);
            }}
          >
            <WiggleconLogoMark size={26} animate />
            <span>Wigglecon</span>
          </Link>

          <nav className="j-nav-links" aria-label="Primary navigation">
            <Link to="/icons" className={`j-nav-item ${pathname === "/icons" ? "active" : ""}`}>
              Icons
            </Link>
            <Link to="/docs" className={`j-nav-item ${pathname === "/docs" ? "active" : ""}`}>
              Docs
            </Link>
            <button
              type="button"
              className={`j-sound-btn ${soundEnabled ? "on" : ""}`}
              aria-label={soundEnabled ? "Turn sound off" : "Turn sound on"}
              onClick={() => {
                if (!soundEnabled) unlockAudio();
                onToggleSound();
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                {soundEnabled ? (
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                ) : (
                  <line x1="22" y1="9" x2="16" y2="15" />
                )}
              </svg>
              <span className="j-sound-label">{soundEnabled ? "Sound on" : "Sound off"}</span>
            </button>
          </nav>
        </header>
      </div>
    </div>
  );
}
