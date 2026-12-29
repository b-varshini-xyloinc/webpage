import { useState } from "react";
import { Menu, X } from "lucide-react";

import "./SiteHeader.css";
import "../common/Button.css";

import BrandIcon from "../common/BrandIcon.jsx";
import PointingGuide from "../common/PointingGuide.jsx";

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="site-header"
      data-menu-open={menuOpen}
    >
      <a
        className="brand"
        href="#home"
        aria-label="XYLO4AI home"
        onClick={() => setMenuOpen(false)}
      >
        <BrandIcon />

        <span className="brand-name">
          XYLO<span>4AI</span>
          <small>Founder’s AI Solutions</small>
        </span>
      </a>

      <button
        type="button"
        className="cinematic-menu-toggle"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      <nav
        id="main-navigation"
        aria-label="Main navigation"
        onClick={(event) => {
          if (event.target.closest("a")) {
            setMenuOpen(false);
          }
        }}
      >
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#industries">AI Solutions</a>
        <a href="#consultation">Demo</a>
        <a href="#contact">Contact Us</a>

        <a
          className="cinematic-start"
          href="#consultation"
        >
          Get Started
        </a>
      </nav>

      <div className="guided-action header-action">
        <a
          className="button button-small"
          href="#consultation"
        >
          Get Started
        </a>

        <PointingGuide />
      </div>
    </header>
  );
}

export default SiteHeader;