import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { MathUtils } from "three";

export default function IntelligenceCore() {
    const core = useRef(null);
    const modules = useRef([]);
    const expanded = useRef(false);

    useFrame(({ clock }, delta) => {
        const time = clock.elapsedTime;

        if (core.current) {
            core.current.rotation.y += delta * 0.15;
            core.current.position.y =
                Math.sin(time * 0.8) * 0.15;
        }

        modules.current.forEach((module, index) => {
            if (!module) return;

            const angle =
                index / 8 * Math.PI * 2;

            const radius = expanded.current ? 3.8 : 2.3;

            module.position.x = MathUtils.damp(
                module.position.x,
                Math.cos(angle) * radius,
                3,
                delta
            );

            module.position.y = MathUtils.damp(
                module.position.y,
                Math.sin(angle) * radius,
                3,
                delta
            );

            module.rotation.z = angle;

            module.rotation.y =
                Math.sin(time + index) * 0.15;
        });
    });

    return (
        <group
            onClick={(event) => {
                event.stopPropagation();
                expanded.current = !expanded.current;
            }}
            onPointerOver={() => {
                document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
                document.body.style.cursor = "";
            }}
        >
            <group ref={core}>
                <RoundedBox
                    args={[2.5, 2.5, 0.65]}
                    radius={0.12}
                    smoothness={4}
                >
                    <meshStandardMaterial
                        color="#a3b8cc"
                        metalness={0.9}
                        roughness={0.28}
                    />
                </RoundedBox>

                <RoundedBox
                    args={[2.1, 2.1, 0.3]}
                    radius={0.08}
                    position={[0, 0, 0.4]}
                >
                    <meshStandardMaterial
                        color="#081827"
                        metalness={0.7}
                        roughness={0.3}
                    />
                </RoundedBox>

                <mesh position={[0, 0, 0.57]}>
                    <icosahedronGeometry args={[0.65, 1]} />

                    <meshStandardMaterial
                        color="#164e75"
                        emissive="#22d3ee"
                        emissiveIntensity={2}
                        metalness={0.6}
                        roughness={0.2}
                    />
                </mesh>
            </group>

            {Array.from({ length: 8 }, (_, index) => (
                <group
                    key={index}
                    ref={(element) => {
                        modules.current[index] = element;
                    }}
                    position={[
                        Math.cos(index / 8 * Math.PI * 2) * 2.3,
                        Math.sin(index / 8 * Math.PI * 2) * 2.3,
                        0
                    ]}
                >
                    <RoundedBox
                        args={[0.9, 0.55, 0.3]}
                        radius={0.06}
                    >
                        <meshStandardMaterial
                            color="#526577"
                            metalness={0.85}
                            roughness={0.3}
                        />
                    </RoundedBox>

                    <mesh position={[0, 0, 0.17]}>
                        <boxGeometry args={[0.7, 0.06, 0.02]} />

                        <meshBasicMaterial
                            color={[0.3, 2, 3]}
                            toneMapped={false}
                        />
                    </mesh>
                </group>
            ))}
        </group>
    );
}