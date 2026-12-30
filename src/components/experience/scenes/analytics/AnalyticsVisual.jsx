import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { MathUtils } from "three";
import AnalyticsSignals from "./AnalyticsSignals.jsx";

const columnHeights = [0.45, 0.85, 0.65, 1.2, 1.5];

export default function AnalyticsVisual() {
    const columns = useRef([]);

    useFrame(({ clock }, delta) => {
        columns.current.forEach((column, index) => {
            if (!column) return;

            const height =
                columnHeights[index] +
                Math.sin(
                    clock.elapsedTime * 1.5 + index
                ) * 0.08;

            column.scale.y = MathUtils.damp(
                column.scale.y,
                height,
                3,
                delta
            );

            column.position.y =
                column.scale.y / 2;
        });
    });

    return (
        <group>
            <AnalyticsSignals />

            {/* Metallic foundation */}
            <RoundedBox
                args={[2.8, 0.12, 1.1]}
                radius={0.04}
                position={[0, -0.06, 0]}
            >
                <meshStandardMaterial
                    color="#182632"
                    metalness={0.85}
                    roughness={0.35}
                />
            </RoundedBox>

            {/* Animated data columns */}
            {columnHeights.map((height, index) => (
                <mesh
                    key={index}
                    ref={(element) => {
                        columns.current[index] = element;
                    }}
                    position={[
                        -1 + index * 0.5,
                        0,
                        0
                    ]}
                    scale={[1, 0.001, 1]}
                >
                    <boxGeometry args={[0.3, 1, 0.4]} />

                    <meshPhysicalMaterial
                        color="#4388bc"
                        metalness={0.55}
                        roughness={0.2}
                        transparent
                        opacity={0.85}
                        emissive="#164e75"
                        emissiveIntensity={0.4}
                    />
                </mesh>
            ))}

        </group>
    );
}