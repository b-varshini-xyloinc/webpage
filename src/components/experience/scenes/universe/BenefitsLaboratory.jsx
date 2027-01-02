import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Instances, Instance } from "@react-three/drei";

import {
    Object3D,
    Vector3,
    MathUtils,
    CanvasTexture,
    RepeatWrapping,
    SRGBColorSpace,
    CatmullRomCurve3
} from "three";

import {
    journeyState
} from "../../interactions/journeyState.js";

const ignoreRaycast = () => null;

function isActive(camera) {
    const z = camera.userData.pathZ ?? camera.position.z;

    return journeyState.entered &&
        z <= -140 &&
        z > -165;
}

// INDUSTRIAL METALLIC MATERIAL

function Metal({ color = "#46515b", roughness = 0.42 }) {
    return (
        <meshStandardMaterial
            color={color}
            metalness={0.65}
            roughness={roughness}
        />
    );
}

// PROCEDURAL METAL TEXTURE

function createMetalTexture() {
    const canvas = document.createElement("canvas");

    canvas.width = 512;
    canvas.height = 512;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#535b60";
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 3000; i++) {
        ctx.strokeStyle = `rgba(180,190,200,${Math.random() * 0.08})`;

        const y = Math.random() * 512;
        const x = Math.random() * 512;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.random() * 120, y);
        ctx.stroke();
    }

    for (let i = 0; i < 1000; i++) {
        ctx.fillStyle = "rgba(0,0,0,0.08)";

        ctx.fillRect(
            Math.random() * 512,
            Math.random() * 512,
            2,
            2
        );
    }

    const texture = new CanvasTexture(canvas);

    texture.colorSpace = SRGBColorSpace;
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.repeat.set(4, 4);

    return texture;
}

// INDUSTRIAL PIPES

function Pipe({
    points,
    radius = 0.18,
    color = "#58636b"
}) {
    const curve = useMemo(
        () => new CatmullRomCurve3(
            points.map(point => new Vector3(...point))
        ),
        [points]
    );

    return (
        <mesh raycast={ignoreRaycast}>
            <tubeGeometry
                args={[curve, 64, radius, 12, false]}
            />

            <Metal color={color} />
        </mesh>
    );
}

// PHYSICAL VENTILATION FAN

function VentilationFan({ position, rotation = [0, 0, 0] }) {
    const rotor = useRef(null);

    useFrame(({ camera }, delta) => {
        if (rotor.current && isActive(camera)) {
            rotor.current.rotation.z += delta * 2;
        }
    });

    return (
        <group position={position} rotation={rotation}>

            <RoundedBox
                args={[4.8, 4.8, 0.6]}
                radius={0.15}
                raycast={ignoreRaycast}
            >
                <Metal color="#252d34" />
            </RoundedBox>

            <mesh position={[0, 0, 0.35]}>
                <circleGeometry args={[2.05, 64]} />
                <Metal color="#080d11" />
            </mesh>

            <mesh position={[0, 0, 0.45]}>
                <torusGeometry args={[2.1, 0.15, 12, 64]} />
                <Metal color="#68737b" />
            </mesh>

            <group ref={rotor} position={[0, 0, 0.5]}>

                {Array.from({ length: 9 }, (_, i) => (
                    <group
                        key={i}
                        rotation={[0, 0, i * Math.PI * 2 / 9]}
                    >
                        <RoundedBox
                            args={[0.6, 1.6, 0.2]}
                            position={[0, 1.05, 0]}
                            rotation={[0, 0.4, 0.3]}
                            radius={0.08}
                        >
                            <Metal color="#4d5962" />
                        </RoundedBox>
                    </group>
                ))}

                <mesh>
                    <sphereGeometry args={[0.48, 32, 24]} />
                    <Metal color="#303a42" />
                </mesh>

            </group>

            {/* Protective ventilation grille */}

            {Array.from({ length: 13 }, (_, i) => {
                const x = -1.8 + i * 0.3;

                const height =
                    2 * Math.sqrt(
                        Math.max(0, 4 - x * x)
                    );

                return (
                    <mesh
                        key={i}
                        position={[x, 0, 0.78]}
                        raycast={ignoreRaycast}
                    >
                        <boxGeometry args={[0.035, height, 0.08]} />
                        <Metal color="#424d55" />
                    </mesh>
                );
            })}

        </group>
    );
}

// LAYERED MECHANICAL WALL PANEL

function WallPanel({ position, rotation = [0, 0, 0] }) {
    return (
        <group position={position} rotation={rotation}>

            {/* Structural backing */}

            <RoundedBox
                args={[5.7, 10.5, 0.45]}
                radius={0.1}
                raycast={ignoreRaycast}
            >
                <Metal color="#242d34" />
            </RoundedBox>

            {/* Recessed central section */}

            <RoundedBox
                args={[4.9, 8.8, 0.18]}
                position={[0, 0, 0.25]}
                radius={0.08}
            >
                <Metal color="#131c23" />
            </RoundedBox>

            {/* Raised mechanical ridges */}

            {Array.from({ length: 12 }, (_, i) => (
                <mesh
                    key={i}
                    position={[0, -4 + i * 0.7, 0.48]}
                    raycast={ignoreRaycast}
                >
                    <boxGeometry args={[4.7, 0.42, 0.5]} />
                    <Metal color={i % 2 === 0 ? "#39454e" : "#303b43"} />
                </mesh>
            ))}

            {/* Reinforced side frames */}

            {[-1, 1].map(side => (
                <group key={side}>

                    <RoundedBox
                        args={[0.35, 10.2, 0.65]}
                        position={[side * 2.65, 0, 0.35]}
                        radius={0.06}
                    >
                        <Metal color="#505d65" />
                    </RoundedBox>

                    {/* Physical fastening bolts */}

                    {Array.from({ length: 10 }, (_, i) => (
                        <mesh
                            key={i}
                            position={[
                                side * 2.65,
                                -4.5 + i,
                                0.72
                            ]}
                            rotation={[Math.PI / 2, 0, 0]}
                        >
                            <cylinderGeometry
                                args={[0.09, 0.09, 0.08, 6]}
                            />
                            <Metal color="#7a858c" />
                        </mesh>
                    ))}

                </group>
            ))}

            {/* Recessed electrical strip */}

            <mesh position={[0, 4.8, 0.55]}>
                <boxGeometry args={[3.8, 0.045, 0.08]} />

                <meshBasicMaterial
                    color="#28758a"
                    toneMapped={false}
                />
            </mesh>

        </group>
    );
}

// MOVING PRODUCTION CONVEYOR

function Conveyor({ position }) {
    const products = useRef(null);

    const dummy = useMemo(
        () => new Object3D(),
        []
    );

    useFrame(({ clock, camera }) => {
        if (!products.current || !isActive(camera)) return;

        for (let i = 0; i < 7; i++) {
            dummy.position.set(
                0,
                1.05,
                7 - ((clock.elapsedTime * 1.5 + i * 2) % 14)
            );

            dummy.updateMatrix();

            products.current.setMatrixAt(
                i,
                dummy.matrix
            );
        }

        products.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <group position={position}>

            <RoundedBox
                args={[3.2, 0.5, 16]}
                position={[0, 0.35, 0]}
                radius={0.08}
            >
                <Metal color="#253039" />
            </RoundedBox>

            {/* Dense metallic conveyor rollers */}

            <Instances limit={40} range={40}>
                <cylinderGeometry args={[0.16, 0.16, 2.8, 12]} />
                <Metal color="#67737b" />

                {Array.from({ length: 40 }, (_, i) => (
                    <Instance
                        key={i}
                        position={[0, 0.7, -7.8 + i * 0.4]}
                        rotation={[0, 0, Math.PI / 2]}
                    />
                ))}
            </Instances>

            {[-1, 1].map(side => (
                <group key={side}>

                    <mesh position={[side * 1.55, 0.85, 0]}>
                        <boxGeometry args={[0.18, 0.35, 16]} />
                        <Metal color="#47545d" />
                    </mesh>

                    {Array.from({ length: 6 }, (_, i) => (
                        <group
                            key={i}
                            position={[
                                side * 1.2,
                                -0.8,
                                -7 + i * 2.8
                            ]}
                        >
                            <mesh>
                                <boxGeometry args={[0.25, 2.1, 0.4]} />
                                <Metal color="#303b44" />
                            </mesh>

                            <mesh position={[0, -1, 0]}>
                                <boxGeometry args={[0.65, 0.12, 0.65]} />
                                <Metal color="#515d65" />
                            </mesh>
                        </group>
                    ))}

                </group>
            ))}

            {/* Physical manufactured products */}

            <instancedMesh
                ref={products}
                args={[undefined, undefined, 7]}
                frustumCulled={false}
            >
                <boxGeometry args={[1.1, 0.65, 1.25]} />
                <Metal color="#8a969e" />
            </instancedMesh>

        </group>
    );
}

// ARTICULATED INDUSTRIAL ROBOT

function IndustrialRobot({ position, phase = 0 }) {
    const base = useRef(null);
    const shoulder = useRef(null);
    const elbow = useRef(null);
    const wrist = useRef(null);

    useFrame(({ clock, camera }) => {
        if (!isActive(camera)) return;

        const t = clock.elapsedTime + phase;

        if (base.current) {
            base.current.rotation.y =
                Math.sin(t * 0.45) * 0.8;
        }

        if (shoulder.current) {
            shoulder.current.rotation.z =
                -0.6 + Math.sin(t * 0.8) * 0.35;
        }

        if (elbow.current) {
            elbow.current.rotation.z =
                1.15 + Math.sin(t * 0.8 + 1) * 0.5;
        }

        if (wrist.current) {
            wrist.current.rotation.y =
                Math.sin(t) * 0.7;
        }
    });

    return (
        <group position={position}>

            <mesh>
                <cylinderGeometry args={[1.15, 1.35, 0.55, 40]} />
                <Metal color="#202a32" />
            </mesh>

            <group ref={base} position={[0, 0.5, 0]}>

                <mesh>
                    <cylinderGeometry args={[0.75, 0.9, 0.85, 32]} />
                    <Metal color="#626d75" />
                </mesh>

                <group ref={shoulder} position={[0, 0.55, 0]}>

                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <cylinderGeometry args={[0.6, 0.6, 0.8, 32]} />
                        <Metal color="#27323b" />
                    </mesh>

                    <RoundedBox
                        args={[0.8, 2.7, 0.85]}
                        position={[0, 1.35, 0]}
                        radius={0.23}
                    >
                        <Metal color="#9a7749" />
                    </RoundedBox>

                    {/* Hydraulic piston */}

                    <mesh position={[0.5, 1.1, 0]}>
                        <cylinderGeometry args={[0.14, 0.14, 1.8, 20]} />
                        <Metal color="#67757e" />
                    </mesh>

                    <Pipe
                        points={[
                            [0, 0, -0.4],
                            [0.4, 0.8, -0.5],
                            [0.4, 2.1, -0.5],
                            [0, 2.7, -0.4]
                        ]}
                        radius={0.065}
                        color="#151c22"
                    />

                    <group ref={elbow} position={[0, 2.7, 0]}>

                        <mesh rotation={[Math.PI / 2, 0, 0]}>
                            <cylinderGeometry args={[0.45, 0.45, 0.7, 32]} />
                            <Metal color="#303b43" />
                        </mesh>

                        <RoundedBox
                            args={[0.6, 2.1, 0.65]}
                            position={[0, 1.05, 0]}
                            radius={0.18}
                        >
                            <Metal color="#9a7749" />
                        </RoundedBox>

                        <group ref={wrist} position={[0, 2.1, 0]}>

                            <mesh>
                                <cylinderGeometry args={[0.3, 0.3, 0.45, 24]} />
                                <Metal color="#4b5963" />
                            </mesh>

                            {[-1, 1].map(side => (
                                <group
                                    key={side}
                                    position={[side * 0.3, 0.45, 0]}
                                >
                                    <RoundedBox
                                        args={[0.17, 0.65, 0.28]}
                                        radius={0.04}
                                    >
                                        <Metal color="#58666f" />
                                    </RoundedBox>

                                    <mesh position={[-side * 0.08, 0.3, 0]}>
                                        <boxGeometry args={[0.3, 0.12, 0.28]} />
                                        <Metal color="#151d23" />
                                    </mesh>
                                </group>
                            ))}

                        </group>
                    </group>
                </group>
            </group>
        </group>
    );
}

// AI PRODUCT INSPECTION SYSTEM

function AIScanner({ position }) {
    const beam = useRef(null);

    useFrame(({ clock, camera }) => {
        if (beam.current && isActive(camera)) {
            beam.current.position.z =
                Math.sin(clock.elapsedTime * 2) * 0.8;
        }
    });

    return (
        <group position={position}>

            {[-1, 1].map(side => (
                <RoundedBox
                    key={side}
                    args={[0.45, 3.5, 0.65]}
                    position={[side * 1.8, 1.75, 0]}
                    radius={0.06}
                >
                    <Metal color="#34424c" />
                </RoundedBox>
            ))}

            <RoundedBox
                args={[4, 0.6, 0.85]}
                position={[0, 3.5, 0]}
                radius={0.1}
            >
                <Metal color="#52616a" />
            </RoundedBox>

            {/* Optical inspection cameras */}

            {[-1, 0, 1].map(i => (
                <group key={i} position={[i, 3.05, 0]}>

                    <mesh>
                        <cylinderGeometry args={[0.23, 0.3, 0.4, 24]} />
                        <Metal color="#182129" />
                    </mesh>

                    <mesh
                        position={[0, -0.22, 0]}
                        rotation={[Math.PI / 2, 0, 0]}
                    >
                        <circleGeometry args={[0.15, 24]} />

                        <meshBasicMaterial
                            color="#00a8a8"
                            toneMapped={false}
                        />
                    </mesh>

                </group>
            ))}

            <mesh ref={beam} position={[0, 1.8, 0]}>
                <planeGeometry args={[2.8, 2.8]} />

                <meshBasicMaterial
                    color="#00b9b2"
                    transparent
                    opacity={0.1}
                    side={2}
                    depthWrite={false}
                />
            </mesh>

        </group>
    );
}

// MAIN FACTORY ENVIRONMENT

export default function BenefitsLaboratory({ compact }) {
    const root = useRef(null);
    const signals = useRef(null);

    const count = compact ? 60 : 140;

    const dummy = useMemo(
        () => new Object3D(),
        []
    );

    const texture = useMemo(
        () => createMetalTexture(),
        []
    );

    useEffect(() => {
        return () => texture.dispose();
    }, [texture]);

    useFrame(({ camera, clock }) => {
        const active = isActive(camera);

        if (root.current) {
            root.current.visible = active;
        }

        if (!active || !signals.current) return;

        for (let i = 0; i < count; i++) {
            const progress =
                (clock.elapsedTime * 0.2 + i * 0.137) % 1;

            dummy.position.set(
                (i % 2 === 0 ? -1 : 1) *
                    (11.5 + (i % 4) * 0.35),

                -7.55,

                20 - progress * 40
            );

            dummy.scale.set(
                1,
                1,
                0.7 + Math.sin(clock.elapsedTime * 3 + i) * 0.3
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
        <group
            ref={root}
            position={[0, 0, -145]}
            visible={false}
        >

            {/* INDUSTRIAL FLOOR */}

            <mesh
                position={[0, -8, 0]}
                raycast={ignoreRaycast}
            >
                <boxGeometry args={[44, 0.5, 48]} />

                <meshStandardMaterial
                    map={texture}
                    bumpMap={texture}
                    bumpScale={0.035}
                    color="#41494f"
                    metalness={0.55}
                    roughness={0.6}
                />
            </mesh>

            {/* Individual raised steel floor panels */}

            <Instances limit={80} range={80} raycast={ignoreRaycast}>
                <boxGeometry args={[4.25, 0.06, 4.6]} />
                <Metal color="#343e45" roughness={0.65} />

                {Array.from({ length: 80 }, (_, i) => (
                    <Instance
                        key={i}
                        position={[
                            -19.8 + (i % 10) * 4.4,
                            -7.72,
                            -21 + Math.floor(i / 10) * 6
                        ]}
                    />
                ))}
            </Instances>

            {/* Recessed electrical channels */}

            {[-1, 1].map(side => (
                <group key={side}>

                    <mesh position={[side * 12, -7.66, 0]}>
                        <boxGeometry args={[2.2, 0.07, 46]} />
                        <Metal color="#080e13" />
                    </mesh>

                    {/* Physical metal grating */}

                    <Instances limit={100} range={100}>
                        <boxGeometry args={[2.1, 0.08, 0.12]} />
                        <Metal color="#56616a" />

                        {Array.from({ length: 100 }, (_, i) => (
                            <Instance
                                key={i}
                                position={[
                                    side * 12,
                                    -7.58,
                                    -22 + i * 0.44
                                ]}
                            />
                        ))}
                    </Instances>

                    <mesh position={[side * 10.7, -7.64, 0]}>
                        <boxGeometry args={[0.09, 0.025, 46]} />
                        <meshBasicMaterial color="#a18b50" />
                    </mesh>

                </group>
            ))}

            {/* REAR MECHANICAL ARCHITECTURE */}

            {Array.from({ length: 7 }, (_, i) => (
                <WallPanel
                    key={i}
                    position={[-18 + i * 6, -2, -22]}
                />
            ))}

            {Array.from({ length: 7 }, (_, i) => (
                <WallPanel
                    key={i}
                    position={[-18 + i * 6, 9, -22]}
                />
            ))}

            {/* DETAILED SIDE WALLS */}

            {[-1, 1].flatMap(side =>
                Array.from({ length: 7 }, (_, i) => (
                    <WallPanel
                        key={`${side}-${i}`}
                        position={[
                            side * 22,
                            0,
                            -19 + i * 6
                        ]}
                        rotation={[0, -side * Math.PI / 2, 0]}
                    />
                ))
            )}

            {/* LARGE INDUSTRIAL VENTILATION SYSTEMS */}

            <VentilationFan position={[-15, 6, -20.8]} />
            <VentilationFan position={[15, 6, -20.8]} />

            {/* EXPOSED INDUSTRIAL PIPEWORK */}

            {[-1, 1].flatMap(side =>
                Array.from({ length: 4 }, (_, i) => (
                    <Pipe
                        key={`${side}-${i}`}
                        radius={0.18 + i * 0.025}
                        color={i === 1 ? "#806449" : "#4f5b63"}
                        points={[
                            [side * 20, -6, 20 - i],
                            [side * 20, 7 + i * 0.7, 20 - i],
                            [side * 19, 9 + i * 0.7, 17],
                            [side * 19, 9 + i * 0.7, -19],
                            [side * 17, 7 + i * 0.7, -21]
                        ]}
                    />
                ))
            )}

            {/* OVERHEAD STEEL FRAMEWORK */}

            {Array.from({ length: 6 }, (_, i) => (
                <group
                    key={i}
                    position={[0, 13, -20 + i * 8]}
                >

                    <mesh>
                        <boxGeometry args={[44, 0.65, 0.7]} />
                        <Metal color="#49565f" />
                    </mesh>

                    <mesh position={[0, 0.45, 0]}>
                        <boxGeometry args={[44, 0.15, 1.15]} />
                        <Metal color="#303c45" />
                    </mesh>

                    <mesh position={[0, -0.45, 0]}>
                        <boxGeometry args={[44, 0.15, 1.15]} />
                        <Metal color="#303c45" />
                    </mesh>

                    {/* Industrial lighting fixtures */}

                    {[-1, 1].map(side => (
                        <group
                            key={side}
                            position={[side * 8, -0.7, 0]}
                        >
                            <RoundedBox
                                args={[7, 0.35, 0.65]}
                                radius={0.06}
                            >
                                <Metal color="#222b33" />
                            </RoundedBox>

                            <mesh position={[0, -0.2, 0]}>
                                <boxGeometry args={[6.5, 0.06, 0.32]} />

                                <meshBasicMaterial
                                    color="#9cabb3"
                                />
                            </mesh>
                        </group>
                    ))}

                </group>
            ))}

            {/* OVERHEAD VENTILATION DUCTS */}

            {[-1, 1].map(side => (
                <group key={side}>

                    <mesh
                        position={[side * 15, 11.5, 0]}
                        rotation={[Math.PI / 2, 0, 0]}
                    >
                        <cylinderGeometry args={[1.1, 1.1, 43, 32]} />
                        <Metal color="#59636b" />
                    </mesh>

                    {Array.from({ length: 12 }, (_, i) => (
                        <mesh
                            key={i}
                            position={[
                                side * 15,
                                11.5,
                                -20 + i * 3.6
                            ]}
                        >
                            <torusGeometry args={[1.13, 0.09, 8, 32]} />
                            <Metal color="#343f48" />
                        </mesh>
                    ))}

                </group>
            ))}

            {/* FULL-SIZED PRODUCTION SYSTEMS */}

            <Conveyor position={[-15, -5.6, -3]} />
            <Conveyor position={[15, -5.6, -3]} />

            <IndustrialRobot
                position={[-19, -7.5, -7]}
                phase={0}
            />

            <IndustrialRobot
                position={[19, -7.5, -7]}
                phase={2}
            />

            {!compact && (
                <>
                    <IndustrialRobot
                        position={[-19, -7.5, 5]}
                        phase={4}
                    />

                    <IndustrialRobot
                        position={[19, -7.5, 5]}
                        phase={6}
                    />
                </>
            )}

            <AIScanner position={[-15, -4.7, -8]} />
            <AIScanner position={[15, -4.7, -8]} />

            {/* MOVING ELECTRICAL SIGNALS */}

            <instancedMesh
                ref={signals}
                args={[undefined, undefined, count]}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <boxGeometry args={[0.055, 0.045, 0.8]} />

                <meshBasicMaterial
                    color="#168ba4"
                    toneMapped={false}
                />
            </instancedMesh>

            {/* CINEMATIC INDUSTRIAL LIGHTING */}

            <pointLight
                position={[-12, 9, 8]}
                color="#c0cbd2"
                intensity={450}
                distance={48}
                decay={2}
            />

            <pointLight
                position={[12, 9, -8]}
                color="#8da8b7"
                intensity={400}
                distance={48}
                decay={2}
            />

            <pointLight
                position={[0, 6, -18]}
                color="#397d91"
                intensity={220}
                distance={35}
                decay={2}
            />

        </group>
    );
}