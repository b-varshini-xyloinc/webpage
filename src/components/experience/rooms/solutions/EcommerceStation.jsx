import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import { MathUtils } from "three";
import { useSolutions } from "../../../../providers/SolutionsProvider.jsx";

export default function EcommerceStation() {
    const { solutions } = useSolutions();

    const solution = solutions.find(
        (item) => item.id === "sol_004"
    );

    const products = useRef([]);
    const hovered = useRef(false);
    const speed = useRef(0.35);
    const scanner = useRef(null);
    const scanTime = useRef(0);

    useFrame(({ clock }, delta) => {
        speed.current = MathUtils.damp(
            speed.current,
            hovered.current ? 1.2 : 0.35,
            3,
            delta
        );
        scanTime.current +=
            delta * speed.current * 3;

        if (scanner.current) {
            scanner.current.position.y =
                2.3 + Math.sin(scanTime.current) * 0.75;

            scanner.current.material.emissiveIntensity =
                MathUtils.damp(
                    scanner.current.material.emissiveIntensity,
                    hovered.current ? 6 : 4,
                    4,
                    delta
                );
        }
        products.current.forEach((product, index) => {
            if (!product) return;

            product.rotation.y +=
                delta * speed.current;

            product.position.y =
                2.3 +
                Math.sin(clock.elapsedTime * 1.5 + index) *
                0.12;
        });
    });

    if (!solution) return null;

    return (
        <group
            position={[8, -3.5, 6]}
            onPointerOver={() => {
                hovered.current = true;
            }}
            onPointerOut={() => {
                hovered.current = false;
            }}
        >

            {/* Exhibition platform */}
            <RoundedBox
                args={[5.8, 1, 3]}
                radius={0.15}
                position={[0, 0.5, 0]}
            >
                <meshStandardMaterial
                    color="#52647e"
                    metalness={0.6}
                    roughness={0.3}
                />
            </RoundedBox>

            {/* Shopping bag */}
            <group
                ref={(element) => {
                    products.current[0] = element;
                }}
                position={[-1.8, 2.3, 0]}
            >
                <RoundedBox
                    args={[1.1, 1.3, 0.65]}
                    radius={0.08}
                >
                    <meshStandardMaterial
                        color="#38bdf8"
                        metalness={0.3}
                        roughness={0.35}
                    />
                </RoundedBox>

                <mesh position={[0, 0.65, 0]}>
                    <torusGeometry
                        args={[0.32, 0.055, 8, 32, Math.PI]}
                    />

                    <meshStandardMaterial color="#a5f3fc" />
                </mesh>
            </group>

            {/* Product package */}
            <group
                ref={(element) => {
                    products.current[1] = element;
                }}
                position={[0, 2.3, 0]}
            >
                <RoundedBox
                    args={[1.1, 1.1, 1.1]}
                    radius={0.05}
                >
                    <meshStandardMaterial
                        color="#818cf8"
                        metalness={0.25}
                        roughness={0.4}
                    />
                </RoundedBox>

                <mesh position={[0, 0, 0.555]}>
                    <planeGeometry args={[0.2, 1.05]} />
                    <meshBasicMaterial color="#e0e7ff" />
                </mesh>

                <mesh
                    position={[0, 0.555, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                >
                    <planeGeometry args={[0.2, 1.05]} />
                    <meshBasicMaterial color="#e0e7ff" />
                </mesh>
            </group>

            {/* Product bottle */}
            <group
                ref={(element) => {
                    products.current[2] = element;
                }}
                position={[1.8, 2.3, 0]}
            >
                <mesh>
                    <cylinderGeometry
                        args={[0.38, 0.38, 1.2, 24]}
                    />

                    <meshStandardMaterial
                        color="#34d399"
                        metalness={0.3}
                        roughness={0.25}
                    />
                </mesh>

                <mesh position={[0, 0.7, 0]}>
                    <cylinderGeometry
                        args={[0.22, 0.22, 0.2, 24]}
                    />

                    <meshStandardMaterial color="#a7f3d0" />
                </mesh>
            </group>
            {/* Automatic AI scanning ring */}
            <mesh
                ref={scanner}
                position={[0, 2.3, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                scale={[1, 0.38, 1]}
                raycast={() => null}
            >
                <torusGeometry args={[2.7, 0.045, 8, 64]} />

               <meshStandardMaterial
  color="#67e8f9"
  emissive="#00d9ff"
  emissiveIntensity={4}
  transparent
  opacity={1}
  toneMapped={false}
/> 
            </mesh>
            {/* Original solution name */}
            <Text
                position={[0, 4.9, 0]}
                fontSize={0.38}
                maxWidth={5.5}
                textAlign="center"
                color="#e8f0ff"
            >
                {solution.name}
            </Text>

            {/* Original solution description */}
            <Text
                position={[0, 4.3, 0]}
                fontSize={0.22}
                maxWidth={5.5}
                textAlign="center"
                color="#b8c5d9"
            >
                {solution.description}
            </Text>

        </group>
    );
}