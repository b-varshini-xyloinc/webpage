import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { RoundedBox, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import {
    Shape,
    CanvasTexture,
    RepeatWrapping,
    Vector3,
    CurvePath,
    LineCurve3
} from "three";

function createMetalTexture() {
    const canvas = document.createElement("canvas");

    canvas.width = 512;
    canvas.height = 512;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#aaaaaa";
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 2500; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;

        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.random() * 0.15})`;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.random() * 150, y);
        ctx.stroke();
    }

    const texture = new CanvasTexture(canvas);

    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.repeat.set(1, 1);

    return texture;
}

const metalTexture = createMetalTexture();
const armourShape = new Shape();

armourShape.moveTo(-1.7, 2.8);
armourShape.lineTo(1.1, 2.8);
armourShape.lineTo(1.7, 2.2);
armourShape.lineTo(1.7, 1.2);
armourShape.lineTo(0.8, 0.4);
armourShape.lineTo(0.8, -0.4);
armourShape.lineTo(1.7, -1.2);
armourShape.lineTo(1.7, -2.2);
armourShape.lineTo(1.1, -2.8);
armourShape.lineTo(-1.7, -2.8);
armourShape.closePath();

const seamPoints = [
    new Vector3(1.1, 2.65, 0.51),
    new Vector3(1.55, 2.15, 0.51),
    new Vector3(1.55, 1.25, 0.51),
    new Vector3(0.65, 0.4, 0.51),
    new Vector3(0.65, -0.4, 0.51),
    new Vector3(1.55, -1.25, 0.51),
    new Vector3(1.55, -2.15, 0.51),
    new Vector3(1.1, -2.65, 0.51)
];

const seamPath = new CurvePath();

for (let i = 0; i < seamPoints.length - 1; i++) {
    seamPath.add(
        new LineCurve3(seamPoints[i], seamPoints[i + 1])
    );
}
function DoorArmour({ color = "#38bdf8" }) {
    return (
        <group>
            <RoundedBox
                args={[4.4, 6.9, 0.18]}
                radius={0.08}
                smoothness={4}
                position={[0, 0, 0.22]}
            >
                <meshStandardMaterial
                    color="#111827"
                    metalness={0.8}
                    roughness={0.4}
                />
            </RoundedBox>

            <mesh position={[0, 0, 0.34]}>
                <extrudeGeometry
                    args={[
                        armourShape,
                        {
                            depth: 0.12,
                            bevelEnabled: true,
                            bevelThickness: 0.04,
                            bevelSize: 0.04,
                            bevelSegments: 3,
                            steps: 1
                        }
                    ]}
                />

                <meshPhysicalMaterial
                    color="#46546b"
                    metalness={0.9}
                    roughness={0.32}
                    clearcoat={0.4}
                    clearcoatRoughness={0.2}
                    envMapIntensity={1.5}
                    anisotropy={0.65}
                    bumpMap={metalTexture}
                    bumpScale={0.015}
                />
            </mesh>
            <mesh>
                <tubeGeometry
                    args={[seamPath, 128, 0.025, 8, false]}
                />
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={2.5}
                    toneMapped={false}
                />
            </mesh>
        </group>
    );
}
function AccessScanner({ hasEntered }) {
    const scannerRing = useRef(null);
    const scanner = useRef(null);

    useFrame((_, delta) => {
        if (!scannerRing.current) return;

        scannerRing.current.rotation.z +=
            delta * (hasEntered ? 4 : 0.5);
    });

    useEffect(() => {
        if (!hasEntered) return;

        const tween = gsap.to(scanner.current.scale, {
            x: 0,
            y: 0,
            z: 0,
            delay: 0.5,
            duration: 0.3,
            ease: "power2.in"
        });

        return () => tween.kill();
    }, [hasEntered]);

    return (
        <group ref={scanner} position={[0, 0, 0.8]}>

            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.95, 0.95, 0.25, 64]} />

                <meshPhysicalMaterial
                    color="#46546b"
                    metalness={0.85}
                    roughness={0.25}
                    clearcoat={0.5}
                />
            </mesh>

            <mesh position={[0, 0, 0.14]}>
                <circleGeometry args={[0.78, 64]} />
                <meshBasicMaterial color="#06142d" />
            </mesh>

            <mesh position={[0, 0, 0.17]}>
                <torusGeometry args={[0.8, 0.035, 16, 96]} />

                <meshBasicMaterial
                    color={hasEntered ? "#22c55e" : "#38bdf8"}
                    toneMapped={false}
                />
            </mesh>

            <group ref={scannerRing} position={[0, 0, 0.19]}>
                {Array.from({ length: 12 }, (_, i) => {
                    const angle = (i / 12) * Math.PI * 2;

                    return (
                        <mesh
                            key={i}
                            position={[
                                Math.cos(angle) * 0.65,
                                Math.sin(angle) * 0.65,
                                0
                            ]}
                            rotation={[0, 0, angle]}
                        >
                            <boxGeometry args={[0.12, 0.035, 0.03]} />

                            <meshBasicMaterial
                                color={hasEntered ? "#22c55e" : "#a855f7"}
                                toneMapped={false}
                            />
                        </mesh>
                    );
                })}
            </group>

            <Text
                position={[0, 0.08, 0.21]}
                fontSize={0.18}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
            >
                {hasEntered ? "ACCESS" : "XYLO4AI"}
            </Text>

            <Text
                position={[0, -0.17, 0.21]}
                fontSize={0.12}
                color={hasEntered ? "#22c55e" : "#67e8f9"}
                anchorX="center"
                anchorY="middle"
            >
                {hasEntered ? "GRANTED" : "STANDBY"}
            </Text>

        </group>
    );
}
function EntrancePillar({ side, color }) {
    return (
        <group position={[side * 5.25, 0, 0.95]}>

            <RoundedBox
                args={[0.5, 7.8, 0.45]}
                radius={0.08}
                smoothness={4}
            >
                <meshPhysicalMaterial
                    color="#344155"
                    metalness={0.85}
                    roughness={0.3}
                    clearcoat={0.4}
                />
            </RoundedBox>

            <mesh position={[0, 0, 0.24]}>
                <boxGeometry args={[0.28, 7.2, 0.06]} />

                <meshStandardMaterial
                    color="#080d19"
                    metalness={0.6}
                    roughness={0.35}
                />
            </mesh>

            <mesh position={[0, 0, 0.29]}>
                <boxGeometry args={[0.055, 6.8, 0.04]} />

                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={2.5}
                    toneMapped={false}
                />
            </mesh>

        </group>
    );
}
export default function EntranceDoors({ hasEntered }) {
    const leftDoor = useRef(null);
    const rightDoor = useRef(null);
    const leftLocks = useRef(null);
    const rightLocks = useRef(null);

    useEffect(() => {
        if (!hasEntered) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const timeline = gsap.timeline({
            delay: reducedMotion ? 0 : 0.8
        });
        timeline.to(leftLocks.current.position, {
            x: 1.4,
            duration: reducedMotion ? 0 : 0.6,
            ease: "power2.inOut"
        }, 0);

        timeline.to(rightLocks.current.position, {
            x: -1.4,
            duration: reducedMotion ? 0 : 0.6,
            ease: "power2.inOut"
        }, 0);

        timeline.to(leftDoor.current.position, {
            x: -7.5,
            duration: reducedMotion ? 0 : 1.4,
            ease: "power2.inOut"
        }, reducedMotion ? 0 : 0.6);

        timeline.to(rightDoor.current.position, {
            x: 7.5,
            duration: reducedMotion ? 0 : 1.4,
            ease: "power2.inOut"
        }, reducedMotion ? 0 : 0.6);

        timeline.to(leftDoor.current.position, {
            x: -7.5,
            duration: reducedMotion ? 0 : 1.5,
            ease: "power2.inOut"
        }, 0);

        timeline.to(rightDoor.current.position, {
            x: 7.5,
            duration: reducedMotion ? 0 : 1.5,
            ease: "power2.inOut"
        }, 0);

        return () => timeline.kill();
    }, [hasEntered]);

    return (
        <group position={[0, 0.5, 14.5]}>
            <AccessScanner hasEntered={hasEntered} />
            <EntrancePillar side={-1} color="#38bdf8" />

            <EntrancePillar side={1} color="#a855f7" />
            <Text
                position={[0, 3.5, 0.65]}
                fontSize={0.38}
                color="#e8f0ff"
                letterSpacing={0.12}
                anchorX="center"
                anchorY="middle"
            >
                XYLO4AI
            </Text>

            <Text
                position={[0, 3.05, 0.65]}
                fontSize={0.12}
                color="#67e8f9"
                letterSpacing={0.15}
                anchorX="center"
                anchorY="middle"
            >
                INTELLIGENCE BEYOND LIMITS
            </Text>
            <pointLight
                position={[-4, 2, 4]}
                color="#38bdf8"
                intensity={35}
                distance={12}
                decay={2}
            />

            <pointLight
                position={[4, 2, 4]}
                color="#a855f7"
                intensity={35}
                distance={12}
                decay={2}
            />

            <pointLight
                position={[0, 3, 5]}
                color="#dce8ff"
                intensity={25}
                distance={12}
                decay={2}
            />
            <mesh position={[-7, 0, 0.5]}>
                <boxGeometry args={[4, 8, 0.8]} />

                <meshStandardMaterial
                    color="#101827"
                    metalness={0.65}
                    roughness={0.3}
                />
            </mesh>
            <mesh position={[7, 0, 0.5]}>
                <boxGeometry args={[4, 8, 0.8]} />

                <meshStandardMaterial
                    color="#101827"
                    metalness={0.65}
                    roughness={0.3}
                />
            </mesh>
            <mesh position={[0, 3.925, 0.5]}>
                <boxGeometry args={[10, 0.15, 0.8]} />

                <meshStandardMaterial
                    color="#101827"
                    metalness={0.65}
                    roughness={0.3}
                />
            </mesh>

            <group ref={leftDoor} position={[-2.5, 0, 0]}>

                <RoundedBox
                    args={[5, 7.7, 0.35]}
                    radius={0.12}
                    smoothness={4}
                >
                    <meshPhysicalMaterial
                        color="#252e40"
                        metalness={0.85}
                        roughness={0.32}
                        clearcoat={0.4}
                        clearcoatRoughness={0.2}
                    />
                </RoundedBox>
                <DoorArmour color="#38bdf8" />
                <group ref={leftLocks} position={[2.1, 0, 0.5]}>
                    {[-2, 0, 2].map((y) => (
                        <RoundedBox
                            key={y}
                            args={[0.8, 0.28, 0.25]}
                            radius={0.06}
                            smoothness={4}
                            position={[0, y, 0]}
                        >
                            <meshStandardMaterial
                                color="#8294ad"
                                metalness={0.95}
                                roughness={0.22}
                            />
                        </RoundedBox>
                    ))}
                </group>
                <mesh position={[2.35, 0, 0.2]}>
                    <boxGeometry args={[0.06, 7.2, 0.04]} />

                    <meshBasicMaterial
                        color="#38bdf8"
                        toneMapped={false}
                    />
                </mesh>

            </group>

            <group ref={rightDoor} position={[2.5, 0, 0]}>

                <RoundedBox
                    args={[5, 7.7, 0.35]}
                    radius={0.12}
                    smoothness={4}
                >
                    <meshPhysicalMaterial
                        color="#252e40"
                        metalness={0.85}
                        roughness={0.32}
                        clearcoat={0.4}
                        clearcoatRoughness={0.2}
                    />
                </RoundedBox>
                <group scale={[-1, 1, 1]}>
                    <DoorArmour color="#a855f7" />
                </group>
                <group ref={rightLocks} position={[-2.1, 0, 0.5]}>
                    {[-2, 0, 2].map((y) => (
                        <RoundedBox
                            key={y}
                            args={[0.8, 0.28, 0.25]}
                            radius={0.06}
                            smoothness={4}
                            position={[0, y, 0]}
                        >
                            <meshStandardMaterial
                                color="#8294ad"
                                metalness={0.95}
                                roughness={0.22}
                            />
                        </RoundedBox>
                    ))}
                </group>
                <mesh position={[-2.35, 0, 0.2]}>
                    <boxGeometry args={[0.06, 7.2, 0.04]} />

                    <meshBasicMaterial
                        color="#a855f7"
                        toneMapped={false}
                    />
                </mesh>

            </group>

        </group>
    );
}