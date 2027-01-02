import ContactTerminal from "./ContactTerminal.jsx";
import { SectionLayout, Copy, useStackedLayout } from "./SectionLayout.jsx";
import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text, Line } from "@react-three/drei";


function CommunicationProcessor() {
    const core = useRef(null);
    const signals = useRef([]);

    useFrame(({ clock }, delta) => {
        if (core.current) {
            core.current.rotation.y += delta * 0.25;
        }

        signals.current.forEach((signal, index) => {
            if (!signal) return;

            const progress =
                (clock.elapsedTime * 0.5 + index / 8) % 1;

            signal.position.z = 5 - progress * 10;
        });
    });

    return (
        <group>
            {/* Metallic foundation */}

            <RoundedBox
                args={[12, 0.5, 12]}
                position={[0, -4, 0]}
                radius={0.15}
            >
                <meshStandardMaterial
                    color="#263746"
                    metalness={0.85}
                    roughness={0.3}
                />
            </RoundedBox>

            {/* Central communication processor */}

            <group ref={core} position={[0, -2, 0]}>

                <RoundedBox
                    args={[3, 3, 3]}
                    radius={0.2}
                >
                    <meshStandardMaterial
                        color="#64748b"
                        metalness={0.9}
                        roughness={0.25}
                    />
                </RoundedBox>

                <RoundedBox
                    args={[2.4, 2.4, 0.1]}
                    position={[0, 0, 1.55]}
                    radius={0.1}
                >
                    <meshStandardMaterial
                        color="#081827"
                        emissive="#0891b2"
                        emissiveIntensity={0.5}
                    />
                </RoundedBox>

                <Text
                    position={[0, 0.3, 1.65]}
                    fontSize={0.7}
                    color="#67e8f9"
                >
                    AI
                </Text>

                <Text
                    position={[0, -0.5, 1.65]}
                    fontSize={0.2}
                    color="#ffffff"
                >
                    XYLO4AI
                </Text>

            </group>

            {/* Electronic communication pathways */}

            {Array.from({ length: 8 }, (_, index) => {
                const x = -4.2 + index * 1.2;

                return (
                    <group key={index}>

                        <Line
                            points={[
                                [x, -3.7, 5],
                                [x, -3.7, -5]
                            ]}
                            color="#0891b2"
                            lineWidth={2}
                        />

                        <mesh
                            ref={element => {
                                signals.current[index] = element;
                            }}
                            position={[x, -3.6, 0]}
                        >
                            <boxGeometry
                                args={[0.12, 0.12, 0.8]}
                            />

                            <meshBasicMaterial
                                color="#67e8f9"
                                toneMapped={false}
                            />
                        </mesh>

                    </group>
                );
            })}

            <pointLight
                position={[0, 2, 3]}
                color="#67e8f9"
                intensity={2.5}
                distance={15}
            />

        </group>
    );
}

export default function ContactUniverse({ contactProps }) {
    const stacked = useStackedLayout();
    const [visible, setVisible] = useState(false);

    useFrame(({ camera }) => {
        const z = camera.userData.pathZ ?? camera.position.z;
        const active = z < -345 && z > -375;
        if (active !== visible) setVisible(active);
    });

    if (!visible) return null;

    return (
        <SectionLayout id="contact">
            <Copy y={stacked ? 15 : 11.9} size={0.78} color="#81b5c8">CONTACT US</Copy>
            <Copy y={stacked ? 13.25 : 10.3} size={1.85}>Let's Talk</Copy>
            <group position={stacked ? [0, 2, 0] : [10, 0, 0]} scale={stacked ? 0.92 : 1}>
                <ContactTerminal {...contactProps} stacked={stacked} />
            </group>
            {!stacked && (
                <group position={[-11, -1.3, 0]}>
                    <Copy y={8.3} size={1.26} width={19}>
                        Have a question or want to explore how AI can scale your business?
                    </Copy>
                    <Copy y={2.3} width={18} color="#b8c5d1">
                        Reach out to us directly. We'd love to talk.
                    </Copy>
                    <Copy y={0.1} size={0.94} color="#81b5c8">xylo4ai@xyloinc.com</Copy>
                    <Copy y={-1.7}>+91 97311 75646</Copy>
                    <Copy y={-3.25}>+1 (223) 312-1415</Copy>
                    <Copy y={-5.2} size={0.72} color="#b8c5d1">We usually respond within 24 hours.</Copy>
                    <group position={[0, -7.5, 0]} scale={0.65}>
                        <CommunicationProcessor />
                    </group>
                </group>
            )}
        </SectionLayout>
    );
}
