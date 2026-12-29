import "./HeroSection.css";
import "../common/Button.css";
import "../common/Typography.css";
import { pointerTilt } from "../common/pointerTilt.js";
import { robotImage } from "../common/BrandIcon.jsx";
import { useState, useEffect } from "react";

function HeroSection({ introComplete }) {
  const [activeView, setActiveView] = useState("main");
  useEffect(() => {
    function syncView(event) {
      setActiveView(event.detail);
    }

    window.addEventListener(
      "reception-view",
      syncView
    );

    return () => {
      window.removeEventListener(
        "reception-view",
        syncView
      );
    };
  }, []);

  function changeView(view) {
    setActiveView(view);

    window.dispatchEvent(
      new CustomEvent("reception-view", {
        detail: view
      })
    );
  }

  return (
    <section
      className="hero"
      id="home"
      data-scroll-motion="hero"
      data-reception-view={activeView}
    >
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
        <div
          className={`hero-mascot ${introComplete ? "robot-welcome" : ""}`}
          aria-hidden="true"
          {...pointerTilt}
        >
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

      {introComplete && (
        <div className="reception-guide">

          <div className="drag-guide">
            <span>↔</span>
            <span className="desktop-drag-hint">
              Click & drag to explore
            </span>

            <span className="mobile-drag-hint">
              Swipe sideways to explore
            </span>
          </div>

          <div className="interaction-hints">
            <span>Hover to interact</span>
            <span>Scroll to explore</span>
          </div>
          <button
            type="button"
            className="reset-view"
            onClick={() => changeView("main")}
          >
            Reset view
          </button>

        </div>
      )}
    </section>
  );
}

export default HeroSection;
