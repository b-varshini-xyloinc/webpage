import { useEffect, useRef, useState } from "react";
import "./PointingGuide.css";

const pointingGuideImage = `${import.meta.env.BASE_URL}images/pointing-guide.png`;

function PointingGuide() {
  const guideRef = useRef(null);
  const [imageReady, setImageReady] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const guide = guideRef.current;
    if (!imageReady || !guide) {
      return undefined;
    }
    if (!("IntersectionObserver" in window)) {
      setIsInView(true);
      return undefined;
    }

    const visibilityThreshold = 0.65;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      setIsInView(entry.intersectionRatio >= visibilityThreshold);
    }, { threshold: visibilityThreshold });
    observer.observe(guide);
    return () => observer.disconnect();
  }, [imageReady]);

  return (
    <span className="pointing-guide" ref={guideRef} aria-hidden="true" data-gesture={isInView ? "" : undefined}>
      <img className="pointing-guide-body" src={pointingGuideImage} alt="" draggable="false" onLoad={() => setImageReady(true)} />
      <img className="pointing-guide-arm" src={pointingGuideImage} alt="" draggable="false" />
    </span>
  );
}

export default PointingGuide;
