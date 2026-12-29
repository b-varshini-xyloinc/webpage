import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";
import { useSolutions } from "../../../../providers/SolutionsProvider.jsx";
import AnalyticsConversation from "./AnalyticsConversation.jsx";
import AnalyticsDataFlow from "./AnalyticsDataFlow.jsx";


export default function AnalyticsStation() {
    const { solutions } = useSolutions();

    const solution = solutions.find(
        (item) => item.id === "sol_001"
    );

    const core = useRef(null);
    const ring = useRef(null);
    const floating = useRef(null);
    const hovered = useRef(false);
    const speed = useRef(0.3);

    useFrame(({ clock }, delta) => {
        if (!floating.current) return;

        speed.current = MathUtils.damp(
            speed.current,
            hovered.current ? 1.2 : 0.3,
            3,
            delta
        );

        floating.current.position.y =
            2.5 + Math.sin(clock.elapsedTime * 1.5) * 0.12;

        if (core.current) {
            core.current.rotation.y += delta * speed.current;

            core.current.material.emissiveIntensity =
                MathUtils.damp(
                    core.current.material.emissiveIntensity,
                    hovered.current ? 2.5 : 1.2,
                    4,
                    delta
                );
        }

        if (ring.current) {
            ring.current.rotation.y += delta * speed.current;
            ring.current.rotation.x += delta * 0.2;
        }
    });

    if (!solution) return null;

    return (
        <group
            position={[-8, -3.5, -6]}
            onPointerOver={() => {
                hovered.current = true;
            }}
            onPointerOut={() => {
                hovered.current = false;
            }}
        >
            {/* Exhibition platform */}
            <mesh position={[0, 0.5, 0]}>
                <cylinderGeometry args={[2, 2.2, 1, 48]} />

                <meshStandardMaterial
                    color="#52647e"
                    metalness={0.65}
                    roughness={0.3}
                />
            </mesh>

            {/* Illuminated platform edge */}
            <mesh
                position={[0, 1.02, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
            >
                <torusGeometry args={[1.8, 0.025, 8, 48]} />

                <meshStandardMaterial
                    color="#67e8f9"
                    emissive="#38bdf8"
                    emissiveIntensity={1.5}
                    toneMapped={false}
                />
            </mesh>

            {/* Floating AI model */}
            <group ref={floating} position={[0, 2.5, 0]}>

                <mesh ref={core}>
                    <icosahedronGeometry args={[0.7, 1]} />

                    <meshStandardMaterial
                        color="#38bdf8"
                        emissive="#38bdf8"
                        emissiveIntensity={1.2}
                        metalness={0.5}
                        roughness={0.2}
                        toneMapped={false}
                    />
                </mesh>

                <mesh ref={ring}>
                    <torusGeometry args={[1.2, 0.035, 8, 48]} />

                    <meshStandardMaterial
                        color="#818cf8"
                        emissive="#818cf8"
                        emissiveIntensity={1.5}
                        toneMapped={false}
                    />
                </mesh>

            </group>
            <AnalyticsConversation />
            <AnalyticsDataFlow hovered={hovered} />
            {/* Original solution name */}
            <Text
                position={[0, 4.9, 0]}
                fontSize={0.38}
                maxWidth={5.5}
                textAlign="center"
                color="#e8f0ff"
            >
                {solution.name}
            </Text>

            {/* Original solution description */}
            <Text
                position={[0, 4.25, 0]}
                fontSize={0.22}
                maxWidth={5}
                textAlign="center"
                color="#b8c5d9"
            >
                {solution.description}
            </Text>

        </group>
    );
}