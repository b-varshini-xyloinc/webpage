import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";

import {
    CatmullRomCurve3,
    Vector3,
    Curve,
    TubeGeometry,
    Object3D,
    Color,
    CanvasTexture,
    DoubleSide,
    AdditiveBlending
} from "three";

import {
    mergeGeometries
} from "three/addons/utils/BufferGeometryUtils.js";

import { journeyState } from "../interactions/journeyState.js";

const ignoreRaycast = () => null;

// Preserve the original camera journey

export const tunnelPath = new CatmullRomCurve3([
    [0, 0, 0],
    [0, 0, -6],
    [3, 1, -13],
    [5, 2, -20],
    [1, -1, -28],
    [-4, -2, -35],
    [-2, 0, -42],
    [0, 0, -48],
    [0, 0, -60],
    [0, 0, -80],
    [0, 0, -100],
    [0, 0, -115],
    [0, 0, -140],
    [5, 1, -160],
    [8, 2, -185],
    [0, 0, -210],
    [0, 0, -240],
    [0, 0, -260],
    [0, 0, -290],
    [0, 0, -320],
    [0, 0, -350],
    [0, 0, -380],
    [0, 0, -410],
    [0, 0, -440],
    [0, 0, -470]
].map(p => new Vector3(...p)));

tunnelPath.arcLengthDivisions = 2000;
tunnelPath.updateArcLengths();

export const journeyLength = tunnelPath.getLength();

function distanceAtZ(z) {
    let closest = Infinity;
    let distance = 0;

    for (let i = 0; i <= 1000; i++) {
        const t = i / 1000;

        const difference = Math.abs(
            tunnelPath.getPointAt(t).z - z
        );

        if (difference < closest) {
            closest = difference;
            distance = t * journeyLength;
        }
    }

    return distance;
}

export const arrivalDistance = distanceAtZ(-100);

const end = distanceAtZ(-96) / journeyLength;

class Passage extends Curve {
    getPoint(t, target = new Vector3()) {
        return tunnelPath.getPointAt(
            t * end,
            target
        );
    }
}

const passage = new Passage();

passage.arcLengthDivisions = 1000;
passage.updateArcLengths();

// Repeatable random values

function createRandom(seed) {
    return () => {
        seed = (seed * 16807) % 2147483647;

        return (seed - 1) / 2147483646;
    };
}

// Tunnel visibility

function isTunnelActive(camera) {
    const z =
        camera.userData.pathZ ??
        camera.position.z;

    return (
        journeyState.entering &&
        camera.position.z < 0.15 &&
        z > -97
    );
}
// Position inside the curved tunnel

function tunnelPoint(t, angle, radius) {
    const center = passage.getPointAt(t);

    const tangent = passage.getTangentAt(t);

    const normal = new Vector3(0, 1, 0)
        .cross(tangent)
        .normalize();

    const binormal = tangent.clone()
        .cross(normal)
        .normalize();

    return center
        .addScaledVector(
            normal,
            Math.cos(angle) * radius
        )
        .addScaledVector(
            binormal,
            Math.sin(angle) * radius
        );
}

// Deep physical wall geometry

function createWallGeometry(compact) {
    const geometry = new TubeGeometry(
        passage,
        compact ? 220 : 420,
        5.4,
        compact ? 96 : 160,
        false
    );

    const positions = geometry.attributes.position;
    const uv = geometry.attributes.uv;

    const center = new Vector3();

    for (let i = 0; i < positions.count; i++) {
        const t = uv.getX(i);

        const angle =
            uv.getY(i) * Math.PI * 2;

        passage.getPointAt(t, center);

        // Large physical ridges

        const majorRidge = Math.pow(
            0.5 + 0.5 * Math.cos(
                angle * 7 +
                Math.sin(t * 18) * 1.3
            ),
            3
        );

        // Secondary raised structures

        const secondaryRidge = Math.pow(
            0.5 + 0.5 * Math.cos(
                angle * 13 - t * 24
            ),
            4
        );

        // Irregular physical depth

        const variation =
            Math.sin(angle * 3 + t * 15) *
            Math.cos(angle * 5 - t * 21) *
            0.045;

        const factor =
            1 -
            majorRidge * 0.22 -
            secondaryRidge * 0.09 +
            variation;

        positions.setXYZ(
            i,

            center.x +
            (positions.getX(i) - center.x) *
            factor,

            center.y +
            (positions.getY(i) - center.y) *
            factor,

            center.z +
            (positions.getZ(i) - center.z) *
            factor
        );
    }

    positions.needsUpdate = true;

    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();

    return geometry;
}

// Soft neural glow texture

function createGlowTexture() {
    const canvas = document.createElement("canvas");

    canvas.width = 64;
    canvas.height = 64;

    const ctx = canvas.getContext("2d");

    const gradient = ctx.createRadialGradient(
        32, 32, 0,
        32, 32, 32
    );

    gradient.addColorStop(
        0,
        "rgba(255,255,255,1)"
    );

    gradient.addColorStop(
        0.25,
        "rgba(255,255,255,0.45)"
    );

    gradient.addColorStop(
        1,
        "rgba(255,255,255,0)"
    );

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);

    return new CanvasTexture(canvas);
}

// Controlled dark AI lighting

function TunnelLighting() {
    const lighting = useRef(null);

    const main = useRef(null);
    const fill = useRef(null);
    const depth = useRef(null);

    useFrame(({ camera, clock }) => {
        if (!lighting.current) return;

        lighting.current.position.copy(
            camera.position
        );

        lighting.current.quaternion.copy(
            camera.quaternion
        );

        const active = isTunnelActive(camera);

        const time = clock.elapsedTime;

        if (main.current) {
            main.current.intensity = active
                ? 38 + Math.sin(time * 1.2) * 3
                : 0;
        }

        if (fill.current) {
            fill.current.intensity = active
                ? 18
                : 0;
        }

        if (depth.current) {
            depth.current.intensity = active
                ? 32 + Math.sin(time * 1.5) * 3
                : 0;
        }
    });

    return (
        <group ref={lighting}>

            {/* Controlled blue ridge lighting */}

            <pointLight
                ref={main}
                position={[-2, 2, -3]}
                color="#285d9c"
                intensity={0}
                distance={14}
                decay={2}
            />

            {/* Subtle cyan groove lighting */}

            <pointLight
                ref={fill}
                position={[2, -1, -5]}
                color="#167d87"
                intensity={0}
                distance={12}
                decay={2}
            />

            {/* Distant tunnel illumination */}

            <pointLight
                ref={depth}
                position={[0, 1, -12]}
                color="#164e96"
                intensity={0}
                distance={20}
                decay={2}
            />

        </group>
    );
}

// Main AI tunnel

export default function DigitalTunnel({ compact }) {
    const group = useRef(null);

    const pulses = useRef(null);
    const junctions = useRef(null);
    const particles = useRef(null);
    const halos = useRef(null);

    const arcMaterials = useRef([]);

    const strandCount = compact ? 40 : 100;
    const pulseCount = compact ? 120 : 320;
    const particleCount = compact ? 100 : 280;

    const dummy = useMemo(
        () => new Object3D(),
        []
    );

    const tangent = useMemo(
        () => new Vector3(),
        []
    );

    const axis = useMemo(
        () => new Vector3(0, 1, 0),
        []
    );

    const color = useMemo(
        () => new Color(),
        []
    );

    // Blue and teal electrical palette

    const palette = useMemo(() => [
        new Color("#0088ff"),
        new Color("#00c9b7"),
        new Color("#0065ce"),
        new Color("#00a5cc")
    ], []);

    const wallGeometry = useMemo(
        () => createWallGeometry(compact),
        [compact]
    );

    const glowTexture = useMemo(
        () => createGlowTexture(),
        []
    );

    // Curved neural pathways

    const pathways = useMemo(() => {
        const random = createRandom(782);

        return Array.from(
            { length: strandCount },
            (_, index) => {
                const points = [];

                const angle =
                    index / strandCount *
                    Math.PI * 2;

                const radius =
                    2.7 + random() * 1.4;

                const twist =
                    (random() - 0.5) * 4;

                for (let i = 0; i <= 140; i++) {
                    const t = i / 140;

                    points.push(
                        tunnelPoint(
                            t,

                            angle +
                            t * twist +
                            Math.sin(t * 12 + index) *
                            0.2,

                            radius +
                            Math.sin(t * 18 + index) *
                            0.12
                        )
                    );
                }

                return {
                    curve: new CatmullRomCurve3(
                        points
                    ),

                    speed:
                        0.18 + random() * 0.55,

                    phase: random(),

                    reverse: random() > 0.65
                };
            }
        );

    }, [strandCount]);

    // Physical neural fibre geometry

    const fibreGeometry = useMemo(() => {
        const geometries = pathways.map(
            (path, i) =>
                new TubeGeometry(
                    path.curve,
                    compact ? 90 : 150,
                    i % 5 === 0 ? 0.035 : 0.016,
                    5,
                    false
                )
        );

        const merged =
            mergeGeometries(geometries);

        geometries.forEach(g => g.dispose());

        return merged;

    }, [pathways, compact]);

    // Jagged electrical branches

    const electricalPaths = useMemo(() => {
        const random = createRandom(931);

        const result = [];

        const count = compact ? 50 : 140;

        for (let i = 0; i < count; i++) {
            const start =
                0.02 + random() * 0.9;

            const angle =
                random() * Math.PI * 2;

            const direction =
                random() > 0.5 ? 1 : -1;

            const length =
                0.025 + random() * 0.045;

            const points = [];

            for (let j = 0; j <= 14; j++) {
                points.push(
                    tunnelPoint(
                        start + j / 14 * length,

                        angle +
                        direction * j * 0.055 +
                        (random() - 0.5) * 0.16,

                        3.1 + random() * 0.7
                    )
                );
            }

            result.push(
                new CatmullRomCurve3(points)
            );

            // Secondary electrical branches

            if (i % 2 === 0) {
                const branch = [
                    points[7].clone()
                ];

                for (let j = 1; j <= 8; j++) {
                    branch.push(
                        tunnelPoint(
                            start +
                            length * 0.5 +
                            j * 0.002,

                            angle +
                            direction * 0.385 -
                            direction * j * 0.07,

                            3.4
                        )
                    );
                }

                result.push(
                    new CatmullRomCurve3(branch)
                );
            }
        }

        return result;

    }, [compact]);

    // Independently flashing electrical geometry

    const arcGeometries = useMemo(() => {
        const groups = Array.from(
            { length: 12 },
            () => []
        );

        electricalPaths.forEach((curve, i) => {
            groups[i % 12].push(
                new TubeGeometry(
                    curve,
                    24,
                    i % 4 === 0 ? 0.035 : 0.018,
                    5,
                    false
                )
            );
        });

        return groups.map(items => {
            if (!items.length) return null;

            const merged =
                mergeGeometries(items);

            items.forEach(g => g.dispose());

            return merged;
        });

    }, [electricalPaths]);

    // Neural junction positions

    const nodes = useMemo(() => {
        return electricalPaths.flatMap(curve => [
            curve.getPointAt(0.25),
            curve.getPointAt(0.75)
        ]);
    }, [electricalPaths]);

    // Floating AI data particles

    const particleData = useMemo(() => {
        const random = createRandom(416);

        return Array.from(
            { length: particleCount },
            () => ({
                angle: random() * Math.PI * 2,

                radius: 1.8 + random() * 2.1,

                speed: 0.12 + random() * 0.4,

                phase: random()
            })
        );

    }, [particleCount]);

    const haloPositions = useMemo(
        () => new Float32Array(
            (compact ? 24 : 60) * 3
        ),
        [compact]
    );

    // Release GPU resources

    useEffect(() => {
        return () => wallGeometry.dispose();
    }, [wallGeometry]);

    useEffect(() => {
        return () => glowTexture.dispose();
    }, [glowTexture]);

    useEffect(() => {
        return () => fibreGeometry?.dispose();
    }, [fibreGeometry]);

    useEffect(() => {
        return () => {
            arcGeometries.forEach(g =>
                g?.dispose()
            );
        };
    }, [arcGeometries]);

    // Tunnel animations

    useFrame(({ clock, camera }) => {
        if (!group.current) return;

        const active = isTunnelActive(camera);

        group.current.visible = active;

        if (!active) return;

        const time = clock.elapsedTime;

        // Independent electrical twinkling

        arcMaterials.current.forEach(
            (material, i) => {
                if (!material) return;

                const flash = Math.pow(
                    Math.max(
                        0,
                        Math.sin(
                            time * (1.5 + i * 0.2) +
                            i * 3.7
                        )
                    ),
                    6
                );

                material.opacity =
                    0.18 + flash * 0.72;
            }
        );

        // Twinkling neural junctions

        if (junctions.current) {
            nodes.forEach((node, i) => {
                const flash = Math.pow(
                    Math.max(
                        0,
                        Math.sin(
                            time * (2 + i % 4) +
                            i * 2.7
                        )
                    ),
                    6
                );

                dummy.position.copy(node);

                dummy.quaternion.identity();

                dummy.scale.setScalar(
                    0.45 + flash * 1.4
                );

                dummy.updateMatrix();

                junctions.current.setMatrixAt(
                    i,
                    dummy.matrix
                );

                color.copy(
                    palette[i % palette.length]
                ).multiplyScalar(
                    0.35 + flash * 0.65
                );

                junctions.current.setColorAt(
                    i,
                    color
                );
            });

            junctions.current.instanceMatrix.needsUpdate =
                true;

            if (junctions.current.instanceColor) {
                junctions.current.instanceColor.needsUpdate =
                    true;
            }
        }

        // Passing electrical light trails

        if (pulses.current) {
            for (let i = 0; i < pulseCount; i++) {
                const path =
                    pathways[i % pathways.length];

                let progress =
                    (
                        time * path.speed +
                        path.phase +
                        i / pulseCount
                    ) % 1;

                if (path.reverse) {
                    progress = 1 - progress;
                }

                path.curve.getPointAt(
                    progress,
                    dummy.position
                );

                path.curve.getTangentAt(
                    progress,
                    tangent
                );

                dummy.quaternion.setFromUnitVectors(
                    axis,
                    tangent
                );

                dummy.scale.set(
                    0.8,
                    1.8 + i % 5 * 0.65,
                    0.8
                );

                dummy.updateMatrix();

                pulses.current.setMatrixAt(
                    i,
                    dummy.matrix
                );

                color.copy(
                    palette[i % palette.length]
                );

                pulses.current.setColorAt(
                    i,
                    color
                );
            }

            pulses.current.instanceMatrix.needsUpdate =
                true;

            if (pulses.current.instanceColor) {
                pulses.current.instanceColor.needsUpdate =
                    true;
            }
        }

        // Floating AI data particles

        if (particles.current) {
            particleData.forEach((item, i) => {
                const progress =
                    (
                        time * item.speed +
                        item.phase
                    ) % 1;

                dummy.position.copy(
                    tunnelPoint(
                        progress,

                        item.angle +
                        Math.sin(time + i) * 0.1,

                        item.radius
                    )
                );

                dummy.quaternion.identity();

                dummy.scale.setScalar(
                    0.5 +
                    Math.sin(time * 3 + i) * 0.25
                );

                dummy.updateMatrix();

                particles.current.setMatrixAt(
                    i,
                    dummy.matrix
                );
            });

            particles.current.instanceMatrix.needsUpdate =
                true;
        }

        // Moving electrical halos

        if (halos.current) {
            const positions =
                halos.current.geometry.attributes.position;

            for (let i = 0; i < positions.count; i++) {
                const path =
                    pathways[i % pathways.length];

                const progress =
                    (time * 0.25 + i * 0.137) % 1;

                path.curve.getPointAt(
                    progress,
                    dummy.position
                );

                positions.setXYZ(
                    i,
                    dummy.position.x,
                    dummy.position.y,
                    dummy.position.z
                );
            }

            positions.needsUpdate = true;
        }
    });

    return (
        <group ref={group} visible={false}>

            {/* Dark sculpted AI tunnel walls */}

            <mesh
                geometry={wallGeometry}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <meshPhysicalMaterial
                    side={DoubleSide}
                    color="#171b22"
                    metalness={0.15}
                    roughness={0.78}
                    clearcoat={0}
                    envMapIntensity={0}
                    emissive="#080c12"
                    emissiveIntensity={0.15}
                />
            </mesh>

            {/* Controlled cinematic illumination */}

            <TunnelLighting />

            {/* Physical neural fibres */}

            <mesh
                geometry={fibreGeometry}
                raycast={ignoreRaycast}
            >
                <meshBasicMaterial
                    color="#243b68"
                    transparent
                    opacity={0.75}
                    depthWrite={false}
                />
            </mesh>

            {/* Blue and teal electrical branches */}

            {arcGeometries.map((geometry, i) => (
                geometry && (
                    <mesh
                        key={i}
                        geometry={geometry}
                        raycast={ignoreRaycast}
                    >
                        <meshBasicMaterial
                            ref={element => {
                                arcMaterials.current[i] =
                                    element;
                            }}

                            color={
                                i % 5 === 0
                                    ? "#00c9b7"
                                    : i % 2 === 0
                                        ? "#00b8c8"
                                        : "#0088ff"
                            }

                            transparent
                            opacity={0.5}
                            depthWrite={false}
                            toneMapped={false}
                        />
                    </mesh>
                )
            ))}

            {/* Twinkling neural junctions */}

            <instancedMesh
                ref={junctions}
                args={[
                    undefined,
                    undefined,
                    nodes.length
                ]}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <sphereGeometry
                    args={[0.065, 8, 8]}
                />

                <meshBasicMaterial
                    toneMapped={false}
                />
            </instancedMesh>

            {/* Passing electrical energy */}

            <instancedMesh
                ref={pulses}
                args={[
                    undefined,
                    undefined,
                    pulseCount
                ]}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <cylinderGeometry
                    args={[0.035, 0.035, 0.75, 6]}
                />

                <meshBasicMaterial
                    transparent
                    opacity={0.95}
                    depthWrite={false}
                    toneMapped={false}
                />
            </instancedMesh>

            {/* Floating AI data particles */}

            <instancedMesh
                ref={particles}
                args={[
                    undefined,
                    undefined,
                    particleCount
                ]}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <octahedronGeometry
                    args={[0.032, 0]}
                />

                <meshBasicMaterial
                    color="#008ee8"
                    transparent
                    opacity={0.65}
                    depthWrite={false}
                    toneMapped={false}
                />
            </instancedMesh>

            {/* Soft neural glow */}

            <points
                ref={halos}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        args={[haloPositions, 3]}
                    />
                </bufferGeometry>

                <pointsMaterial
                    map={glowTexture}
                    color="#008ee8"
                    size={0.65}
                    transparent
                    opacity={0.45}
                    depthWrite={false}
                    blending={AdditiveBlending}
                    sizeAttenuation
                />
            </points>
        </group>
    );
}