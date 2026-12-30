import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import { MathUtils } from "three";

import { aiInteractionState } from "../../interactions/aiInteractionState.js";

import AnalyticsVisual from "../../scenes/analytics/AnalyticsVisual.jsx";
import SocialVisual from "../../scenes/social/SocialVisual.jsx";
import ChatVisual from "../../scenes/chat/ChatVisual.jsx";
import CommerceVisual from "../../scenes/commerce/CommerceVisual.jsx";

const services = [
    {
        id: "analytics",
        label: "ANALYTICS",
        color: "#38bdf8",
        position: [-2, 3.3, 0.5],
        visualPosition: [0, 0.48, 0.3],
        Visual: AnalyticsVisual
    },
    {
        id: "social",
        label: "SOCIAL MEDIA",
        color: "#a78bfa",
        position: [2, 3.3, 0.5],
        visualPosition: [0, 0.48, 0.3],
        Visual: SocialVisual
    },
    {
        id: "chat",
        label: "CHAT AGENT",
        color: "#2dd4bf",
        position: [-2, -3.3, 0.5],
        visualPosition: [0, -1.65, 0.3],
        Visual: ChatVisual
    },
    {
        id: "commerce",
        label: "E-COMMERCE",
        color: "#fbbf24",
        position: [2, -3.3, 0.5],
        visualPosition: [0, -1.65, 0.3],
        Visual: CommerceVisual
    }
];

export default function BrainServiceNodes({
    opened,
    onSelect
}) {
    const nodes = useRef([]);
    const visuals = useRef([]);

    useFrame((_, delta) => {
        const selected =
            aiInteractionState.selectedService;

        nodes.current.forEach((node, index) => {
            if (!node) return;

            const service = services[index];

            const active =
                opened && selected === service.id;

            node.position.x = MathUtils.damp(
                node.position.x,
                opened ? service.position[0] : 0,
                4,
                delta
            );

            node.position.y = MathUtils.damp(
                node.position.y,
                opened ? service.position[1] : 0,
                4,
                delta
            );

            const targetScale = !opened
                ? 0
                : active
                    ? 1.2
                    : selected
                        ? 0.65
                        : 1;

            const scale = MathUtils.damp(
                node.scale.x,
                targetScale,
                4,
                delta
            );

            node.scale.setScalar(scale);
            node.visible = scale > 0.01;

            const visual = visuals.current[index];

            if (visual) {
                const visualScale = MathUtils.damp(
                    visual.scale.x,
                    active ? 0.7 : 0,
                    4,
                    delta
                );

                visual.scale.setScalar(visualScale);

                visual.visible = visualScale > 0.01;
            }
        });
    });

    return (
        <group>
            {services.map((service, index) => {
                const Visual = service.Visual;

                return (
                    <group
                        key={service.id}
                        ref={(element) => {
                            nodes.current[index] = element;
                        }}
                        scale={0}
                        visible={false}
                        position={[0, 0, 0.5]}
                    >
                        {/* Clickable service module */}
                        <group
                            onPointerDown={(event) => {
                                event.stopPropagation();
                            }}
                            onClick={(event) => {
                                event.stopPropagation();

                                if (opened && event.delta <= 4) {
                                    onSelect(service.id);
                                }
                            }}
                        >
                            <RoundedBox
                                args={[1.7, 0.85, 0.22]}
                                radius={0.08}
                            >
                                <meshStandardMaterial
                                    color="#15212c"
                                    metalness={0.7}
                                    roughness={0.35}
                                />
                            </RoundedBox>

                            <mesh position={[0, 0, 0.13]}>
                                <planeGeometry
                                    args={[1.5, 0.65]}
                                />

                                <meshBasicMaterial
                                    color="#081827"
                                />
                            </mesh>

                            <Text
                                position={[0, 0, 0.15]}
                                fontSize={0.16}
                                color={service.color}
                            >
                                {service.label}
                            </Text>
                        </group>

                        {/* Animated service visual */}
                        <group
                            ref={(element) => {
                                visuals.current[index] = element;
                            }}
                            position={service.visualPosition}
                            scale={0}
                            visible={false}
                            onClick={(event) => {
                                event.stopPropagation();
                            }}
                            onPointerDown={(event) => {
                                event.stopPropagation();
                            }}
                        >
                            <Visual />
                        </group>
                    </group>
                );
            })}
        </group>
    );
}