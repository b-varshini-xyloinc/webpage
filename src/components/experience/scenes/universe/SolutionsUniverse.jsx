import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox, Html } from "@react-three/drei";
import { MathUtils } from "three";

import { useSolutions } from "../../../../providers/SolutionsProvider.jsx";

import SavingsEstimator from "../../../home/SavingsEstimator.jsx";
import "../../../home/SolutionsSection.css";

import AnalyticsVisual from "../analytics/AnalyticsVisual.jsx";
import SocialVisual from "../social/SocialVisual.jsx";
import ChatVisual from "../chat/ChatVisual.jsx";
import CommerceVisual from "../commerce/CommerceVisual.jsx";

import {
    navigateTo,
    journeySelection
} from "../../interactions/journeyNavigation.js";

import "./SolutionInteractions.css";

const visuals = {
    sol_001: AnalyticsVisual,
    sol_002: SocialVisual,
    sol_003: ChatVisual,
    sol_004: CommerceVisual
};

const colors = {
    sol_001: "#38bdf8",
    sol_002: "#a78bfa",
    sol_003: "#2dd4bf",
    sol_004: "#fbbf24"
};

function ServiceObject({ service, active, onSelect }) {
    const object = useRef(null);

    const Visual = visuals[service.id];
    const color = colors[service.id] || "#67e8f9";

    useFrame((_, delta) => {
        if (!object.current) return;

        const scale = MathUtils.damp(
            object.current.scale.x,
            active ? 1.15 : 1,
            4,
            delta
        );

        object.current.scale.setScalar(scale);
    });

    return (
        <group
            onClick={event => {
                event.stopPropagation();
                onSelect();
            }}
            onPointerOver={() => {
                document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
                document.body.style.cursor = "";
            }}
        >
            <group ref={object}>

                <group position={[0, 0.7, 0]}>
                    {Visual && <Visual />}
                </group>

                <RoundedBox
                    args={[4.6, 0.7, 0.2]}
                    radius={0.06}
                >
                    <meshStandardMaterial
                        color="#15212c"
                        metalness={0.7}
                        roughness={0.35}
                        emissive={color}
                        emissiveIntensity={active ? 0.4 : 0.05}
                    />
                </RoundedBox>

                <Text
                    position={[0, 0, 0.15]}
                    fontSize={0.28}
                    maxWidth={4.3}
                    textAlign="center"
                    color="#ffffff"
                >
                    {service.name}
                </Text>

            </group>
        </group>
    );
}

export default function SolutionsUniverse() {
    const { solutions } = useSolutions();

    const scene = useRef(null);

    const [visible, setVisible] = useState(false);

    const [selected, setSelected] = useState(
        journeySelection.solutionId
    );

    useEffect(() => {
        function selectSolution(event) {
            setSelected(event.detail);
        }

        window.addEventListener(
            "ai-select-solution",
            selectSolution
        );

        return () => {
            window.removeEventListener(
                "ai-select-solution",
                selectSolution
            );
        };
    }, []);

    useFrame(({ camera }, delta) => {
        const active =
            camera.position.z < -175 &&
            camera.position.z > -205;

        if (active !== visible) {
            setVisible(active);
        }

        if (scene.current) {
            const scale = MathUtils.damp(
                scene.current.scale.x,
                1,
                4,
                delta
            );

            scene.current.scale.setScalar(scale);
        }
    });

    const selectedService = solutions.find(
        service => service.id === selected
    );

    if (!visible) return null;

    return (
        <group position={[0, 0, -225]}>
            <group ref={scene} scale={0.01}>

                <Text
                    position={[0, 7, 0]}
                    fontSize={0.9}
                    color="#ffffff"
                >
                    XYLO4AI Solution Stack
                </Text>

                <Text
                    position={[0, 5.8, 0]}
                    fontSize={0.35}
                    color="#cbd5e1"
                >
                    Explore real AI systems built for real business impact.
                </Text>

                {solutions.map((service, index) => (
                    <group
                        key={service.id}
                        position={[
                            index % 2 === 0 ? -4 : 4,
                            1 - Math.floor(index / 2) * 4.5,
                            0
                        ]}
                    >
                        <ServiceObject
                            service={service}
                            active={selected === service.id}
                            onSelect={() => {
                                setSelected(previous =>
                                    previous === service.id
                                        ? null
                                        : service.id
                                );
                            }}
                        />
                    </group>
                ))}

            </group>

            {selectedService && (
                <Html fullscreen style={{ pointerEvents: "none" }}>

                    <div
                        className="ai-service-details"
                        onPointerDown={e => e.stopPropagation()}
                        onPointerUp={e => e.stopPropagation()}
                        onClick={e => e.stopPropagation()}
                        onKeyDown={e => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="ai-service-close"
                            aria-label="Close solution details"
                            onClick={() => setSelected(null)}
                        >
                            ×
                        </button>

                        <h3>{selectedService.name}</h3>

                        <p>{selectedService.description}</p>

                        <div className="ai-service-actions">

                            <SavingsEstimator
                                key={selectedService.id}
                                name={selectedService.name}
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    navigateTo("consultation")
                                }
                            >
                                View Demo →
                            </button>

                        </div>
                    </div>

                </Html>
            )}

        </group>
    );
}