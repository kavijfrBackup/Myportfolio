import { Link } from "react-router-dom";
import UnderlineNav from "./UnderlineNav";
import "./SamuraiBrand.css";

export default function Navbar() {
  return (
    <header className="underline-header">
      <Link
        to="/"
        className="samurai-brand"
        aria-label="KAVIJFR — Home"
      >
        <span className="samurai-brand-name">
          KAVIJFR

          <span
            className="dragon-reveal"
            aria-hidden="true"
          >
            KAVIJFR
          </span>

          <svg
            className="dragon-energy"
            viewBox="0 0 200 60"
            aria-hidden="true"
          >
            <path
              className="dragon-energy-glow"
              d="M-10 38 C30 38 35 4 70 18 S105 55 135 30 S175 15 210 25"
            />
            <path
              className="dragon-energy-core"
              d="M-10 38 C30 38 35 4 70 18 S105 55 135 30 S175 15 210 25"
            />
          </svg>
        </span>
      </Link>

      <UnderlineNav />
    </header>
  );
}
