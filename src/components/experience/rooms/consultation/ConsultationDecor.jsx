function IndoorPlant({ position }) {
    return (
        <group position={position}>

            {/* Plant pot */}
            <mesh position={[0, 0.4, 0]}>
                <cylinderGeometry
                    args={[0.48, 0.35, 0.8, 16]}
                />

                <meshStandardMaterial
                    color="#94a3b8"
                    roughness={0.6}
                />
            </mesh>

            {/* Plant stem */}
            <mesh position={[0, 1.15, 0]}>
                <cylinderGeometry
                    args={[0.035, 0.06, 1.5, 8]}
                />

                <meshStandardMaterial color="#795548" />
            </mesh>

            {/* Plant leaves */}
            {Array.from({ length: 7 }, (_, i) => {
                const angle = i * Math.PI * 2 / 7;

                return (
                    <mesh
                        key={i}
                        position={[
                            Math.cos(angle) * 0.35,
                            1.5 + (i % 3) * 0.25,
                            Math.sin(angle) * 0.35
                        ]}
                        rotation={[0.4, angle, 0.5]}
                        scale={[0.3, 0.65, 0.12]}
                    >
                        <sphereGeometry args={[1, 8, 6]} />

                        <meshStandardMaterial
                            color="#47834b"
                            roughness={0.7}
                        />
                    </mesh>
                );
            })}

        </group>
    );
}

export default function ConsultationDecor() {
    return (
        <group>

            {/* Architectural ceiling lights */}
            {[-7, 0, 7].map((z) => (
                <mesh
                    key={z}
                    position={[0, 4.25, z]}
                >
                    <boxGeometry
                        args={[19, 0.06, 0.12]}
                    />

                    <meshBasicMaterial
                        color="#e8f0ff"
                        toneMapped={false}
                    />
                </mesh>
            ))}

            {/* Decorative right-wall panels */}
            {Array.from({ length: 9 }, (_, i) => (
                <mesh
                    key={i}
                    position={[
                        11.78,
                        0.5,
                        -4.5 + i * 1.8
                    ]}
                >
                    <boxGeometry
                        args={[0.12, 7, 0.65]}
                    />

                    <meshStandardMaterial
                        color="#475569"
                        roughness={0.6}
                    />
                </mesh>
            ))}

            {/* Conference area carpet */}
            <mesh
                position={[5.5, -3.48, -1]}
                rotation={[-Math.PI / 2, 0, 0]}
            >
                <planeGeometry args={[8.5, 11.5]} />

                <meshStandardMaterial
                    color="#343e50"
                    roughness={1}
                />
            </mesh>

            {/* Indoor plants */}
            <IndoorPlant position={[-10, -3.5, -9]} />

            <IndoorPlant position={[10, -3.5, 9]} />

        </group>
    );
}