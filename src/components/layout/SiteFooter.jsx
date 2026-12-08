import { industries, industryAnchor } from "../../data/siteContent.js";
import { useSolutions } from "../../providers/SolutionsProvider.jsx";
import "./SiteFooter.css";
import BrandIcon from "../common/BrandIcon.jsx";
import "../common/Typography.css";

function SiteFooter() {
  const { solutions } = useSolutions();

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <a className="brand footer-brand" href="#home">
            <BrandIcon />
            <span className="brand-name">XYLO<span>4AI</span><small>Founder’s AI Solutions</small></span>
          </a>
          <p>Intelligence built for founders that drive revenue, reduce workload, and accelerate growth.</p>
          <div className="footer-socials" aria-label="Contact links">
            <a href="#contact" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="4" cy="4" r="2" fill="currentColor" />
                <path d="M2.3 8.5h3.4V21H2.3zM9 8.5h3.3v1.7c.7-1.2 1.9-2 3.8-2 4 0 4.9 2.6 4.9 6.1V21h-3.5v-6c0-1.5 0-3.5-2.2-3.5s-2.6 1.6-2.6 3.4V21H9z" fill="currentColor" />
              </svg>
            </a>
            <a href="#contact" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
              </svg>
            </a>
            <a href="#contact" aria-label="YouTube">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9Z" fill="currentColor" />
                <path d="m9.5 15.5 6-3.5-6-3.5z" fill="#192033" />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <h3>Solutions</h3>
          {solutions.map((solution) => (
            <a href={`#solution-${solution.id}`} key={solution.id}>{solution.name}</a>
          ))}
        </div>
        <div>
          <h3>Industries</h3>
          {industries.map(([name]) => (
            <a href={`#${industryAnchor(name)}`} key={name}>{name}</a>
          ))}
        </div>
        <div>
          <h3>Get Started</h3>
          <a href="/request">Book Your Free Demo</a>
          <a href="#contact">Contact Us</a>
          <div className="footer-badges" aria-label="AI innovation and support badges">
            <img className="footer-badge" src="/images/footer-ai-badge.png" alt="AI innovation badge" />
            <img className="footer-badge" src="/images/footer-support-badge.png" alt="XYLO4AI badge" />
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 XYLOINC Technology Pvt LTD. All rights reserved.</span>
        <span>Made with ♥ by XYLOINC Team</span>
      </div>
    </footer>
  );
}

export default SiteFooter;
