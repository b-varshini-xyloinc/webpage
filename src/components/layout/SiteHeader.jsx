import "./SiteHeader.css";
import "../common/Button.css";
import BrandIcon from "../common/BrandIcon.jsx";
import PointingGuide from "../common/PointingGuide.jsx";

function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="XYLO4AI home">
        <BrandIcon />
        <span className="brand-name">XYLO<span>4AI</span><small>Founder’s AI Solutions</small></span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#industries">AI Solutions</a>
        <a href="#consultation">Demo</a>
        <a href="#contact">Contact Us</a>
      </nav>
      <div className="guided-action header-action">
        <a className="button button-small" href="#consultation">Get Started</a>
        <PointingGuide />
      </div>
    </header>
  );
}

export default SiteHeader;
