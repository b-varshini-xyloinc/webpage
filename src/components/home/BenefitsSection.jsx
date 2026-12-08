import { benefits } from "../../data/siteContent.js";
import "./BenefitsSection.css";
import { BenefitIcon } from "../icons/FeatureIcons.jsx";

function BenefitsSection() {
  return (
    <section className="section benefits-section" id="about">
      <div className="section-heading">
        <h2>What XYLO<span>4AI</span> Delivers</h2>
        <p>We design and deploy intelligent AI systems that turn ideas into scalable, real-world products.</p>
      </div>
      <div className="benefit-grid">
        {benefits.map((benefit) => (
          <article className="benefit-card" key={benefit.title}>
            <span className="benefit-icon" aria-hidden="true">
              <BenefitIcon name={benefit.icon} />
            </span>
            <h3>{benefit.title}</h3>
            <p>{benefit.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BenefitsSection;
