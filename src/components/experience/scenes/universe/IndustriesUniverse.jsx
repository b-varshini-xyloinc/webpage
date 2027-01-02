import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";

import {
    Text,
    Billboard,
    RoundedBox,
    Instances,
    Instance,
    Line
} from "@react-three/drei";

import {
    MathUtils,
    Object3D,
    Vector3
} from "three";

import { industries } from "../../../../data/siteContent.js";

import {
    journeySelection
} from "../../interactions/journeyNavigation.js";

import {
    journeyState
} from "../../interactions/journeyState.js";

import { useStackedLayout } from "./SectionLayout.jsx";

const ignoreRaycast = () => null;

const districtColors = [
    "#4799b8",
    "#9284b8",
    "#3baf9d",
    "#b38c56",
    "#5589b9",
    "#53a69e"
];

function Metal({ color = "#35434e" }) {
    return (
        <meshStandardMaterial
            color={color}
            metalness={0.65}
            roughness={0.4}
        />
    );
}

// REALISTIC BUILDING WINDOWS

function Building({
    position,
    width = 3,
    height = 8,
    depth = 3,
    color = "#354550",
    accent = "#4799b8",
    active = false
}) {
    const windows = useRef(null);

    const floors = Math.floor(height / 0.65);
    const columns = Math.max(2, Math.floor(width / 0.55));

    useFrame(({ clock }) => {
        if (!windows.current) return;

        windows.current.emissiveIntensity =
            (active ? 0.65 : 0.2) +
            Math.sin(clock.elapsedTime * 1.2 + height) * 0.08;
    });

    return (
        <group position={position}>

            {/* Main architectural structure */}

            <RoundedBox
                args={[width, height, depth]}
                position={[0, height / 2, 0]}
                radius={0.08}
            >
                <Metal color={color} />
            </RoundedBox>

            {/* Front glass windows */}

            <Instances limit={floors * columns}>
                <planeGeometry args={[0.34, 0.42]} />

                <meshStandardMaterial
                    ref={windows}
                    color="#254354"
                    emissive={accent}
                    emissiveIntensity={0.25}
                    metalness={0.45}
                    roughness={0.25}
                />

                {Array.from(
                    { length: floors * columns },
                    (_, i) => (
                        <Instance
                            key={i}
                            position={[
                                -width / 2 +
                                    (i % columns + 0.5) *
                                    width / columns,

                                0.4 +
                                    Math.floor(i / columns) * 0.65,

                                depth / 2 + 0.015
                            ]}
                        />
                    )
                )}
            </Instances>

            {/* Side glass windows */}

            {[-1, 1].map(side => (
                <Instances
                    key={side}
                    limit={floors * 4}
                >
                    <planeGeometry args={[0.32, 0.4]} />

                    <meshStandardMaterial
                        color="#243e4e"
                        emissive={accent}
                        emissiveIntensity={active ? 0.5 : 0.15}
                        metalness={0.5}
                        roughness={0.3}
                    />

                    {Array.from(
                        { length: floors * 4 },
                        (_, i) => (
                            <Instance
                                key={i}
                                position={[
                                    side * (width / 2 + 0.015),
                                    0.4 + Math.floor(i / 4) * 0.65,
                                    -depth / 2 +
                                        (i % 4 + 0.5) * depth / 4
                                ]}
                                rotation={[
                                    0,
                                    side * Math.PI / 2,
                                    0
                                ]}
                            />
                        )
                    )}
                </Instances>
            ))}

            {/* Physical vertical facade supports */}

            {[-1, 1].map(side => (
                <mesh
                    key={side}
                    position={[
                        side * width / 2,
                        height / 2,
                        depth / 2
                    ]}
                >
                    <boxGeometry args={[0.12, height, 0.15]} />
                    <Metal color="#65737d" />
                </mesh>
            ))}

            {/* Rooftop architectural detail */}

            <mesh position={[0, height + 0.12, 0]}>
                <boxGeometry
                    args={[width * 1.04, 0.24, depth * 1.04]}
                />
                <Metal color="#46535c" />
            </mesh>

            <mesh position={[0, height + 0.5, 0]}>
                <boxGeometry
                    args={[width * 0.4, 0.75, depth * 0.45]}
                />
                <Metal color="#293740" />
            </mesh>

            {/* Rooftop antenna */}

            <mesh position={[0, height + 1.25, 0]}>
                <cylinderGeometry args={[0.035, 0.06, 1.2, 8]} />
                <Metal color="#82919c" />
            </mesh>

            <mesh position={[0, height + 1.9, 0]}>
                <sphereGeometry args={[0.075, 12, 8]} />

                <meshBasicMaterial
                    color={accent}
                    toneMapped={false}
                />
            </mesh>

        </group>
    );
}

// CITY TREES

function CityTree({ position }) {
    return (
        <group position={position}>

            <mesh position={[0, 0.65, 0]}>
                <cylinderGeometry args={[0.09, 0.15, 1.3, 8]} />

                <meshStandardMaterial color="#594b3d" />
            </mesh>

            <mesh position={[0, 1.7, 0]}>
                <icosahedronGeometry args={[0.75, 1]} />

                <meshStandardMaterial
                    color="#294d40"
                    roughness={0.9}
                />
            </mesh>

            <mesh position={[0.25, 1.45, 0.15]}>
                <icosahedronGeometry args={[0.48, 1]} />

                <meshStandardMaterial color="#365d49" />
            </mesh>

        </group>
    );
}

// MOVING AUTONOMOUS VEHICLES

function Traffic() {
    const cars = useRef([]);

    useFrame(({ clock }) => {
        cars.current.forEach((car, i) => {
            if (!car) return;

            const direction = i % 2 === 0 ? 1 : -1;

            car.position.z =
                direction *
                (
                    -32 +
                    (clock.elapsedTime * 3 + i * 8) % 64
                );
        });
    });

    return (
        <group>
            {Array.from({ length: 8 }, (_, i) => (
                <group
                    key={i}
                    ref={el => {
                        cars.current[i] = el;
                    }}
                    position={[
                        i % 2 === 0 ? -1.6 : 1.6,
                        -7.3,
                        0
                    ]}
                    rotation={[
                        0,
                        i % 2 === 0 ? 0 : Math.PI,
                        0
                    ]}
                >

                    <RoundedBox
                        args={[1.15, 0.45, 2.3]}
                        radius={0.15}
                    >
                        <Metal
                            color={
                                i % 3 === 0
                                    ? "#687d8c"
                                    : "#35434e"
                            }
                        />
                    </RoundedBox>

                    <RoundedBox
                        args={[0.85, 0.42, 1.2]}
                        position={[0, 0.35, -0.1]}
                        radius={0.12}
                    >
                        <meshPhysicalMaterial
                            color="#152c3a"
                            metalness={0.4}
                            roughness={0.15}
                            clearcoat={1}
                        />
                    </RoundedBox>

                    {/* Vehicle wheels */}

                    {[-1, 1].flatMap(side =>
                        [-0.75, 0.75].map(z => (
                            <mesh
                                key={`${side}-${z}`}
                                position={[side * 0.55, -0.18, z]}
                                rotation={[0, 0, Math.PI / 2]}
                            >
                                <cylinderGeometry
                                    args={[0.22, 0.22, 0.15, 16]}
                                />

                                <meshStandardMaterial
                                    color="#090e12"
                                    roughness={0.9}
                                />
                            </mesh>
                        ))
                    )}

                    {/* Headlights and rear lights */}

                    {[-1, 1].map(side => (
                        <group key={side}>

                            <mesh
                                position={[side * 0.38, 0.05, 1.16]}
                            >
                                <boxGeometry
                                    args={[0.24, 0.08, 0.025]}
                                />

                                <meshBasicMaterial
                                    color="#8ec8d8"
                                    toneMapped={false}
                                />
                            </mesh>

                            <mesh
                                position={[side * 0.38, 0.05, -1.16]}
                            >
                                <boxGeometry
                                    args={[0.24, 0.08, 0.025]}
                                />

                                <meshBasicMaterial
                                    color="#a34d43"
                                />
                            </mesh>

                        </group>
                    ))}

                </group>
            ))}
        </group>
    );
}

// INDUSTRY DISTRICT

function IndustryDistrict({
    industry,
    index,
    position,
    active,
    onSelect
}) {
    const color =
        districtColors[index % districtColors.length];

    const name = industry[0].toLowerCase();

    const isManufacturing = name.includes("manufactur");
    const isCommerce =
        name.includes("commerce") || name.includes("retail");

    const isEducation = name.includes("education");
    const isHealthcare =
        name.includes("health") || name.includes("medical");

    const lowBuilding =
        isManufacturing || isCommerce || isEducation;

    return (
        <group
            position={position}
            onClick={event => {
                event.stopPropagation();
                onSelect();
            }}
            onPointerOver={() => {
                document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
                document.body.style.cursor = "";
            }}
        >

            {/* District pavement */}

            <mesh position={[0, 0.05, 0]}>
                <boxGeometry args={[8.5, 0.2, 9]} />

                <meshStandardMaterial
                    color="#303a41"
                    roughness={0.8}
                />
            </mesh>

            {/* Industry-specific architecture */}

            <Building
                position={[-1.8, 0.15, -0.5]}
                width={lowBuilding ? 3.6 : 2.8}
                height={lowBuilding ? 3.5 : 6.5}
                depth={3.2}
                accent={color}
                active={active}
            />

            <Building
                position={[1.8, 0.15, -1.2]}
                width={2.8}
                height={lowBuilding ? 2.8 : 8.5}
                depth={3.5}
                accent={color}
                active={active}
            />

            {/* Healthcare symbol */}

            {isHealthcare && (
                <group position={[-1.8, 5.3, 1.15]}>
                    <mesh>
                        <boxGeometry args={[0.9, 0.25, 0.08]} />
                        <meshBasicMaterial color="#53a69e" />
                    </mesh>

                    <mesh>
                        <boxGeometry args={[0.25, 0.9, 0.08]} />
                        <meshBasicMaterial color="#53a69e" />
                    </mesh>
                </group>
            )}

            {/* Industrial ventilation stacks */}

            {isManufacturing &&
                [-1, 1].map(side => (
                    <mesh
                        key={side}
                        position={[side * 2.7, 4.2, -2.5]}
                    >
                        <cylinderGeometry
                            args={[0.25, 0.35, 3, 16]}
                        />

                        <Metal color="#68737a" />
                    </mesh>
                ))}

            {/* Landscaping */}

            <CityTree position={[-3.5, 0.15, 3]} />
            <CityTree position={[3.5, 0.15, 3]} />

            {/* Illuminated district boundary */}

            <mesh position={[0, 0.18, 4.4]}>
                <boxGeometry args={[7.8, 0.04, 0.05]} />

                <meshBasicMaterial
                    color={active ? color : "#304b58"}
                />
            </mesh>

            {/* Upright readable industry name */}

            <Billboard position={[0, 3.1, 4.5]}>
                <Text
                    fontSize={0.65}
                    maxWidth={8}
                    anchorX="center"
                    anchorY="middle"
                    textAlign="center"
                    color={active ? color : "#dce5ed"}
                    outlineWidth={0.025}
                    outlineColor="#03050b"
                >
                    {industry[0]}
                </Text>
            </Billboard>

        </group>
    );
}

// ANIMATED CITY DATA CONNECTIONS

function CityNetwork({ positions }) {
    const signals = useRef(null);

    const dummy = useMemo(
        () => new Object3D(),
        []
    );

    const paths = useMemo(() => {
        return positions.map(position => [
            new Vector3(0, 5, 0),
            new Vector3(position[0], 5, position[2])
        ]);
    }, [positions]);

    useFrame(({ clock }) => {
        if (!signals.current || !paths.length) return;

        for (let i = 0; i < 36; i++) {
            const [start, end] = paths[i % paths.length];

            dummy.position.lerpVectors(
                start,
                end,
                (clock.elapsedTime * 0.25 + i * 0.137) % 1
            );

            dummy.updateMatrix();

            signals.current.setMatrixAt(i, dummy.matrix);
        }

        signals.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <group>

            {paths.map((points, i) => (
                <Line
                    key={i}
                    points={points}
                    color="#28586b"
                    transparent
                    opacity={0.25}
                    lineWidth={1}
                    raycast={ignoreRaycast}
                />
            ))}

            <instancedMesh
                ref={signals}
                args={[undefined, undefined, 36]}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <sphereGeometry args={[0.075, 8, 8]} />

                <meshBasicMaterial
                    color="#56c9e2"
                    toneMapped={false}
                />
            </instancedMesh>

        </group>
    );
}

// MAIN SMART CITY

export default function IndustriesUniverse() {
    const stacked = useStackedLayout();

    const [visible, setVisible] = useState(false);

    const [selected, setSelected] = useState(() => {
        const index = industries.findIndex(
            ([name]) => name === journeySelection.industryName
        );

        return index >= 0 ? index : null;
    });

    const visibility = useRef(false);

    const positions = useMemo(() =>
        industries.map((_, i) => [
            (i % 2 === 0 ? -1 : 1) * 9,
            -7.6,
            13 - Math.floor(i / 2) * 14
        ]),
        []
    );

    useEffect(() => {
        function selectIndustry(event) {
            const index = industries.findIndex(
                ([name]) => name === event.detail
            );

            setSelected(index >= 0 ? index : null);
        }

        window.addEventListener(
            "ai-select-industry",
            selectIndustry
        );

        return () => {
            window.removeEventListener(
                "ai-select-industry",
                selectIndustry
            );

            document.body.style.cursor = "";
        };
    }, []);

    useFrame(({ camera }) => {
        const z =
            camera.userData.pathZ ??
            camera.position.z;

        const active =
            journeyState.entered &&
            z < -230 &&
            z > -270;

        if (visibility.current !== active) {
            visibility.current = active;
            setVisible(active);
        }
    });

    if (!visible) return null;

    return (
        <group position={[0, 0, -250]}>

            {/* Open city ground */}

            <mesh
                position={[0, -8, 0]}
                raycast={ignoreRaycast}
            >
                <boxGeometry args={[65, 0.5, 76]} />

                <meshStandardMaterial
                    color="#242d33"
                    roughness={0.9}
                />
            </mesh>

            {/* Main city road */}

            <mesh position={[0, -7.72, 0]}>
                <boxGeometry args={[6.5, 0.05, 72]} />

                <meshStandardMaterial
                    color="#10171c"
                    roughness={0.95}
                />
            </mesh>

            {/* Road lane markings */}

            {Array.from({ length: 24 }, (_, i) => (
                <mesh
                    key={i}
                    position={[0, -7.68, -34 + i * 3]}
                >
                    <boxGeometry args={[0.08, 0.025, 1.5]} />

                    <meshBasicMaterial color="#b2a582" />
                </mesh>
            ))}

            {/* Pavements and street lighting */}

            {[-1, 1].map(side => (
                <group key={side}>

                    <mesh position={[side * 4, -7.55, 0]}>
                        <boxGeometry args={[1.3, 0.3, 72]} />
                        <Metal color="#485159" />
                    </mesh>

                    {Array.from({ length: 9 }, (_, i) => (
                        <group
                            key={i}
                            position={[
                                side * 4.3,
                                -7.5,
                                -32 + i * 8
                            ]}
                        >
                            <mesh position={[0, 2, 0]}>
                                <cylinderGeometry
                                    args={[0.055, 0.09, 4, 8]}
                                />
                                <Metal color="#65727b" />
                            </mesh>

                            <mesh position={[-side * 0.4, 4, 0]}>
                                <boxGeometry
                                    args={[0.85, 0.12, 0.3]}
                                />

                                <meshBasicMaterial
                                    color="#9eb9c5"
                                />
                            </mesh>
                        </group>
                    ))}

                </group>
            ))}

            {/* Six interactive industry districts */}

            {industries.map((industry, index) => (
                <IndustryDistrict
                    key={industry[0]}
                    industry={industry}
                    index={index}
                    position={positions[index]}
                    active={selected === index}
                    onSelect={() => {
                        setSelected(previous =>
                            previous === index ? null : index
                        );
                    }}
                />
            ))}

            {/* Distant city skyline */}

            {Array.from({ length: stacked ? 10 : 18 }, (_, i) => (
                <Building
                    key={i}
                    position={[
                        -27 + (i % 9) * 6.5,
                        -7.7,
                        -28 - Math.floor(i / 9) * 6
                    ]}
                    width={3 + (i % 3) * 0.7}
                    height={7 + (i % 5) * 2.4}
                    depth={3.5}
                    color="#293943"
                    accent="#386579"
                />
            ))}

            <Traffic />

            <CityNetwork positions={positions} />

            {/* Main heading */}

            <Billboard position={[0, 13, 8]}>
                <Text
                    fontSize={stacked ? 1.2 : 1.8}
                    anchorX="center"
                    anchorY="middle"
                    color="#dce5ed"
                >
                    Industries
                </Text>

                <Text
                    position={[0, -2, 0]}
                    fontSize={0.65}
                    maxWidth={stacked ? 16 : 28}
                    textAlign="center"
                    color="#9eb1bf"
                >
                    Discover AI across real-world industries
                </Text>
            </Billboard>

            {/* Selected industry details */}

            {selected !== null && industries[selected] && (
                <Billboard position={[0, 9, 14]}>

                    <Text
                        fontSize={0.9}
                        maxWidth={18}
                        anchorY="middle"
                        textAlign="center"
                        color="#56c9e2"
                        outlineWidth={0.025}
                        outlineColor="#03050b"
                    >
                        {industries[selected][0]}
                    </Text>

                    <Text
                        position={[0, -1.6, 0]}
                        fontSize={0.65}
                        maxWidth={stacked ? 14 : 23}
                        anchorY="top"
                        textAlign="center"
                        lineHeight={1.4}
                        color="#cbd5e1"
                        outlineWidth={0.015}
                        outlineColor="#03050b"
                    >
                        {industries[selected][1]}
                    </Text>

                </Billboard>
            )}

            {/* City illumination */}

            <pointLight
                position={[-15, 15, 15]}
                color="#91aabd"
                intensity={450}
                distance={65}
                decay={2}
            />

            <pointLight
                position={[18, 12, -15]}
                color="#568ba5"
                intensity={350}
                distance={60}
                decay={2}
            />

        </group>
    );
}