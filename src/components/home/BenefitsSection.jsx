import { benefits } from "../../data/siteContent.js";
import "./BenefitsSection.css";
import { pointerTilt } from "../common/pointerTilt.js";

function BenefitVisual({ name }) {
  if (name === "sales") {
    return (
      <span className="benefit-visual benefit-visual--sales" aria-hidden="true">
        <span className="sales-chart">
          <i /><i /><i /><i />
          <b className="sales-trend" />
          <b className="sales-dot" />
        </span>
        <span className="sales-badge">+24%</span>
      </span>
    );
  }

  if (name === "automation") {
    return (
      <span className="benefit-visual benefit-visual--automation" aria-hidden="true">
        <span className="automation-line automation-line--one" />
        <span className="automation-line automation-line--two" />
        <i className="automation-node automation-node--one">AI</i>
        <i className="automation-node automation-node--two">↻</i>
        <i className="automation-node automation-node--three">✓</i>
        <i className="automation-pulse" />
      </span>
    );
  }

  if (name === "growth") {
    return (
      <span className="benefit-visual benefit-visual--growth" aria-hidden="true">
        <i className="growth-ring growth-ring--outer" />
        <i className="growth-ring growth-ring--middle" />
        <i className="growth-ring growth-ring--inner" />
        <b className="growth-arrow">↗</b>
        <i className="growth-spark growth-spark--one" />
        <i className="growth-spark growth-spark--two" />
      </span>
    );
  }

  return (
    <span className="benefit-visual benefit-visual--insights" aria-hidden="true">
      <span className="insights-dashboard">
        <i className="insights-sidebar" />
        <b className="insights-bar insights-bar--one" />
        <b className="insights-bar insights-bar--two" />
        <b className="insights-bar insights-bar--three" />
        <b className="insights-bar insights-bar--four" />
        <i className="insights-trend" />
        <i className="insights-dot" />
      </span>
      <span className="insights-spark">✦</span>
    </span>
  );
}

function BenefitsSection() {
  return (
    <section className="section benefits-section" id="about" data-scroll-motion="section">
      <div className="section-heading">
        <h2>What XYLO<span>4AI</span> Delivers</h2>
        <p>We design and deploy intelligent AI systems that turn ideas into scalable, real-world products.</p>
      </div>
      <div className="benefit-grid">
        {benefits.map((benefit, index) => (
          <article
            className={`benefit-card benefit-card--${benefit.icon}`}
            data-scroll-motion="card"
            key={benefit.title}
            style={{ "--card-index": index }}
            tabIndex={0}
            {...pointerTilt}
          >
            <div className="benefit-card-surface scroll-card-surface">
              <BenefitVisual name={benefit.icon} />
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BenefitsSection;
