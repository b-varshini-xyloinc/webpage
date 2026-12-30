import { RoundedBox } from "@react-three/drei";

function Sofa({ position, rotation }) {
    return (
        <group position={position} rotation={rotation}>

            {/* Sofa base */}
            <RoundedBox
                args={[5.2, 0.45, 1.9]}
                radius={0.15}
                smoothness={3}
                position={[0, 0.45, 0]}
            >
                <meshStandardMaterial color="#64748b" />
            </RoundedBox>

            {/* Seat cushions */}
            {[-1.55, 0, 1.55].map((x) => (
                <RoundedBox
                    key={x}
                    args={[1.48, 0.35, 1.5]}
                    radius={0.12}
                    smoothness={3}
                    position={[x, 0.82, 0]}
                >
                    <meshStandardMaterial
                        color="#e2ddd3"
                        roughness={0.8}
                    />
                </RoundedBox>
            ))}

            {/* Backrest */}
            <RoundedBox
                args={[5.2, 1.1, 0.4]}
                radius={0.15}
                smoothness={3}
                position={[0, 1.35, -0.75]}
            >
                <meshStandardMaterial
                    color="#e2ddd3"
                    roughness={0.8}
                />
            </RoundedBox>

            {/* Armrests */}
            {[-2.4, 2.4].map((x) => (
                <RoundedBox
                    key={x}
                    args={[0.4, 0.8, 1.9]}
                    radius={0.12}
                    smoothness={3}
                    position={[x, 1, 0]}
                >
                    <meshStandardMaterial color="#d6d3d1" />
                </RoundedBox>
            ))}

            {/* Decorative cushions */}
            {[-1.6, 1.6].map((x) => (
                <RoundedBox
                    key={x}
                    args={[0.65, 0.65, 0.25]}
                    radius={0.1}
                    smoothness={3}
                    position={[x, 1.35, -0.4]}
                    rotation={[0.15, 0, x * 0.1]}
                >
                    <meshStandardMaterial color="#164e63" />
                </RoundedBox>
            ))}

        </group>
    );
}

function LoungePlant({ position }) {
    return (
        <group position={position}>

            <mesh position={[0, 0.4, 0]}>
                <cylinderGeometry
                    args={[0.45, 0.35, 0.8, 12]}
                />
                <meshStandardMaterial color="#94a3b8" />
            </mesh>

            <mesh position={[0, 1.1, 0]}>
                <cylinderGeometry
                    args={[0.04, 0.06, 1.4, 8]}
                />
                <meshStandardMaterial color="#795548" />
            </mesh>

            {Array.from({ length: 6 }, (_, i) => {
                const angle = i * Math.PI / 3;

                return (
                    <mesh
                        key={i}
                        position={[
                            Math.cos(angle) * 0.35,
                            1.5 + (i % 2) * 0.3,
                            Math.sin(angle) * 0.35
                        ]}
                        rotation={[0.4, angle, 0.5]}
                        scale={[0.3, 0.65, 0.12]}
                    >
                        <sphereGeometry args={[1, 8, 6]} />
                        <meshStandardMaterial color="#47834b" />
                    </mesh>
                );
            })}

        </group>
    );
}

export default function LoungeFurniture() {
    return (
        <group position={[0, -3.5, -7]}>

            {/* Lounge carpet */}
            <mesh
                position={[0, 0.02, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
            >
                <planeGeometry args={[12, 7]} />
                <meshStandardMaterial
                    color="#343e50"
                    roughness={1}
                />
            </mesh>

            {/* Sofas facing the coffee table */}
            <Sofa
                position={[-4, 0, 0]}
                rotation={[0, Math.PI / 2, 0]}
            />

            <Sofa
                position={[4, 0, 0]}
                rotation={[0, -Math.PI / 2, 0]}
            />

            {/* Coffee table */}
            <RoundedBox
                args={[2.8, 0.15, 3.5]}
                radius={0.07}
                smoothness={3}
                position={[0, 0.8, 0]}
            >
                <meshStandardMaterial
                    color="#29364d"
                    metalness={0.3}
                    roughness={0.4}
                />
            </RoundedBox>

            {/* Coffee table support */}
            <mesh position={[0, 0.36, 0]}>
                <boxGeometry args={[1.2, 0.72, 1.8]} />
                <meshStandardMaterial color="#64748b" />
            </mesh>

            {/* Indoor plants */}
            <LoungePlant position={[-7, 0, -3]} />
            <LoungePlant position={[7, 0, -3]} />

        </group>
    );
}