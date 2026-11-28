import { NavLink } from "react-router-dom";
import "./UnderlineNav.css";

const navigationItems = [
  { label: "Home", href: "/", kanji: "本拠" },
  { label: "Sandbox", href: "/sandbox", kanji: "実験" },
  { label: "Production", href: "/production", kanji: "制作" },
  { label: "Catch-up", href: "/catch-up", kanji: "交流" },
];

export default function UnderlineNav() {
  return (
    <nav className="underline-nav" aria-label="Main navigation">
      {navigationItems.map(({ label, href, kanji }, index) => (
        <NavLink
          key={href}
          to={href}
          end={href === "/"}
          aria-label={label}
          style={{ "--nav-index": index }}
          className={({ isActive }) =>
            `underline-nav-link${isActive ? " is-active" : ""}`
          }
        >
          <span className="nav-kanji" lang="ja" aria-hidden="true">
            {kanji}
          </span>

          <span className="nav-english">{label}</span>

          <span className="nav-brush" aria-hidden="true" />

          <span className="nav-ink-particles" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </NavLink>
      ))}
    </nav>
  );
}
