import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import { MathUtils } from "three";
import { useSolutions } from "../../../../providers/SolutionsProvider.jsx";

export default function WebsiteChatStation() {
    const { solutions } = useSolutions();

    const solution = solutions.find(
        (item) => item.id === "sol_003"
    );

    const display = useRef(null);
    const hovered = useRef(false);
    const question = useRef(null);
    const answer = useRef(null);
    const lead = useRef(null);

    const conversationTime = useRef(0);
    const speed = useRef(1);
    useFrame(({ clock }, delta) => {
        if (!display.current) return;
        speed.current = MathUtils.damp(
            speed.current,
            hovered.current ? 1.5 : 1,
            3,
            delta
        );

        conversationTime.current +=
            delta * speed.current;

        const time = conversationTime.current % 9;

        const messages = [
            { ref: question, start: 1.5 },
            { ref: answer, start: 3.5 },
            { ref: lead, start: 5.5 }
        ];

        messages.forEach(({ ref, start }) => {
            if (!ref.current) return;

            ref.current.scale.y = MathUtils.damp(
                ref.current.scale.y,
                time >= start && time < 8.5 ? 1 : 0.001,
                6,
                delta
            );
        });

        display.current.position.y =
            2.6 + Math.sin(clock.elapsedTime * 1.5) * 0.08;

        display.current.rotation.y = MathUtils.damp(
            display.current.rotation.y,
            hovered.current ? 0.12 : 0,
            4,
            delta
        );
    });

    if (!solution) return null;

    return (
        <group
            position={[-8, -3.5, 6]}
            onPointerOver={() => {
                hovered.current = true;
            }}
            onPointerOut={() => {
                hovered.current = false;
            }}
        >

            {/* Exhibition platform */}
            <RoundedBox
                args={[5.5, 1, 3]}
                radius={0.15}
                position={[0, 0.5, 0]}
            >
                <meshStandardMaterial
                    color="#52647e"
                    metalness={0.6}
                    roughness={0.3}
                />
            </RoundedBox>

            {/* Floating website */}
            <group ref={display} position={[0, 2.6, 0]}>

                {/* Website frame */}
                <RoundedBox
                    args={[4.8, 2.8, 0.15]}
                    radius={0.08}
                >
                    <meshStandardMaterial
                        color="#e2e8f0"
                        roughness={0.4}
                    />
                </RoundedBox>

                {/* Browser header */}
                <mesh position={[0, 1.15, 0.09]}>
                    <planeGeometry args={[4.6, 0.3]} />

                    <meshBasicMaterial color="#24364c" />
                </mesh>

                {/* Browser control dots */}
                {["#fb7185", "#fbbf24", "#34d399"].map(
                    (color, index) => (
                        <mesh
                            key={color}
                            position={[
                                -2.1 + index * 0.18,
                                1.15,
                                0.1
                            ]}
                        >
                            <circleGeometry args={[0.055, 16]} />

                            <meshBasicMaterial color={color} />
                        </mesh>
                    )
                )}

                <Text
                    position={[-1.15, 0.55, 0.1]}
                    fontSize={0.24}
                    maxWidth={2}
                    color="#17253b"
                >
                    Discover our services.
                </Text>

                {/* Website content placeholders */}
                {[0, 1, 2].map((index) => (
                    <mesh
                        key={index}
                        position={[
                            -1.15,
                            0.05 - index * 0.18,
                            0.1
                        ]}
                    >
                        <planeGeometry
                            args={[1.8 - index * 0.2, 0.05]}
                        />

                        <meshBasicMaterial color="#94a3b8" />
                    </mesh>
                ))}

                {/* AI chat window */}
                <RoundedBox
                    args={[2, 1.85, 0.12]}
                    radius={0.08}
                    position={[1.15, -0.25, 0.16]}
                >
                    <meshStandardMaterial
                        color="#101827"
                        roughness={0.35}
                    />
                </RoundedBox>

                <Text
                    position={[1.15, 0.43, 0.23]}
                    fontSize={0.18}
                    color="#67e8f9"
                >
                    AI Assistant
                </Text>

                <Text
                    position={[1.15, 0, 0.23]}
                    fontSize={0.15}
                    maxWidth={1.7}
                    textAlign="center"
                    color="#ffffff"
                >
                    Welcome! How can I help?
                </Text>
                {/* Visitor question */}
                <group
                    ref={question}
                    position={[1.15, -0.3, 0.24]}
                    scale={[1, 0.001, 1]}
                >
                    <mesh>
                        <planeGeometry args={[1.7, 0.26]} />
                        <meshBasicMaterial color="#164e75" />
                    </mesh>

                    <Text
                        position={[0, 0, 0.01]}
                        fontSize={0.12}
                        color="#ffffff"
                    >
                        Can I book a demo?
                    </Text>
                </group>

                {/* AI response */}
                <group
                    ref={answer}
                    position={[1.15, -0.62, 0.24]}
                    scale={[1, 0.001, 1]}
                >
                    <mesh>
                        <planeGeometry args={[1.7, 0.3]} />
                        <meshBasicMaterial color="#29364d" />
                    </mesh>

                    <Text
                        position={[0, 0, 0.01]}
                        fontSize={0.11}
                        maxWidth={1.55}
                        textAlign="center"
                        color="#ffffff"
                    >
                        Of course! Let me assist you.
                    </Text>
                </group>

                {/* Lead identification */}
                <group
                    ref={lead}
                    position={[1.15, -0.96, 0.24]}
                    scale={[1, 0.001, 1]}
                >
                    <mesh>
                        <planeGeometry args={[1.7, 0.23]} />
                        <meshBasicMaterial color="#065f46" />
                    </mesh>

                    <Text
                        position={[0, 0, 0.01]}
                        fontSize={0.1}
                        color="#a7f3d0"
                    >
                        Demo interest identified
                    </Text>
                </group>

            </group>

            {/* Original solution content */}
            <Text
                position={[0, 4.9, 0]}
                fontSize={0.38}
                color="#e8f0ff"
                maxWidth={5.5}
                textAlign="center"
            >
                {solution.name}
            </Text>

            <Text
                position={[0, 4.35, 0]}
                fontSize={0.22}
                color="#b8c5d9"
                maxWidth={5.5}
                textAlign="center"
            >
                {solution.description}
            </Text>

        </group>
    );
}