import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox } from "@react-three/drei";
import { MathUtils } from "three";

import { industries } from "../../../../data/siteContent.js";
import {
    journeySelection
} from "../../interactions/journeyNavigation.js";
const colors = [
    "#38bdf8",
    "#818cf8",
    "#2dd4bf",
    "#fbbf24",
    "#c084fc",
    "#60a5fa"
];

function IndustryModule({
    industry,
    index,
    active,
    onSelect
}) {
    const processor = useRef(null);
    const cover = useRef(null);

    const color = colors[index % colors.length];

    useFrame(({ clock }, delta) => {
        if (cover.current) {
            cover.current.position.y = MathUtils.damp(
                cover.current.position.y,
                active ? 1.2 : 0.3,
                4,
                delta
            );
        }

        if (processor.current) {
            processor.current.emissiveIntensity =
                active
                    ? 1.4 + Math.sin(clock.elapsedTime * 2) * 0.3
                    : 0.25;
        }
    });

    return (
        <group
            onClick={(event) => {
                event.stopPropagation();
                onSelect();
            }}
            onPointerOver={() => {
                document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
                document.body.style.cursor = "";
            }}
        >
            {/* Processor foundation */}
            <RoundedBox
                args={[3.8, 0.25, 2.6]}
                radius={0.08}
            >
                <meshStandardMaterial
                    color="#263746"
                    metalness={0.8}
                    roughness={0.35}
                />
            </RoundedBox>

            {/* Internal electronic core */}
            <RoundedBox
                args={[1.8, 0.3, 1.5]}
                position={[0, 0.3, 0]}
                radius={0.06}
            >
                <meshStandardMaterial
                    ref={processor}
                    color="#102235"
                    emissive={color}
                    emissiveIntensity={0.25}
                    metalness={0.7}
                    roughness={0.25}
                />
            </RoundedBox>

            {/* Opening metallic cover */}
            <group ref={cover} position={[0, 0.3, 0]}>
                <RoundedBox
                    args={[2.6, 0.3, 2]}
                    radius={0.08}
                >
                    <meshStandardMaterial
                        color="#8294a6"
                        metalness={0.9}
                        roughness={0.3}
                    />
                </RoundedBox>

                <mesh position={[0, 0.16, 0]}>
                    <boxGeometry args={[1.7, 0.02, 0.08]} />

                    <meshBasicMaterial color={color} />
                </mesh>
            </group>

            {/* Connector pins */}
            {[-1, 1].map(side => (
                <group key={side}>
                    {Array.from({ length: 8 }, (_, i) => (
                        <mesh
                            key={i}
                            position={[
                                side * 1.6,
                                0.18,
                                -0.9 + i * 0.25
                            ]}
                        >
                            <boxGeometry
                                args={[0.5, 0.08, 0.12]}
                            />

                            <meshStandardMaterial
                                color="#c8a45d"
                                metalness={0.9}
                                roughness={0.3}
                            />
                        </mesh>
                    ))}
                </group>
            ))}

            <Text
                position={[0, -0.9, 1.4]}
                fontSize={0.35}
                maxWidth={4.5}
                textAlign="center"
                color={color}
            >
                {industry[0]}
            </Text>
        </group>
    );
}

export default function IndustriesUniverse() {
    const scene = useRef(null);

    const [visible, setVisible] = useState(false);
    const [selected, setSelected] = useState(() => {
    const index = industries.findIndex(
        ([name]) => name === journeySelection.industryName
    );

    return index >= 0 ? index : null;
});

useEffect(() => {
    function selectIndustry(event) {
        const index = industries.findIndex(
            ([name]) => name === event.detail
        );

        setSelected(index >= 0 ? index : null);
    }

    window.addEventListener(
        "ai-select-industry",
        selectIndustry
    );

    return () => {
        window.removeEventListener(
            "ai-select-industry",
            selectIndustry
        );
    };
}, []);

    useFrame(({ camera }) => {
        const active =
            camera.position.z < -230 &&
            camera.position.z > -265;

        if (active !== visible) {
            setVisible(active);
        }
    });

    useFrame((_, delta) => {
        if (!scene.current) return;

        const scale = MathUtils.damp(
            scene.current.scale.x,
            1,
            4,
            delta
        );

        scene.current.scale.setScalar(scale);
    });

    if (!visible) return null;

    return (
        <group position={[0, 0, -280]}>
            <group ref={scene} scale={0.01}>

                <Text
                    position={[0, 6, 0]}
                    fontSize={0.9}
                    color="#ffffff"
                >
                    Industries
                </Text>

                {industries.map((industry, index) => (
                    <group
                        key={industry[0]}
                        position={[
                            (index % 3 - 1) * 5.5,
                            index < 3 ? 2 : -2,
                            0
                        ]}
                    >
                        <IndustryModule
                            industry={industry}
                            index={index}
                            active={selected === index}
                            onSelect={() => {
                                setSelected(previous =>
                                    previous === index
                                        ? null
                                        : index
                                );
                            }}
                        />
                    </group>
                ))}

                {selected !== null && (
                    <group position={[0, -5.5, 1]}>

                        <Text
                            fontSize={0.5}
                            color={colors[selected]}
                        >
                            {industries[selected][0]}
                        </Text>

                        <Text
                            position={[0, -1, 0]}
                            fontSize={0.35}
                            maxWidth={16}
                            textAlign="center"
                            color="#e8f0ff"
                        >
                            {industries[selected][1]}
                        </Text>

                    </group>
                )}

            </group>
        </group>
    );
}