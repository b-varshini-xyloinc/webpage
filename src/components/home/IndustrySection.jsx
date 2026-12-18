import { industries, industryAnchor } from "../../data/siteContent.js";
import "./IndustrySection.css";
import { IndustryIcon } from "../icons/FeatureIcons.jsx";

function IndustrySection({ isVisible, sectionRef }) {
  return (
    <section
      className={`section industry-section${isVisible ? " is-visible" : ""}`}
      id="industries"
      ref={sectionRef}
    >
      <div className="section-heading">
        <h2>Industry-Specific AI Solutions</h2>
        <p>Vertical solutions tailored to your industry’s unique challenges.</p>
      </div>
      <div className="industry-content">
        <div data-scroll-motion="panel" aria-hidden="true">
          <div className="industry-art">
            <div className="industry-robot">
              <span className="industry-robot-antenna" />
              <div className="industry-robot-head">
                <span />
                <span />
              </div>
              <span className="industry-robot-neck" />
              <div className="industry-robot-body"><span>✦</span></div>
              <span className="industry-robot-arm left" />
              <span className="industry-robot-arm right" />
            </div>
            <span className="network-node node-one">Sales</span>
            <span className="network-node node-two">Data</span>
            <span className="network-node node-three">Support</span>
            <span className="network-node node-four">Automation</span>
            <span className="network-line line-one" />
            <span className="network-line line-two" />
            <span className="network-line line-three" />
            <span className="network-line line-four" />
          </div>
        </div>
        <div className="industry-list" aria-label="AI solution industry tree">
          <div className="industry-root">
            <span className="industry-root-dot">✦</span>
            <strong>AI Solutions</strong>
          </div>
          {industries.map(([name, description], index) => (
            <div className="industry-item" id={industryAnchor(name)} key={name}>
              <span className="industry-dot"><IndustryIcon index={index} /></span>
              <div><h3>{name}</h3><p>{description}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default IndustrySection;
