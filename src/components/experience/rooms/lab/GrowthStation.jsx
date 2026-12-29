import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";
import { benefits } from "../../../../data/siteContent.js";
import { interactionState } from "../../interactionState.js";

const growthBenefit = benefits.find(
    (benefit) => benefit.icon === "growth"
);

export default function GrowthStation() {
    const sculpture = useRef(null);
    const outerRing = useRef(null);
    const innerRing = useRef(null);
    const hovered = useRef(false);
    const speed = useRef(0.3);
    const dragging = useRef(false);
    const lastX = useRef(0);
    const dragAmount = useRef(0);

    useEffect(() => {
        function move(event) {
            if (!dragging.current) return;

            dragAmount.current +=
                (event.clientX - lastX.current) * 0.01;

            lastX.current = event.clientX;
        }

        function stop() {
            if (!dragging.current) return;

            dragging.current = false;
            interactionState.objectDragging = false;
        }

        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", stop);
        window.addEventListener("pointercancel", stop);
        window.addEventListener("blur", stop);

        return () => {
            stop();

            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", stop);
            window.removeEventListener("pointercancel", stop);
            window.removeEventListener("blur", stop);
        };
    }, []);

    useFrame(({ clock }, delta) => {
        const time = clock.elapsedTime;

        speed.current = MathUtils.damp(
            speed.current,
            hovered.current ? 1.2 : 0.3,
            3,
            delta
        );

        if (sculpture.current) {
            if (!dragging.current) {
                sculpture.current.rotation.y +=
                    delta * speed.current;
            }

            const movement = MathUtils.damp(
                0,
                dragAmount.current,
                12,
                delta
            );

            sculpture.current.rotation.y += movement;

            dragAmount.current -= movement;

            sculpture.current.position.y =
                2.4 + Math.sin(time * 1.5) * 0.12;
        }

        if (outerRing.current) {
            outerRing.current.rotation.x +=
                delta * speed.current * 0.5;
            outerRing.current.material.emissiveIntensity =
                MathUtils.damp(
                    outerRing.current.material.emissiveIntensity,
                    hovered.current ? 3 : 1.8,
                    4,
                    delta
                );
        }

        if (innerRing.current) {
            innerRing.current.rotation.y -=
                delta * speed.current * 0.7;
        }
    });

    return (
        <group
            position={[-8, -3.5, 5]}
            onPointerOver={() => {
                hovered.current = true;
            }}
            onPointerOut={() => {
                hovered.current = false;
            }}
        >
            {/* Supporting platform */}
            <mesh position={[0, 0.5, 0]}>
                <cylinderGeometry args={[2, 2.2, 1, 48]} />

                <meshStandardMaterial
                    color="#52647e"
                    metalness={0.65}
                    roughness={0.3}
                />
            </mesh>

            {/* Illuminated platform edge */}
            <mesh
                position={[0, 1.02, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
            >
                <torusGeometry args={[1.8, 0.025, 8, 48]} />

                <meshStandardMaterial
                    color="#34d399"
                    emissive="#34d399"
                    emissiveIntensity={1.5}
                    toneMapped={false}
                />
            </mesh>

            {/* Floating sculpture */}

            <group
                ref={sculpture}
                position={[0, 2.4, 0]}
                onPointerDown={(event) => {
                    if (event.pointerType !== "mouse") return;
                    if (event.button !== 0) return;

                    event.stopPropagation();

                    dragging.current = true;
                    interactionState.objectDragging = true;

                    lastX.current = event.clientX;
                }}
            >
                <mesh ref={outerRing}>
                    <torusGeometry args={[1.2, 0.035, 8, 48]} />

                    <meshStandardMaterial
                        color="#34d399"
                        emissive="#34d399"
                        emissiveIntensity={1.8}
                        toneMapped={false}
                    />
                </mesh>

                <mesh
                    ref={innerRing}
                    rotation={[0, Math.PI / 2, 0]}
                >
                    <torusGeometry args={[0.95, 0.035, 8, 48]} />

                    <meshStandardMaterial
                        color="#67e8f9"
                        emissive="#67e8f9"
                        emissiveIntensity={1.5}
                        toneMapped={false}
                    />
                </mesh>

                {/* Central growth core */}
                <group rotation={[0, 0, -Math.PI / 4]}>

                    <mesh position={[0, -0.15, 0]}>
                        <boxGeometry args={[0.22, 0.9, 0.18]} />

                        <meshStandardMaterial
                            color="#a7f3d0"
                            emissive="#34d399"
                            emissiveIntensity={1.5}
                            toneMapped={false}
                        />
                    </mesh>

                    <mesh position={[0, 0.45, 0]}>
                        <coneGeometry args={[0.35, 0.45, 4]} />

                        <meshStandardMaterial
                            color="#a7f3d0"
                            emissive="#34d399"
                            emissiveIntensity={1.5}
                            toneMapped={false}
                        />
                    </mesh>

                </group>
            </group>

            {/* Original website content */}
            <Text
                position={[0, 4.7, 0]}
                fontSize={0.45}
                color="#164e75"
            >
                {growthBenefit.title}
            </Text>

            <Text
                position={[0, 4.05, 0]}
                fontSize={0.22}
                maxWidth={4.8}
                textAlign="center"
                color="#164e75"
            >
                {growthBenefit.text}
            </Text>

        </group>
    );
}