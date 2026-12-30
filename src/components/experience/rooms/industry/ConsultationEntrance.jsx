import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";

export default function ConsultationEntrance() {
    const leftDoor = useRef(null);
    const rightDoor = useRef(null);

    useFrame(({ camera }, delta) => {
        if (!leftDoor.current || !rightDoor.current) return;

        const shouldOpen =
            Math.abs(camera.position.x + 36) < 3.5 &&
            Math.abs(camera.position.z + 96.5) < 10;

        leftDoor.current.position.x = MathUtils.damp(
            leftDoor.current.position.x,
            shouldOpen ? -3.75 : -1.25,
            4,
            delta
        );

        rightDoor.current.position.x = MathUtils.damp(
            rightDoor.current.position.x,
            shouldOpen ? 3.75 : 1.25,
            4,
            delta
        );
    });

    return (
        <group position={[-14.5, -3.5, -13]}>

            {/* Entrance pillars */}
            {[-2.4, 2.4].map((x) => (
                <mesh key={x} position={[x, 3, 0]}>
                    <boxGeometry args={[0.2, 6, 0.6]} />

                    <meshStandardMaterial
                        color="#94a3b8"
                        metalness={0.65}
                        roughness={0.35}
                    />
                </mesh>
            ))}

            {/* Upper entrance frame */}
            <mesh position={[0, 5.9, 0]}>
                <boxGeometry args={[5, 0.2, 0.6]} />

                <meshStandardMaterial
                    color="#b8a58a"
                    metalness={0.65}
                    roughness={0.35}
                />
            </mesh>

            {/* Sliding wooden doors */}
            {[-1, 1].map((side) => (
                <group
                    key={side}
                    ref={side === -1 ? leftDoor : rightDoor}
                    position={[side * 1.25, 2.9, 0.28]}
                >

                    {/* Door body */}
                    <mesh>
                        <boxGeometry args={[2.48, 5.8, 0.16]} />

                        <meshStandardMaterial
                            color="#344155"
                            metalness={0.65}
                            roughness={0.25}
                        />
                    </mesh>

                    {/* Decorative vertical strips */}
                    {[-0.8, -0.4, 0, 0.4, 0.8].map((x) => (
                        <mesh
                            key={x}
                            position={[x, 0, 0.09]}
                        >
                            <boxGeometry args={[0.025, 5.6, 0.02]} />

                            <meshStandardMaterial
                                color="#64748b"
                                roughness={0.5}
                            />
                        </mesh>
                    ))}

                    {/* Metallic handle */}
                    <mesh position={[-side * 0.85, 0, 0.16]}>
                        <boxGeometry args={[0.08, 1.1, 0.12]} />

                        <meshStandardMaterial
                            color="#d4b98c"
                            metalness={0.8}
                            roughness={0.25}
                        />
                    </mesh>

                </group>
            ))}

            {/* Warm entrance lighting */}
            <mesh position={[0, 6.1, 0.2]}>
                <boxGeometry args={[4.8, 0.045, 0.08]} />

                <meshStandardMaterial
                    color="#67e8f9"
                    emissive="#38bdf8"
                    emissiveIntensity={4}
                    toneMapped={false}
                />
            </mesh>

            <Text
                position={[0, 6.65, 0.2]}
                fontSize={0.3}
                letterSpacing={0.06}
                color="#f5e6cc"
            >
                CONSULTATION ROOM
            </Text>

        </group>
    );
}