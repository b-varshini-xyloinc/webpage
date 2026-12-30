import { RoundedBox } from "@react-three/drei";

export default function ConferenceTable() {
    return (
        <group position={[5.5, -3.5, -1]}>

            {/* Premium table surface */}
            <RoundedBox
                args={[4.5, 0.22, 9]}
                radius={0.1}
                smoothness={4}
                position={[0, 1.65, 0]}
            >
                <meshStandardMaterial
                    color="#29364d"
                    metalness={0.35}
                    roughness={0.3}
                />
            </RoundedBox>

            {/* Metallic table supports */}
            {[-2.8, 2.8].map((z) => (
                <group key={z} position={[0, 0, z]}>

                    <RoundedBox
                        args={[1.5, 1.54, 0.65]}
                        radius={0.08}
                        smoothness={3}
                        position={[0, 0.77, 0]}
                    >
                        <meshStandardMaterial
                            color="#64748b"
                            metalness={0.65}
                            roughness={0.35}
                        />
                    </RoundedBox>

                    {/* Support base */}
                    <mesh position={[0, 0.08, 0]}>
                        <boxGeometry
                            args={[2, 0.16, 1.2]}
                        />

                        <meshStandardMaterial
                            color="#334155"
                        />
                    </mesh>

                </group>
            ))}

            {/* Integrated central technology panel */}
            <RoundedBox
                args={[0.8, 0.04, 6.5]}
                radius={0.015}
                smoothness={3}
                position={[0, 1.78, 0]}
            >
                <meshStandardMaterial
                    color="#101827"
                    metalness={0.3}
                    roughness={0.4}
                />
            </RoundedBox>

            {/* Integrated charging terminals */}
            {[-2.4, 0, 2.4].map((z) => (
                <mesh
                    key={z}
                    position={[0, 1.81, z]}
                >
                    <boxGeometry
                        args={[0.45, 0.015, 0.65]}
                    />

                    <meshStandardMaterial
                        color="#475569"
                        metalness={0.5}
                        roughness={0.4}
                    />
                </mesh>
            ))}

        </group>
    );
}