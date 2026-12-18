import { benefits } from "../../data/siteContent.js";
import "./BenefitsSection.css";
import { BenefitIcon } from "../icons/FeatureIcons.jsx";
import { pointerTilt } from "../common/pointerTilt.js";

function BenefitsSection() {
  return (
    <section className="section benefits-section" id="about">
      <div className="section-heading">
        <h2>What XYLO<span>4AI</span> Delivers</h2>
        <p>We design and deploy intelligent AI systems that turn ideas into scalable, real-world products.</p>
      </div>
      <div className="benefit-grid">
        {benefits.map((benefit) => (
          <article className="benefit-card" data-scroll-motion="card" key={benefit.title} {...pointerTilt}>
            <div className="benefit-card-surface scroll-card-surface">
              <span className="benefit-icon" aria-hidden="true">
                <BenefitIcon name={benefit.icon} />
              </span>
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
