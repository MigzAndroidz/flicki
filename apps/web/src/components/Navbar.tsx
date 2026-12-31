import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { unlockAudio } from "flicki-react";

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const F_PATH =
  "M27.5 10H36.5V14.5A4 4 0 0 1 32.5 18.5H28.5A4 4 0 0 0 24.5 22.5V28H36.5V36H24.5V54H15V36H7V31A3 3 0 0 1 10 28H15V22.5A12.5 12.5 0 0 1 27.5 10Z";

export function FlickiLogoMark({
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
      className={animate ? "flicki-logo-mark flicki-logo-mark--interactive" : "flicki-logo-mark"}
    >
      <path d={F_PATH} fill="currentColor" />
      <g className="flicki-mark-dot">
        <circle cx="44.2" cy="32" r="4.1" fill="currentColor" />
      </g>
      <g className="flicki-mark-ticks">
        <path
          d="M50.8 29.2L57.6 26.2"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M51.4 32.0L58.4 30.8"
          stroke="currentColor"
          strokeWidth="2.2"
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
            className={`j-brand ${tapped ? "is-flicked" : ""}`}
            aria-label="Flicki home"
            onClick={() => {
              setTapped(true);
              window.setTimeout(() => setTapped(false), 380);
            }}
          >
            <FlickiLogoMark size={26} animate />
            <span>flicki</span>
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
