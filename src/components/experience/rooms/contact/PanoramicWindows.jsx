export default function PanoramicWindows() {
    return (
        <group position={[0, -3.5, -12.9]}>

            {/* Vertical window frames */}
            {[-14.8, -10, -5, 0, 5, 10, 14.8].map((x) => (
                <mesh
                    key={x}
                    position={[x, 4, 0]}
                >
                    <boxGeometry args={[0.16, 8, 0.3]} />

                    <meshStandardMaterial
                        color="#475569"
                        metalness={0.65}
                        roughness={0.35}
                    />
                </mesh>
            ))}

            {/* Upper and lower window frames */}
            {[0.15, 7.85].map((y) => (
                <mesh
                    key={y}
                    position={[0, y, 0]}
                >
                    <boxGeometry args={[30, 0.3, 0.4]} />

                    <meshStandardMaterial
                        color="#64748b"
                        metalness={0.6}
                        roughness={0.35}
                    />
                </mesh>
            ))}

            {/* Lower architectural border */}
            <mesh position={[0, 0.45, 0.12]}>
                <boxGeometry args={[30, 0.6, 0.4]} />

                <meshStandardMaterial
                    color="#29364d"
                    roughness={0.45}
                />
            </mesh>

            {/* Subtle upper lighting strip */}
            <mesh position={[0, 7.55, 0.23]}>
                <boxGeometry args={[29.5, 0.045, 0.06]} />

                <meshStandardMaterial
                    color="#a5f3fc"
                    emissive="#38bdf8"
                    emissiveIntensity={1.5}
                    toneMapped={false}
                />
            </mesh>

        </group>
    );
}