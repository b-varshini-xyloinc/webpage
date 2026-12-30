import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";

export default function CommerceVisual() {
    const products = useRef([]);

    useFrame(({ clock }, delta) => {
        products.current.forEach((product, index) => {
            if (!product) return;

            product.rotation.y += delta * 0.45;

            product.position.y =
                0.65 +
                Math.sin(
                    clock.elapsedTime * 1.5 + index
                ) * 0.1;
        });
    });

    return (
        <group>
            <RoundedBox
                args={[3, 0.12, 1.3]}
                radius={0.05}
            >
                <meshStandardMaterial
                    color="#182632"
                    metalness={0.8}
                    roughness={0.3}
                />
            </RoundedBox>

            {[0, 1, 2].map((index) => (
                <group
                    key={index}
                    ref={(element) => {
                        products.current[index] = element;
                    }}
                    position={[
                        (index - 1) * 0.95,
                        0.65,
                        0
                    ]}
                >
                    <RoundedBox
                        args={[0.65, 0.85, 0.55]}
                        radius={0.08}
                    >
                        <meshStandardMaterial
                            color={[
                                "#94a3b8",
                                "#334155",
                                "#a3b8cc"
                            ][index]}
                            metalness={0.8}
                            roughness={0.3}
                        />
                    </RoundedBox>

                    <mesh position={[0, 0.08, 0.29]}>
                        <planeGeometry
                            args={[0.48, 0.48]}
                        />

                        <meshBasicMaterial
                            color={[
                                "#164e75",
                                "#0f766e",
                                "#4338ca"
                            ][index]}
                        />
                    </mesh>

                    <mesh position={[0, -0.28, 0.29]}>
                        <boxGeometry
                            args={[0.25, 0.035, 0.02]}
                        />

                        <meshBasicMaterial
                            color="#67e8f9"
                        />
                    </mesh>
                </group>
            ))}
        </group>
    );
}