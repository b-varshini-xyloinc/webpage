import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";

export default function NeuralParticles({ compact }) {
    const particles = useRef(null);

    const count = compact ? 200 : 500;

    const positions = useMemo(() => {
        const values = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            values[i * 3] =
                (Math.random() - 0.5) * 24;

            values[i * 3 + 1] =
                (Math.random() - 0.5) * 16;

            values[i * 3 + 2] =
                -2 - Math.random() * 12;
        }

        return values;
    }, [count]);

    useFrame(({ pointer }, delta) => {
        if (!particles.current) return;

        particles.current.rotation.z += delta * 0.015;

        particles.current.rotation.y = MathUtils.damp(
            particles.current.rotation.y,
            pointer.x * 0.12,
            3,
            delta
        );

        particles.current.rotation.x = MathUtils.damp(
            particles.current.rotation.x,
            pointer.y * 0.08,
            3,
            delta
        );
    });

    return (
        <points ref={particles}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
            </bufferGeometry>

            <pointsMaterial
                color="#67e8f9"
                size={0.035}
                transparent
                opacity={0.65}
                depthWrite={false}
                sizeAttenuation
            />
        </points>
    );
}