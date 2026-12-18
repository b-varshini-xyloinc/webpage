import "./HeroSection.css";
import "../common/Button.css";
import "../common/Typography.css";
import { pointerTilt } from "../common/pointerTilt.js";
import { robotImage } from "../common/BrandIcon.jsx";

function HeroSection() {
  return (
    <section className="hero" id="home" data-scroll-motion="hero">
      <div className="hero-copy">
        <p className="eyebrow">Practical AI for growing businesses</p>
        <h1 tabIndex={-1}>Transforming Businesses with AI Intelligence</h1>
        <p className="hero-description">
          Install revenue-generating AI inside your business. More sales,
          less workload, faster growth, smarter decisions.
        </p>
        <div className="hero-actions">
          <a className="button button-outline" href="#consultation">Start AI Journey</a>
          <a className="button button-outline" href="#solutions">View Solutions</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-mascot" aria-hidden="true" {...pointerTilt}>
          <div className="mascot-display">
            <span className="mascot-aura" />
            <span className="mascot-orbit" />
            <span className="mascot-spark mascot-spark--one" />
            <span className="mascot-spark mascot-spark--two" />
            <div className="mascot-robot-stage">
              <img className="mascot-robot-body" src={robotImage} width="853" height="1280" alt="" />
              <img className="mascot-robot-arm mascot-robot-arm-left" src={robotImage} width="853" height="1280" alt="" />
              <img className="mascot-robot-arm mascot-robot-arm-right" src={robotImage} width="853" height="1280" alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="hero-stats">
        <div><strong>24/7</strong><span>AI Operations</span></div>
        <div><strong>60%</strong><span>Cost Reduction</span></div>
        <div><strong>3×</strong><span>Faster Growth</span></div>
      </div>
    </section>
  );
}

export default HeroSection;
