import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { Object3D, DoubleSide } from "three";

const ignoreRaycast = () => null;

export default function RobotChamber({ compact }) {
    const particles = useRef(null);
    const scanner = useRef(null);
    const lights = useRef([]);

    const count = compact ? 80 : 200;

    const dummy = useMemo(
        () => new Object3D(),
        []
    );

    useFrame(({ clock, camera }) => {
        const z =
            camera.userData.pathZ ??
            camera.position.z;

        const active =
            z < -106 && z > -140;

        const intensities = [280, 110, 150];

        lights.current.forEach((light, i) => {
            if (!light) return;

            light.intensity = active
                ? intensities[i]
                : 0;
        });

        if (!active) return;

        const time = clock.elapsedTime;

        if (scanner.current) {
            scanner.current.position.y =
                Math.sin(time * 0.65) * 4;
        }

        if (particles.current) {
            for (let i = 0; i < count; i++) {
                const angle = i * 2.39996;

                const radius =
                    7 + (i % 15) * 0.45;

                dummy.position.set(
                    Math.cos(
                        angle + time * 0.025
                    ) * radius,

                    -5 +
                    (
                        (i * 0.137 + time * 0.1) % 1
                    ) * 18,

                    -Math.abs(
                        Math.sin(
                            angle + time * 0.025
                        ) * radius
                    )
                );

                dummy.scale.setScalar(
                    0.4 +
                    Math.pow(
                        0.5 +
                        Math.sin(time * 2 + i) * 0.5,
                        5
                    )
                );

                dummy.updateMatrix();

                particles.current.setMatrixAt(
                    i,
                    dummy.matrix
                );
            }

            particles.current.instanceMatrix.needsUpdate =
                true;
        }
    });

    return (
        <group position={[0, 0, -123]}>

            {/* Mechanical chamber floor */}

            <mesh
                position={[0, -8.2, 0]}
                raycast={ignoreRaycast}
            >
                <cylinderGeometry
                    args={[18, 18, 0.6, 64]}
                />

                <meshStandardMaterial
                    color="#171d23"
                    metalness={0.45}
                    roughness={0.7}
                />
            </mesh>

            {/* Rear chamber wall only.
                No wall between camera and robot. */}

            <mesh raycast={ignoreRaycast}>
                <cylinderGeometry
                    args={[
                        18,
                        18,
                        34,
                        64,
                        1,
                        true,
                        Math.PI / 2,
                        Math.PI
                    ]}
                />

                <meshStandardMaterial
                    color="#11171e"
                    side={DoubleSide}
                    metalness={0.35}
                    roughness={0.75}
                />
            </mesh>

            {/* Rear ceiling.
                No foreground ceiling obstruction. */}

            <mesh
                position={[0, 17, -9]}
                raycast={ignoreRaycast}
            >
                <boxGeometry
                    args={[36, 0.5, 18]}
                />

                <meshStandardMaterial
                    color="#11171d"
                    metalness={0.4}
                    roughness={0.7}
                />
            </mesh>

            {/* Robot platform */}

            <mesh
                position={[0, -7.6, 0]}
                raycast={ignoreRaycast}
            >
                <cylinderGeometry
                    args={[6.5, 7, 0.6, 64]}
                />

                <meshStandardMaterial
                    color="#29333c"
                    metalness={0.6}
                    roughness={0.5}
                />
            </mesh>

            {/* Rear mechanical columns.
                All columns remain behind the robot. */}

            {Array.from({ length: 9 }, (_, i) => {
                const angle =
                    Math.PI +
                    i * Math.PI / 8;

                return (
                    <group
                        key={i}
                        position={[
                            Math.cos(angle) * 16.5,
                            3,
                            Math.sin(angle) * 16.5
                        ]}
                        rotation={[0, -angle, 0]}
                    >

                        <RoundedBox
                            args={[1.5, 24, 2]}
                            radius={0.12}
                            raycast={ignoreRaycast}
                        >
                            <meshStandardMaterial
                                color="#303942"
                                metalness={0.55}
                                roughness={0.6}
                            />
                        </RoundedBox>

                        {/* Thin electrical strips */}

                        <mesh
                            position={[-0.8, 0, 0]}
                            raycast={ignoreRaycast}
                        >
                            <boxGeometry
                                args={[0.025, 21, 0.04]}
                            />

                            <meshBasicMaterial
                                color="#086487"
                                toneMapped={false}
                            />
                        </mesh>

                        {/* Structural mechanical joints */}

                        {Array.from(
                            { length: 8 },
                            (_, j) => (
                                <mesh
                                    key={j}
                                    position={[
                                        0,
                                        -9 + j * 2.5,
                                        0
                                    ]}
                                    raycast={ignoreRaycast}
                                >
                                    <boxGeometry
                                        args={[
                                            1.8,
                                            0.3,
                                            2.3
                                        ]}
                                    />

                                    <meshStandardMaterial
                                        color="#171d23"
                                        metalness={0.6}
                                        roughness={0.55}
                                    />
                                </mesh>
                            )
                        )}

                    </group>
                );
            })}

            {/* Physical floor channels */}

            {Array.from({ length: 12 }, (_, i) => (
                <group
                    key={i}
                    position={[0, -7.87, 0]}
                    rotation={[
                        0,
                        i * Math.PI / 6,
                        0
                    ]}
                >

                    <mesh
                        position={[0, 0, 11]}
                        raycast={ignoreRaycast}
                    >
                        <boxGeometry
                            args={[0.7, 0.08, 8]}
                        />

                        <meshStandardMaterial
                            color="#080e14"
                            roughness={0.8}
                        />
                    </mesh>

                    <mesh
                        position={[0, 0.06, 11]}
                        raycast={ignoreRaycast}
                    >
                        <boxGeometry
                            args={[0.035, 0.02, 8]}
                        />

                        <meshBasicMaterial
                            color="#006c94"
                            toneMapped={false}
                        />
                    </mesh>

                </group>
            ))}

            {/* Rear animated scanning effect */}

            <group ref={scanner}>
                <mesh
                    rotation={[-Math.PI / 2, 0, 0]}
                    raycast={ignoreRaycast}
                >
                    <torusGeometry
                        args={[
                            16,
                            0.025,
                            8,
                            96,
                            Math.PI
                        ]}
                    />

                    <meshBasicMaterial
                        color="#008eb8"
                        transparent
                        opacity={0.3}
                        depthWrite={false}
                    />
                </mesh>
            </group>

            {/* Floating AI particles */}

            <instancedMesh
                ref={particles}
                args={[
                    undefined,
                    undefined,
                    count
                ]}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <sphereGeometry
                    args={[0.045, 8, 8]}
                />

                <meshBasicMaterial
                    color="#009fca"
                    toneMapped={false}
                />
            </instancedMesh>

            {/* Main facial illumination */}

            <pointLight
                ref={el => {
                    lights.current[0] = el;
                }}
                position={[-4, 8, 9]}
                color="#b6c4d1"
                intensity={0}
                distance={35}
                decay={2}
            />

            {/* Subtle blue side lighting */}

            <pointLight
                ref={el => {
                    lights.current[1] = el;
                }}
                position={[6, 5, 5]}
                color="#267eac"
                intensity={0}
                distance={28}
                decay={2}
            />

            {/* Metallic rim illumination */}

            <pointLight
                ref={el => {
                    lights.current[2] = el;
                }}
                position={[0, 9, -6]}
                color="#6b9bb5"
                intensity={0}
                distance={28}
                decay={2}
            />

        </group>
    );
}