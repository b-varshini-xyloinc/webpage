import { useTexture } from "@react-three/drei";
import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils, Vector3 } from "three";
import { robotImage } from "../../../common/BrandIcon.jsx";
import { createRobotLayers } from "./RobotTextureLayers.js";

export default function ReceptionRobot() {
    const texture = useTexture(robotImage);

    const layers = useMemo(
        () => createRobotLayers(texture.image),
        [texture]
    );

    const robotRef = useRef(null);
    const rightArm = useRef(null);
    const leftArm = useRef(null);
    const bodyMaterial = useRef(null);

    const hovered = useRef(false);
    const welcomed = useRef(false);
    const welcomeTime = useRef(-10);

    const robotPosition = useMemo(
        () => new Vector3(),
        []
    );

    useEffect(() => {
        return () => {
            layers.body.dispose();
            layers.left.dispose();
            layers.right.dispose();
        };
    }, [layers]);

    useFrame(({ camera, clock }, delta) => {
        if (!robotRef.current) return;

        const robot = robotRef.current;
        const time = clock.elapsedTime;

        robot.getWorldPosition(robotPosition);

        const distance = camera.position.distanceTo(
            robotPosition
        );

        if (distance > 20) return;

        const arrived =
            camera.position.z < -15 &&
            camera.position.z > -33;

        if (arrived && !welcomed.current) {
            welcomed.current = true;
            welcomeTime.current = time;
        }

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const waving = !reducedMotion && (
            hovered.current ||
            time - welcomeTime.current < 3
        );

        robot.position.y = -3.5 + (
            reducedMotion
                ? 0
                : 0.12 + Math.sin(time * 1.5) * 0.06
        );

        const targetRotation = MathUtils.clamp(
            Math.atan2(
                camera.position.x - robotPosition.x,
                camera.position.z - robotPosition.z
            ),
            -0.45,
            0.45
        );

        robot.rotation.y = MathUtils.damp(
            robot.rotation.y,
            targetRotation,
            3,
            delta
        );


        if (bodyMaterial.current) {
            const brightness = hovered.current
                ? 1.15
                : 1;

            bodyMaterial.current.color.r = MathUtils.damp(
                bodyMaterial.current.color.r,
                brightness,
                4,
                delta
            );

            bodyMaterial.current.color.g = MathUtils.damp(
                bodyMaterial.current.color.g,
                brightness,
                4,
                delta
            );

            bodyMaterial.current.color.b = MathUtils.damp(
                bodyMaterial.current.color.b,
                brightness,
                4,
                delta
            );
        }
        if (rightArm.current) {
            rightArm.current.rotation.z =
                MathUtils.damp(
                    rightArm.current.rotation.z,
                    waving
                        ? 0.65 + Math.sin(time * 5) * 0.15
                        : 0,
                    5,
                    delta
                );
        }

        if (leftArm.current) {
            leftArm.current.rotation.z =
                MathUtils.damp(
                    leftArm.current.rotation.z,
                    waving ? -0.12 : 0,
                    5,
                    delta
                );
        }
    });

    return (
        <group
            ref={robotRef}
            position={[-5.8, -3.5, -4.5]}
            onPointerOver={() => {
                hovered.current = true;
            }}
            onPointerOut={() => {
                hovered.current = false;
            }}
        >
            {/* Robot body */}
            <mesh position={[0, 1.9, 0]}>
                <planeGeometry args={[2.53, 3.8]} />

                <meshBasicMaterial
                    ref={bodyMaterial}
                    map={layers.body}
                    transparent
                    alphaTest={0.1}
                    toneMapped={false}
                />
            </mesh>

            {/* Left arm */}
            <group
                ref={leftArm}
                position={[-0.797, 1.824, 0.005]}
            >
                <mesh position={[0.797, 0.076, 0]}>
                    <planeGeometry args={[2.53, 3.8]} />

                    <meshBasicMaterial
                        map={layers.left}
                        transparent
                        alphaTest={0.1}
                        toneMapped={false}
                    />
                </mesh>
            </group>

            {/* Right arm */}
            <group
                ref={rightArm}
                position={[0.835, 1.824, 0.01]}
            >
                <mesh position={[-0.835, 0.076, 0]}>
                    <planeGeometry args={[2.53, 3.8]} />

                    <meshBasicMaterial
                        map={layers.right}
                        transparent
                        alphaTest={0.1}
                        toneMapped={false}
                    />
                </mesh>
            </group>

        </group>
    );
}