import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";

import {
    MathUtils,
    CanvasTexture
} from "three";

const ignoreRaycast = () => null;

export default function NeuralParticles({ compact }) {
    const particles = useRef(null);

    const count = compact ? 180 : 450;

    const texture = useMemo(() => {
        const canvas = document.createElement("canvas");

        canvas.width = 64;
        canvas.height = 64;

        const ctx = canvas.getContext("2d");

        const gradient = ctx.createRadialGradient(
            32, 32, 0,
            32, 32, 32
        );

        gradient.addColorStop(
            0,
            "rgba(180,225,255,1)"
        );

        gradient.addColorStop(
            0.25,
            "rgba(90,170,220,0.6)"
        );

        gradient.addColorStop(
            1,
            "rgba(30,90,140,0)"
        );

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 64, 64);

        return new CanvasTexture(canvas);
    }, []);

    const positions = useMemo(() => {
        const values = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            values[i * 3] =
                (Math.random() - 0.5) * 46;

            values[i * 3 + 1] =
                (Math.random() - 0.5) * 28;

            values[i * 3 + 2] =
                -5 - Math.random() * 25;
        }

        return values;
    }, [count]);

    useEffect(() => {
        return () => texture.dispose();
    }, [texture]);

    useFrame(({ pointer, clock }, delta) => {
        if (!particles.current) return;

        particles.current.position.y =
            Math.sin(clock.elapsedTime * 0.15) * 0.25;

        particles.current.rotation.y = MathUtils.damp(
            particles.current.rotation.y,
            pointer.x * 0.025,
            3,
            delta
        );

        particles.current.rotation.x = MathUtils.damp(
            particles.current.rotation.x,
            pointer.y * 0.015,
            3,
            delta
        );
    });

    return (
        <points
            ref={particles}
            raycast={ignoreRaycast}
        >
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
            </bufferGeometry>

            <pointsMaterial
                map={texture}
                color="#81b5d1"
                size={0.14}
                transparent
                opacity={0.5}
                depthWrite={false}
                sizeAttenuation
            />
        </points>
    );
}