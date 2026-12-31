import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

import {
    CatmullRomCurve3,
    Vector3,
    Object3D
} from "three";

import { Line } from "@react-three/drei";

export default function EnergyStreams({ compact }) {
    const signals = useRef(null);

    const count = compact ? 40 : 100;

    const dummy = useMemo(
        () => new Object3D(),
        []
    );

    const point = useMemo(
        () => new Vector3(),
        []
    );

    const curves = useMemo(() => {
        return Array.from({ length: 12 }, (_, index) => {
            const angle =
                index / 12 * Math.PI * 2;

            return new CatmullRomCurve3([
                new Vector3(
                    Math.cos(angle) * 10,
                    Math.sin(angle) * 7,
                    15
                ),

                new Vector3(
                    Math.cos(angle + 0.4) * 7,
                    Math.sin(angle + 0.4) * 5,
                    8
                ),

                new Vector3(
                    Math.cos(angle + 0.8) * 4,
                    Math.sin(angle + 0.8) * 3,
                    3
                ),

                new Vector3(
                    Math.cos(angle) * 1.4,
                    Math.sin(angle) * 1.4,
                    0
                )
            ]);
        });
    }, []);

    const linePoints = useMemo(
        () => curves.map(curve => curve.getPoints(100)),
        [curves]
    );

    useFrame(({ clock }) => {
        if (!signals.current) return;

        for (let i = 0; i < count; i++) {
            const curve = curves[i % curves.length];

            const progress =
                (clock.elapsedTime * 0.25 + i / count) % 1;

            curve.getPointAt(progress, point);

            dummy.position.copy(point);
            dummy.updateMatrix();

            signals.current.setMatrixAt(i, dummy.matrix);
        }

        signals.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <group>
            {linePoints.map((points, index) => (
                <Line
                    key={index}
                    points={points}
                    color={
                        index % 3 === 0
                            ? "#818cf8"
                            : "#22d3ee"
                    }
                    lineWidth={1.2}
                    transparent
                    opacity={0.55}
                />
            ))}

            <instancedMesh
                ref={signals}
                args={[undefined, undefined, count]}
                frustumCulled={false}
            >
                <sphereGeometry args={[0.045, 8, 8]} />

                <meshBasicMaterial
                    color={[0.5, 2.5, 4]}
                    toneMapped={false}
                />
            </instancedMesh>
        </group>
    );
}