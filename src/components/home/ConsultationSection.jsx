import { CircleCheckBig } from "lucide-react";
import "./ConsultationSection.css";
import "../common/Button.css";
import "../common/Typography.css";
import PointingGuide from "../common/PointingGuide.jsx";

function ConsultationSection() {
  return (
    <section className="section consultation-section" id="consultation" data-scroll-motion="section">
      <div className="consultation-copy">
        <p className="eyebrow">Your next step</p>
        <h2>Ready to Install AI Systems That Generate Revenue?</h2>
        <p>Most companies sell tools. XYLO4AI builds systems that drive real business outcomes.</p>
        <ul>
          <li><CircleCheckBig aria-hidden="true" /> Free initial consultation</li>
          <li><CircleCheckBig aria-hidden="true" /> Custom AI strategy for your business</li>
          <li><CircleCheckBig aria-hidden="true" /> ROI analysis and timeline</li>
          <li><CircleCheckBig aria-hidden="true" /> No commitment required</li>
        </ul>
        <div className="guided-action">
          <a className="button demo-button" href="/request">
            <span>Book Your Free Demo</span>
          </a>
          <PointingGuide />
        </div>
        <small>Join 100+ founders who’ve transformed their businesses with AI</small>
      </div>
      <div className="consultation-visual" data-scroll-motion="panel">
        <div className="consultation-art">
          <img
            className="consultation-image"
            src="/images/consultation-phone-scene.svg"
            alt="Two young founders, a woman and man in casual business clothes, reviewing an AI growth plan on a phone"
          />
          <span className="business-speech business-speech-one" aria-hidden="true">Here’s your growth plan</span>
          <span className="business-speech business-speech-two" aria-hidden="true">Let’s make it happen!</span>
        </div>
      </div>
    </section>
  );
}

export default ConsultationSection;
