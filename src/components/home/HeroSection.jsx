import "./HeroSection.css";
import "../common/Button.css";
import "../common/Typography.css";
import { pointerTilt } from "../common/pointerTilt.js";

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
          <a className="button" href="#consultation">Start AI Journey</a>
          <a className="button button-outline" href="#solutions">View Solutions</a>
        </div>
      </div>

      <div className="hero-mascot" aria-hidden="true" {...pointerTilt}>
        <div className="mascot-shield">
          <div className="mascot-robot-stage">
            <div className="mascot-orbit orbit-outer"><span className="orbit-trail" /></div>
            <div className="mascot-orbit orbit-inner"><span className="orbit-trail" /></div>
            <div className="robot">
              <span className="robot-antenna" />
              <div className="robot-head">
                <div className="robot-face">
                  <span />
                  <span />
                </div>
              </div>
              <span className="robot-neck" />
              <span className="robot-arm robot-arm-left" />
              <span className="robot-arm robot-arm-right" />
              <div className="robot-body">
                <span className="robot-chest-mark">✦</span>
                <span className="robot-panel panel-left" />
                <span className="robot-panel panel-right" />
              </div>
              <span className="robot-leg robot-leg-left" />
              <span className="robot-leg robot-leg-right" />
            </div>
          </div>
          <span className="mascot-light light-one" />
          <span className="mascot-light light-two" />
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
