import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";


export default function ReceptionGlassPanel({
    position
}) {
    const hovered = useRef(false);
    const edgeMaterial = useRef(null);

    useFrame((_, delta) => {
        if (!edgeMaterial.current) return;

        edgeMaterial.current.emissiveIntensity =
            MathUtils.damp(
                edgeMaterial.current.emissiveIntensity,
                hovered.current ? 2 : 0.3,
                4,
                delta
            );
    });

    return (
        <group position={position}>

            <mesh
                position={[0, 2.5, 0]}
                onPointerOver={() => {
                    hovered.current = true;
                }}
                onPointerOut={() => {
                    hovered.current = false;
                }}
            >
                <boxGeometry args={[3.8, 4.8, 0.06]} />

                <meshPhysicalMaterial
                    color="#8ab4d6"
                    transparent
                    opacity={0.18}
                    metalness={0.1}
                    roughness={0.12}
                    clearcoat={1}
                    depthWrite={false}
                />
            </mesh>

            {[-2, 2].map((x) => (
                <mesh
                    key={x}
                    position={[x, 2.5, 0]}
                >
                    <boxGeometry args={[0.12, 5, 0.15]} />

                    <meshStandardMaterial
                        color="#a8b5c9"
                        metalness={0.85}
                        roughness={0.25}
                    />
                </mesh>
            ))}

            {[0.05, 4.95].map((y) => (
                <mesh
                    key={y}
                    position={[0, y, 0]}
                >
                    <boxGeometry args={[4.12, 0.1, 0.15]} />

                    <meshStandardMaterial
                        color="#a8b5c9"
                        metalness={0.85}
                        roughness={0.25}
                    />
                </mesh>
            ))}
            {[1.8, 2.05, 2.3].map((y) => (
                <mesh key={`frost-${y}`} position={[0, y, 0.035]}>
                    <planeGeometry args={[3.8, 0.12]} />

                    <meshStandardMaterial
                        color="#dce8f0"
                        transparent
                        opacity={0.45}
                        roughness={0.95}
                        depthWrite={false}
                    />
                </mesh>
            ))}
            <mesh position={[1.93, 2.5, 0.09]}>
                <boxGeometry args={[0.025, 4.7, 0.025]} />

                <meshStandardMaterial
                    ref={edgeMaterial}
                    color="#38bdf8"
                    emissive="#38bdf8"
                    emissiveIntensity={0.3}
                    toneMapped={false}
                />
            </mesh>
        </group>
    );
}