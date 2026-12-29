import {
    Shape,
    MathUtils,
    CanvasTexture,
    RepeatWrapping
} from "three";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import ReceptionMonitor from "./ReceptionMonitor.jsx";

function createTitaniumTexture() {
    const canvas = document.createElement("canvas");

    canvas.width = 256;
    canvas.height = 256;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#888888";
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 1200; i++) {
        const x = Math.random() * 256;
        const y = Math.random() * 256;

        ctx.strokeStyle =
            `rgba(255, 255, 255, ${Math.random() * 0.2})`;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.random() * 100, y);
        ctx.stroke();
    }

    const texture = new CanvasTexture(canvas);

    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;

    return texture;
}

const titaniumTexture = createTitaniumTexture();
const deskShape = new Shape();

deskShape.moveTo(-4, 0);

deskShape.quadraticCurveTo(0, -2, 4, 0);

deskShape.lineTo(4, 1.4);

deskShape.quadraticCurveTo(0, -0.6, -4, 1.4);

deskShape.closePath();
const frontPanelShape = new Shape();

frontPanelShape.moveTo(-3.6, -0.08);

frontPanelShape.quadraticCurveTo(
    0, -2.08, 3.6, -0.08
);

frontPanelShape.lineTo(3.6, 0.08);

frontPanelShape.quadraticCurveTo(
    0, -1.92, -3.6, 0.08
);

frontPanelShape.closePath();

export default function ReceptionDesk() {
    const hovered = useRef(false);
    const lightMaterial = useRef(null);
    const upperLight = useRef(null);
    const lowerLight = useRef(null);

    useFrame((_, delta) => {
        const target = hovered.current ? 2.5 : 0.8;
        if (lightMaterial.current) {
            lightMaterial.current.emissive.set(
                hovered.current ? "#38bdf8" : "#818cf8"
            );
        }

        [
            lightMaterial.current,
            upperLight.current,
            lowerLight.current
        ].forEach((material) => {
            if (!material) return;

            material.emissiveIntensity = MathUtils.damp(
                material.emissiveIntensity,
                target,
                2,
                delta
            );
        });
    });

    return (
        <group
            position={[0, -3.5, -5]}
            onPointerOver={(event) => {
                event.stopPropagation();
                hovered.current = true;
            }}
            onPointerOut={() => {
                hovered.current = false;
            }}
        >
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <extrudeGeometry
                    args={[
                        deskShape,
                        {
                            depth: 2.2,
                            bevelEnabled: true,
                            bevelThickness: 0.08,
                            bevelSize: 0.08,
                            bevelSegments: 4,
                            steps: 1,
                            curveSegments: 48
                        }
                    ]}
                />

                <meshPhysicalMaterial
                    color="#e2e8f0"
                    metalness={0.35}
                    roughness={0.25}
                    clearcoat={0.8}
                />
            </mesh>

            <mesh
                position={[0, 2.25, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
            >
                <extrudeGeometry
                    args={[
                        deskShape,
                        {
                            depth: 0.15,
                            bevelEnabled: true,
                            bevelThickness: 0.06,
                            bevelSize: 0.14,
                            bevelSegments: 4,
                            curveSegments: 48
                        }
                    ]}
                />

                <meshPhysicalMaterial
                    color="#101827"
                    metalness={0.65}
                    roughness={0.18}
                    clearcoat={1}
                />
            </mesh>
            <mesh
                position={[0, 0.15, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
            >
                <extrudeGeometry
                    args={[
                        deskShape,
                        {
                            depth: 0.08,
                            bevelEnabled: true,
                            bevelThickness: 0.03,
                            bevelSize: 0.12,
                            bevelSegments: 3,
                            curveSegments: 48
                        }
                    ]}
                />

                <meshStandardMaterial
                    ref={lightMaterial}
                    color="#818cf8"
                    emissive="#818cf8"
                    emissiveIntensity={2}
                    toneMapped={false}
                />
            </mesh>
            <mesh
                position={[0, 0.55, 0.25]}
                rotation={[-Math.PI / 2, 0, 0]}
            >
                <extrudeGeometry
                    args={[
                        frontPanelShape,
                        {
                            depth: 1.25,
                            bevelEnabled: true,
                            bevelThickness: 0.04,
                            bevelSize: 0.04,
                            bevelSegments: 3,
                            curveSegments: 32
                        }
                    ]}
                />
                <meshPhysicalMaterial
                    color="#29364d"
                    metalness={0.85}
                    roughness={0.32}
                    clearcoat={0.5}
                    clearcoatRoughness={0.2}
                    envMapIntensity={1.2}
                    anisotropy={0.6}
                    bumpMap={titaniumTexture}
                    bumpScale={0.025}
                />
            </mesh>
            {[0.55, 1.8].map((y, index) => (
                <mesh
                    key={y}
                    position={[0, y, 0.45]}
                    rotation={[-Math.PI / 2, 0, 0]}
                >
                    <extrudeGeometry
                        args={[
                            frontPanelShape,
                            {
                                depth: 0.035,
                                bevelEnabled: false,
                                curveSegments: 32
                            }
                        ]}
                    />

                    <meshStandardMaterial
                        ref={index === 0 ? lowerLight : upperLight}
                        color={index === 0 ? "#a855f7" : "#38bdf8"}
                        emissive={index === 0 ? "#a855f7" : "#38bdf8"}
                        emissiveIntensity={2}
                        toneMapped={false}
                    />
                </mesh>
            ))}
            <Text
                position={[0, 1.2, 1.5]}
                fontSize={0.32}
                color="#e8f0ff"
                letterSpacing={0.12}
                anchorX="center"
                anchorY="middle"
            >
                XYLO4AI
            </Text>
            <ReceptionMonitor />
        </group>
    );
}  