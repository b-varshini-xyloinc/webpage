import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";

export default function LabSlidingDoors() {
    const leftDoor = useRef(null);
    const rightDoor = useRef(null);

    useFrame(({ camera }, delta) => {
        if (!leftDoor.current || !rightDoor.current) return;

        const shouldOpen =
            camera.position.x > 6 &&
            camera.position.z < -24;
            
        leftDoor.current.position.x = MathUtils.damp(
            leftDoor.current.position.x,
            shouldOpen ? -3.75 : -1.25,
            3,
            delta
        );

        rightDoor.current.position.x = MathUtils.damp(
            rightDoor.current.position.x,
            shouldOpen ? 3.75 : 1.25,
            3,
            delta
        );
    });

    return (
        <group position={[9.5, -3.5, -9.25]}>

            <mesh ref={leftDoor} position={[-1.25, 2.9, 0]}>
                <boxGeometry args={[2.48, 5.8, 0.16]} />

                <meshPhysicalMaterial
                    color="#52647e"
                    metalness={0.75}
                    roughness={0.25}
                    clearcoat={0.5}
                />
            </mesh>

            <mesh ref={rightDoor} position={[1.25, 2.9, 0]}>
                <boxGeometry args={[2.48, 5.8, 0.16]} />

                <meshPhysicalMaterial
                    color="#52647e"
                    metalness={0.75}
                    roughness={0.25}
                    clearcoat={0.5}
                />
            </mesh>

        </group>
    );
}