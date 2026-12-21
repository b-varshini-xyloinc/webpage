import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import "./SolutionPhoto.css";

const scenes = ["analytics", "social", "chat", "commerce"];

export default function SolutionPhoto({ index }) {
  const scene = scenes[index % scenes.length];
  const photoRef = useRef(null);
  const [loadedScene, setLoadedScene] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    scenes.forEach((name) => {
      const image = new Image();
      image.src = `${import.meta.env.BASE_URL}images/solutions/${name}.webp`;
    });

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.2), { threshold: 0.2 });
    observer.observe(photoRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <span className="solution-photo" ref={photoRef} data-scene={scene} data-playing={loadedScene === scene && visible ? "" : undefined} aria-hidden="true">
      <span className="solution-photo-frame">
        <img
          src={`${import.meta.env.BASE_URL}images/solutions/${scene}.webp`}
          width="720"
          height="480"
          alt=""
          decoding="async"
          onLoad={() => setLoadedScene(scene)}
        />
        <span className="solution-photo-motion">
          {scene === "analytics" && <><i /><i /><i /><i /></>}
          {scene === "social" && <span className="solution-photo-check"><Check size="100%" strokeWidth={2.5} /></span>}
          {scene === "chat" && <span className="solution-photo-typing"><i /><i /><i /></span>}
        </span>
      </span>
    </span>
  );
}
