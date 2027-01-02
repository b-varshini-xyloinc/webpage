import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";

import {
    Text,
    RoundedBox,
    Html,
    Billboard
} from "@react-three/drei";

import { MathUtils } from "three";

import { useStackedLayout } from "./SectionLayout.jsx";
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

import {
    journeyState
} from "../../interactions/journeyState.js";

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

function ServiceStation({
    service,
    active,
    onSelect,
    position,
    compact
}) {
    const visual = useRef(null);
    const platform = useRef(null);
    const energy = useRef(null);
    const hovered = useRef(false);

    const Visual = visuals[service.id];
    const color = colors[service.id] || "#67e8f9";

    useFrame(({ clock }, delta) => {
        const time = clock.elapsedTime;

        if (visual.current) {
            visual.current.position.y =
                1.8 + Math.sin(time * 1.2) * 0.12;

            const scale = MathUtils.damp(
                visual.current.scale.x,
                active || hovered.current ? 1.4 : 1.15,
                4,
                delta
            );

            visual.current.scale.setScalar(scale);
        }

        if (platform.current) {
            platform.current.rotation.y +=
                delta * (active ? 0.6 : 0.12);
        }

        if (energy.current) {
            energy.current.emissiveIntensity =
                MathUtils.damp(
                    energy.current.emissiveIntensity,
                    active ? 1.5 : hovered.current ? 0.8 : 0.2,
                    4,
                    delta
                );
        }
    });

    return (
        <group
            position={position}
            onClick={event => {
                event.stopPropagation();
                onSelect();
            }}
            onPointerOver={() => {
                hovered.current = true;
                document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
                hovered.current = false;
                document.body.style.cursor = "";
            }}
        >

            {/* Physical technology station */}

            <mesh>
                <cylinderGeometry
                    args={[2.6, 2.9, 0.65, 48]}
                />

                <meshStandardMaterial
                    color="#202a33"
                    metalness={0.75}
                    roughness={0.4}
                />
            </mesh>

            {/* Raised metallic platform */}

            <mesh position={[0, 0.4, 0]}>
                <cylinderGeometry
                    args={[2.25, 2.45, 0.2, 48]}
                />

                <meshStandardMaterial
                    color="#495761"
                    metalness={0.85}
                    roughness={0.35}
                />
            </mesh>

            {/* Rotating mechanical platform */}

            <group
                ref={platform}
                position={[0, 0.55, 0]}
            >
                <mesh rotation={[-Math.PI / 2, 0, 0]}>
                    <torusGeometry
                        args={[2.1, 0.055, 8, 64]}
                    />

                    <meshStandardMaterial
                        ref={energy}
                        color={color}
                        emissive={color}
                        emissiveIntensity={0.2}
                    />
                </mesh>

                {Array.from({ length: 12 }, (_, i) => (
                    <group
                        key={i}
                        rotation={[0, i * Math.PI / 6, 0]}
                    >
                        <mesh position={[0, 0, 2.4]}>
                            <boxGeometry
                                args={[0.35, 0.14, 0.3]}
                            />

                            <meshStandardMaterial
                                color="#697680"
                                metalness={0.8}
                                roughness={0.4}
                            />
                        </mesh>
                    </group>
                ))}
            </group>

            {/* Existing interactive service model */}

            <group
                ref={visual}
                position={[0, 1.8, 0]}
                scale={1.15}
            >
                {Visual && <Visual />}
            </group>

            {/* Vertical holographic supports */}

            {[-1, 1].map(side => (
                <group
                    key={side}
                    position={[side * 2.3, 1.2, -0.7]}
                >
                    <RoundedBox
                        args={[0.25, 2.3, 0.35]}
                        radius={0.06}
                    >
                        <meshStandardMaterial
                            color="#35424c"
                            metalness={0.7}
                            roughness={0.4}
                        />
                    </RoundedBox>

                    <mesh position={[0, 0, 0.2]}>
                        <boxGeometry
                            args={[0.035, 1.8, 0.025]}
                        />

                        <meshBasicMaterial
                            color={color}
                            toneMapped={false}
                        />
                    </mesh>
                </group>
            ))}

            {/* Corrected service name */}

            <Billboard position={[0, -0.6, 3.1]}>

                <Text
                    fontSize={compact ? 0.48 : 0.62}
                    maxWidth={compact ? 5.5 : 7.5}
                    anchorX="center"
                    anchorY="top"
                    textAlign="center"
                    lineHeight={1.35}
                    color="#dce5ed"
                    outlineWidth={0.015}
                    outlineColor="#03050b"
                >
                    {service.name}
                </Text>

                <Text
                    position={[0, -1.7, 0]}
                    fontSize={0.25}
                    color={color}
                    anchorX="center"
                    anchorY="top"
                >
                    {active
                        ? "SYSTEM SELECTED"
                        : "CLICK TO EXPLORE"}
                </Text>

            </Billboard>

        </group>
    );
}

export default function SolutionsUniverse() {
    const stacked = useStackedLayout();
    const { solutions } = useSolutions();

    const scene = useRef(null);
    const visibility = useRef(false);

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

            document.body.style.cursor = "";
        };
    }, []);

    useFrame(({ camera }, delta) => {
        const z =
            camera.userData.pathZ ??
            camera.position.z;

        const active =
            journeyState.entered &&
            z < -175 &&
            z > -205;

        if (visibility.current !== active) {
            visibility.current = active;
            setVisible(active);
        }

        if (scene.current) {
            const scale = MathUtils.damp(
                scene.current.scale.x,
                1,
                5,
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
        <>
            {/* Independent Solutions environment */}

            <group position={[0, 0, -190]}>

                <group ref={scene} scale={0.01}>

                    {/* Corrected main heading */}

                    <Billboard position={[0, 11, 0]}>

                        <Text
                            fontSize={stacked ? 0.95 : 1.45}
                            maxWidth={stacked ? 14 : 26}
                            anchorX="center"
                            anchorY="middle"
                            textAlign="center"
                            color="#dce5ed"
                        >
                            XYLO4AI Solution Stack
                        </Text>

                        <Text
                            position={[0, -2.2, 0]}
                            fontSize={stacked ? 0.48 : 0.65}
                            maxWidth={stacked ? 14 : 25}
                            anchorX="center"
                            anchorY="middle"
                            textAlign="center"
                            lineHeight={1.4}
                            color="#9eb1bf"
                        >
                            Explore real AI systems built
                            for real business impact.
                        </Text>

                    </Billboard>

                    {/* Separated technology stations */}

                    {solutions.map((service, index) => {
                        const side =
                            index % 2 === 0 ? -1 : 1;

                        const row =
                            Math.floor(index / 2);

                        return (
                            <ServiceStation
                                key={service.id}
                                service={service}
                                compact={stacked}
                                active={selected === service.id}
                                position={
                                    stacked
                                        ? [
                                            side * 4.5,
                                            2 - row * 8,
                                            -row * 3
                                        ]
                                        : [
                                            side * (row === 0 ? 11 : 4.5),
                                            -5.5,
                                            row === 0 ? 5 : -10
                                        ]
                                }
                                onSelect={() => {
                                    setSelected(previous =>
                                        previous === service.id
                                            ? null
                                            : service.id
                                    );
                                }}
                            />
                        );
                    })}

                </group>

            </group>

            {/* Existing solution details */}

            {selectedService && (
                <Html
                    position={[0, 0, -190]}
                    fullscreen
                    style={{ pointerEvents: "none" }}
                >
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

                        <h3>
                            {selectedService.name}
                        </h3>

                        <p>
                            {selectedService.description}
                        </p>

                        <div className="ai-service-actions">

                            <SavingsEstimator
                                key={selectedService.id}
                                name={selectedService.name}
                            />

                            <button
                                type="button"
                                onClick={() => {
                                    setSelected(null);
                                    navigateTo("consultation");
                                }}
                            >
                                View Demo →
                            </button>

                        </div>

                    </div>
                </Html>
            )}

        </>
    );
}