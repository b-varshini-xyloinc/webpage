import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";

import {
    Object3D,
    Vector3,
    CatmullRomCurve3
} from "three";

import {
    journeyState
} from "../../interactions/journeyState.js";

const ignoreRaycast = () => null;

function Metal({ color = "#35414b" }) {
    return (
        <meshStandardMaterial
            color={color}
            metalness={0.7}
            roughness={0.4}
        />
    );
}

function DataReactor({ position, color }) {
    const core = useRef(null);
    const rings = useRef([]);

    useFrame(({ clock, camera }, delta) => {
        const z = camera.userData.pathZ ?? camera.position.z;

        if (z >= -175 || z <= -205) return;

        if (core.current) {
            core.current.rotation.y += delta * 0.35;
            core.current.rotation.x += delta * 0.12;
        }

        rings.current.forEach((ring, i) => {
            if (!ring) return;

            ring.rotation.z +=
                delta * (i % 2 === 0 ? 0.35 : -0.25);
        });
    });

    return (
        <group position={position}>

            <mesh>
                <cylinderGeometry args={[1.8, 2.1, 0.5, 48]} />
                <Metal color="#28343d" />
            </mesh>

            <group position={[0, 2.5, 0]}>

                <mesh ref={core}>
                    <icosahedronGeometry args={[1.1, 2]} />

                    <meshStandardMaterial
                        color="#20343f"
                        metalness={0.75}
                        roughness={0.25}
                        emissive={color}
                        emissiveIntensity={0.35}
                    />
                </mesh>

                {[0, 1, 2].map(i => (
                    <group
                        key={i}
                        rotation={[
                            i * Math.PI / 3,
                            i * Math.PI / 4,
                            0
                        ]}
                    >
                        <group ref={el => {
                            rings.current[i] = el;
                        }}>
                            <mesh>
                                <torusGeometry
                                    args={[1.6 + i * 0.3, 0.06, 10, 64]}
                                />
                                <Metal color="#667680" />
                            </mesh>

                            <mesh position={[1.6 + i * 0.3, 0, 0]}>
                                <sphereGeometry args={[0.12, 16, 12]} />

                                <meshBasicMaterial
                                    color={color}
                                    toneMapped={false}
                                />
                            </mesh>
                        </group>
                    </group>
                ))}

            </group>
        </group>
    );
}

export default function SolutionsEnvironment({ compact }) {
    const root = useRef(null);
    const particles = useRef(null);

    const count = compact ? 80 : 180;

    const dummy = useMemo(
        () => new Object3D(),
        []
    );

    const pathways = useMemo(() => {
        return Array.from({ length: 12 }, (_, i) => {
            const side = i % 2 === 0 ? -1 : 1;
            const x = side * (13 + i % 6);

            return new CatmullRomCurve3([
                new Vector3(x, -7, 18),
                new Vector3(x, 2, 10),
                new Vector3(x * 0.8, 7, -5),
                new Vector3(x, 4, -18)
            ]);
        });
    }, []);

    useFrame(({ camera, clock }) => {
        const z = camera.userData.pathZ ?? camera.position.z;

        const active =
            journeyState.entered &&
            z < -175 &&
            z > -205;

        if (root.current) {
            root.current.visible = active;
        }

        if (!active || !particles.current) return;

        for (let i = 0; i < count; i++) {
            const path = pathways[i % pathways.length];

            path.getPointAt(
                (clock.elapsedTime * 0.12 + i * 0.137) % 1,
                dummy.position
            );

            dummy.scale.setScalar(
                0.5 + Math.pow(
                    0.5 + Math.sin(clock.elapsedTime * 3 + i) * 0.5,
                    4
                )
            );

            dummy.updateMatrix();

            particles.current.setMatrixAt(
                i,
                dummy.matrix
            );
        }

        particles.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <group
            ref={root}
            position={[0, 0, -190]}
            visible={false}
        >

            {/* Layered technology floor */}

            <mesh
                position={[0, -8, 0]}
                raycast={ignoreRaycast}
            >
                <cylinderGeometry args={[25, 25, 0.5, 64]} />
                <Metal color="#151f27" />
            </mesh>

            {/* Radial structural platforms */}

            {Array.from({ length: 12 }, (_, i) => (
                <group
                    key={i}
                    rotation={[0, i * Math.PI / 6, 0]}
                >
                    <RoundedBox
                        position={[0, -7.65, 16]}
                        args={[4, 0.2, 15]}
                        radius={0.08}
                        raycast={ignoreRaycast}
                    >
                        <Metal color="#293740" />
                    </RoundedBox>

                    <mesh position={[0, -7.52, 16]}>
                        <boxGeometry args={[0.04, 0.025, 14]} />

                        <meshBasicMaterial
                            color="#286779"
                            toneMapped={false}
                        />
                    </mesh>
                </group>
            ))}

            {/* Rear mechanical architecture */}

            {Array.from({ length: 11 }, (_, i) => {
                const angle = Math.PI + i * Math.PI / 10;

                return (
                    <group
                        key={i}
                        position={[
                            Math.cos(angle) * 24,
                            3,
                            Math.sin(angle) * 24
                        ]}
                        rotation={[0, -angle, 0]}
                    >

                        <RoundedBox
                            args={[2, 23, 3]}
                            radius={0.15}
                            raycast={ignoreRaycast}
                        >
                            <Metal color="#303e48" />
                        </RoundedBox>

                        {Array.from({ length: 14 }, (_, j) => (
                            <mesh
                                key={j}
                                position={[0, -10 + j * 1.5, 0]}
                            >
                                <boxGeometry args={[2.5, 0.25, 3.4]} />
                                <Metal color="#46545e" />
                            </mesh>
                        ))}

                        <mesh position={[-1.05, 0, 0]}>
                            <boxGeometry args={[0.05, 20, 0.1]} />

                            <meshBasicMaterial
                                color="#28758a"
                                toneMapped={false}
                            />
                        </mesh>

                    </group>
                );
            })}

            {/* Floating data-processing structures */}

            <DataReactor
                position={[-18, -6.5, -12]}
                color="#38bdf8"
            />

            <DataReactor
                position={[18, -6.5, -12]}
                color="#2dd4bf"
            />

            <DataReactor
                position={[0, -6.5, -20]}
                color="#a78bfa"
            />

            {/* Curved 3D electrical connections */}

            {pathways.map((path, i) => (
                <mesh key={i} raycast={ignoreRaycast}>
                    <tubeGeometry args={[path, 48, 0.035, 8, false]} />

                    <meshStandardMaterial
                        color="#294552"
                        emissive="#168ba4"
                        emissiveIntensity={0.2}
                        metalness={0.5}
                        roughness={0.4}
                    />
                </mesh>
            ))}

            {/* Travelling electrical particles */}

            <instancedMesh
                ref={particles}
                args={[undefined, undefined, count]}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <sphereGeometry args={[0.055, 8, 8]} />

                <meshBasicMaterial
                    color="#56c9e2"
                    toneMapped={false}
                />
            </instancedMesh>

            {/* Dedicated technology lighting */}

            <pointLight
                position={[-10, 10, 10]}
                color="#a5bdcf"
                intensity={450}
                distance={45}
                decay={2}
            />

            <pointLight
                position={[12, 6, -12]}
                color="#468ba5"
                intensity={350}
                distance={40}
                decay={2}
            />

        </group>
    );
}