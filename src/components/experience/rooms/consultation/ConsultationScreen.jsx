import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox } from "@react-three/drei";
import { requestSteps } from "../../../../data/siteContent.js";

const descriptions = [
    "Understand your business",
    "Identify your challenges",
    "Connect with our team"
];

export default function ConsultationScreen() {
    const indicators = useRef([]);
    const message = useRef(null);
    const progressBar = useRef(null);
    const previousStage = useRef(-1);
    const presentationTime = useRef(0);

    useFrame((_, delta) => {
        presentationTime.current += delta;

        const time = presentationTime.current % 12;
        const activeStage = Math.floor(time / 4);
        const progress = (time % 4) / 4;

        if (progressBar.current) {
            progressBar.current.scale.x =
                Math.max(0.001, progress);
        }

        if (previousStage.current !== activeStage) {
            indicators.current.forEach((material, index) => {
                if (!material) return;

                material.color.set(
                    index === activeStage
                        ? "#67e8f9"
                        : "#475569"
                );
            });

            if (message.current) {
                message.current.text =
                    descriptions[activeStage];

                message.current.sync();
            }

            previousStage.current = activeStage;
        }
    });

    return (
        <group position={[0, 0.5, -11.7]}>

            {/* Screen frame */}
            <RoundedBox
                args={[14, 6, 0.25]}
                radius={0.1}
                smoothness={3}
            >
                <meshStandardMaterial
                    color="#64748b"
                    metalness={0.65}
                    roughness={0.3}
                />
            </RoundedBox>

            {/* Screen background */}
            <mesh position={[0, 0, 0.14]}>
                <planeGeometry args={[13.6, 5.6]} />
                <meshBasicMaterial color="#080f1e" />
            </mesh>

            <Text
                position={[0, 2, 0.16]}
                fontSize={0.65}
                color="#67e8f9"
            >
                XYLO4AI
            </Text>

            <Text
                position={[0, 1.2, 0.16]}
                fontSize={0.3}
                letterSpacing={0.08}
                color="#b8c5d9"
            >
                BUSINESS CONSULTATION
            </Text>

            {/* Original consultation stages */}
            {requestSteps.map((step, index) => (
                <group
                    key={step}
                    position={[-4 + index * 4, 0.15, 0.16]}
                >
                    <mesh>
                        <circleGeometry args={[0.38, 24]} />

                        <meshBasicMaterial
                            ref={(element) => {
                                indicators.current[index] = element;
                            }}
                            color={
                                index === 0
                                    ? "#67e8f9"
                                    : "#475569"
                            }
                        />
                    </mesh>

                    <Text
                        position={[0, 0, 0.02]}
                        fontSize={0.3}
                        color="#101827"
                    >
                        {index + 1}
                    </Text>

                    <Text
                        position={[0, -0.8, 0.02]}
                        fontSize={0.35}
                        color="#e2e8f0"
                    >
                        {step}
                    </Text>
                </group>
            ))}

            {/* Changing presentation message */}
            <Text
                ref={message}
                position={[0, -1.55, 0.16]}
                fontSize={0.4}
                color="#e8f0ff"
            >
                Understand your business
            </Text>

            {/* Progress bar background */}
            <mesh position={[0, -2.3, 0.16]}>
                <planeGeometry args={[9, 0.06]} />
                <meshBasicMaterial color="#334155" />
            </mesh>

            {/* Animated progress bar */}
            <group position={[-4.5, -2.3, 0.18]}>
                <group ref={progressBar}>
                    <mesh position={[4.5, 0, 0]}>
                        <planeGeometry args={[9, 0.06]} />
                        <meshBasicMaterial color="#67e8f9" />
                    </mesh>
                </group>
            </group>

        </group>
    );
}