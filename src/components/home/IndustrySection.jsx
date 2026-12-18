import { useEffect, useRef } from "react";
import { industries, industryAnchor } from "../../data/siteContent.js";
import "./IndustrySection.css";
import { IndustryIcon } from "../icons/FeatureIcons.jsx";

function IndustrySection({ isVisible, sectionRef }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updatePlayback() {
      if (!isVisible || reducedMotion.matches) {
        video.pause();
        return;
      }

      if (!video.getAttribute("src")) {
        video.src = `${import.meta.env.BASE_URL}images/industry-robot.webm`;
      }
      video.play().catch(() => {});
    }

    updatePlayback();
    reducedMotion.addEventListener("change", updatePlayback);
    return () => reducedMotion.removeEventListener("change", updatePlayback);
  }, [isVisible]);

  return (
    <section
      className={`section industry-section${isVisible ? " is-visible" : ""}`}
      id="industries"
      ref={sectionRef}
      data-scroll-motion="section"
    >
      <div className="section-heading">
        <h2>Industry-Specific AI Solutions</h2>
        <p>Vertical solutions tailored to your industry’s unique challenges.</p>
      </div>
      <div className="industry-content">
        <div className="industry-art" data-scroll-motion="panel">
          <video
            ref={videoRef}
            poster={`${import.meta.env.BASE_URL}images/industry-robot.webp`}
            width="900"
            height="1014"
            role="img"
            aria-label="XYLO4AI robot surrounded by icons for sales, support, data, and automation"
            preload="none"
            muted
            loop
            playsInline
          />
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
