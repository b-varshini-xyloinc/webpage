import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Line } from "@react-three/drei";
import { Object3D } from "three";

const stations = [-90, -120, -150, -180, -210, -240, -270];

function Processor({ position }) {
    const core = useRef(null);

    useFrame(({ clock }) => {
        if (!core.current) return;

        core.current.emissiveIntensity =
            0.65 + Math.sin(clock.elapsedTime * 1.5) * 0.2;
    });

    return (
        <group position={position}>

            {/* Processor substrate */}
            <RoundedBox
                args={[7, 0.35, 7]}
                radius={0.08}
            >
                <meshStandardMaterial
                    color="#152c28"
                    metalness={0.35}
                    roughness={0.6}
                />
            </RoundedBox>

            {/* Metallic processor casing */}
            <RoundedBox
                args={[5.4, 0.7, 5.4]}
                position={[0, 0.5, 0]}
                radius={0.1}
            >
                <meshStandardMaterial
                    color="#a8b4c0"
                    metalness={0.95}
                    roughness={0.28}
                />
            </RoundedBox>

            {/* Central silicon surface */}
            <RoundedBox
                args={[3.5, 0.12, 3.5]}
                position={[0, 0.92, 0]}
                radius={0.04}
            >
                <meshStandardMaterial
                    ref={core}
                    color="#10202b"
                    metalness={0.8}
                    roughness={0.22}
                    emissive="#0891b2"
                    emissiveIntensity={0.65}
                />
            </RoundedBox>

            {/* Gold connector pins */}
            {[0, 1, 2, 3].map(side => (
                <group
                    key={side}
                    rotation={[0, side * Math.PI / 2, 0]}
                >
                    {Array.from({ length: 12 }, (_, i) => (
                        <mesh
                            key={i}
                            position={[
                                -2.75 + i * 0.5,
                                0.23,
                                3.1
                            ]}
                        >
                            <boxGeometry
                                args={[0.15, 0.08, 0.65]}
                            />

                            <meshStandardMaterial
                                color="#c8a45d"
                                metalness={0.95}
                                roughness={0.3}
                            />
                        </mesh>
                    ))}
                </group>
            ))}

            {/* Detailed silicon pathways */}
            {Array.from({ length: 7 }, (_, i) => (
                <mesh
                    key={i}
                    position={[
                        -1.2 + i * 0.4,
                        1,
                        0
                    ]}
                >
                    <boxGeometry
                        args={[0.025, 0.015, 2.8]}
                    />

                    <meshBasicMaterial
                        color="#67e8f9"
                        toneMapped={false}
                    />
                </mesh>
            ))}

        </group>
    );
}

function CoolingModule({ position }) {
    return (
        <group position={position}>

            <RoundedBox
                args={[4, 0.4, 6]}
                radius={0.06}
            >
                <meshStandardMaterial
                    color="#64748b"
                    metalness={0.9}
                    roughness={0.35}
                />
            </RoundedBox>

            {/* Aluminium cooling fins */}
            {Array.from({ length: 12 }, (_, i) => (
                <mesh
                    key={i}
                    position={[
                        -1.65 + i * 0.3,
                        0.85,
                        0
                    ]}
                >
                    <boxGeometry
                        args={[0.12, 1.3, 5.8]}
                    />

                    <meshStandardMaterial
                        color="#8996a5"
                        metalness={0.95}
                        roughness={0.3}
                    />
                </mesh>
            ))}

        </group>
    );
}

export default function AIProcessingEnvironment() {
    const signals = useRef(null);

    const dummy = useMemo(
        () => new Object3D(),
        []
    );

    const lanes = [-16, -13, -10, 10, 13, 16];

    useFrame(({ clock, camera }) => {
        if (!signals.current) return;

        signals.current.visible =
            camera.position.z < -60;

        if (!signals.current.visible) return;

        for (let i = 0; i < 60; i++) {
            const progress =
                (clock.elapsedTime * 0.09 + i / 60) % 1;

            dummy.position.set(
                lanes[i % lanes.length],
                -7.68,
                -65 - progress * 240
            );

            dummy.updateMatrix();

            signals.current.setMatrixAt(
                i,
                dummy.matrix
            );
        }

        signals.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <group>

            {/* Main motherboard */}
            <mesh position={[0, -8, -185]}>
                <boxGeometry args={[42, 0.5, 240]} />

                <meshStandardMaterial
                    color="#101c20"
                    metalness={0.55}
                    roughness={0.48}
                />
            </mesh>

            {/* Continuous copper circuit traces */}
            {lanes.map(x => (
                <Line
                    key={x}
                    points={[
                        [x, -7.73, -65],
                        [x, -7.73, -305]
                    ]}
                    color="#967444"
                    lineWidth={2}
                />
            ))}

            {/* Illuminated circuit traces */}
            {[-13, 13].map(x => (
                <Line
                    key={x}
                    points={[
                        [x, -7.69, -65],
                        [x, -7.69, -305]
                    ]}
                    color="#0891b2"
                    lineWidth={1.5}
                />
            ))}

            {stations.map((z, index) => (
                <group key={z}>

                    <Processor
                        position={[
                            index % 2 === 0 ? -14 : 14,
                            -7.4,
                            z
                        ]}
                    />

                    <CoolingModule
                        position={[
                            index % 2 === 0 ? 14 : -14,
                            -7.4,
                            z
                        ]}
                    />

                    {/* Circuit connections */}
                    {[-1, 1].map(side => (
                        <Line
                            key={side}
                            points={[
                                [side * 10, -7.7, z - 5],
                                [side * 10, -7.7, z - 2],
                                [side * 14, -7.7, z]
                            ]}
                            color="#22d3ee"
                            lineWidth={1.4}
                        />
                    ))}

                </group>
            ))}

            {/* Travelling electrical pulses */}
            <instancedMesh
                ref={signals}
                args={[undefined, undefined, 60]}
                frustumCulled={false}
                visible={false}
            >
                <boxGeometry args={[0.07, 0.04, 1.3]} />

                <meshBasicMaterial
                    color={[0.4, 2, 3]}
                    toneMapped={false}
                />
            </instancedMesh>

        </group>
    );
}