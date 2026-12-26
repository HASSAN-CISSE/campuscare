import { useState } from "react";
import logo from "./assets/logo.png";
import "./Navbar.css";

const whatsapp = "https://whatsapp.com/channel/0029Vb9zyXXLo4hXc5r77Z3B";

const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Health Club", "health-club"],
  ["Health Education", "about"],
  ["Events", "events"],
  ["Campus Communities", "communities"],
];

type Props = { darkMode: boolean; onToggle: () => void };

export default function Navbar({ darkMode, onToggle }: Props) {
  const [open, setOpen] = useState(false);

  const items = links.map(([name, id]) => (
    <a
      key={name}
      href={`#${id}`}
      onClick={() => {
        setOpen(false);
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      {name}
    </a>
  ));

  return (
    <header className="cc-nav">
      <button className="cc-burger" aria-label="Menu" onClick={() => setOpen(!open)}>
        {open ? "✕" : "☰"}
      </button>
      <a href="#home" className="cc-logo">
        <img src={logo} alt="CampusCare" />
      </a>
      <nav className="cc-links">{items}</nav>
      <div className="cc-actions">
        <button aria-label="Change theme" onClick={onToggle}>{darkMode ? "☀️" : "🌙"}</button>
        <a href="#login" className="cc-login">Log in</a>
        <a href="https://whatsapp.com/channel/0029Vb9zyXXLo4hXc5r77Z3B" target="_blank" rel="noopener noreferrer" className="cc-join">
          Join CampusCare →
        </a>
      </div>

      {open && (
        <div className="cc-drawer">
          <a href="#dashboard">Dashboard</a>
          <div className="cc-small">{items}</div>
        </div>
      )}
    </header>
  );
}