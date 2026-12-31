import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import { MathUtils } from "three";

import IntelligenceCore from "./IntelligenceCore.jsx";
import "./FinalDestinations.css";

export default function ConsultationUniverse() {
    const visual = useRef(null);
    const [visible, setVisible] = useState(false);

    useFrame(({ camera }, delta) => {
        const active =
            camera.position.z < -285 &&
            camera.position.z > -315;

        if (active !== visible) {
            setVisible(active);
        }

        if (visual.current) {
            const scale = MathUtils.damp(
                visual.current.scale.x,
                1,
                4,
                delta
            );

            visual.current.scale.setScalar(scale);
        }
    });

    if (!visible) return null;

    return (
        <group position={[0, 0, -330]}>

            <group
                ref={visual}
                position={[6, 0, 0]}
                scale={0.01}
            >
                <IntelligenceCore />
            </group>
            <Html
                fullscreen
                style={{ pointerEvents: "none" }}
            >
                <div className="ai-consultation-panel">

                    <p className="ai-eyebrow">
                        Your next step
                    </p>

                    <h2>
                        Ready to Install AI Systems
                        That Generate Revenue?
                    </h2>

                    <p>
                        Most companies sell tools.
                        XYLO4AI builds systems that
                        drive real business outcomes.
                    </p>

                    <ul>
                        <li>Free initial consultation</li>

                        <li>
                            Custom AI strategy for your business
                        </li>

                        <li>ROI analysis and timeline</li>

                        <li>No commitment required</li>
                    </ul>

                    <button
                        type="button"
                        className="ai-action-button"
                        onClick={() => {
                            window.dispatchEvent(
                                new CustomEvent("ai-open-booking")
                            );
                        }}
                    >
                        Book Your Free Demo
                    </button>
                    <small>
                        Join 100+ founders who’ve
                        transformed their businesses with AI
                    </small>

                </div>
            </Html>
        </group>
    );
}