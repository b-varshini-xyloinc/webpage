import { useEffect, useRef, useState } from "react";
import { initialRequestRobots } from "../../data/siteContent.js";
import "./BackgroundRobots.css";
import BrandIcon from "./BrandIcon.jsx";

function BackgroundRobots({
  pageSelector,
  robotClassName,
  initialRobots = initialRequestRobots
}) {
  const [robots, setRobots] = useState(initialRobots);
  const robotsRef = useRef(initialRobots);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const stillRobots = initialRobots.map((robot) => ({ ...robot, opacity: 0.07, scale: 0.7 }));
      robotsRef.current = stillRobots;
      setRobots(stillRobots);
      return undefined;
    }

    let cancelled = false;
    const pendingTimers = new Set();

    function updateRobot(id, updates) {
      const updatedRobots = robotsRef.current.map((robot) => (
        robot.id === id ? { ...robot, ...updates } : robot
      ));
      robotsRef.current = updatedRobots;
      setRobots(updatedRobots);
    }

    function schedule(callback, delay) {
      const timer = window.setTimeout(() => {
        pendingTimers.delete(timer);
        callback();
      }, delay);
      pendingTimers.add(timer);
    }

    function choosePosition(id, size) {
      const page = document.querySelector(pageSelector);
      const pageWidth = page?.clientWidth || window.innerWidth;
      const pageHeight = page?.scrollHeight || window.innerHeight;
      const robotWidth = window.innerWidth <= 620
        ? 112
        : Math.max(130, Math.min(220, window.innerWidth * 0.18));
      const currentSize = robotWidth * size;
      const maxLeft = Math.max(2, 98 - ((currentSize * 1.35) / pageWidth) * 100);
      const maxTop = Math.max(2, 98 - ((currentSize * 1.35) / pageHeight) * 100);
      const cornerBandLeft = Math.min(24, Math.max(0, maxLeft - 2));
      const cornerBandTop = Math.min(24, Math.max(0, maxTop - 2));
      let bestPosition = { top: 5, left: 5 };
      let bestClearance = -Infinity;

      for (let attempt = 0; attempt < 100; attempt += 1) {
        let candidate;
        if (attempt < 40) {
          const corner = Math.floor(Math.random() * 4);
          const top = corner < 2
            ? 2 + Math.random() * cornerBandTop
            : maxTop - Math.random() * cornerBandTop;
          const left = corner % 2 === 0
            ? 2 + Math.random() * cornerBandLeft
            : maxLeft - Math.random() * cornerBandLeft;
          candidate = { top, left };
        } else {
          candidate = {
            top: 2 + Math.random() * Math.max(0, maxTop - 2),
            left: 2 + Math.random() * Math.max(0, maxLeft - 2)
          };
        }
        const clearance = Math.min(...robotsRef.current
          .filter((robot) => robot.id !== id)
          .map((robot) => {
            const otherSize = robotWidth * robot.size;
            const horizontal = ((candidate.left - robot.left) / 100) * pageWidth
              + (currentSize - otherSize) / 2;
            const vertical = ((candidate.top - robot.top) / 100) * pageHeight
              + (currentSize - otherSize) / 2;
            const requiredClearance = ((currentSize + otherSize) * 1.35) / 2 + 12;
            return Math.max(Math.abs(horizontal), Math.abs(vertical)) - requiredClearance;
          }));

        if (clearance > bestClearance) {
          bestClearance = clearance;
          bestPosition = candidate;
        }
        if (clearance > 0) return candidate;
      }

      return bestPosition;
    }

    function showAtRandomPosition(id, delay = 0) {
      const scale = 0.55 + Math.random() * 0.8;
      const { top, left } = choosePosition(id, scale);
      const rotation = Math.random() * 44 - 22;

      updateRobot(id, { top, left, opacity: 0, scale: scale * 0.65, size: scale, rotation });
      schedule(() => {
        if (cancelled) return;

        updateRobot(id, { opacity: 0.08 + Math.random() * 0.06, scale });
        schedule(() => {
          if (cancelled) return;

          updateRobot(id, { opacity: 0, scale: scale * 0.65, rotation: rotation + 12 });
          schedule(() => showAtRandomPosition(id, 0), 1200 + Math.random() * 600);
        }, 2800 + Math.random() * 2400);
      }, delay + 1300 + Math.random() * 400);
    }

    robots.forEach((robot) => showAtRandomPosition(robot.id, robot.id * 650));
    return () => {
      cancelled = true;
      pendingTimers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [initialRobots, pageSelector]);

  return (
    <>
      {robots.map((robot) => (
        <div
          className={robotClassName}
          aria-hidden="true"
          key={robot.id}
          style={{
            top: `${robot.top}%`,
            left: `${robot.left}%`,
            opacity: robot.opacity,
            transform: `scale(${robot.scale}) rotate(${robot.rotation}deg)`
          }}
        >
          <BrandIcon />
        </div>
      ))}
    </>
  );
}

export default BackgroundRobots;
