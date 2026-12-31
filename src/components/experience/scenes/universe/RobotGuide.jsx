import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { MathUtils, SRGBColorSpace, Color } from "three";

export default function RobotGuide() {
    const robot = useRef(null);

    const texture = useTexture("/images/xylo-robot.png");

    texture.colorSpace = SRGBColorSpace;

    const brightness = useMemo(
        () => new Color(1.18, 1.18, 1.18),
        []
    );

    useFrame(({ clock, pointer }, delta) => {
        if (!robot.current) return;

        robot.current.position.y =
            Math.sin(clock.elapsedTime * 0.9) * 0.08;

        robot.current.rotation.y = MathUtils.damp(
            robot.current.rotation.y,
            pointer.x * 0.06,
            4,
            delta
        );
    });

    return (
        <group ref={robot}>
            <mesh>
                <planeGeometry args={[4.5, 6.75]} />

                <meshBasicMaterial
                    map={texture}
                    color={brightness}
                    transparent
                    alphaTest={0.05}
                    depthWrite={false}
                    toneMapped={false}
                />
            </mesh>
        </group>
    );
}