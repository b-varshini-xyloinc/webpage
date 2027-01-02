import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

import {
    Vector3,
    CatmullRomCurve3,
    Object3D,
    DoubleSide
} from "three";

import {
    journeyState
} from "../../interactions/journeyState.js";

const ignoreRaycast = () => null;

export default function RobotInterior({ compact }) {
    const root = useRef(null);
    const rings = useRef([]);
    const signals = useRef(null);
    const light = useRef(null);

    const count = compact ? 60 : 150;

    const dummy = useMemo(
        () => new Object3D(),
        []
    );

    const cables = useMemo(() => {
        return Array.from({ length: 18 }, (_, i) => {
            const angle = i * Math.PI * 2 / 18;

            const points = [];

            for (let j = 0; j <= 60; j++) {
                const t = j / 60;

                const radius =
                    0.8 + t * 2.5;

                const twist =
                    angle + Math.sin(t * 5 + i) * 0.12;

                points.push(
                    new Vector3(
                        Math.cos(twist) * radius,
                        Math.sin(twist) * radius,
                        -t * 15
                    )
                );
            }

            return new CatmullRomCurve3(points);
        });
    }, []);

    useFrame(({ camera, clock }, delta) => {
        if (!root.current) return;

        const z =
            camera.userData.pathZ ??
            camera.position.z;

        const active =
            journeyState.entered &&
            journeyState.robotMouthOpened &&
            z < -119 &&
            z > -140;

        root.current.visible = active;

        if (light.current) {
            light.current.intensity = active ? 35 : 0;
        }

        if (!active) return;

        const time = clock.elapsedTime;

        const stacked = camera.aspect < 1.1;
        const robotScale = stacked ? 1.5 : 2.3;

        root.current.position.y =
            -2 + 1.82 * robotScale;

        rings.current.forEach((ring, i) => {
            if (!ring) return;

            ring.rotation.z +=
                delta * (i % 2 === 0 ? 0.25 : -0.18);
        });

        if (signals.current) {
            for (let i = 0; i < count; i++) {
                const cable =
                    cables[i % cables.length];

                const progress =
                    (time * 0.3 + i * 0.137) % 1;

                cable.getPointAt(
                    progress,
                    dummy.position
                );

                dummy.scale.setScalar(
                    0.7 +
                    Math.sin(time * 4 + i) * 0.3
                );

                dummy.updateMatrix();

                signals.current.setMatrixAt(
                    i,
                    dummy.matrix
                );
            }

            signals.current.instanceMatrix.needsUpdate =
                true;
        }
    });

    return (
        <group
            ref={root}
            position={[0, 2.18, -124]}
            visible={false}
        >
            {/* Expanding mechanical passage */}

            <mesh
                position={[0, 0, -7.5]}
                rotation={[Math.PI / 2, 0, 0]}
                raycast={ignoreRaycast}
            >
                <cylinderGeometry
                    args={[
                        0.85,
                        3.6,
                        15,
                        64,
                        30,
                        true
                    ]}
                />

                <meshStandardMaterial
                    color="#1b242d"
                    metalness={0.65}
                    roughness={0.5}
                    side={DoubleSide}
                />
            </mesh>

            {/* Rotating mechanical assemblies */}

            {Array.from({ length: 18 }, (_, i) => {
                const t = i / 17;
                const radius = 0.85 + t * 2.75;

                return (
                    <group
                        key={i}
                        ref={el => {
                            rings.current[i] = el;
                        }}
                        position={[0, 0, -t * 15]}
                    >
                        <mesh raycast={ignoreRaycast}>
                            <torusGeometry
                                args={[radius, 0.075, 10, 64]}
                            />

                            <meshStandardMaterial
                                color="#46525c"
                                metalness={0.8}
                                roughness={0.4}
                            />
                        </mesh>

                        {Array.from({ length: 12 }, (_, j) => {
                            const angle =
                                j * Math.PI / 6;

                            return (
                                <group
                                    key={j}
                                    rotation={[0, 0, angle]}
                                >
                                    <mesh
                                        position={[
                                            radius - 0.06,
                                            0,
                                            0
                                        ]}
                                        raycast={ignoreRaycast}
                                    >
                                        <boxGeometry
                                            args={[
                                                0.15,
                                                0.16,
                                                0.3
                                            ]}
                                        />

                                        <meshStandardMaterial
                                            color="#303b44"
                                            metalness={0.7}
                                            roughness={0.45}
                                        />
                                    </mesh>
                                </group>
                            );
                        })}

                        <mesh raycast={ignoreRaycast}>
                            <torusGeometry
                                args={[
                                    radius - 0.12,
                                    0.015,
                                    6,
                                    64
                                ]}
                            />

                            <meshBasicMaterial
                                color={
                                    i % 3 === 0
                                        ? "#008aab"
                                        : "#175a89"
                                }
                                toneMapped={false}
                            />
                        </mesh>
                    </group>
                );
            })}

            {/* Electrical cables */}

            {cables.map((curve, i) => (
                <mesh key={i} raycast={ignoreRaycast}>
                    <tubeGeometry
                        args={[curve, 80, 0.035, 8, false]}
                    />

                    <meshStandardMaterial
                        color="#24333d"
                        metalness={0.65}
                        roughness={0.5}
                        emissive="#006a91"
                        emissiveIntensity={0.2}
                    />
                </mesh>
            ))}

            {/* Travelling electrical energy */}

            <instancedMesh
                ref={signals}
                args={[undefined, undefined, count]}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <sphereGeometry args={[0.045, 8, 8]} />

                <meshBasicMaterial
                    color="#00b4dc"
                    toneMapped={false}
                />
            </instancedMesh>

            <pointLight
                ref={light}
                position={[0, 0, -6]}
                color="#398eae"
                intensity={0}
                distance={18}
                decay={2}
            />
        </group>
    );
}