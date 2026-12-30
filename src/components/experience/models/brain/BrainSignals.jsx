import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Object3D, Vector3, CurvePath, LineCurve3 } from "three";

export default function BrainSignals() {
    const signals = useRef(null);

    const dummy = useMemo(() => new Object3D(), []);
    const point = useMemo(() => new Vector3(), []);

    const paths = useMemo(() => {
        return Array.from({ length: 4 }, (_, index) => {
            const x = -0.7 + index * 0.4;

            const vertices = [
                new Vector3(x * 1.6, 1.55, -0.10),
                new Vector3(x * 1.6, 1.3, -0.10),
                new Vector3(x, 1.05, -0.10),
                new Vector3(x, 0.85, -0.10)
            ];

            const path = new CurvePath();

            for (let i = 0; i < vertices.length - 1; i++) {
                path.add(
                    new LineCurve3(vertices[i], vertices[i + 1])
                );
            }

            return path;
        });
    }, []);

    useFrame(({ clock }) => {
        if (!signals.current) return;

        const time = clock.elapsedTime;

        for (let i = 0; i < 16; i++) {
            const side = Math.floor(i / 4);
            const index = i % 4;

            const progress =
                (time * 0.65 + i * 0.17) % 1;

            paths[index].getPoint(progress, point);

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
            args={[undefined, undefined, 16]}
            frustumCulled={false}
        >
            <sphereGeometry args={[0.035, 8, 8]} />

            <meshBasicMaterial
                color={[0.3, 2, 3]}
                toneMapped={false}
            />
        </instancedMesh>
    );
}