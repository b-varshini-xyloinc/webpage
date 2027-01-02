import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";

import {
    MathUtils,
    Vector3,
    CatmullRomCurve3
} from "three";

function Metal({ color = "#424b54" }) {
    return (
        <meshPhysicalMaterial
            color={color}
            metalness={0.65}
            roughness={0.42}
            clearcoat={0.12}
            envMapIntensity={0.65}
        />
    );
}

function Shell({
    position,
    scale,
    rotation = [0, 0, 0],
    color
}) {
    return (
        <mesh
            position={position}
            scale={scale}
            rotation={rotation}
        >
            <sphereGeometry args={[1, 48, 32]} />
            <Metal color={color} />
        </mesh>
    );
}

function Cable({ points, radius = 0.045 }) {
    const curve = useMemo(
        () => new CatmullRomCurve3(
            points.map(p => new Vector3(...p))
        ),
        [points]
    );

    return (
        <mesh>
            <tubeGeometry
                args={[curve, 32, radius, 8, false]}
            />
            <Metal color="#202830" />
        </mesh>
    );
}

function MechanicalJoint({ position }) {
    return (
        <group position={position}>

            <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry
                    args={[0.28, 0.28, 0.35, 32]}
                />
                <Metal color="#303941" />
            </mesh>

            <mesh rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry
                    args={[0.29, 0.045, 10, 40]}
                />
                <Metal color="#68737c" />
            </mesh>

        </group>
    );
}

export default function RobotGateway({
    position = [0, 0, 0],
    scale = 1,
    onMouthChange
}) {
    const jaw = useRef(null);
    const eyes = useRef([]);
    const mouth = useRef(null);

    const [opened, setOpened] = useState(false);
    const [hovered, setHovered] = useState(false);

    useFrame(({ clock }, delta) => {
        const time = clock.elapsedTime;

        if (jaw.current) {
            jaw.current.rotation.x = MathUtils.damp(
                jaw.current.rotation.x,
                opened ? 0.95 : 0,
                5,
                delta
            );
        }

        const blink = time % 5;

        eyes.current.forEach(eye => {
            if (!eye) return;

            eye.scale.y =
                blink < 0.16
                    ? Math.max(
                        0.08,
                        Math.abs(blink - 0.08) / 0.08
                    )
                    : 1;
        });

        if (mouth.current) {
            mouth.current.emissiveIntensity =
                MathUtils.damp(
                    mouth.current.emissiveIntensity,
                    opened ? 1.5 : hovered ? 0.6 : 0.08,
                    5,
                    delta
                );
        }
    });

    function toggleMouth(event) {
        event.stopPropagation();

        const next = !opened;

        setOpened(next);
        onMouthChange?.(next);
    }

    return (
        <group position={position} scale={scale}>

            {/* MAIN ROBOT HEAD */}

            <group position={[0, 2.6, 0]}>

                {/* Upper curved skull */}

                <mesh
                    position={[0, 0.4, -0.12]}
                    scale={[1.18, 1.35, 1]}
                >
                    <sphereGeometry
                        args={[
                            1,
                            64,
                            48,
                            0,
                            Math.PI * 2,
                            0,
                            Math.PI * 0.65
                        ]}
                    />

                    <Metal color="#535c65" />
                </mesh>

                {/* Curved forehead */}

                <Shell
                    position={[0, 0.87, 0.52]}
                    scale={[0.95, 0.65, 0.48]}
                    color="#626c75"
                />

                {/* Symmetrical mechanical face */}

                {[-1, 1].map((side, index) => (
                    <group key={side}>

                        {/* Side skull armour */}

                        <Shell
                            position={[side * 0.94, 0.3, 0]}
                            scale={[0.27, 0.85, 0.78]}
                            color="#414b54"
                        />

                        {/* Recessed eye sockets */}

                        <Shell
                            position={[side * 0.48, 0.38, 0.85]}
                            scale={[0.42, 0.24, 0.22]}
                            color="#070c11"
                        />

                        {/* Mechanical eyebrow */}

                        <Shell
                            position={[side * 0.48, 0.61, 0.88]}
                            scale={[0.46, 0.13, 0.21]}
                            rotation={[0, 0, side * 0.12]}
                            color="#707981"
                        />

                        {/* Realistic optical eyes */}

                        <group
                            ref={el => {
                                eyes.current[index] = el;
                            }}
                            position={[side * 0.48, 0.38, 1.04]}
                        >

                            <mesh>
                                <sphereGeometry
                                    args={[0.145, 32, 24]}
                                />

                                <meshPhysicalMaterial
                                    color="#173e51"
                                    metalness={0.35}
                                    roughness={0.18}
                                    clearcoat={1}
                                />
                            </mesh>

                            <mesh position={[0, 0, 0.13]}>
                                <circleGeometry
                                    args={[0.075, 32]}
                                />

                                <meshBasicMaterial
                                    color="#00a9df"
                                    toneMapped={false}
                                />
                            </mesh>

                            <mesh position={[0, 0, 0.14]}>
                                <circleGeometry
                                    args={[0.027, 24]}
                                />

                                <meshBasicMaterial
                                    color="#031019"
                                />
                            </mesh>

                        </group>

                        {/* Sculpted cheekbones */}

                        <Shell
                            position={[side * 0.77, -0.05, 0.77]}
                            scale={[0.38, 0.35, 0.35]}
                            rotation={[0, side * 0.3, side * 0.3]}
                            color="#59636c"
                        />

                        {/* Lower mechanical cheek */}

                        <Shell
                            position={[side * 0.87, -0.46, 0.42]}
                            scale={[0.23, 0.48, 0.36]}
                            color="#343e47"
                        />

                        {/* Mechanical temples */}

                        <MechanicalJoint
                            position={[side * 1.13, 0.15, 0]}
                        />

                        {/* Exposed jaw hinges */}

                        <MechanicalJoint
                            position={[side * 0.85, -0.65, 0]}
                        />

                        {/* Detailed facial cables */}

                        {Array.from({ length: 5 }, (_, i) => (
                            <Cable
                                key={i}
                                radius={0.032}
                                points={[
                                    [
                                        side * 1.08,
                                        0.55,
                                        -0.3 + i * 0.12
                                    ],
                                    [
                                        side * 1.2,
                                        0.05,
                                        -0.1 + i * 0.12
                                    ],
                                    [
                                        side * 1.02,
                                        -0.45,
                                        0.15 + i * 0.1
                                    ],
                                    [
                                        side * 0.75,
                                        -0.95,
                                        0.2
                                    ]
                                ]}
                            />
                        ))}

                    </group>
                ))}

                {/* Sculpted nose */}

                <Shell
                    position={[0, 0.05, 0.94]}
                    scale={[0.19, 0.39, 0.3]}
                    color="#626c75"
                />

                {/* Upper lip structure */}

                <Shell
                    position={[0, -0.38, 0.86]}
                    scale={[0.67, 0.13, 0.28]}
                    color="#454f58"
                />

                {/* Hollow mechanical mouth passage */}

                <mesh
                    position={[0, -0.78, 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                    onClick={toggleMouth}
                >
                    <cylinderGeometry
                        args={[
                            0.52,
                            0.52,
                            1.8,
                            48,
                            1,
                            true
                        ]}
                    />

                    <meshStandardMaterial
                        color="#080d12"
                        metalness={0.4}
                        roughness={0.65}
                        side={2}
                    />
                </mesh>

                {/* Internal mechanical rings */}

                {Array.from({ length: 8 }, (_, i) => (
                    <mesh
                        key={i}
                        position={[
                            0,
                            -0.78,
                            0.8 - i * 0.22
                        ]}
                    >
                        <torusGeometry
                            args={[0.49, 0.035, 10, 40]}
                        />

                        <Metal color="#3b4852" />
                    </mesh>
                ))}

                {/* Illuminated mouth entrance */}

                <mesh
                    position={[0, -0.78, 0.92]}
                    onClick={toggleMouth}
                >
                    <torusGeometry
                        args={[0.49, 0.035, 10, 48]}
                    />

                    <meshStandardMaterial
                        ref={mouth}
                        color="#18303b"
                        emissive="#007aab"
                        emissiveIntensity={0.08}
                    />
                </mesh>

                {/* MOVABLE LOWER JAW */}

                <group
                    ref={jaw}
                    position={[0, -0.58, 0]}
                    onClick={toggleMouth}
                    onPointerOver={() => setHovered(true)}
                    onPointerOut={() => setHovered(false)}
                >

                    {/* Curved lower jaw */}

                    <Shell
                        position={[0, -0.35, 0.65]}
                        scale={[0.78, 0.38, 0.55]}
                        color="#505b64"
                    />

                    {/* Curved chin */}

                    <Shell
                        position={[0, -0.61, 0.76]}
                        scale={[0.43, 0.3, 0.35]}
                        color="#626c75"
                    />

                    {/* Mechanical mouth seam */}

                    <Shell
                        position={[0, -0.02, 1.01]}
                        scale={[0.55, 0.045, 0.06]}
                        color="#080e14"
                    />

                    {/* Jaw side mechanisms */}

                    {[-1, 1].map(side => (
                        <Shell
                            key={side}
                            position={[
                                side * 0.64,
                                -0.25,
                                0.32
                            ]}
                            scale={[0.2, 0.4, 0.4]}
                            color="#39434c"
                        />
                    ))}

                </group>

            </group>

            {/* EXPOSED MECHANICAL NECK */}

            <mesh position={[0, 0.65, 0]}>
                <cylinderGeometry
                    args={[0.38, 0.52, 1.1, 32]}
                />

                <Metal color="#252e36" />
            </mesh>

            {Array.from({ length: 7 }, (_, i) => (
                <mesh
                    key={i}
                    position={[0, 0.2 + i * 0.15, 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                >
                    <torusGeometry
                        args={[0.43, 0.055, 10, 40]}
                    />

                    <Metal color="#4c5861" />
                </mesh>
            ))}

            {/* CURVED ROBOT TORSO */}

            <Shell
                position={[0, -0.9, 0]}
                scale={[1.65, 1.35, 0.8]}
                color="#29333c"
            />

            {[-1, 1].map(side => (
                <group key={side}>

                    {/* Curved chest armour */}

                    <Shell
                        position={[side * 0.72, -0.55, 0.5]}
                        scale={[0.86, 0.85, 0.42]}
                        rotation={[0, side * 0.15, side * 0.2]}
                        color="#4b565f"
                    />

                    {/* Rounded mechanical shoulders */}

                    <Shell
                        position={[side * 1.65, -0.45, 0]}
                        scale={[0.65, 0.65, 0.68]}
                        color="#505b64"
                    />

                    {/* Upper arm */}

                    <Shell
                        position={[side * 1.85, -1.5, 0]}
                        scale={[0.4, 1.05, 0.45]}
                        color="#38434c"
                    />

                    {/* Mechanical chest cables */}

                    {Array.from({ length: 4 }, (_, i) => (
                        <Cable
                            key={i}
                            radius={0.055}
                            points={[
                                [side * 0.3, 0.4, 0],
                                [side * 0.55, 0, 0.5],
                                [
                                    side * 0.8,
                                    -0.7 - i * 0.2,
                                    0.85
                                ],
                                [
                                    side * 1.2,
                                    -1.2 - i * 0.15,
                                    0.4
                                ]
                            ]}
                        />
                    ))}

                </group>
            ))}

            {/* Circular chest reactor */}

            <mesh position={[0, -0.8, 0.95]}>
                <torusGeometry
                    args={[0.32, 0.065, 12, 48]}
                />

                <Metal color="#53616b" />
            </mesh>

            <mesh position={[0, -0.8, 0.97]}>
                <circleGeometry args={[0.23, 48]} />

                <meshBasicMaterial
                    color="#00688e"
                    toneMapped={false}
                />
            </mesh>

        </group>
    );
}