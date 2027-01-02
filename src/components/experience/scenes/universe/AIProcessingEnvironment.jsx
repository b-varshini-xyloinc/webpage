import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Instances, Instance } from "@react-three/drei";

import {
    Object3D,
    Vector3,
    CanvasTexture,
    SRGBColorSpace,
    RepeatWrapping,
    CatmullRomCurve3
} from "three";

import MotherboardEffects from "./MotherboardEffects.jsx";

const BOARD_Y = -7.75;
const ignoreRaycast = () => null;

function createRandom(seed) {
    return () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
    };
}

// METALLIC MATERIAL

function Metal({ color = "#68747a" }) {
    return (
        <meshStandardMaterial
            color={color}
            metalness={0.8}
            roughness={0.4}
        />
    );
}

// DETAILED PCB TEXTURE

function createPCBTexture() {
    const canvas = document.createElement("canvas");

    canvas.width = 1024;
    canvas.height = 1024;

    const ctx = canvas.getContext("2d");
    const random = createRandom(782);

    ctx.fillStyle = "#17231f";
    ctx.fillRect(0, 0, 1024, 1024);

    // Fine PCB surface texture

    for (let i = 0; i < 20000; i++) {
        const shade = 25 + Math.floor(random() * 30);

        ctx.fillStyle =
            `rgba(${shade},${shade + 5},${shade + 3},0.4)`;

        ctx.fillRect(
            random() * 1024,
            random() * 1024,
            2,
            2
        );
    }

    // Dense copper circuit routes

    for (let i = 0; i < 350; i++) {
        const x = random() * 1024;
        const y = random() * 1024;

        ctx.strokeStyle =
            i % 4 === 0 ? "#8d7549" : "#405a4c";

        ctx.lineWidth = 1 + random() * 2;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 35, y);
        ctx.lineTo(x + 65, y + 30);
        ctx.lineTo(x + 65, y + 95);
        ctx.lineTo(x + 110, y + 140);
        ctx.stroke();

        // Solder vias

        ctx.fillStyle = "#9b8659";

        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#111916";

        ctx.beginPath();
        ctx.arc(x, y, 1.4, 0, Math.PI * 2);
        ctx.fill();
    }

    // PCB manufacturing markings

    for (let i = 0; i < 100; i++) {
        const x = random() * 950;
        const y = random() * 950;

        ctx.strokeStyle = "#63736d";
        ctx.strokeRect(x, y, 32, 22);

        ctx.font = "10px monospace";
        ctx.fillStyle = "#87948b";

        ctx.fillText(`U${100 + i}`, x + 3, y + 12);
    }

    const texture = new CanvasTexture(canvas);

    texture.colorSpace = SRGBColorSpace;
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.repeat.set(3, 4);
    texture.anisotropy = 8;

    return texture;
}

// CPU PROCESSOR

function Processor({ position, scale = 1 }) {
    const core = useRef(null);

    useFrame(({ clock }) => {
        if (!core.current) return;

        core.current.emissiveIntensity =
            0.18 + Math.sin(clock.elapsedTime * 1.5) * 0.06;
    });

    return (
        <group position={position} scale={scale}>

            <RoundedBox
                args={[5.2, 0.25, 5.2]}
                radius={0.06}
            >
                <meshStandardMaterial
                    color="#202529"
                    roughness={0.65}
                />
            </RoundedBox>

            <RoundedBox
                args={[4.7, 0.18, 4.7]}
                position={[0, 0.2, 0]}
                radius={0.035}
            >
                <meshStandardMaterial
                    color="#29483a"
                    roughness={0.65}
                />
            </RoundedBox>

            <RoundedBox
                args={[3.9, 0.22, 3.9]}
                position={[0, 0.4, 0]}
                radius={0.045}
            >
                <Metal color="#858e94" />
            </RoundedBox>

            <RoundedBox
                args={[2.6, 0.12, 2.6]}
                position={[0, 0.59, 0]}
                radius={0.025}
            >
                <meshPhysicalMaterial
                    ref={core}
                    color="#17394b"
                    metalness={0.8}
                    roughness={0.28}
                    iridescence={0.5}
                    emissive="#075d85"
                    emissiveIntensity={0.18}
                />
            </RoundedBox>

            {/* Silicon microcircuits */}

            <Instances limit={40} range={40}>
                <boxGeometry args={[0.018, 0.012, 2.4]} />
                <Metal color="#557b8c" />

                {Array.from({ length: 20 }, (_, i) => (
                    <Instance
                        key={`a-${i}`}
                        position={[-1.14 + i * 0.12, 0.66, 0]}
                    />
                ))}

                {Array.from({ length: 20 }, (_, i) => (
                    <Instance
                        key={`b-${i}`}
                        position={[0, 0.67, -1.14 + i * 0.12]}
                        rotation={[0, Math.PI / 2, 0]}
                    />
                ))}
            </Instances>

            {/* Processor connector pins */}

            <Instances limit={96} range={96}>
                <boxGeometry args={[0.075, 0.045, 0.38]} />
                <Metal color="#bca064" />

                {[0, 1, 2, 3].flatMap(side =>
                    Array.from({ length: 24 }, (_, i) => {
                        const angle = side * Math.PI / 2;
                        const x = -2.05 + i * 0.178;
                        const z = 2.13;

                        return (
                            <Instance
                                key={`${side}-${i}`}
                                position={[
                                    x * Math.cos(angle) +
                                    z * Math.sin(angle),

                                    0.31,

                                    -x * Math.sin(angle) +
                                    z * Math.cos(angle)
                                ]}
                                rotation={[0, angle, 0]}
                            />
                        );
                    })
                )}
            </Instances>

        </group>
    );
}

// RAM MODULES

function MemoryBank({
    position,
    rotation = [0, 0, 0],
    scale = 1,
    slots = 4
}) {
    return (
        <group
            position={position}
            rotation={rotation}
            scale={scale}
        >

            {Array.from({ length: slots }, (_, slot) => (
                <group
                    key={slot}
                    position={[
                        (slot - (slots - 1) / 2) * 0.72,
                        0,
                        0
                    ]}
                >

                    {/* RAM socket */}

                    <RoundedBox
                        args={[0.48, 0.25, 5.8]}
                        radius={0.025}
                    >
                        <meshStandardMaterial
                            color="#171b20"
                            roughness={0.7}
                        />
                    </RoundedBox>

                    {/* RAM circuit board */}

                    <mesh position={[0, 0.58, 0]}>
                        <boxGeometry args={[0.12, 0.95, 5.35]} />

                        <meshStandardMaterial
                            color="#29473b"
                            roughness={0.65}
                        />
                    </mesh>

                    {/* Memory chips */}

                    <Instances limit={16} range={16}>
                        <boxGeometry args={[0.12, 0.5, 0.48]} />

                        <meshStandardMaterial
                            color="#11171b"
                            roughness={0.65}
                        />

                        {[-1, 1].flatMap(side =>
                            Array.from({ length: 8 }, (_, i) => (
                                <Instance
                                    key={`${side}-${i}`}
                                    position={[
                                        side * 0.11,
                                        0.6,
                                        -2.1 + i * 0.6
                                    ]}
                                />
                            ))
                        )}
                    </Instances>

                    {/* Gold contacts */}

                    <Instances limit={48} range={48}>
                        <boxGeometry args={[0.14, 0.15, 0.045]} />
                        <Metal color="#bca064" />

                        {Array.from({ length: 48 }, (_, i) => (
                            <Instance
                                key={i}
                                position={[0, 0.2, -2.5 + i * 0.105]}
                            />
                        ))}
                    </Instances>

                    {/* Retaining clips */}

                    {[-1, 1].map(side => (
                        <RoundedBox
                            key={side}
                            args={[0.45, 0.5, 0.25]}
                            position={[0, 0.25, side * 2.8]}
                            radius={0.025}
                        >
                            <Metal color="#525a60" />
                        </RoundedBox>
                    ))}

                </group>
            ))}

        </group>
    );
}

// CAPACITOR

function Capacitor({
    position,
    radius = 0.25,
    height = 0.8
}) {
    return (
        <group position={position}>

            <mesh position={[0, height / 2, 0]}>
                <cylinderGeometry
                    args={[radius, radius, height, 24]}
                />
                <Metal color="#34434b" />
            </mesh>

            <mesh position={[0, height + 0.015, 0]}>
                <cylinderGeometry
                    args={[radius * 0.92, radius * 0.92, 0.035, 24]}
                />
                <Metal color="#a0a9ae" />
            </mesh>

            {/* Capacitor top engraving */}

            {[0, Math.PI / 2].map(angle => (
                <mesh
                    key={angle}
                    position={[0, height + 0.035, 0]}
                    rotation={[0, angle, 0]}
                >
                    <boxGeometry
                        args={[radius * 1.4, 0.008, 0.025]}
                    />

                    <meshStandardMaterial color="#42494e" />
                </mesh>
            ))}

        </group>
    );
}

// INTEGRATED CIRCUIT

function IntegratedChip({
    position,
    rotation = [0, 0, 0],
    scale = 1
}) {
    return (
        <group
            position={position}
            rotation={rotation}
            scale={scale}
        >

            <RoundedBox
                args={[0.9, 0.24, 1.2]}
                position={[0, 0.15, 0]}
                radius={0.035}
            >
                <meshStandardMaterial
                    color="#202529"
                    roughness={0.7}
                />
            </RoundedBox>

            <Instances limit={16} range={16}>
                <boxGeometry args={[0.22, 0.05, 0.065]} />
                <Metal color="#a0a6aa" />

                {[-1, 1].flatMap(side =>
                    Array.from({ length: 8 }, (_, i) => (
                        <Instance
                            key={`${side}-${i}`}
                            position={[
                                side * 0.52,
                                0.06,
                                -0.49 + i * 0.14
                            ]}
                        />
                    ))
                )}
            </Instances>

        </group>
    );
}

// POWER REGULATION CLUSTER

function PowerModule({
    position,
    rotation = [0, 0, 0],
    scale = 1
}) {
    return (
        <group
            position={position}
            rotation={rotation}
            scale={scale}
        >

            {Array.from({ length: 10 }, (_, i) => (
                <Capacitor
                    key={i}
                    position={[
                        (i % 2) * 0.68 - 0.34,
                        0,
                        -1.4 + Math.floor(i / 2) * 0.7
                    ]}
                    radius={i % 3 === 0 ? 0.28 : 0.22}
                    height={i % 3 === 0 ? 0.9 : 0.6}
                />
            ))}

            {Array.from({ length: 6 }, (_, i) => (
                <IntegratedChip
                    key={i}
                    position={[1.1, 0, -1.5 + i * 0.6]}
                    scale={0.65}
                />
            ))}

        </group>
    );
}

// HEATSINK

function CoolingModule({
    position,
    rotation = [0, 0, 0],
    scale = 1
}) {
    return (
        <group
            position={position}
            rotation={rotation}
            scale={scale}
        >

            <RoundedBox
                args={[3.8, 0.3, 5.4]}
                radius={0.05}
            >
                <Metal color="#42494e" />
            </RoundedBox>

            <Instances limit={20} range={20}>
                <boxGeometry args={[0.075, 0.95, 5.15]} />
                <Metal color="#78848c" />

                {Array.from({ length: 20 }, (_, i) => (
                    <Instance
                        key={i}
                        position={[-1.7 + i * 0.18, 0.6, 0]}
                    />
                ))}
            </Instances>

            {[-1, 1].map(side => (
                <mesh
                    key={side}
                    position={[side * 1.2, 0.25, 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                >
                    <cylinderGeometry
                        args={[0.11, 0.11, 5.7, 16]}
                    />

                    <Metal color="#a47a4c" />
                </mesh>
            ))}

        </group>
    );
}

// COPPER INDUCTOR

function Inductor({ position, scale = 1 }) {
    return (
        <group position={position} scale={scale}>

            <mesh position={[0, 0.18, 0]}>
                <boxGeometry args={[0.65, 0.36, 0.65]} />

                <meshStandardMaterial
                    color="#292f33"
                    roughness={0.7}
                />
            </mesh>

            {Array.from({ length: 6 }, (_, i) => (
                <mesh
                    key={i}
                    position={[0, 0.1 + i * 0.055, 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                >
                    <torusGeometry
                        args={[0.34, 0.045, 8, 24]}
                    />

                    <Metal color="#ad8050" />
                </mesh>
            ))}

        </group>
    );
}

// EXPANSION SLOT

function ExpansionSlot({
    position,
    rotation = [0, 0, 0],
    scale = 1
}) {
    return (
        <group
            position={position}
            rotation={rotation}
            scale={scale}
        >

            <RoundedBox
                args={[0.75, 0.38, 6.2]}
                radius={0.035}
            >
                <meshStandardMaterial
                    color="#20252a"
                    roughness={0.65}
                />
            </RoundedBox>

            <mesh position={[0, 0.2, 0]}>
                <boxGeometry args={[0.19, 0.025, 5.7]} />
                <meshStandardMaterial color="#080b0d" />
            </mesh>

            <Instances limit={60} range={60}>
                <boxGeometry args={[0.11, 0.025, 0.045]} />
                <Metal color="#b99b60" />

                {[-1, 1].flatMap(side =>
                    Array.from({ length: 30 }, (_, i) => (
                        <Instance
                            key={`${side}-${i}`}
                            position={[
                                side * 0.16,
                                0.23,
                                -2.65 + i * 0.18
                            ]}
                        />
                    ))
                )}
            </Instances>

        </group>
    );
}

// LARGE HARDWARE PLACEMENT

const assemblies = [
    {
        type: "processor",
        x: -14,
        z: -98,
        scale: 0.9,
        angle: 0,
        rx: 2.6,
        rz: 2.6
    },
    {
        type: "memory",
        x: -18,
        z: -98,
        scale: 0.9,
        angle: 0,
        rx: 1.5,
        rz: 3
    },
    {
        type: "power",
        x: -14,
        z: -93,
        scale: 0.9,
        angle: Math.PI / 2,
        rx: 2,
        rz: 1.5
    },
    {
        type: "cooling",
        x: 15,
        z: -98,
        scale: 0.85,
        angle: 0,
        rx: 2,
        rz: 3
    },
    {
        type: "memory",
        x: 19,
        z: -103,
        scale: 0.75,
        angle: 0,
        rx: 1.3,
        rz: 2.5
    },
    {
        type: "processor",
        x: 13,
        z: -111,
        scale: 0.75,
        angle: 0,
        rx: 2.1,
        rz: 2.1
    },
    {
        type: "memory",
        x: -15,
        z: -111,
        scale: 0.8,
        angle: Math.PI / 2,
        rx: 2.5,
        rz: 1.5
    },
    {
        type: "power",
        x: -19,
        z: -108,
        scale: 0.75,
        angle: 0,
        rx: 1.5,
        rz: 2
    },
    {
        type: "power",
        x: 18,
        z: -113,
        scale: 0.7,
        angle: Math.PI / 2,
        rx: 2,
        rz: 1.3
    },
    {
        type: "cooling",
        x: -16,
        z: -85,
        scale: 0.75,
        angle: Math.PI / 2,
        rx: 2.5,
        rz: 1.7
    },
    {
        type: "processor",
        x: 15,
        z: -85,
        scale: 0.7,
        angle: 0,
        rx: 2,
        rz: 2
    },
    {
        type: "memory",
        x: 19,
        z: -89,
        scale: 0.65,
        angle: 0,
        rx: 1.2,
        rz: 2
    },
    {
        type: "slot",
        x: -7,
        z: -113,
        scale: 0.85,
        angle: Math.PI / 2,
        rx: 3,
        rz: 0.6
    },
    {
        type: "slot",
        x: 6,
        z: -115,
        scale: 0.85,
        angle: Math.PI / 2,
        rx: 3,
        rz: 0.6
    },
    {
        type: "slot",
        x: -7,
        z: -82,
        scale: 0.85,
        angle: Math.PI / 2,
        rx: 3,
        rz: 0.6
    },
    {
        type: "power",
        x: 7,
        z: -83,
        scale: 0.8,
        angle: Math.PI / 2,
        rx: 2,
        rz: 1.5
    }
];

// DENSE SMALL ELECTRONIC COMPONENTS

function SurfaceComponents({ compact }) {
    const components = useMemo(() => {
        const random = createRandom(461);
        const result = [];

        const attempts = compact ? 1400 : 2600;

        for (let i = 0; i < attempts; i++) {
            const x = -20.4 + random() * 40.8;
            const z = -117.4 + random() * 38.8;

            // Avoid large hardware assemblies

            const blocked = assemblies.some(item =>
                Math.abs(x - item.x) < item.rx + 0.2 &&
                Math.abs(z - item.z) < item.rz + 0.2
            );

            if (blocked) continue;

            // Avoid overlapping smaller components

            if (result.some(item =>
                Math.abs(item.x - x) < 0.42 &&
                Math.abs(item.z - z) < 0.42
            )) continue;

            result.push({
                x,
                z,
                angle: random() > 0.5 ? Math.PI / 2 : 0,
                scale: 0.6 + random() * 0.8
            });
        }

        return result;
    }, [compact]);

    return (
        <group>

            {/* Resistor bodies */}

            <Instances
                limit={components.length}
                range={components.length}
                raycast={ignoreRaycast}
            >
                <boxGeometry args={[0.26, 0.09, 0.16]} />

                <meshStandardMaterial
                    color="#292e30"
                    roughness={0.65}
                />

                {components.map((item, i) => (
                    <Instance
                        key={i}
                        position={[
                            item.x,
                            BOARD_Y + 0.055,
                            item.z
                        ]}
                        rotation={[0, item.angle, 0]}
                        scale={item.scale}
                    />
                ))}
            </Instances>

            {/* Metallic resistor terminals */}

            <Instances
                limit={components.length * 2}
                range={components.length * 2}
                raycast={ignoreRaycast}
            >
                <boxGeometry args={[0.065, 0.1, 0.17]} />
                <Metal color="#a0a6a7" />

                {components.flatMap((item, i) =>
                    [-1, 1].map(side => (
                        <Instance
                            key={`${i}-${side}`}
                            position={[
                                item.x +
                                Math.cos(item.angle) *
                                side * 0.12 * item.scale,

                                BOARD_Y + 0.055,

                                item.z -
                                Math.sin(item.angle) *
                                side * 0.12 * item.scale
                            ]}
                            rotation={[0, item.angle, 0]}
                            scale={item.scale}
                        />
                    ))
                )}
            </Instances>

        </group>
    );
}

// LOW-PROFILE CHIPS THROUGHOUT THE BOARD

function MicroChips() {
    const chips = useMemo(() => {
        const random = createRandom(739);
        const result = [];

        for (let i = 0; i < 130; i++) {
            const x = -19 + random() * 38;
            const z = -116 + random() * 36;

            if (assemblies.some(item =>
                Math.abs(x - item.x) < item.rx + 0.7 &&
                Math.abs(z - item.z) < item.rz + 0.7
            )) continue;

            if (result.some(item =>
                Math.abs(x - item.x) < 1.1 &&
                Math.abs(z - item.z) < 1.1
            )) continue;

            result.push({
                x,
                z,
                angle: random() > 0.5 ? Math.PI / 2 : 0,
                scale: 0.45 + random() * 0.25
            });
        }

        return result;
    }, []);

    return (
        <group>
            {chips.map((item, i) => (
                <group
                    key={i}
                    position={[
                        item.x,
                        BOARD_Y + 0.02,
                        item.z
                    ]}
                    scale={[item.scale, 0.35, item.scale]}
                    rotation={[0, item.angle, 0]}
                >
                    <IntegratedChip position={[0, 0, 0]} />
                </group>
            ))}
        </group>
    );
}

// MAIN MOTHERBOARD

export default function AIProcessingEnvironment({
    compact = false
}) {
    const signals = useRef(null);

    const count = compact ? 80 : 160;

    const dummy = useMemo(() => new Object3D(), []);
    const tangent = useMemo(() => new Vector3(), []);
    const axis = useMemo(() => new Vector3(0, 0, 1), []);

    const pcbTexture = useMemo(
        () => createPCBTexture(),
        []
    );

    const circuitPaths = useMemo(() => {
        const result = [];

        [-1, 1].forEach(side => {
            for (let i = 0; i < 28; i++) {
                const x = side * (10.5 + i % 8 * 0.45);
                const z = -80 - i * 1.2;

                result.push([
                    new Vector3(
                        x,
                        BOARD_Y + 0.035,
                        z
                    ),

                    new Vector3(
                        x,
                        BOARD_Y + 0.035,
                        z - 1.4
                    ),

                    new Vector3(
                        x + side * 1.5,
                        BOARD_Y + 0.035,
                        z - 2.9
                    ),

                    new Vector3(
                        side * 19,
                        BOARD_Y + 0.035,
                        z - 2.9
                    )
                ]);
            }
        });

        return result;
    }, []);

    const traceSegments = useMemo(() => {
        const result = [];

        circuitPaths.forEach(points => {
            for (let i = 0; i < points.length - 1; i++) {
                const a = points[i];
                const b = points[i + 1];

                result.push({
                    position: a.clone().lerp(b, 0.5),
                    length: a.distanceTo(b),
                    angle: Math.atan2(
                        b.x - a.x,
                        b.z - a.z
                    )
                });
            }
        });

        return result;
    }, [circuitPaths]);

    const signalPaths = useMemo(() =>
        circuitPaths.map(points =>
            new CatmullRomCurve3(points)
        ),
        [circuitPaths]
    );

    useEffect(() => {
        return () => pcbTexture.dispose();
    }, [pcbTexture]);

    useFrame(({ clock, camera }) => {
        if (!signals.current) return;

        const z =
            camera.userData.pathZ ??
            camera.position.z;

        const active = z < -65 && z > -106;

        signals.current.visible = active;

        if (!active) return;

        for (let i = 0; i < count; i++) {
            const path =
                signalPaths[i % signalPaths.length];

            const progress =
                (
                    clock.elapsedTime *
                    (0.15 + i % 4 * 0.05) +
                    i * 0.137
                ) % 1;

            path.getPointAt(progress, dummy.position);
            path.getTangentAt(progress, tangent);

            dummy.position.y += 0.04;

            dummy.quaternion.setFromUnitVectors(
                axis,
                tangent
            );

            dummy.scale.setScalar(1);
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

            {/* Motherboard substrate */}

            <mesh
                position={[0, -8, -98]}
                raycast={ignoreRaycast}
            >
                <boxGeometry args={[42, 0.5, 40]} />

                <meshStandardMaterial
                    color="#28332e"
                    metalness={0.15}
                    roughness={0.72}
                />
            </mesh>

            {/* Detailed PCB surface */}

            <mesh
                position={[0, BOARD_Y + 0.005, -98]}
                rotation={[-Math.PI / 2, 0, 0]}
                raycast={ignoreRaycast}
            >
                <planeGeometry args={[42, 40]} />

                <meshStandardMaterial
                    map={pcbTexture}
                    bumpMap={pcbTexture}
                    bumpScale={0.018}
                    color="#a0aaa2"
                    metalness={0.25}
                    roughness={0.65}
                />
            </mesh>

            {/* Layered copper board edges */}

            {[-1, 1].flatMap(side =>
                [0, 1, 2].map(layer => (
                    <mesh
                        key={`${side}-${layer}`}
                        position={[
                            side * 21.005,
                            -7.85 - layer * 0.12,
                            -98
                        ]}
                    >
                        <boxGeometry args={[0.025, 0.035, 40]} />

                        <Metal
                            color={
                                layer === 1
                                    ? "#92764b"
                                    : "#303c33"
                            }
                        />
                    </mesh>
                ))
            )}

            {/* Physical copper traces */}

            <Instances
                limit={traceSegments.length}
                range={traceSegments.length}
                raycast={ignoreRaycast}
            >
                <boxGeometry args={[0.045, 0.025, 1]} />
                <Metal color="#9b8050" />

                {traceSegments.map((item, i) => (
                    <Instance
                        key={i}
                        position={item.position}
                        rotation={[0, item.angle, 0]}
                        scale={[1, 1, item.length]}
                    />
                ))}
            </Instances>

            {/* Large hardware assemblies */}

            {assemblies.map((item, i) => {
                const position = [
                    item.x,
                    BOARD_Y + 0.13,
                    item.z
                ];

                const rotation = [0, item.angle, 0];

                if (item.type === "processor") {
                    return (
                        <Processor
                            key={i}
                            position={position}
                            scale={item.scale}
                        />
                    );
                }

                if (item.type === "memory") {
                    return (
                        <MemoryBank
                            key={i}
                            position={position}
                            rotation={rotation}
                            scale={item.scale}
                        />
                    );
                }

                if (item.type === "power") {
                    return (
                        <PowerModule
                            key={i}
                            position={position}
                            rotation={rotation}
                            scale={item.scale}
                        />
                    );
                }

                if (item.type === "cooling") {
                    return (
                        <CoolingModule
                            key={i}
                            position={position}
                            rotation={rotation}
                            scale={item.scale}
                        />
                    );
                }

                return (
                    <ExpansionSlot
                        key={i}
                        position={position}
                        rotation={rotation}
                        scale={item.scale}
                    />
                );
            })}

            {/* Additional copper inductors */}

            {[
                [-19, -92],
                [-19, -91],
                [-19, -90],
                [-11, -108],
                [-11, -109],
                [17, -94],
                [18, -94],
                [19, -94],
                [10, -80],
                [11, -80],
                [-18, -115],
                [-19, -115]
            ].map(([x, z], i) => (
                <Inductor
                    key={i}
                    position={[x, BOARD_Y + 0.05, z]}
                    scale={0.85}
                />
            ))}

            {/* Dense surface components across the board */}

            <SurfaceComponents compact={compact} />

            {/* Small chips beneath the content */}

            <MicroChips />

            {/* Travelling electrical signals */}

            <instancedMesh
                ref={signals}
                args={[undefined, undefined, count]}
                frustumCulled={false}
                visible={false}
                raycast={ignoreRaycast}
            >
                <boxGeometry args={[0.075, 0.035, 0.65]} />

                <meshBasicMaterial
                    color="#168ba4"
                    toneMapped={false}
                />
            </instancedMesh>

            <MotherboardEffects compact={compact} />

        </group>
    );
}