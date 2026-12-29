import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox } from "@react-three/drei";
import { MathUtils } from "three";
import { industries } from "../../../../data/siteContent.js";

const industry = industries.find(
    ([name]) => name === "EdTech"
);

export default function EdTechStation() {
    const book = useRef(null);
    const page = useRef(null);
    const assistant = useRef(null);

    const hovered = useRef(false);
    const strength = useRef(0);
    const phase = useRef(0);
    const explanation = useRef(null);
    const conversationTime = useRef(0);

    useFrame(({ clock }, delta) => {
        strength.current = MathUtils.damp(
            strength.current,
            hovered.current ? 1 : 0,
            4,
            delta
        );

        phase.current +=
            delta * (0.8 + strength.current);
        conversationTime.current +=
            delta * (1 + strength.current * 0.5);

        const time = conversationTime.current % 8;

        if (explanation.current) {
            explanation.current.scale.y = MathUtils.damp(
                explanation.current.scale.y,
                time > 2.5 && time < 7.5 ? 1 : 0.001,
                5,
                delta
            );
        }
        if (book.current) {
            book.current.position.y =
                2.2 +
                Math.sin(clock.elapsedTime * 1.5) *
                0.1;
        }

        if (page.current) {
            page.current.rotation.y =
                (1 - Math.cos(phase.current)) *
                Math.PI / 2;
        }

        if (assistant.current) {
            assistant.current.rotation.y +=
                delta * (0.4 + strength.current);

            assistant.current.material.emissiveIntensity =
                1.5 + strength.current * 2;
        }
    });

    return (
        <group
        position={[8, -3.5, 8]}
            rotation={[0, Math.PI * 0.75, 0]}
            onPointerOver={() => {
                hovered.current = true;
            }}
            onPointerOut={() => {
                hovered.current = false;
            }}
        >

            {/* Exhibition platform */}
            <RoundedBox
                args={[5.5, 0.8, 3.5]}
                radius={0.12}
                position={[0, 0.4, 0]}
            >
                <meshStandardMaterial
                    color="#52645e"
                    metalness={0.5}
                    roughness={0.3}
                />
            </RoundedBox>

            {/* Floating open book */}
            <group
                ref={book}
                position={[0, 2.2, 0]}
                rotation={[0.35, 0, 0]}
            >

                {/* Book cover */}
                <mesh position={[0, -0.08, -0.04]}>
                    <boxGeometry args={[3.4, 2.1, 0.15]} />

                    <meshStandardMaterial
                        color="#4338ca"
                        roughness={0.35}
                    />
                </mesh>

                {/* Left and right pages */}
                {[-0.8, 0.8].map((x) => (
                    <group key={x} position={[x, 0, 0]}>

                        <mesh position={[0, 0, 0.06]}>
                            <boxGeometry args={[1.5, 1.9, 0.08]} />

                            <meshStandardMaterial
                                color="#e2e8f0"
                                roughness={0.5}
                            />
                        </mesh>

                        {/* Printed text lines */}
                        {Array.from({ length: 6 }, (_, i) => (
                            <mesh
                                key={i}
                                position={[0, 0.65 - i * 0.24, 0.105]}
                            >
                                <planeGeometry args={[1.1, 0.035]} />

                                <meshBasicMaterial color="#64748b" />
                            </mesh>
                        ))}

                    </group>
                ))}

                {/* Animated page */}
                <group
                    ref={page}
                    position={[0, 0, 0.14]}
                >
                    <mesh position={[0.75, 0, 0]}>
                        <boxGeometry args={[1.5, 1.9, 0.025]} />

                        <meshStandardMaterial
                            color="#c4b5fd"
                            roughness={0.5}
                        />
                    </mesh>
                </group>

            </group>

            {/* Floating AI assistant */}
            <mesh
                ref={assistant}
                position={[0, 3.8, 0]}
            >
                <icosahedronGeometry args={[0.38, 0]} />

                <meshStandardMaterial
                    color="#a78bfa"
                    emissive="#818cf8"
                    emissiveIntensity={1.5}
                    toneMapped={false}
                />
            </mesh>
{/* Student question */}
<group position={[-2.2, 3.5, 1.2]}>
  <mesh>
    <boxGeometry args={[2.2, 0.7, 0.06]} />

    <meshBasicMaterial color="#312e81" />
  </mesh>

  <Text
    position={[0, 0.15, 0.04]}
    fontSize={0.12}
    color="#c4b5fd"
  >
    STUDENT QUESTION
  </Text>

  <Text
    position={[0, -0.1, 0.04]}
    fontSize={0.14}
    maxWidth={2}
    textAlign="center"
    color="#ffffff"
  >
    What is photosynthesis?
  </Text>
</group>

{/* AI explanation */}
<group
  ref={explanation}
  position={[2.2, 3.5, 1.2]}
  scale={[1, 0.001, 1]}
>
  <mesh>
    <boxGeometry args={[2.2, 0.9, 0.06]} />

    <meshBasicMaterial color="#252b50" />
  </mesh>

  <Text
    position={[0, 0.28, 0.04]}
    fontSize={0.12}
    color="#c4b5fd"
  >
    AI EXPLANATION
  </Text>

  <Text
    position={[0, -0.08, 0.04]}
    fontSize={0.13}
    maxWidth={2}
    textAlign="center"
    color="#ffffff"
  >
    Plants use sunlight, water and carbon dioxide
    to make food.
  </Text>
</group>
            {/* Original website content */}
            <Text
                position={[0, 4.9, 0]}
                fontSize={0.42}
                color="#e8f0ff"
            >
                {industry[0]}
            </Text>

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