import { RoundedBox } from "@react-three/drei";

function OfficeChair({ position, rotation }) {
    return (
        <group
            position={position}
            rotation={rotation}
        >

            {/* Cushioned seat */}
            <RoundedBox
                args={[1.1, 0.22, 1.1]}
                radius={0.1}
                smoothness={3}
                position={[0, 0.95, 0]}
            >
                <meshStandardMaterial
                    color="#182235"
                    roughness={0.65}
                />
            </RoundedBox>

            {/* Cushioned backrest */}
            <RoundedBox
                args={[1.1, 1.35, 0.22]}
                radius={0.1}
                smoothness={3}
                position={[0, 1.65, 0.48]}
                rotation={[0.1, 0, 0]}
            >
                <meshStandardMaterial
                    color="#29364d"
                    roughness={0.65}
                />
            </RoundedBox>

            {/* Armrests */}
            {[-0.62, 0.62].map((x) => (
                <group key={x}>

                    <mesh position={[x, 1.15, 0]}>
                        <boxGeometry
                            args={[0.08, 0.4, 0.08]}
                        />
                        <meshStandardMaterial
                            color="#94a3b8"
                            metalness={0.6}
                        />
                    </mesh>

                    <RoundedBox
                        args={[0.16, 0.12, 0.75]}
                        radius={0.04}
                        smoothness={2}
                        position={[x, 1.38, 0]}
                    >
                        <meshStandardMaterial
                            color="#101827"
                        />
                    </RoundedBox>

                </group>
            ))}

            {/* Central metallic support */}
            <mesh position={[0, 0.5, 0]}>
                <cylinderGeometry
                    args={[0.09, 0.12, 0.7, 12]}
                />

                <meshStandardMaterial
                    color="#94a3b8"
                    metalness={0.7}
                    roughness={0.3}
                />
            </mesh>

            {/* Five-star wheel base */}
            {Array.from({ length: 5 }, (_, i) => (
                <group
                    key={i}
                    rotation={[
                        0,
                        i * Math.PI * 2 / 5,
                        0
                    ]}
                >

                    <mesh position={[0, 0.15, 0.3]}>
                        <boxGeometry
                            args={[0.1, 0.08, 0.6]}
                        />

                        <meshStandardMaterial
                            color="#64748b"
                            metalness={0.6}
                        />
                    </mesh>

                    {/* Wheel */}
                    <mesh
                        position={[0, 0.09, 0.6]}
                        rotation={[0, 0, Math.PI / 2]}
                    >
                        <cylinderGeometry
                            args={[0.09, 0.09, 0.12, 10]}
                        />

                        <meshStandardMaterial
                            color="#111827"
                        />
                    </mesh>

                </group>
            ))}

        </group>
    );
}

export default function ConferenceChairs() {
    return (
        <group position={[5.5, -3.5, -1]}>

            {/* Left-side chairs */}
            {[-3, -1, 1, 3].map((z) => (
                <OfficeChair
                    key={`left-${z}`}
                    position={[-3.1, 0, z]}
                    rotation={[0, -Math.PI / 2, 0]}
                />
            ))}

            {/* Right-side chairs */}
            {[-3, -1, 1, 3].map((z) => (
                <OfficeChair
                    key={`right-${z}`}
                    position={[3.1, 0, z]}
                    rotation={[0, Math.PI / 2, 0]}
                />
            ))}

        </group>
    );
}