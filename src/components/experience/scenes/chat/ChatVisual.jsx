import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";

export default function ChatVisual() {
    const first = useRef(null);
    const second = useRef(null);
    const signal = useRef(null);

    useFrame(({ clock }) => {
        const time = clock.elapsedTime;

        if (first.current) {
            first.current.position.y =
                1.05 + Math.sin(time * 1.5) * 0.08;
        }

        if (second.current) {
            second.current.position.y =
                0.35 + Math.sin(time * 1.5 + 2) * 0.08;
        }

        if (signal.current) {
            const progress = (time * 0.6) % 1;

            signal.current.position.x =
                -0.55 + progress * 1.1;

            signal.current.position.y =
                1.05 - progress * 0.7;
        }
    });

    return (
        <group>
            {[
                {
                    ref: first,
                    position: [-0.55, 1.05, 0],
                    color: "#164e63"
                },
                {
                    ref: second,
                    position: [0.55, 0.35, 0],
                    color: "#24354a"
                }
            ].map((bubble, index) => (
                <group
                    key={index}
                    ref={bubble.ref}
                    position={bubble.position}
                >
                    <RoundedBox
                        args={[1.5, 0.55, 0.16]}
                        radius={0.15}
                    >
                        <meshStandardMaterial
                            color={bubble.color}
                            metalness={0.4}
                            roughness={0.25}
                        />
                    </RoundedBox>

                    {[0, 1, 2].map((dot) => (
                        <mesh
                            key={dot}
                            position={[
                                -0.3 + dot * 0.3,
                                0,
                                0.1
                            ]}
                        >
                            <sphereGeometry
                                args={[0.065, 16, 12]}
                            />

                            <meshBasicMaterial
                                color="#67e8f9"
                            />
                        </mesh>
                    ))}
                </group>
            ))}

            <mesh ref={signal} position={[0, 0.7, 0.2]}>
                <sphereGeometry args={[0.045, 12, 12]} />

                <meshBasicMaterial
                    color={[0.4, 2, 3]}
                    toneMapped={false}
                />
            </mesh>
        </group>
    );
}