import { Line, Instances, Instance } from "@react-three/drei";

export default function BrainCircuits() {
    return (
        <group>

            {/* Main circuit board */}
            <mesh position={[0, 0, -0.22]}>
                <boxGeometry args={[3.4, 3.4, 0.12]} />

                <meshStandardMaterial
                    color="#10252b"
                    metalness={0.45}
                    roughness={0.4}
                />
            </mesh>

            {/* Electronic circuit pathways */}
            {[0, 1, 2, 3].map((side) => (
                <group
                    key={side}
                    rotation={[0, 0, side * Math.PI / 2]}
                >
                    {Array.from({ length: 8 }, (_, index) => {
                        const x = -0.7 + index * 0.2;

                        return (
                            <Line
                                key={index}
                                points={[
                                    [x, 0.85, -0.15],
                                    [x, 1.05, -0.15],
                                    [x * 1.6, 1.3, -0.15],
                                    [x * 1.6, 1.55, -0.15]
                                ]}
                                color={
                                    index % 3 === 0
                                        ? "#67e8f9"
                                        : "#a58b55"
                                }
                                lineWidth={1}
                            />
                        );
                    })}
                </group>
            ))}

            {/* Electronic connection points */}
            <Instances limit={32} range={32}>
                <sphereGeometry args={[0.035, 8, 8]} />

                <meshBasicMaterial color="#67e8f9" />

                {[0, 1, 2, 3].map((side) => (
                    <group
                        key={side}
                        rotation={[0, 0, side * Math.PI / 2]}
                    >
                        {Array.from({ length: 8 }, (_, index) => (
                            <Instance
                                key={index}
                                position={[
                                    (-0.7 + index * 0.2) * 1.6,
                                    1.55,
                                    -0.15
                                ]}
                            />
                        ))}
                    </group>
                ))}
            </Instances>

        </group>
    );
}