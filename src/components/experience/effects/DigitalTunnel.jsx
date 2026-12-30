import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";

import {
    CatmullRomCurve3,
    Vector3,
    TubeGeometry,
    Object3D,
    BackSide,
    Quaternion,
    MathUtils
} from "three";

import { journeyState } from "../interactions/journeyState.js";

// One continuous path for the entire journey
export const tunnelPath = new CatmullRomCurve3([
    new Vector3(0, 0, 0),
    new Vector3(0, 0, -6),
    new Vector3(3, 1, -13),
    new Vector3(5, 2, -20),
    new Vector3(1, -1, -28),
    new Vector3(-4, -2, -35),
    new Vector3(-2, 1, -42),
    new Vector3(0, 0, -48),

    // Continuous digital universe
    new Vector3(3, 1, -58),
    new Vector3(6, 2, -70),
    new Vector3(2, 0, -82),
    new Vector3(-5, -1, -95),
    new Vector3(0, 0, -110),
    new Vector3(0, 0, -125)
]);

export const journeyLength = tunnelPath.getLength();

export const arrivalDistance = journeyLength - 20;

const wallEnd = 0.46;

function getRadius(t) {
    const expansion = MathUtils.smoothstep(
        t,
        0.25,
        0.52
    );

    return 3.2 + expansion * 7;
}

export default function DigitalTunnel({ compact }) {
    const tunnel = useRef(null);
    const signals = useRef(null);

    const count = compact ? 90 : 220;
    const strands = compact ? 12 : 24;

    const dummy = useMemo(() => new Object3D(), []);
    const point = useMemo(() => new Vector3(), []);
    const tangent = useMemo(() => new Vector3(), []);
    const axis = useMemo(() => new Vector3(0, 1, 0), []);

    // Enclosed tunnel with a gradually widening exit
    const tunnelGeometry = useMemo(() => {
        const wallPoints = [];

        for (let i = 0; i <= 100; i++) {
            wallPoints.push(
                tunnelPath.getPointAt(
                    (i / 100) * wallEnd
                )
            );
        }

        const wallPath = new CatmullRomCurve3(
            wallPoints
        );

        const segments = 160;
        const radialSegments = compact ? 16 : 32;

        const geometry = new TubeGeometry(
            wallPath,
            segments,
            3.2,
            radialSegments,
            false
        );

        const positions =
            geometry.attributes.position;

        for (let i = 0; i <= segments; i++) {
            const t = i / segments;

            const center =
                wallPath.getPointAt(t);

            const radius =
                getRadius(t * wallEnd);

            const expansion = radius / 3.2;

            for (
                let j = 0;
                j <= radialSegments;
                j++
            ) {
                const index =
                    i * (radialSegments + 1) + j;

                positions.setXYZ(
                    index,
                    center.x +
                    (positions.getX(index) - center.x)
                    * expansion,

                    center.y +
                    (positions.getY(index) - center.y)
                    * expansion,

                    center.z +
                    (positions.getZ(index) - center.z)
                    * expansion
                );
            }
        }

        positions.needsUpdate = true;

        geometry.computeVertexNormals();
        geometry.computeBoundingSphere();

        return geometry;
    }, [compact]);

    // Electric pathways continue beyond the tunnel
    const curves = useMemo(() => {
        const segments = 180;

        const frames =
            tunnelPath.computeFrenetFrames(
                segments,
                false
            );

        return Array.from(
            { length: strands },
            (_, index) => {
                const points = [];

                for (
                    let i = 0;
                    i <= segments;
                    i++
                ) {
                    const t = i / segments;

                    const center =
                        tunnelPath.getPointAt(t);

                    const angle =
                        index / strands * Math.PI * 2
                        + t * Math.PI * 2;

                    const radius =
                        getRadius(t) - 0.18;

                    center.addScaledVector(
                        frames.normals[i],
                        Math.cos(angle) * radius
                    );

                    center.addScaledVector(
                        frames.binormals[i],
                        Math.sin(angle) * radius
                    );

                    points.push(center);
                }

                return new CatmullRomCurve3(points);
            }
        );
    }, [strands]);

    const geometries = useMemo(() => {
        return curves.map((curve) =>
            new TubeGeometry(
                curve,
                compact ? 120 : 220,
                0.025,
                5,
                false
            )
        );
    }, [curves, compact]);

    // Metallic frames gradually expand
    const frames = useMemo(() => {
        return Array.from(
            { length: 25 },
            (_, index) => {
                const t =
                    (index / 24) * 0.43;

                const position =
                    tunnelPath.getPointAt(t);

                const direction =
                    tunnelPath.getTangentAt(t);

                const quaternion =
                    new Quaternion()
                        .setFromUnitVectors(
                            new Vector3(0, 0, 1),
                            direction
                        );

                const radius = getRadius(t);

                return {
                    position,
                    quaternion,
                    scale: radius / 3.2
                };
            }
        );
    }, []);

    useEffect(() => {
        return () => tunnelGeometry.dispose();
    }, [tunnelGeometry]);

    useEffect(() => {
        return () => {
            geometries.forEach((geometry) => {
                geometry.dispose();
            });
        };
    }, [geometries]);

    useFrame(({ clock }) => {
        if (!tunnel.current || !signals.current) {
            return;
        }

        // Never disappear at the entrance endpoint
        tunnel.current.visible =
            journeyState.entering ||
            journeyState.entered;

        if (!tunnel.current.visible) return;

        for (let i = 0; i < count; i++) {
            const curve = curves[i % strands];

            const progress =
                (clock.elapsedTime * 0.32 +
                    i / count) % 1;

            curve.getPointAt(progress, point);

            curve.getTangentAt(
                progress,
                tangent
            );

            dummy.position.copy(point);

            dummy.quaternion.setFromUnitVectors(
                axis,
                tangent
            );

            dummy.scale.set(1, 1.5, 1);

            dummy.updateMatrix();

            signals.current.setMatrixAt(
                i,
                dummy.matrix
            );
        }

        signals.current.instanceMatrix.needsUpdate =
            true;
    });

    return (
        <group ref={tunnel} visible={false}>

            {/* Enclosed metallic interior */}
            <mesh geometry={tunnelGeometry}>
                <meshStandardMaterial
                    color="#17232e"
                    metalness={0.75}
                    roughness={0.42}
                    side={BackSide}
                />
            </mesh>

            {/* Expanding metallic frames */}
            {frames.map((frame, index) => (
                <group
                    key={index}
                    position={frame.position}
                    quaternion={frame.quaternion}
                    scale={frame.scale}
                >
                    <mesh>
                        <torusGeometry
                            args={[3.02, 0.09, 6, 8]}
                        />

                        <meshStandardMaterial
                            color="#526577"
                            metalness={0.9}
                            roughness={0.3}
                        />
                    </mesh>

                    <mesh position={[0, 0, 0.13]}>
                        <torusGeometry
                            args={[2.98, 0.015, 4, 8]}
                        />

                        <meshBasicMaterial
                            color="#1686a0"
                            toneMapped={false}
                        />
                    </mesh>
                </group>
            ))}

            {/* Continuous electric pathways */}
            {geometries.map((geometry, index) => (
                <mesh
                    key={index}
                    geometry={geometry}
                >
                    <meshBasicMaterial
                        color={
                            index % 6 === 0
                                ? "#818cf8"
                                : "#22d3ee"
                        }
                        toneMapped={false}
                    />
                </mesh>
            ))}

            {/* Travelling electrical signals */}
            <instancedMesh
                ref={signals}
                args={[undefined, undefined, count]}
                frustumCulled={false}
            >
                <cylinderGeometry
                    args={[0.035, 0.035, 0.65, 6]}
                />

                <meshBasicMaterial
                    color={[0.5, 3, 5]}
                    toneMapped={false}
                />
            </instancedMesh>

        </group>
    );
}