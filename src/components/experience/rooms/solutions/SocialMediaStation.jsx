import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import { MathUtils } from "three";
import { useSolutions } from "../../../../providers/SolutionsProvider.jsx";

const stages = [
    { name: "Planning", color: "#67e8f9" },
    { name: "Drafting", color: "#a78bfa" },
    { name: "Scheduling", color: "#34d399" }
];

export default function SocialMediaStation() {
    const { solutions } = useSolutions();

    const solution = solutions.find(
        (item) => item.id === "sol_002"
    );

    const cards = useRef([]);
    const hovered = useRef(false);
    const strength = useRef(0);
    const artworkMaterials = useRef([]);
    const workflowTime = useRef(0);
    useFrame(({ clock }, delta) => {
        const time = clock.elapsedTime;

        strength.current = MathUtils.damp(
            strength.current,
            hovered.current ? 1 : 0,
            4,
            delta
        );
        workflowTime.current +=
            delta * (1 + strength.current);

        const activeStage =
            Math.floor(workflowTime.current / 1.8) % 3;

        artworkMaterials.current.forEach(
            (material, index) => {
                if (!material) return;

                material.emissiveIntensity =
                    MathUtils.damp(
                        material.emissiveIntensity,
                        index === activeStage
                            ? 1.8 + strength.current
                            : 0.4,
                        4,
                        delta
                    );
            }
        );
        cards.current.forEach((card, index) => {
            if (!card) return;

            card.position.y =
                2.5 +
                Math.sin(time * 1.5 + index) *
                (0.1 + strength.current * 0.15);

            card.rotation.y =
                Math.sin(time + index) *
                (0.08 + strength.current * 0.12);
        });
    });

    if (!solution) return null;

    return (
        <group
            position={[8, -3.5, -6]}
            onPointerOver={() => {
                hovered.current = true;
            }}
            onPointerOut={() => {
                hovered.current = false;
            }}
        >

            {/* Exhibition platform */}
            <RoundedBox
                args={[5.8, 1, 3]}
                radius={0.15}
                position={[0, 0.5, 0]}
            >
                <meshStandardMaterial
                    color="#52647e"
                    metalness={0.6}
                    roughness={0.3}
                />
            </RoundedBox>

            {/* Floating content cards */}
            {stages.map((stage, index) => (
                <group
                    key={stage.name}
                    ref={(element) => {
                        cards.current[index] = element;
                    }}
                    position={[-1.8 + index * 1.8, 2.5, 0]}
                >

                    <RoundedBox
                        args={[1.5, 2.1, 0.12]}
                        radius={0.1}
                    >
                        <meshStandardMaterial
                            color="#17253b"
                            metalness={0.3}
                            roughness={0.3}
                        />
                    </RoundedBox>

                    {/* Content artwork */}
                    <mesh position={[0, 0.25, 0.075]}>
                        <planeGeometry args={[1.25, 0.9]} />

                        <meshStandardMaterial
                            ref={(element) => {
                                artworkMaterials.current[index] = element;
                            }}
                            color={stage.color}
                            emissive={stage.color}
                            emissiveIntensity={0.6}
                            toneMapped={false}
                        />
                    </mesh>

                    {/* Content text lines */}
                    {[0, 1, 2].map((line) => (
                        <mesh
                            key={line}
                            position={[
                                0,
                                -0.35 - line * 0.16,
                                0.08
                            ]}
                        >
                            <planeGeometry
                                args={[1.15 - line * 0.15, 0.045]}
                            />

                            <meshBasicMaterial color="#94a3b8" />
                        </mesh>
                    ))}

                    <Text
                        position={[0, 0.85, 0.08]}
                        fontSize={0.14}
                        color={stage.color}
                    >
                        {stage.name}
                    </Text>

                </group>
            ))}

            {/* Original website content */}
            <Text
                position={[0, 4.9, 0]}
                fontSize={0.38}
                maxWidth={6}
                textAlign="center"
                color="#e8f0ff"
            >
                {solution.name}
            </Text>

            <Text
                position={[0, 4.3, 0]}
                fontSize={0.22}
                maxWidth={5.5}
                textAlign="center"
                color="#b8c5d9"
            >
                {solution.description}
            </Text>

        </group>
    );
}
