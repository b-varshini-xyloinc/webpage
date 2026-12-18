import { Linkedin, Mail, MessageCircle } from "lucide-react";
import { industries, industryAnchor } from "../../data/siteContent.js";
import { useSolutions } from "../../providers/SolutionsProvider.jsx";
import "./SiteFooter.css";
import BrandIcon from "../common/BrandIcon.jsx";
import "../common/Typography.css";

function SiteFooter({ homePath = "" }) {
  const { solutions } = useSolutions();

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-main">
        <div className="footer-card">
          <a className="brand footer-brand" href={`${homePath}#home`}>
            <BrandIcon />
            <span className="brand-name">XYLO<span>4AI</span><small>Founder’s AI Solutions</small></span>
          </a>
          <p>Intelligence built for founders that drive revenue, reduce workload, and accelerate growth.</p>
          <div className="footer-socials" aria-label="Contact links">
            <a href={`${homePath}#contact`} aria-label="LinkedIn">
              <Linkedin aria-hidden="true" />
            </a>
            <a href="mailto:xylo4ai@xyloinc.com" aria-label="Email XYLO4AI">
              <Mail aria-hidden="true" />
            </a>
            <a href={`${homePath}#contact`} aria-label="Contact XYLO4AI">
              <MessageCircle aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-card">
          <h3>Solutions</h3>
          {solutions.map((solution) => (
            <a href={`${homePath}#solution-${solution.id}`} key={solution.id}>{solution.name}</a>
          ))}
          {solutions.length === 0 && <a href={`${homePath}#solutions`}>Explore all solutions</a>}
        </div>
        <div className="footer-card">
          <h3>Industries</h3>
          {industries.map(([name]) => (
            <a href={`${homePath}#${industryAnchor(name)}`} key={name}>{name}</a>
          ))}
        </div>
        <div className="footer-card">
          <h3>Get Started</h3>
          <a href="/request">Book Your Free Demo</a>
          <a href={`${homePath}#contact`}>Contact Us</a>
          <div className="footer-badges" aria-label="AI innovation and support badges">
            <img className="footer-badge" src="/images/footer-ai-badge.png" alt="AI innovation badge" />
            <img className="footer-badge" src="/images/footer-support-badge.png" alt="Engineered by XYLOINC badge" />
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
