import { SectionLayout, Copy, useStackedLayout } from "./SectionLayout.jsx";
import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox, Line } from "@react-three/drei";
import { MathUtils } from "three";

import IntelligenceCore from "./IntelligenceCore.jsx";

export default function ConsultationUniverse() {
    const stacked = useStackedLayout();
    const scene = useRef(null);
    const processor = useRef(null);

    const [visible, setVisible] = useState(false);
    const [hovered, setHovered] = useState(false);

    useFrame(({ camera, clock }, delta) => {
        const z = camera.userData.pathZ ?? camera.position.z;
        const active = z < -285 && z > -315;

        if (active !== visible) {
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

        if (processor.current) {
            processor.current.rotation.y += delta * 0.2;

            processor.current.position.y =
                Math.sin(clock.elapsedTime) * 0.25;
        }
    });

    if (!visible) return null;

    return (
        <SectionLayout id="consultation">
            <group ref={scene} scale={0.01}>
                <group position={stacked ? [0, -4.4, 0] : [-10, 0, 0]}>
                    <Copy y={10.8} color="#81b5c8">Your next step</Copy>
                    <Copy y={8.9} size={stacked ? 1.22 : 1.52}>
                        {"Ready to Install AI Systems\nThat Generate Revenue?"}
                    </Copy>
                    <Copy y={4.25} width={stacked ? 17 : 20} color="#b8c5d1">
                        Most companies sell tools. XYLO4AI builds systems that drive real business outcomes.
                    </Copy>

                    {/* Consultation benefits */}

                    {[
                        "Free initial consultation",
                        "Custom AI strategy for your business",
                        "ROI analysis and timeline",
                        "No commitment required"
                    ].map((item, index) => (
                        <group
                            key={item}
                            position={[-7, 0.1 - index * 1.45, 0]}
                        >
                            <mesh>
                                <sphereGeometry
                                    args={[0.09, 16, 16]}
                                />

                                <meshBasicMaterial
                                    color="#67e8f9"
                                />
                            </mesh>

                            <Text
                                position={[0.65, 0, 0]}
                                anchorX="left"
                                fontSize={0.78}
                                color="#e2e8f0"
                            >
                                {item}
                            </Text>
                        </group>
                    ))}

                    {/* Physical 3D booking button */}

                    <group
                        position={[0, -6.5, 0.3]}
                        onPointerOver={() => {
                            setHovered(true);
                            document.body.style.cursor = "pointer";
                        }}

                        onPointerOut={() => {
                            setHovered(false);
                            document.body.style.cursor = "";
                        }}

                        onClick={(event) => {
                            event.stopPropagation();

                            window.dispatchEvent(
                                new CustomEvent("ai-open-booking")
                            );
                        }}
                    >
                        <RoundedBox
                            args={[13, 2.1, 0.25]}
                            radius={0.12}
                        >
                            <meshStandardMaterial
                                color={
                                    hovered
                                        ? "#0891b2"
                                        : "#102b40"
                                }
                                emissive="#0891b2"
                                emissiveIntensity={hovered ? 0.25 : 0.05}
                                metalness={0.65}
                                roughness={0.3}
                            />
                        </RoundedBox>

                        <Text
                            position={[0, 0, 0.16]}
                            fontSize={0.85}
                            color="#ffffff"
                        >
                            Book Your Free Demo →
                        </Text>

                    </group>

                    <Copy y={-8.7} width={17} size={0.7} color="#b8c5d1">
                        Join 100+ founders who've transformed their businesses with AI
                    </Copy>

                </group>

                {/* Interactive AI processing model */}

                <group position={stacked ? [0, 11.4, 0] : [10, 0, 0]} scale={stacked ? 0.87 : 1.55}>

                    <group ref={processor} scale={1}>
                        <IntelligenceCore />
                    </group>

                    {/* Metallic processor foundation */}

                    <RoundedBox
                        position={[0, -4, 0]}
                        args={[9, 0.5, 7]}
                        radius={0.12}
                    >
                        <meshStandardMaterial
                            color="#263746"
                            metalness={0.9}
                            roughness={0.3}
                        />
                    </RoundedBox>

                    <pointLight
                        position={[0, 2, 4]}
                        color="#67e8f9"
                        intensity={3}
                        distance={15}
                    />

                    {/* Electronic connections */}

                    {[-3, -1, 1, 3].map(x => (
                        <Line
                            key={x}
                            points={[
                                [x, -3.7, 3],
                                [x, -3.7, 1],
                                [0, -3.7, 0]
                            ]}
                            color="#22d3ee"
                            lineWidth={2}
                        />
                    ))}

                </group>

            </group>
        </SectionLayout>
    );
}
