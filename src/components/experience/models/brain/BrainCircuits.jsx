import {
    Line,
    Instances,
    Instance,
    RoundedBox
} from "@react-three/drei";

export default function BrainCircuits() {
    return (
        <group>

            {/* Main printed circuit board */}

            <RoundedBox
                args={[3.8, 3.8, 0.14]}
                position={[0, 0, -0.25]}
                radius={0.06}
            >
                <meshStandardMaterial
                    color="#142e28"
                    metalness={0.35}
                    roughness={0.65}
                />
            </RoundedBox>

            {/* Detailed copper pathways */}

            {[0, 1, 2, 3].map(side => (
                <group
                    key={side}
                    rotation={[0, 0, side * Math.PI / 2]}
                >
                    {Array.from({ length: 12 }, (_, i) => {
                        const x = -0.77 + i * 0.14;

                        return (
                            <Line
                                key={i}
                                points={[
                                    [x, 0.85, -0.17],
                                    [x, 1.05, -0.17],
                                    [x * 1.6, 1.35, -0.17],
                                    [x * 1.6, 1.7, -0.17]
                                ]}
                                color={
                                    i % 4 === 0
                                        ? "#478da5"
                                        : "#b18c52"
                                }
                                lineWidth={1.2}
                            />
                        );
                    })}
                </group>
            ))}

            {/* Gold solder connection points */}

            <Instances limit={48} range={48}>
                <sphereGeometry args={[0.035, 8, 8]} />

                <meshStandardMaterial
                    color="#c9a66b"
                    metalness={0.85}
                    roughness={0.35}
                />

                {[0, 1, 2, 3].map(side => (
                    <group
                        key={side}
                        rotation={[0, 0, side * Math.PI / 2]}
                    >
                        {Array.from({ length: 12 }, (_, i) => (
                            <Instance
                                key={i}
                                position={[
                                    (-0.77 + i * 0.14) * 1.6,
                                    1.7,
                                    -0.15
                                ]}
                            />
                        ))}
                    </group>
                ))}
            </Instances>

            {/* Surface-mounted microchips */}

            {[-1, 1].map(x => (
                [-1, 1].map(y => (
                    <group
                        key={`${x}-${y}`}
                        position={[x * 1.35, y * 1.35, -0.08]}
                    >
                        <RoundedBox
                            args={[0.42, 0.42, 0.12]}
                            radius={0.025}
                        >
                            <meshStandardMaterial
                                color="#20262c"
                                metalness={0.4}
                                roughness={0.6}
                            />
                        </RoundedBox>

                        {[-1, 1].map(side => (
                            <group key={side}>
                                {Array.from({ length: 5 }, (_, i) => (
                                    <mesh
                                        key={i}
                                        position={[
                                            side * 0.25,
                                            -0.16 + i * 0.08,
                                            -0.02
                                        ]}
                                    >
                                        <boxGeometry
                                            args={[0.12, 0.035, 0.04]}
                                        />

                                        <meshStandardMaterial
                                            color="#a8b4c0"
                                            metalness={0.9}
                                            roughness={0.35}
                                        />
                                    </mesh>
                                ))}
                            </group>
                        ))}
                    </group>
                ))
            ))}

        </group>
    );
}