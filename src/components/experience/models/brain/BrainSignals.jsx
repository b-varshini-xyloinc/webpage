import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

import {
    Object3D,
    Vector3,
    CurvePath,
    LineCurve3
} from "three";

export default function BrainSignals() {
    const signals = useRef(null);

    const dummy = useMemo(() => new Object3D(), []);
    const point = useMemo(() => new Vector3(), []);

    const paths = useMemo(() => {

        return [0, 4, 8].map(index => {
            const x = -0.77 + index * 0.14;

            const vertices = [
                new Vector3(x * 1.6, 1.7, -0.12),
                new Vector3(x * 1.6, 1.35, -0.12),
                new Vector3(x, 1.05, -0.12),
                new Vector3(x, 0.85, -0.12)
            ];

            const path = new CurvePath();

            for (let i = 0; i < vertices.length - 1; i++) {
                path.add(
                    new LineCurve3(
                        vertices[i],
                        vertices[i + 1]
                    )
                );
            }

            return path;
        });

    }, []);

    useFrame(({ clock }) => {
        if (!signals.current) return;

        for (let i = 0; i < 12; i++) {

            const side = Math.floor(i / 3);
            const index = i % 3;

            const progress =
                (clock.elapsedTime * 0.4 + i * 0.17) % 1;

            paths[index].getPointAt(progress, point);

            const angle = side * Math.PI / 2;

            dummy.position.set(
                point.x * Math.cos(angle) -
                point.y * Math.sin(angle),

                point.x * Math.sin(angle) +
                point.y * Math.cos(angle),

                point.z
            );

            dummy.updateMatrix();

            signals.current.setMatrixAt(i, dummy.matrix);
        }

        signals.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh
            ref={signals}
            args={[undefined, undefined, 12]}
            frustumCulled={false}
        >
            <sphereGeometry args={[0.025, 8, 8]} />

            <meshBasicMaterial
                color="#81b5c8"
                toneMapped={true}
            />
        </instancedMesh>
    );
}