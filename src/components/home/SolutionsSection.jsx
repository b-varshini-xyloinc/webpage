import "./SolutionsSection.css";
import { SolutionArtwork, SolutionIcon } from "../icons/FeatureIcons.jsx";

function SolutionsSection({ solutions, solutionsError }) {
  return (
    <section className="section solutions-section" id="services">
      <div className="section-heading">
        <h2>XYLO<span>4AI</span> Solution Stack</h2>
        <p>Explore real AI systems built for real business impact.</p>
      </div>
      <div className="solution-list" id="solutions">
        {solutionsError && <p className="notice error" role="alert">{solutionsError}</p>}
        {!solutionsError && solutions.length === 0 && <p className="notice">Loading solutions…</p>}
        {solutions.map((solution, index) => (
          <article className="solution-entry" data-scroll-motion="card" id={`solution-${solution.id}`} key={solution.id}>
            <div className="solution-row scroll-card-surface">
              <span className={`solution-icon solution-icon-${index % 4}`} aria-hidden="true">
                <SolutionIcon index={index} />
              </span>
              <div className="solution-copy">
                <h3>{solution.name}</h3>
                <p>{solution.description}</p>
                <a href="#consultation">View Demo →</a>
              </div>
              <SolutionArtwork index={index} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SolutionsSection;
