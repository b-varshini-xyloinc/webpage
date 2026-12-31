import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox, Line } from "@react-three/drei";
import { MathUtils } from "three";

import { benefits } from "../../../../data/siteContent.js";
import AnalyticsVisual from "../analytics/AnalyticsVisual.jsx";

function MechanicalGear({ position, direction = 1 }) {
    const gear = useRef(null);

    useFrame((_, delta) => {
        if (gear.current) {
            gear.current.rotation.z += delta * direction * 0.5;
        }
    });

    return (
        <group ref={gear} position={position}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.65, 0.65, 0.25, 32]} />
                <meshStandardMaterial
                    color="#a8b4c0"
                    metalness={0.95}
                    roughness={0.28}
                />
            </mesh>

            {Array.from({ length: 12 }, (_, i) => {
                const angle = i * Math.PI / 6;

                return (
                    <mesh
                        key={i}
                        position={[
                            Math.cos(angle) * 0.68,
                            Math.sin(angle) * 0.68,
                            0
                        ]}
                        rotation={[0, 0, angle]}
                    >
                        <boxGeometry args={[0.25, 0.22, 0.25]} />
                        <meshStandardMaterial
                            color="#8996a5"
                            metalness={0.9}
                            roughness={0.3}
                        />
                    </mesh>
                );
            })}

            <mesh position={[0, 0, 0.15]}>
                <circleGeometry args={[0.25, 32]} />
                <meshBasicMaterial color="#67e8f9" />
            </mesh>
        </group>
    );
}

function AutomationVisual() {
    return (
        <group>
            <MechanicalGear position={[-0.7, 0.8, 0]} />

            <MechanicalGear
                position={[0.7, 0.8, 0]}
                direction={-1}
            />
        </group>
    );
}

function GrowthVisual({ active }) {
    const modules = useRef([]);

    useFrame(({ clock }, delta) => {
        modules.current.forEach((module, i) => {
            if (!module) return;

            module.position.y = MathUtils.damp(
                module.position.y,
                0.3 + i * 0.35 +
                (active ? i * 0.15 : 0),
                4,
                delta
            );

            module.position.z =
                Math.sin(clock.elapsedTime + i) * 0.06;
        });
    });

    return (
        <group>
            {[0, 1, 2, 3].map(i => (
                <group
                    key={i}
                    ref={element => {
                        modules.current[i] = element;
                    }}
                    position={[-1.2 + i * 0.8, 0, 0]}
                >
                    <RoundedBox
                        args={[0.65, 0.5, 0.65]}
                        radius={0.05}
                    >
                        <meshStandardMaterial
                            color="#8294a6"
                            metalness={0.85}
                            roughness={0.28}
                        />
                    </RoundedBox>

                    <mesh position={[0, 0.26, 0]}>
                        <boxGeometry args={[0.45, 0.025, 0.45]} />
                        <meshBasicMaterial color="#2dd4bf" />
                    </mesh>
                </group>
            ))}
        </group>
    );
}

const nodePositions = [
    [-1.2, 0.4, 0],
    [-0.7, 1.3, 0],
    [0, 0.8, 0],
    [0.7, 1.3, 0],
    [1.2, 0.4, 0]
];

function InsightsVisual() {
    const nodes = useRef([]);

    useFrame(({ clock }) => {
        nodes.current.forEach((node, i) => {
            if (!node) return;

            node.emissiveIntensity =
                0.7 + Math.sin(clock.elapsedTime * 3 - i) * 0.5;
        });
    });

    return (
        <group>
            {nodePositions.map((position, i) => (
                <group key={i} position={position}>
                    <mesh>
                        <sphereGeometry args={[0.16, 16, 12]} />
                        <meshStandardMaterial
                            ref={element => {
                                nodes.current[i] = element;
                            }}
                            color="#818cf8"
                            emissive="#6366f1"
                            emissiveIntensity={0.7}
                            metalness={0.5}
                            roughness={0.25}
                        />
                    </mesh>
                </group>
            ))}

            {nodePositions.slice(0, -1).map((position, i) => (
                <Line
                    key={i}
                    points={[position, nodePositions[i + 1]]}
                    color="#67e8f9"
                    lineWidth={1.5}
                />
            ))}
        </group>
    );
}

function BenefitObject({ benefit }) {
    const visual = useRef(null);
    const [active, setActive] = useState(false);

    useFrame((_, delta) => {
        if (!visual.current) return;

        const scale = MathUtils.damp(
            visual.current.scale.x,
            active ? 1.2 : 1,
            4,
            delta
        );

        visual.current.scale.setScalar(scale);
    });

    return (
        <group
            onClick={event => {
                event.stopPropagation();
                setActive(previous => !previous);
            }}
            onPointerOver={() => {
                document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
                document.body.style.cursor = "";
            }}
        >
            {/* Electronic foundation */}
            <RoundedBox
                args={[4.5, 0.18, 2.2]}
                position={[0, 0.8, -0.1]}
                radius={0.06}
            >
                <meshStandardMaterial
                    color="#263746"
                    metalness={0.85}
                    roughness={0.35}
                />
            </RoundedBox>

            {/* Interactive visual */}
            <group ref={visual} position={[0, 1, 0]}>
                {benefit.icon === "sales" && (
                    <AnalyticsVisual />
                )}

                {benefit.icon === "automation" && (
                    <AutomationVisual />
                )}

                {benefit.icon === "growth" && (
                    <GrowthVisual active={active} />
                )}

                {benefit.icon === "insights" && (
                    <InsightsVisual />
                )}
            </group>

            <Text
                position={[0, 0.25, 0.15]}
                fontSize={0.38}
                maxWidth={4.5}
                textAlign="center"
                color="#ffffff"
            >
                {benefit.title}
            </Text>

            <Text
                position={[0, -0.8, 0.15]}
                fontSize={0.27}
                maxWidth={4.6}
                lineHeight={1.5}
                textAlign="center"
                color="#dce6f2"
            >
                {benefit.text}
            </Text>
        </group>
    );
}

export default function BenefitsUniverse() {
    return (
        <group position={[0, 0, -165]}>
            <Text
                position={[0, 6, 0]}
                fontSize={0.9}
                color="#ffffff"
            >
                What XYLO4AI Delivers
            </Text>

            <Text
                position={[0, 4.8, 0]}
                fontSize={0.34}
                maxWidth={18}
                textAlign="center"
                color="#b9c9db"
            >
                We design and deploy intelligent AI systems
                that turn ideas into scalable, real-world products.
            </Text>

            {benefits.map((benefit, index) => (
                <group
                    key={benefit.title}
                    position={[
                        index % 2 === 0 ? -4 : 4,
                        index < 2 ? 0.8 : -4.2,
                        0
                    ]}
                >
                    <BenefitObject benefit={benefit} />
                </group>
            ))}
        </group>
    );
}