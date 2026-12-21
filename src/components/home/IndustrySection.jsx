import { useEffect, useRef, useState } from "react";
import { industries, industryAnchor } from "../../data/siteContent.js";
import "./IndustrySection.css";
import { IndustryIcon } from "../icons/FeatureIcons.jsx";

const loopOverlapSeconds = 1.2;
const loopOverlapMilliseconds = 1000;

function IndustrySection({ isVisible, sectionRef }) {
  const videosRef = useRef([]);
  const activeVideoRef = useRef(0);
  const transitionTimeoutRef = useRef(null);
  const [activeVideo, setActiveVideo] = useState(0);

  function transitionToNext(index) {
    if (index !== activeVideoRef.current) return;

    const current = videosRef.current[index];
    const nextIndex = 1 - index;
    const next = videosRef.current[nextIndex];
    if (!current || !next || !Number.isFinite(current.duration)) return;
    if (current.duration - current.currentTime > loopOverlapSeconds) return;

    activeVideoRef.current = nextIndex;
    next.currentTime = 0;
    next.play().then(() => {
      setActiveVideo(nextIndex);
      window.clearTimeout(transitionTimeoutRef.current);
      transitionTimeoutRef.current = window.setTimeout(() => {
        current.pause();
        current.currentTime = 0;
      }, loopOverlapMilliseconds + 100);
    }).catch((error) => {
      activeVideoRef.current = index;
      if (error.name !== "AbortError") {
        console.warn("The next industry robot video could not play.", error);
      }
    });
  }

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const videos = videosRef.current;

    function updatePlayback() {
      if (!isVisible || reducedMotion.matches || document.hidden) {
        videos.forEach((video) => video?.pause());
        return;
      }

      const activeVideo = videos[activeVideoRef.current];
      activeVideo?.play().catch((error) => {
        if (error.name !== "AbortError") console.warn("The industry robot video could not play.", error);
      });
    }

    updatePlayback();
    reducedMotion.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      reducedMotion.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
    };
  }, [isVisible]);

  useEffect(() => () => {
    window.clearTimeout(transitionTimeoutRef.current);
    videosRef.current.forEach((video) => video?.pause());
  }, []);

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
        <div
          className="industry-art"
          data-scroll-motion="panel"
          role="img"
          aria-label="XYLO4AI robot surrounded by icons for sales, support, data, and automation"
        >
          {[0, 1].map((index) => (
            <video
              className={index === activeVideo ? "industry-video is-active" : "industry-video"}
              data-index={index}
              key={index}
              ref={(element) => { videosRef.current[index] = element; }}
              poster={`${import.meta.env.BASE_URL}images/industry-robot.webp`}
              width="900"
              height="1014"
              aria-hidden="true"
              preload="auto"
              muted
              playsInline
              onTimeUpdate={() => transitionToNext(index)}
              onEnded={() => transitionToNext(index)}
            >
              <source src={`${import.meta.env.BASE_URL}images/industry-robot.webm`} type='video/webm; codecs="vp9"' />
              <source src={`${import.meta.env.BASE_URL}images/industry-robot.mp4`} type="video/mp4" />
            </video>
          ))}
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
