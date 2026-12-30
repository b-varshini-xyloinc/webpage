import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";

export default function ContactBrandWall() {
    const logo = useRef(null);
    const lighting = useRef(null);
    const brightness = useRef(0);

    useFrame(({ camera }, delta) => {

        const approaching =
            camera.position.x > -10 &&
            Math.abs(camera.position.z + 117) < 10;

        brightness.current = MathUtils.damp(
            brightness.current,
            approaching ? 1 : 0,
            2,
            delta
        );

        if (logo.current) {
            logo.current.emissiveIntensity =
                0.2 + brightness.current * 2;
        }

        if (lighting.current) {
            lighting.current.emissiveIntensity =
                0.3 + brightness.current * 2.5;
        }
    });

    return (
        <group
            position={[14.7, 0.5, 0]}
            rotation={[0, -Math.PI / 2, 0]}
        >

            {/* Architectural background */}
            <mesh>
                <boxGeometry args={[20, 7, 0.2]} />

                <meshStandardMaterial
                    color="#182235"
                    roughness={0.5}
                />
            </mesh>

            {/* Decorative metallic panels */}
            {[-9, -8, -7, 7, 8, 9].map((x) => (
                <mesh
                    key={x}
                    position={[x, 0, 0.15]}
                >
                    <boxGeometry args={[0.3, 6.8, 0.1]} />

                    <meshStandardMaterial
                        color="#475569"
                        metalness={0.6}
                        roughness={0.35}
                    />
                </mesh>
            ))}

            {/* Company name */}
            <Text
                position={[-1.65, 0.65, 0.2]}
                fontSize={1.8}
                color="#e8f0ff"
            >
                XYLO
            </Text>

            <Text
                position={[2.65, 0.65, 0.2]}
                fontSize={1.8}
            >
                4AI

                <meshStandardMaterial
                    ref={logo}
                    color="#67e8f9"
                    emissive="#38bdf8"
                    emissiveIntensity={0.2}
                    toneMapped={false}
                />
            </Text>

            {/* Company tagline */}
            <Text
                position={[0, -0.95, 0.2]}
                fontSize={0.45}
                letterSpacing={0.08}
                color="#b8c5d9"
            >
                FOUNDER'S AI SOLUTIONS
            </Text>

            {/* Illuminated architectural strip */}
            <mesh position={[0, -1.8, 0.2]}>
                <boxGeometry args={[11, 0.045, 0.06]} />

                <meshStandardMaterial
                    ref={lighting}
                    color="#67e8f9"
                    emissive="#38bdf8"
                    emissiveIntensity={0.3}
                    toneMapped={false}
                />
            </mesh>

        </group>
    );
}