import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";

import {
    Vector3,
    Object3D,
    CatmullRomCurve3,
    TubeGeometry,
    MathUtils,
    Color
} from "three";

import {
    mergeGeometries
} from "three/addons/utils/BufferGeometryUtils.js";

const ignoreRaycast = () => null;

// Generate repeatable random values

function randomGenerator(seed) {
    return () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
    };
}

// Generate a direction in 3D space

function randomDirection(random) {
    const y = random() * 2 - 1;
    const angle = random() * Math.PI * 2;
    const radius = Math.sqrt(1 - y * y);

    return new Vector3(
        radius * Math.cos(angle),
        y,
        radius * Math.sin(angle)
    );
}

export default function NeuralNetwork({ compact }) {
    const network = useRef(null);
    const neurons = useRef(null);
    const sparks = useRef(null);
    const materials = useRef([]);

    const count = compact ? 65 : 150;
    const sparkCount = compact ? 80 : 200;

    const dummy = useMemo(() => new Object3D(), []);

    const color = useMemo(() => new Color(), []);

    const baseColor = useMemo(
        () => new Color("#245b80"),
        []
    );

    const flashColor = useMemo(
        () => new Color("#d1f5ff"),
        []
    );

    // Irregular neuron positions

    const nodes = useMemo(() => {
        const random = randomGenerator(175);

        return Array.from({ length: count }, () => (
            new Vector3(
                (random() - 0.5) * 48,
                (random() - 0.5) * 30,
                -6 - random() * 18
            )
        ));
    }, [count]);

    // Multidirectional neural connections

    const pathways = useMemo(() => {
        const random = randomGenerator(284);
        const result = [];
        const connected = new Set();

        function addPath(points, radius) {
            result.push({
                curve: new CatmullRomCurve3(points),
                radius,
                speed: 0.12 + random() * 0.35,
                reverse: random() > 0.5,
                phase: random()
            });
        }

        nodes.forEach((node, index) => {

            // Connect neighbouring neurons

            const neighbours = nodes
                .map((other, i) => ({
                    index: i,
                    distance: node.distanceTo(other)
                }))
                .filter(item => item.index !== index)
                .sort((a, b) => a.distance - b.distance)
                .slice(0, 4);

            neighbours.forEach(item => {
                const key = [
                    Math.min(index, item.index),
                    Math.max(index, item.index)
                ].join("-");

                if (connected.has(key)) return;

                connected.add(key);

                const target = nodes[item.index];

                const middleA = node.clone()
                    .lerp(target, 0.3)
                    .addScaledVector(
                        randomDirection(random),
                        0.8
                    );

                const middleB = node.clone()
                    .lerp(target, 0.7)
                    .addScaledVector(
                        randomDirection(random),
                        0.8
                    );

                addPath(
                    [
                        node.clone(),
                        middleA,
                        middleB,
                        target.clone()
                    ],
                    0.012 + random() * 0.018
                );
            });

            // Independent organic dendrites

            const branchCount = compact ? 3 : 5;

            for (
                let branch = 0;
                branch < branchCount;
                branch++
            ) {
                const direction =
                    randomDirection(random);

                const length =
                    0.8 + random() * 1.8;

                const middle = node.clone()
                    .addScaledVector(
                        direction,
                        length * 0.45
                    );

                const end = node.clone()
                    .addScaledVector(
                        direction,
                        length
                    )
                    .addScaledVector(
                        randomDirection(random),
                        0.4
                    );

                addPath(
                    [node.clone(), middle, end],
                    0.012
                );

                // Secondary branches

                if (!compact || branch % 2 === 0) {
                    for (let j = 0; j < 2; j++) {
                        const branchDirection =
                            randomDirection(random);

                        const branchEnd = end.clone()
                            .addScaledVector(
                                branchDirection,
                                0.5 + random() * 0.8
                            );

                        addPath(
                            [
                                middle.clone(),
                                end.clone(),
                                branchEnd
                            ],
                            0.007
                        );
                    }
                }
            }
        });

        return result;

    }, [nodes, compact]);

    // Merge fibres into independently flashing groups

    const fibreGroups = useMemo(() => {
        const groups = Array.from(
            { length: 12 },
            () => []
        );

        pathways.forEach((path, i) => {
            groups[i % 12].push(
                new TubeGeometry(
                    path.curve,
                    compact ? 8 : 14,
                    path.radius,
                    5,
                    false
                )
            );
        });

        return groups.map(group => {
            if (!group.length) return null;

            const merged = mergeGeometries(group);

            group.forEach(geometry =>
                geometry.dispose()
            );

            return merged;
        });

    }, [pathways, compact]);

    useEffect(() => {
        return () => {
            fibreGroups.forEach(geometry =>
                geometry?.dispose()
            );
        };
    }, [fibreGroups]);

    // Electrical activity and background movement

    useFrame(({ clock, pointer, camera }, delta) => {
        const time = clock.elapsedTime;

        if (network.current) {

            // Responsive full-screen coverage

            network.current.scale.x = Math.max(
                1,
                camera.aspect / 1.5
            );

            network.current.rotation.y = MathUtils.damp(
                network.current.rotation.y,
                pointer.x * 0.025,
                3,
                delta
            );

            network.current.rotation.x = MathUtils.damp(
                network.current.rotation.x,
                pointer.y * 0.018,
                3,
                delta
            );
        }

        // Independent electrical twinkling

        materials.current.forEach((material, i) => {
            if (!material) return;

            const wave = Math.sin(
                time * (1.2 + i * 0.17) +
                i * 4.7
            );

            const flash = Math.pow(
                Math.max(0, wave),
                10
            );

            material.emissiveIntensity =
                0.3 + flash * 1.5;
        });

        // Pulsating neural junctions

        if (neurons.current) {
            nodes.forEach((node, i) => {
                const flash = Math.pow(
                    Math.max(
                        0,
                        Math.sin(
                            time * (1 + i % 5 * 0.3) +
                            i * 2.7
                        )
                    ),
                    8
                );

                dummy.position.copy(node);

                dummy.scale.set(
                    0.7 + flash * 0.5,
                    0.6 + flash * 0.5,
                    0.8 + flash * 0.5
                );

                dummy.updateMatrix();

                neurons.current.setMatrixAt(
                    i,
                    dummy.matrix
                );

                color.copy(baseColor)
                    .lerp(flashColor, flash);

                neurons.current.setColorAt(i, color);
            });

            neurons.current.instanceMatrix.needsUpdate =
                true;

            if (neurons.current.instanceColor) {
                neurons.current.instanceColor.needsUpdate =
                    true;
            }
        }

        // Sparks moving in different directions

        if (!sparks.current || !pathways.length) return;

        for (let i = 0; i < sparkCount; i++) {
            const path =
                pathways[(i * 17) % pathways.length];

            let progress =
                (time * path.speed + path.phase) % 1;

            // Some signals move backwards

            if (path.reverse) {
                progress = 1 - progress;
            }

            path.curve.getPointAt(
                progress,
                dummy.position
            );

            const flash = Math.pow(
                Math.max(
                    0,
                    Math.sin(
                        time * 4.5 + i * 2.3
                    )
                ),
                4
            );

            dummy.scale.setScalar(
                0.4 + flash * 0.9
            );

            dummy.updateMatrix();

            sparks.current.setMatrixAt(
                i,
                dummy.matrix
            );
        }

        sparks.current.instanceMatrix.needsUpdate =
            true;
    });

    return (
        <group ref={network}>

            {/* Multidirectional neural fibres */}

            {fibreGroups.map((geometry, index) => (
                geometry && (
                    <mesh
                        key={index}
                        geometry={geometry}
                        raycast={ignoreRaycast}
                    >
                        <meshStandardMaterial
                            ref={element => {
                                materials.current[index] =
                                    element;
                            }}
                            color="#15384f"
                            emissive="#267da8"
                            emissiveIntensity={0.3}
                            roughness={0.6}
                            metalness={0.15}
                        />
                    </mesh>
                )
            ))}

            {/* Neural junctions */}

            <instancedMesh
                ref={neurons}
                args={[undefined, undefined, count]}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <icosahedronGeometry args={[0.16, 2]} />

                <meshBasicMaterial color="#ffffff" />
            </instancedMesh>

            {/* Independent electrical impulses */}

            <instancedMesh
                ref={sparks}
                args={[
                    undefined,
                    undefined,
                    sparkCount
                ]}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <sphereGeometry args={[0.045, 8, 8]} />

                <meshBasicMaterial
                    color="#a5efff"
                    toneMapped={false}
                />
            </instancedMesh>

        </group>
    );
}