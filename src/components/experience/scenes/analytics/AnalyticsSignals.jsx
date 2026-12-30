import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Object3D } from "three";

export default function AnalyticsSignals() {
    const signals = useRef(null);

    const dummy = useMemo(() => new Object3D(), []);

    const heights = [0.45, 0.85, 0.65, 1.2, 1.5];

    useFrame(({ clock }) => {
        if (!signals.current) return;

        for (let i = 0; i < 15; i++) {
            const column = Math.floor(i / 3);

            const progress =
                (clock.elapsedTime * 0.7 + i * 0.23) % 1;

            dummy.position.set(
                -1 + column * 0.5,
                progress * heights[column],
                0.23
            );

            dummy.updateMatrix();

            signals.current.setMatrixAt(i, dummy.matrix);
        }

        signals.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh
            ref={signals}
            args={[undefined, undefined, 15]}
            frustumCulled={false}
        >
            <sphereGeometry args={[0.025, 8, 8]} />

            <meshBasicMaterial
                color={[0.4, 2, 3]}
                toneMapped={false}
            />
        </instancedMesh>
    );
}