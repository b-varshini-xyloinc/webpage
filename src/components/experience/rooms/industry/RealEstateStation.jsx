import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";
import { industries } from "../../../../data/siteContent.js";

const industry = industries.find(
    ([name]) => name === "Real Estate"
);

const buildings = [
    { x: -1.6, height: 1.8 },
    { x: 0, height: 2.8 },
    { x: 1.6, height: 2.2 }
];

export default function RealEstateStation() {
    const hovered = useRef(false);
    const windows = useRef([]);
    const strength = useRef(0);
    const scanner = useRef(null);
    const booking = useRef(null);
    const scanTime = useRef(0);

    useFrame(({ clock }, delta) => {
        strength.current = MathUtils.damp(
            strength.current,
            hovered.current ? 1 : 0,
            4,
            delta
        );
        scanTime.current +=
            delta * (1 + strength.current);

        const time = scanTime.current;

        if (scanner.current) {
            scanner.current.position.y =
                2.2 + Math.sin(time * 1.5) * 1.2;

            scanner.current.material.emissiveIntensity =
                3 + strength.current * 2;
        }

        if (booking.current) {
            const progress = time % 8;

            booking.current.scale.y = MathUtils.damp(
                booking.current.scale.y,
                progress > 4 && progress < 7.5
                    ? 1
                    : 0.001,
                5,
                delta
            );
        }
        windows.current.forEach((material, index) => {
            if (!material) return;

            material.emissiveIntensity =
                1.2 +
                Math.sin(
                    clock.elapsedTime * 2 + index * 0.3
                ) * 0.4 +
                strength.current * 2;
        });
    });

    return (
        <group
            position={[8, -3.5, -8]}
            rotation={[0, Math.PI / 4, 0]}
            onPointerOver={() => {
                hovered.current = true;
            }}
            onPointerOut={() => {
                hovered.current = false;
            }}
        >

            {/* Exhibition platform */}
            <mesh position={[0, 0.4, 0]}>
                <boxGeometry args={[5.5, 0.8, 3.5]} />

                <meshStandardMaterial
                    color="#52645e"
                    metalness={0.5}
                    roughness={0.3}
                />
            </mesh>

            {/* Miniature buildings */}
            {buildings.map((building, index) => (
                <group
                    key={index}
                    position={[building.x, 0.8, 0]}
                >

                    {/* Building structure */}
                    <mesh
                        position={[0, building.height / 2, 0]}
                    >
                        <boxGeometry
                            args={[1.2, building.height, 1.2]}
                        />

                        <meshStandardMaterial
                            color="#b8c5d9"
                            metalness={0.4}
                            roughness={0.35}
                        />
                    </mesh>

                    {/* Illuminated windows */}
                    {Array.from(
                        { length: Math.floor(building.height / 0.4) },
                        (_, floor) => (
                            <mesh
                                key={floor}
                                position={[
                                    0,
                                    0.25 + floor * 0.4,
                                    0.605
                                ]}
                            >
                                <planeGeometry args={[0.85, 0.16]} />

                                <meshStandardMaterial
                                    ref={(element) => {
                                        windows.current[
                                            index * 10 + floor
                                        ] = element;
                                    }}
                                    color="#67e8f9"
                                    emissive="#38bdf8"
                                    emissiveIntensity={1.2}
                                    toneMapped={false}
                                />
                            </mesh>
                        )
                    )}

                </group>
            ))}
            {/* Property scanning ring */}
            <mesh
                ref={scanner}
                position={[0, 2.2, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                scale={[1, 0.38, 1]}
                raycast={() => null}
            >
                <torusGeometry args={[2.65, 0.045, 8, 64]} />

                <meshStandardMaterial
                    color="#a7f3d0"
                    emissive="#34d399"
                    emissiveIntensity={3}
                    toneMapped={false}
                />
            </mesh>
            {/* Simulated site visit confirmation */}
            <group
                ref={booking}
                position={[1.5, 3.6, 1.2]}
                scale={[1, 0.001, 1]}
            >
                <mesh>
                    <boxGeometry args={[2.4, 0.65, 0.08]} />

                    <meshStandardMaterial
                        color="#064e3b"
                        emissive="#065f46"
                        emissiveIntensity={0.8}
                    />
                </mesh>

                <Text
                    position={[0, 0.13, 0.05]}
                    fontSize={0.13}
                    color="#a7f3d0"
                >
                    SITE VISIT DEMO
                </Text>

                <Text
                    position={[0, -0.1, 0.05]}
                    fontSize={0.17}
                    color="#ffffff"
                >
                    Booking confirmed
                </Text>
            </group>
            {/* Original website title */}
            <Text
                position={[0, 4.9, 0]}
                fontSize={0.42}
                color="#e8f0ff"
            >
                {industry[0]}
            </Text>

            {/* Original website description */}
            <Text
                position={[0, 4.35, 0]}
                fontSize={0.22}
                maxWidth={5.2}
                textAlign="center"
                color="#a7f3d0"
            >
                {industry[1]}
            </Text>

        </group>
    );
}