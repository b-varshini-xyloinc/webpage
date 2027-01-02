import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { MathUtils, SRGBColorSpace } from "three";

export default function RobotGuide() {
    const robot = useRef(null);

    const texture = useTexture("/images/xylo-robot.png");

    texture.colorSpace = SRGBColorSpace;

    useFrame(({ clock, pointer }, delta) => {
        if (!robot.current) return;

        robot.current.position.y =
            Math.sin(clock.elapsedTime * 0.7) * 0.04;

        robot.current.rotation.y = MathUtils.damp(
            robot.current.rotation.y,
            pointer.x * 0.025,
            4,
            delta
        );
    });

    return (
        <group ref={robot}>
            <mesh>
                <planeGeometry args={[4.5, 6.75]} />

                <meshStandardMaterial
                    map={texture}
                    color="#dce5ed"
                    transparent
                    alphaTest={0.05}
                    depthWrite={true}
                    metalness={0}
                    roughness={0.9}
                    toneMapped={true}
                />
            </mesh>
        </group>
    );
}