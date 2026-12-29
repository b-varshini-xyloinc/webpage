import { RoundedBox, Text } from "@react-three/drei";
import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";
import { interactionState } from "../../interactionState.js";


export default function InteractiveSculpture() {
    const sculptureRef = useRef(null);
    const dragging = useRef(false);
    const lastX = useRef(0);
    const targetRotation = useRef(0);
    useEffect(() => {
        function moveObject(event) {
            if (!dragging.current) return;

            const movement = event.clientX - lastX.current;

            targetRotation.current += movement * 0.01;

            lastX.current = event.clientX;
        }

        function stopObject() {
            dragging.current = false;
            interactionState.objectDragging = false;
        }

        window.addEventListener("pointermove", moveObject);
        window.addEventListener("pointerup", stopObject);
        window.addEventListener("pointercancel", stopObject);
        window.addEventListener("blur", stopObject);

        return () => {
            stopObject();

            window.removeEventListener("pointermove", moveObject);
            window.removeEventListener("pointerup", stopObject);
            window.removeEventListener("pointercancel", stopObject);
            window.removeEventListener("blur", stopObject);
        };
    }, []);

    useFrame((_, delta) => {
        if (!sculptureRef.current) return;

        sculptureRef.current.rotation.y =
            MathUtils.damp(
                sculptureRef.current.rotation.y,
                targetRotation.current,
                8,
                delta
            );
    });

    return (
        <group position={[7, -3.5, -4]}>

            <mesh position={[0, 0.65, 0]}>
                <cylinderGeometry args={[0.85, 1, 1.3, 32]} />

                <meshStandardMaterial
                    color="#29364d"
                    metalness={0.75}
                    roughness={0.3}
                />
            </mesh>

            <group
                ref={sculptureRef}
                position={[0, 2.1, 0]}
                onPointerDown={(event) => {
                    if (event.pointerType !== "mouse") return;
                    if (event.button !== 0) return;

                    event.stopPropagation();

                    dragging.current = true;
                    interactionState.objectDragging = true;

                    lastX.current = event.clientX;
                }}
            >
                <RoundedBox
                    args={[1.2, 1.2, 1.2]}
                    radius={0.08}
                    smoothness={3}
                >
                    <meshPhysicalMaterial
                        color="#52647e"
                        metalness={0.85}
                        roughness={0.25}
                        clearcoat={0.6}
                    />
                </RoundedBox>
                {[0, Math.PI / 2].map((angle) => (
  <mesh
    key={angle}
    rotation={[0, angle, 0]}
  >
    <torusGeometry args={[0.95, 0.025, 8, 48]} />

    <meshStandardMaterial
      color="#38bdf8"
      emissive="#38bdf8"
      emissiveIntensity={1.8}
      toneMapped={false}
    />
  </mesh>
))}
            </group>
<Text
  position={[0, 1.5, 0.95]}
  fontSize={0.13}
  color="#67e8f9"
  anchorX="center"
  anchorY="middle"
>
  DRAG TO ROTATE
</Text>
        </group>
    );
}