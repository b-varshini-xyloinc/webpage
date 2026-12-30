import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";

export default function SocialVisual() {
    const cards = useRef([]);

    useFrame(({ clock }) => {
        const time = clock.elapsedTime;

        cards.current.forEach((card, index) => {
            if (!card) return;

            card.position.y =
                0.65 +
                Math.sin(time * 1.4 + index) * 0.12;

            card.rotation.y =
                Math.sin(time * 0.7 + index) * 0.18;
        });
    });

    return (
        <group>
            {[0, 1, 2].map((index) => (
                <group
                    key={index}
                    ref={(element) => {
                        cards.current[index] = element;
                    }}
                    position={[
                        (index - 1) * 0.95,
                        0.65,
                        0
                    ]}
                >
                    <RoundedBox
                        args={[0.85, 1.3, 0.08]}
                        radius={0.06}
                    >
                        <meshStandardMaterial
                            color="#172235"
                            metalness={0.65}
                            roughness={0.3}
                        />
                    </RoundedBox>

                    <RoundedBox
                        args={[0.7, 0.55, 0.025]}
                        radius={0.04}
                        position={[0, 0.25, 0.06]}
                    >
                        <meshStandardMaterial
                            color={[
                                "#6366f1",
                                "#0891b2",
                                "#9333ea"
                            ][index]}
                            emissive="#312e81"
                            emissiveIntensity={0.5}
                            roughness={0.3}
                        />
                    </RoundedBox>

                    {[0, 1, 2].map((line) => (
                        <mesh
                            key={line}
                            position={[
                                0,
                                -0.15 - line * 0.12,
                                0.06
                            ]}
                        >
                            <boxGeometry
                                args={[
                                    0.6 - line * 0.1,
                                    0.035,
                                    0.015
                                ]}
                            />

                            <meshBasicMaterial
                                color="#94a3b8"
                            />
                        </mesh>
                    ))}

                    <mesh position={[0, -0.5, 0.06]}>
                        <boxGeometry
                            args={[0.35, 0.08, 0.02]}
                        />

                        <meshBasicMaterial
                            color="#a78bfa"
                        />
                    </mesh>
                </group>
            ))}
        </group>
    );
}