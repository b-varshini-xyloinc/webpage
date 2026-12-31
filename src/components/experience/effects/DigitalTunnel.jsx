import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";

import {
    CatmullRomCurve3,
    Vector3,
    TubeGeometry,
    Object3D,
    BackSide,
    Quaternion
} from "three";

import { journeyState } from "../interactions/journeyState.js";

// Physical tunnel path
const entrancePath = new CatmullRomCurve3([
    new Vector3(0, 0, 0),
    new Vector3(0, 0, -6),
    new Vector3(3, 1, -13),
    new Vector3(5, 2, -20),
    new Vector3(1, -1, -28),
    new Vector3(-4, -2, -35),
    new Vector3(-2, 0, -42),
    new Vector3(0, 0, -48)
]);
// Complete camera journey
export const tunnelPath = new CatmullRomCurve3([
    ...entrancePath.points,

    new Vector3(0, 0, -60),
    new Vector3(0, 0, -80),
    new Vector3(0, 0, -100),
    new Vector3(0, 0, -115),
    new Vector3(0, 0, -140),
    new Vector3(5, 1, -160),
    new Vector3(8, 2, -185),
    new Vector3(0, 0, -210),
    new Vector3(0, 0, -240),
    new Vector3(0, 0, -260),
    new Vector3(0, 0, -290),
    new Vector3(0, 0, -320),
    new Vector3(0, 0, -350),
    new Vector3(0, 0, -380),
    new Vector3(0, 0, -410),
    new Vector3(0, 0, -440),
    new Vector3(0, 0, -470)
]);

tunnelPath.arcLengthDivisions = 2000;
tunnelPath.updateArcLengths();

export const journeyLength = tunnelPath.getLength();

// Find the arrival point near Z = -100
function findArrivalDistance() {
    let closestDistance = Infinity;
    let arrival = 0;

    for (let i = 0; i <= 1000; i++) {
        const t = i / 1000;
        const point = tunnelPath.getPointAt(t);

        const distance = Math.abs(point.z + 100);

        if (distance < closestDistance) {
            closestDistance = distance;
            arrival = t * journeyLength;
        }
    }

    return arrival;
}

export const arrivalDistance = findArrivalDistance();

export default function DigitalTunnel({ compact }) {
    const tunnel = useRef(null);
    const signals = useRef(null);

    const count = compact ? 60 : 140;
    const strands = compact ? 8 : 16;

    const dummy = useMemo(() => new Object3D(), []);
    const point = useMemo(() => new Vector3(), []);
    const tangent = useMemo(() => new Vector3(), []);
    const axis = useMemo(() => new Vector3(0, 1, 0), []);

    // Solid metallic tunnel wall
    const wallGeometry = useMemo(() => {
        return new TubeGeometry(
            entrancePath,
            180,
            3.4,
            compact ? 24 : 48,
            false
        );
    }, [compact]);

    // Electrical cables inside the tunnel only
    const cables = useMemo(() => {
        const segments = 160;

        const frames = entrancePath.computeFrenetFrames(
            segments,
            false
        );

        return Array.from({ length: strands }, (_, index) => {
            const points = [];

            for (let i = 0; i <= segments; i++) {
                const t = i / segments;

                const center = entrancePath.getPointAt(t);

                const angle =
                    index / strands * Math.PI * 2 +
                    t * Math.PI * 0.5;

                center.addScaledVector(
                    frames.normals[i],
                    Math.cos(angle) * 3.18
                );

                center.addScaledVector(
                    frames.binormals[i],
                    Math.sin(angle) * 3.18
                );

                points.push(center);
            }

            return new CatmullRomCurve3(points);
        });
    }, [strands]);

    const cableGeometries = useMemo(() => {
        return cables.map((curve) =>
            new TubeGeometry(
                curve,
                compact ? 100 : 180,
                0.035,
                5,
                false
            )
        );
    }, [cables, compact]);

    // Structural supports
    const supports = useMemo(() => {
        return Array.from({ length: 24 }, (_, index) => {
            const t = index / 23;

            const position = entrancePath.getPointAt(t);
            const direction = entrancePath.getTangentAt(t);

            const quaternion =
                new Quaternion().setFromUnitVectors(
                    new Vector3(0, 0, 1),
                    direction
                );

            return { position, quaternion };
        });
    }, []);

    useEffect(() => {
        return () => wallGeometry.dispose();
    }, [wallGeometry]);

    useEffect(() => {
        return () => {
            cableGeometries.forEach((geometry) => {
                geometry.dispose();
            });
        };
    }, [cableGeometries]);

    useFrame(({ clock, camera }) => {
        if (!tunnel.current || !signals.current) return;

        tunnel.current.visible =
            journeyState.entering ||
            journeyState.entered;

        if (!tunnel.current.visible) return;

        // Stop unnecessary signal calculations after exit
        if (camera.position.z < -65) return;

        for (let i = 0; i < count; i++) {
            const curve = cables[i % strands];

            const progress =
                (clock.elapsedTime * 0.45 + i / count) % 1;

            curve.getPointAt(progress, point);
            curve.getTangentAt(progress, tangent);

            dummy.position.copy(point);

            dummy.quaternion.setFromUnitVectors(
                axis,
                tangent
            );

            dummy.scale.set(1, 1.4, 1);
            dummy.updateMatrix();

            signals.current.setMatrixAt(i, dummy.matrix);
        }

        signals.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <group ref={tunnel} visible={false}>

            {/* Solid graphite tunnel interior */}
            <mesh geometry={wallGeometry}>
                <meshStandardMaterial
                    color="#25313d"
                    metalness={0.65}
                    roughness={0.42}
                    emissive="#081827"
                    emissiveIntensity={0.35}
                    side={BackSide}
                />
            </mesh>

            {/* Metallic structural panels */}
            {supports.map((support, index) => (
                <group
                    key={index}
                    position={support.position}
                    quaternion={support.quaternion}
                >
                    <mesh>
                        <torusGeometry
                            args={[3.27, 0.15, 6, 12]}
                        />

                        <meshStandardMaterial
                            color="#526577"
                            metalness={0.8}
                            roughness={0.32}
                        />
                    </mesh>

                    {/* Recessed illuminated seams */}
                    <mesh position={[0, 0, 0.12]}>
                        <torusGeometry
                            args={[3.12, 0.025, 4, 12]}
                        />

                        <meshBasicMaterial
                            color="#0891b2"
                            toneMapped={false}
                        />
                    </mesh>

                    {/* Mechanical wall details */}
                    {[0, 1, 2, 3].map((side) => (
                        <group
                            key={side}
                            rotation={[
                                0,
                                0,
                                side * Math.PI / 2
                            ]}
                        >
                            <mesh position={[0, 3.12, 0]}>
                                <boxGeometry
                                    args={[0.75, 0.18, 0.9]}
                                />

                                <meshStandardMaterial
                                    color="#94a3b8"
                                    metalness={0.85}
                                    roughness={0.35}
                                />
                            </mesh>

                            <mesh position={[0, 3.01, 0]}>
                                <boxGeometry
                                    args={[0.5, 0.025, 0.55]}
                                />

                                <meshBasicMaterial
                                    color="#67e8f9"
                                    toneMapped={false}
                                />
                            </mesh>
                        </group>
                    ))}
                </group>
            ))}

            {/* Fiber-optic cables */}
            {cableGeometries.map((geometry, index) => (
                <mesh key={index} geometry={geometry}>
                    <meshBasicMaterial
                        color={
                            index % 4 === 0
                                ? "#818cf8"
                                : "#22d3ee"
                        }
                        toneMapped={false}
                    />
                </mesh>
            ))}

            {/* Moving electrical pulses */}
            <instancedMesh
                ref={signals}
                args={[undefined, undefined, count]}
                frustumCulled={false}
            >
                <cylinderGeometry
                    args={[0.045, 0.045, 0.8, 6]}
                />

                <meshBasicMaterial
                    color={[0.5, 3, 5]}
                    toneMapped={false}
                />
            </instancedMesh>

            {/* Physical tunnel exit */}
            <group position={[0, 0, -48]}>
                <mesh>
                    <torusGeometry
                        args={[3.4, 0.22, 12, 48]}
                    />

                    <meshStandardMaterial
                        color="#64748b"
                        metalness={0.85}
                        roughness={0.3}
                    />
                </mesh>

                <mesh position={[0, 0, -0.2]}>
                    <torusGeometry
                        args={[3.25, 0.045, 8, 48]}
                    />

                    <meshBasicMaterial
                        color="#67e8f9"
                        toneMapped={false}
                    />
                </mesh>
            </group>

        </group>
    );
}