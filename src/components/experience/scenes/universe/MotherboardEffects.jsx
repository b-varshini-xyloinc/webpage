import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

import {
    Line,
    Text,
    RoundedBox
} from "@react-three/drei";

import {
    Vector3,
    CatmullRomCurve3,
    Object3D,
    MathUtils,
    Color
} from "three";

import {
    destinations
} from "../../interactions/journeyNavigation.js";

const BOARD_Y = -7.75;

const ignoreRaycast = () => null;

// Physical rotating cooling fan

function CoolingFan({ position }) {
    const blades = useRef(null);
    const activity = useRef(0);

    useFrame(({ camera }, delta) => {
        if (!blades.current) return;

        const z =
            camera.userData.pathZ ??
            camera.position.z;

        const active =
            Math.abs(z - position[2]) < 45;

        activity.current = MathUtils.damp(
            activity.current,
            active ? 1 : 0,
            3,
            delta
        );

        blades.current.rotation.y +=
            delta * (2 + activity.current * 14);
    });

    return (
        <group position={position}>

            {/* Fan housing */}

            <RoundedBox
                args={[2.8, 0.25, 2.8]}
                radius={0.12}
                raycast={ignoreRaycast}
            >
                <meshStandardMaterial
                    color="#22282e"
                    metalness={0.45}
                    roughness={0.55}
                />
            </RoundedBox>

            {/* Circular fan frame */}

            <mesh
                position={[0, 0.18, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                raycast={ignoreRaycast}
            >
                <torusGeometry
                    args={[1.12, 0.09, 8, 48]}
                />

                <meshStandardMaterial
                    color="#3b454d"
                    metalness={0.65}
                    roughness={0.4}
                />
            </mesh>

            {/* Rotating physical blades */}

            <group ref={blades} position={[0, 0.2, 0]}>

                {Array.from({ length: 7 }, (_, i) => (
                    <group
                        key={i}
                        rotation={[
                            0,
                            i * Math.PI * 2 / 7,
                            0
                        ]}
                    >
                        <RoundedBox
                            args={[0.35, 0.07, 0.85]}
                            position={[0, 0, 0.62]}
                            rotation={[0, 0.35, 0.18]}
                            radius={0.035}
                            raycast={ignoreRaycast}
                        >
                            <meshStandardMaterial
                                color="#39454d"
                                metalness={0.4}
                                roughness={0.5}
                            />
                        </RoundedBox>
                    </group>
                ))}

                {/* Central motor */}

                <mesh raycast={ignoreRaycast}>
                    <cylinderGeometry
                        args={[0.3, 0.3, 0.2, 24]}
                    />

                    <meshStandardMaterial
                        color="#171e25"
                        metalness={0.5}
                        roughness={0.45}
                    />
                </mesh>

            </group>

        </group>
    );
}

// Floating processor hologram

function ProcessorHologram({ position }) {
    const hologram = useRef(null);
    const scanner = useRef(null);
    const core = useRef(null);

    const activity = useRef(0);
    const hovered = useRef(false);

    useFrame(({ clock, camera }, delta) => {
        const time = clock.elapsedTime;

        const z =
            camera.userData.pathZ ??
            camera.position.z;

        const active =
            Math.abs(z - position[2]) < 35;

        activity.current = MathUtils.damp(
            activity.current,
            active || hovered.current ? 1 : 0,
            4,
            delta
        );

        if (hologram.current) {
            hologram.current.visible =
                activity.current > 0.02;

            hologram.current.scale.setScalar(
                Math.max(0.01, activity.current)
            );

            hologram.current.position.y =
                1.4 + Math.sin(time * 1.4) * 0.12;
        }

        if (scanner.current) {
            scanner.current.position.y =
                (time * 0.65) % 1.8 - 0.9;
        }

        if (core.current) {
            core.current.rotation.y += delta * 0.45;
            core.current.rotation.x += delta * 0.15;
        }
    });

    return (
        <group position={position}>

            {/* Invisible hover interaction area */}

            <mesh
                position={[0, 0.2, 0]}
                onPointerOver={() => {
                    hovered.current = true;
                }}
                onPointerOut={() => {
                    hovered.current = false;
                }}
            >
                <boxGeometry args={[2.6, 0.4, 2.6]} />

                <meshBasicMaterial
                    transparent
                    opacity={0}
                    depthWrite={false}
                    colorWrite={false}
                />
            </mesh>

            <group
                ref={hologram}
                position={[0, 1.4, 0]}
                visible={false}
            >

                {/* Rotating holographic AI core */}

                <mesh ref={core} raycast={ignoreRaycast}>
                    <icosahedronGeometry args={[0.85, 1]} />

                    <meshBasicMaterial
                        color="#008ec8"
                        wireframe
                        transparent
                        opacity={0.65}
                        depthWrite={false}
                        toneMapped={false}
                    />
                </mesh>

                {/* Transparent scanning plane */}

                <mesh
                    ref={scanner}
                    rotation={[-Math.PI / 2, 0, 0]}
                    raycast={ignoreRaycast}
                >
                    <planeGeometry args={[2.1, 2.1]} />

                    <meshBasicMaterial
                        color="#00b9ba"
                        transparent
                        opacity={0.15}
                        depthWrite={false}
                        side={2}
                    />
                </mesh>

                {/* Holographic information */}

                <Text
                    position={[0, 1.25, 0]}
                    rotation={[-Math.PI / 4, 0, 0]}
                    fontSize={0.22}
                    color="#00b8d4"
                    raycast={ignoreRaycast}
                >
                    AI CORE
                </Text>

                <Text
                    position={[0, -1.05, 0]}
                    rotation={[-Math.PI / 4, 0, 0]}
                    fontSize={0.12}
                    color="#168ba4"
                    raycast={ignoreRaycast}
                >
                    PROCESSING ACTIVE
                </Text>

            </group>

        </group>
    );
}

// Main animated motherboard effects

export default function MotherboardEffects({ compact = false }) {
    const signals = useRef(null);
    const sparks = useRef(null);

    const dummy = useMemo(
        () => new Object3D(),
        []
    );

    const tangent = useMemo(
        () => new Vector3(),
        []
    );

    const axis = useMemo(
        () => new Vector3(0, 0, 1),
        []
    );

    const color = useMemo(
        () => new Color(),
        []
    );

    const signalCount = compact ? 60 : 150;
    const sparkCount = compact ? 80 : 200;

    // Raised electrical connections between hardware

    const paths = useMemo(() => {
        const result = [];

        destinations.forEach(({ z }) => {

            [-1, 1].forEach(side => {

                for (let i = 0; i < 3; i++) {

                    const x = side * (11 + i * 1.5);

                    result.push(
                        new CatmullRomCurve3([
                            new Vector3(
                                x,
                                BOARD_Y + 0.15,
                                z - 7
                            ),

                            new Vector3(
                                x + side * 1.2,
                                BOARD_Y + 1.5 + i * 0.3,
                                z - 4
                            ),

                            new Vector3(
                                side * 17,
                                BOARD_Y + 2.4 + i * 0.3,
                                z
                            ),

                            new Vector3(
                                side * 18,
                                BOARD_Y + 0.2,
                                z + 4
                            )
                        ])
                    );
                }
            });
        });

        return result;
    }, []);

    const pathPoints = useMemo(
        () => paths.map(path => path.getPoints(40)),
        [paths]
    );

    // Spark locations above circuit board

    const sparkPositions = useMemo(() => {
        return Array.from(
            { length: sparkCount },
            (_, i) => {

                const station =
                    destinations[i % destinations.length];

                const side = i % 2 === 0 ? -1 : 1;

                return new Vector3(
                    side * (
                        10 + Math.abs(Math.sin(i * 2.7)) * 9
                    ),

                    BOARD_Y + 0.3 +
                    Math.abs(Math.cos(i * 1.7)) * 1.4,

                    station.z +
                    Math.sin(i * 3.1) * 8
                );
            }
        );
    }, [sparkCount]);

    useFrame(({ clock, camera }) => {
        const time = clock.elapsedTime;

        const cameraZ =
            camera.userData.pathZ ??
            camera.position.z;

        // Moving 3D electrical trails

        if (signals.current && paths.length) {

            for (let i = 0; i < signalCount; i++) {

                const path = paths[i % paths.length];

                let progress =
                    (
                        time * (0.2 + i % 5 * 0.04) +
                        i * 0.137
                    ) % 1;

                if (i % 3 === 0) {
                    progress = 1 - progress;
                }

                path.getPointAt(
                    progress,
                    dummy.position
                );

                path.getTangentAt(
                    progress,
                    tangent
                );

                dummy.quaternion.setFromUnitVectors(
                    axis,
                    tangent
                );

                const distance = Math.abs(
                    dummy.position.z - cameraZ
                );

                const active = distance < 55;

                dummy.scale.set(
                    active ? 1 : 0,
                    active ? 1 : 0,
                    active ? 1.5 + i % 4 * 0.4 : 0
                );

                dummy.updateMatrix();

                signals.current.setMatrixAt(
                    i,
                    dummy.matrix
                );

                color.set(
                    i % 3 === 0
                        ? "#00b8b0"
                        : "#0088e8"
                );

                signals.current.setColorAt(
                    i,
                    color
                );
            }

            signals.current.instanceMatrix.needsUpdate =
                true;

            if (signals.current.instanceColor) {
                signals.current.instanceColor.needsUpdate =
                    true;
            }
        }

        // Independently twinkling sparks

        if (sparks.current) {

            sparkPositions.forEach((point, i) => {

                dummy.position.copy(point);

                dummy.position.y +=
                    Math.sin(time * 2 + i) * 0.2;

                dummy.quaternion.identity();

                const flash = Math.pow(
                    Math.max(
                        0,
                        Math.sin(
                            time * (1.5 + i % 4 * 0.5) +
                            i * 2.7
                        )
                    ),
                    5
                );

                const active =
                    Math.abs(point.z - cameraZ) < 55;

                dummy.scale.setScalar(
                    active ? 0.15 + flash * 1.5 : 0
                );

                dummy.updateMatrix();

                sparks.current.setMatrixAt(
                    i,
                    dummy.matrix
                );

                color.set(
                    i % 2 === 0
                        ? "#00b9c8"
                        : "#006de0"
                );

                color.multiplyScalar(
                    0.3 + flash * 0.7
                );

                sparks.current.setColorAt(
                    i,
                    color
                );
            });

            sparks.current.instanceMatrix.needsUpdate =
                true;

            if (sparks.current.instanceColor) {
                sparks.current.instanceColor.needsUpdate =
                    true;
            }
        }
    });

    return (
        <group>

            {/* Elevated 3D electrical pathways */}

            {pathPoints.map((points, i) => (
                <Line
                    key={i}
                    points={points}
                    color={
                        i % 3 === 0
                            ? "#007e83"
                            : "#174c85"
                    }
                    lineWidth={1.1}
                    transparent
                    opacity={0.32}
                    depthWrite={false}
                    raycast={ignoreRaycast}
                />
            ))}

            {/* Travelling electrical signals */}

            <instancedMesh
                ref={signals}
                args={[undefined, undefined, signalCount]}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <boxGeometry args={[0.055, 0.055, 0.55]} />

                <meshBasicMaterial
                    toneMapped={false}
                />
            </instancedMesh>

            {/* Twinkling AI sparks */}

            <instancedMesh
                ref={sparks}
                args={[undefined, undefined, sparkCount]}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <sphereGeometry args={[0.055, 8, 8]} />

                <meshBasicMaterial
                    toneMapped={false}
                />
            </instancedMesh>

            {/* Animated hardware near company sections */}

            {destinations.map(({ z }, index) => (
                <group key={index}>

                    <CoolingFan
                        position={[
                            index % 2 === 0 ? 17 : -17,
                            BOARD_Y + 0.2,
                            z + 7
                        ]}
                    />

                    <ProcessorHologram
                        position={[
                            index % 2 === 0 ? -13.5 : 14,
                            BOARD_Y + 0.9,
                            z - 4
                        ]}
                    />

                </group>
            ))}

        </group>
    );
}