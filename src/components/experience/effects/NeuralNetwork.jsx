import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";

export default function NeuralNetwork({ compact }) {
    const network = useRef(null);
    const material = useRef(null);

    const count = compact ? 60 : 120;

    const positions = useMemo(() => {
        const nodes = [];
        const connections = [];

        for (let i = 0; i < count; i++) {
            const angle = i * 2.39996;
            const radius = 3 + (i % 20) * 0.35;

            nodes.push([
                Math.cos(angle) * radius,
                Math.sin(angle) * radius * 0.65,
                -3 - (i % 10) * 0.6
            ]);
        }

        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const a = nodes[i];
                const b = nodes[j];

                const distance = Math.hypot(
                    a[0] - b[0],
                    a[1] - b[1],
                    a[2] - b[2]
                );

                if (distance < 2.1) {
                    connections.push(...a, ...b);
                }
            }
        }

        return new Float32Array(connections);
    }, [count]);

    useFrame(({ clock, pointer }, delta) => {
        if (!network.current || !material.current) return;

        network.current.rotation.y = MathUtils.damp(
            network.current.rotation.y,
            pointer.x * 0.08,
            3,
            delta
        );

        network.current.rotation.x = MathUtils.damp(
            network.current.rotation.x,
            pointer.y * 0.05,
            3,
            delta
        );

        material.current.opacity =
            0.15 + Math.sin(clock.elapsedTime * 0.8) * 0.05;
    });

    return (
        <lineSegments ref={network}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
            </bufferGeometry>

            <lineBasicMaterial
                ref={material}
                color="#4388bc"
                transparent
                opacity={0.15}
                depthWrite={false}
            />
        </lineSegments>
    );
}