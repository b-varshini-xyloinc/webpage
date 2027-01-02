import { useMemo, useEffect } from "react";

import {
    RoundedBox,
    Text,
    Instances,
    Instance,
    Line
} from "@react-three/drei";

import { createMetalTextures } from "./metalTextures.js";

export default function BrainProcessor() {

    const textures = useMemo(
        () => createMetalTextures(),
        []
    );

    useEffect(() => {
        return () => {
            textures.metalMap.dispose();
            textures.bumpMap.dispose();
        };
    }, [textures]);

    return (
        <group>

            {/* Multilayer PCB substrate */}

            {[0, 1, 2].map(layer => (
                <RoundedBox
                    key={layer}
                    args={[2.2, 2.2, 0.045]}
                    position={[0, 0, -0.08 + layer * 0.05]}
                    radius={0.025}
                >
                    <meshStandardMaterial
                        color={
                            layer === 1
                                ? "#a58b55"
                                : "#18382e"
                        }
                        metalness={0.3}
                        roughness={0.65}
                    />
                </RoundedBox>
            ))}

            {/* Gold connector contacts */}

            <Instances limit={80} range={80}>

                <boxGeometry args={[0.045, 0.18, 0.035]} />

                <meshStandardMaterial
                    color="#c9a66b"
                    metalness={0.95}
                    roughness={0.28}
                />

                {[0, 1, 2, 3].map(side => (
                    <group
                        key={side}
                        rotation={[0, 0, side * Math.PI / 2]}
                    >
                        {Array.from({ length: 20 }, (_, i) => (
                            <Instance
                                key={i}
                                position={[
                                    -0.9 + i * 0.095,
                                    1.01,
                                    0.065
                                ]}
                            />
                        ))}
                    </group>
                ))}

            </Instances>

            {/* Brushed metallic processor package */}

            <RoundedBox
                args={[1.65, 1.65, 0.19]}
                position={[0, 0, 0.17]}
                radius={0.035}
            >
                <meshPhysicalMaterial
                    color="#c2c9cf"
                    map={textures.metalMap}
                    bumpMap={textures.bumpMap}
                    bumpScale={0.006}
                    metalness={0.95}
                    roughness={0.32}
                    envMapIntensity={1}
                />
            </RoundedBox>

            {/* Dark silicon mounting layer */}

            <RoundedBox
                args={[1.36, 1.36, 0.055]}
                position={[0, 0, 0.29]}
                radius={0.015}
            >
                <meshStandardMaterial
                    color="#17232c"
                    metalness={0.65}
                    roughness={0.4}
                />
            </RoundedBox>

            {/* Multiple silicon chiplets */}

            {[
                [-0.34, 0.34],
                [0.34, 0.34],
                [-0.34, -0.34],
                [0.34, -0.34]
            ].map(([x, y], index) => (
                <group
                    key={index}
                    position={[x, y, 0.34]}
                >

                    <RoundedBox
                        args={[0.58, 0.58, 0.065]}
                        radius={0.012}
                    >
                        <meshPhysicalMaterial
                            color="#315364"
                            metalness={0.85}
                            roughness={0.28}
                            iridescence={0.45}
                            iridescenceIOR={1.5}
                            clearcoat={0.2}
                        />
                    </RoundedBox>

                    {/* Silicon circuit details */}

                    {Array.from({ length: 9 }, (_, i) => (
                        <Line
                            key={i}
                            points={[
                                [-0.24 + i * 0.06, -0.24, 0.035],
                                [-0.24 + i * 0.06, 0.24, 0.035]
                            ]}
                            color="#648b9d"
                            lineWidth={0.7}
                        />
                    ))}

                    {Array.from({ length: 9 }, (_, i) => (
                        <Line
                            key={i}
                            points={[
                                [-0.24, -0.24 + i * 0.06, 0.037],
                                [0.24, -0.24 + i * 0.06, 0.037]
                            ]}
                            color="#8197a3"
                            lineWidth={0.7}
                        />
                    ))}

                </group>
            ))}

            {/* Surface-mounted capacitors */}

            {[0, 1, 2, 3].map(side => (
                <group
                    key={side}
                    rotation={[0, 0, side * Math.PI / 2]}
                >
                    {Array.from({ length: 10 }, (_, i) => (
                        <group
                            key={i}
                            position={[
                                -0.72 + i * 0.16,
                                0.91,
                                0.11
                            ]}
                        >
                            <mesh>
                                <boxGeometry
                                    args={[0.075, 0.1, 0.065]}
                                />

                                <meshStandardMaterial
                                    color="#a99b80"
                                    roughness={0.65}
                                />
                            </mesh>

                            {[-1, 1].map(end => (
                                <mesh
                                    key={end}
                                    position={[0, end * 0.045, 0]}
                                >
                                    <boxGeometry
                                        args={[0.08, 0.025, 0.07]}
                                    />

                                    <meshStandardMaterial
                                        color="#a8b4c0"
                                        metalness={0.9}
                                        roughness={0.3}
                                    />
                                </mesh>
                            ))}
                        </group>
                    ))}
                </group>
            ))}

            {/* Central processor identification */}

            <RoundedBox
                args={[0.85, 0.35, 0.035]}
                position={[0, 0, 0.4]}
                radius={0.015}
            >
                <meshStandardMaterial
                    color="#101c24"
                    metalness={0.6}
                    roughness={0.4}
                />
            </RoundedBox>

            <Text
                position={[0, 0.035, 0.425]}
                fontSize={0.16}
                color="#e2e8f0"
            >
                XYLO4AI
            </Text>

            <Text
                position={[0, -0.09, 0.425]}
                fontSize={0.065}
                color="#81b5c8"
            >
                NEURAL PROCESSOR
            </Text>

        </group>
    );
}