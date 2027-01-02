import { useEffect, useState } from "react";

import {
    journeyState
} from "./interactions/journeyState.js";

import {
    tunnelPath,
    journeyLength,
    arrivalDistance
} from "./effects/DigitalTunnel.jsx";

import "./JourneyInstructions.css";

export default function JourneyInstructions() {
    const [stage, setStage] = useState("");

    useEffect(() => {
        let frame;

        function update() {
            let next = "";

            if (journeyState.entered) {
                const progress = Math.min(
                    1,
                    Math.max(
                        0,
                        (arrivalDistance + journeyState.travel)
                        / journeyLength
                    )
                );

                const z = tunnelPath.getPointAt(progress).z;

                if (z > -106) {
                    next = "introduction";
                } else if (z > -120) {
                    next = journeyState.robotMouthOpened
                        ? "opened"
                        : "closed";
                } else if (z > -140) {
                    next = "interior";
                } else if (z > -165) {
                    next = "benefits";
                } else if (z < -175 && z > -205) {
                    next = "solutions";
                }
            }

            setStage(previous =>
                previous === next ? previous : next
            );

            frame = requestAnimationFrame(update);
        }

        update();

        return () => cancelAnimationFrame(frame);
    }, []);

    if (!stage) return null;

    const content = {
        introduction: {
            desktop: "Scroll down to explore",
            mobile: "Swipe up to explore"
        },

        closed: {
            desktop: "Click the robot's mouth",
            mobile: "Tap the robot's mouth"
        },

        opened: {
            desktop: "Scroll down to enter",
            mobile: "Swipe up to enter"
        },

        interior: {
            desktop: "Scroll to continue",
            mobile: "Swipe up to continue"
        },

        benefits: {
            desktop: "Scroll to discover our AI solutions",
            mobile: "Swipe up to discover our AI solutions"
        },

        solutions: {
            desktop: "Click a solution to explore • Scroll to continue",
            mobile: "Tap a solution to explore • Swipe up to continue"
        }
    }[stage];

    return (
        <div
            className="xylo-journey-hint"
            role="status"
            aria-live="polite"
        >
            <h2 className="xylo-hint-desktop">
                {content.desktop}
            </h2>

            <h2 className="xylo-hint-mobile">
                {content.mobile}
            </h2>

            {stage === "closed" ? (
                <div className="xylo-click-indicator">
                    <span />
                </div>
            ) : (
                <>
                    <div className="xylo-scroll-indicator">
                        <span />
                    </div>

                    <div className="xylo-hint-arrow">
                        ↓
                    </div>
                </>
            )}
        </div>
    );
}