import { useMemo, useEffect } from "react";
import { SphereGeometry, DoubleSide } from "three";
import { shapeBrainGeometry } from "./brainGeometry.js";

export default function BrainSeams({ side }) {
    const startAngle =
        side === "left"
            ? -Math.PI / 2
            : Math.PI / 2;

    const geometry = useMemo(() => {
        const shell = new SphereGeometry(
            2.65,
            48,
            40,
            startAngle,
            Math.PI
        );

        shapeBrainGeometry(shell);

        return shell;
    }, [startAngle]);

    useEffect(() => {
        return () => geometry.dispose();
    }, [geometry]);

    return (
        <group scale={[0.85, 1.05, 1.15]}>
            <mesh
                geometry={geometry}
                scale={0.985}
            >
                <meshStandardMaterial
                    color="#10252b"
                    emissive="#0891b2"
                    emissiveIntensity={0.8}
                    metalness={0.4}
                    roughness={0.45}
                    side={DoubleSide}
                />
            </mesh>
        </group>
    );
}
