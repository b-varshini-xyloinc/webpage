import { useRef, useState } from "react";
import "./SolutionsSection.css";
import { getSolutionArtworkIndex, SolutionIcon } from "../icons/FeatureIcons.jsx";
import { pointerTilt } from "../common/pointerTilt.js";
import SolutionPhoto from "./SolutionPhoto.jsx";

function SolutionsSection({ solutions, solutionsError }) {
  const panel = useRef(null);
  const [selection, setSelection] = useState({ id: null, revision: 0 });
  const previewIndex = Math.max(0, solutions.findIndex(({ id }) => id === selection.id));
  const preview = solutions[previewIndex];

  function select(id) {
    setSelection(({ revision }) => ({ id, revision: revision + 1 }));
  }

  function showTouchPreview(id) {
    select(id);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panel.current?.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "instant" : "smooth" });
  }

  return (
    <section className="section solutions-section" id="services" data-scroll-motion="section">
      <div className="section-heading">
        <h2>XYLO<span>4AI</span> Solution Stack</h2>
        <p>Explore real AI systems built for real business impact.</p>
      </div>
      <div className="solution-layout">
        <div className="solution-list" id="solutions">
          {solutionsError && <p className="notice error" role="alert">{solutionsError}</p>}
          {!solutionsError && solutions.length === 0 && <p className="notice">Loading solutions…</p>}
          {solutions.map((solution, index) => {
            const artwork = getSolutionArtworkIndex(solution.id, index);
            return (
              <article
                className="solution-entry"
                data-scroll-motion="card"
                data-previewed={preview?.id === solution.id ? "" : undefined}
                id={`solution-${solution.id}`}
                key={solution.id}
                {...pointerTilt}
                onPointerEnter={(event) => { if (event.pointerType !== "touch") select(solution.id); }}
                onFocus={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) select(solution.id); }}
              >
                <div className="solution-row scroll-card-surface">
                  <span className={`solution-icon solution-icon-${index % 4}`} aria-hidden="true">
                    <SolutionIcon index={artwork} />
                  </span>
                  <div className="solution-copy">
                    <h3>{solution.name}</h3>
                    <p>{solution.description}</p>
                    <div className="solution-actions">
                      <a href="#consultation">View Demo →</a>
                      <button
                        className="solution-preview-button"
                        type="button"
                        aria-label={`Preview ${solution.name}`}
                        onClick={() => showTouchPreview(solution.id)}
                      >
                        Preview
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="solution-visual" data-solution={preview?.id} ref={panel}>
          <div className="solution-preview" aria-hidden="true">
            {preview && (
              <div className="solution-preview-content" key={selection.revision}>
                <SolutionPhoto index={getSolutionArtworkIndex(preview.id, previewIndex)} />
              </div>
            )}
          </div>
          <p className="solution-preview-title" aria-live="polite">{preview?.name}</p>
        </div>
      </div>
    </section>
  );
}

export default SolutionsSection;
