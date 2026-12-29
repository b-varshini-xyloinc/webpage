import { RoundedBox } from "@react-three/drei";

export default function ReceptionCoffeeTable() {
    return (
        <group position={[-7.5, -3.5, -1]}>


            <mesh
                position={[0, 1.05, 0]}
                scale={[0.85, 1, 1.5]}
            >
                <cylinderGeometry args={[1, 1, 0.12, 64]} />

                <meshPhysicalMaterial
                    color="#63758c"
                    metalness={0.2}
                    roughness={0.12}
                    transparent
                    opacity={0.65}
                    clearcoat={1}
                    envMapIntensity={1.2}
                />
            </mesh>

            {[-0.55, 0.55].map((z) => (
                <RoundedBox
                    key={z}
                    args={[0.12, 1, 0.12]}
                    radius={0.04}
                    smoothness={3}
                    position={[0, 0.5, z]}
                >
                    <meshStandardMaterial
                        color="#52647e"
                        metalness={0.85}
                        roughness={0.25}
                    />
                </RoundedBox>
            ))}

            <mesh position={[0, 0.08, 0]}>
                <cylinderGeometry args={[0.7, 0.7, 0.16, 48]} />

                <meshStandardMaterial
                    color="#202b40"
                    metalness={0.75}
                    roughness={0.3}
                />
            </mesh>

        </group>
    );
}