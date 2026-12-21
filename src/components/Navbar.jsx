
import React, { useState } from "react";
import "./Navbar.css";
import shaidsLogo from "../assets/events/TECHNITUDE/shaids_logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="main-navbar">

      {/* LOGO */}
      <a href="/" className="nav-logo">
     <img
  src={shaidsLogo}
  alt="SHAiDS Logo"
  className="nav-logo-img"
/>

        <div className="nav-logo-text">
          <span className="nav-logo-name">SHAIDS</span>
          <span className="nav-logo-subtitle">
            AI & Data Science
          </span>
        </div>
      </a>

      {/* NAVIGATION */}
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li>
          <a href="/" onClick={() => setMenuOpen(false)}>
            HOME
          </a>
        </li>

        <li>
          <a href="/events" onClick={() => setMenuOpen(false)}>
            EVENTS
          </a>
        </li>

       

        <li>
          <a href="/about" onClick={() => setMenuOpen(false)}>
            ABOUT
          </a>
        </li>
      </ul>

      {/* MOBILE MENU */}
      <button
        className={`nav-menu ${menuOpen ? "menu-active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

    </nav>
  );
}
