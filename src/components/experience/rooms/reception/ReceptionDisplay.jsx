import { RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";
import displayTexture from "./ReceptionDisplayTexture.js";

export default function ReceptionDisplay() {
    const blueEdge = useRef(null);
    const violetEdge = useRef(null);
    const hovered = useRef(false);

    useFrame(({ camera }, delta) => {
        const hasArrived = camera.position.z <= -12;

        const target = hasArrived
            ? (hovered.current ? 3 : 1.2)
            : 0;

        if (blueEdge.current) {
            blueEdge.current.emissiveIntensity = MathUtils.damp(
                blueEdge.current.emissiveIntensity,
                target,
                3,
                delta
            );
        }

        if (violetEdge.current) {
            violetEdge.current.emissiveIntensity = MathUtils.damp(
                violetEdge.current.emissiveIntensity,
                target,
                3,
                delta
            );
        }
    });

    return (
        <group
            position={[12.65, 0.5, -3]}
            rotation={[0, -Math.PI / 2, 0]}
        >
            <RoundedBox
                args={[8, 4.8, 0.3]}
                radius={0.12}
                smoothness={4}
            >
                <meshPhysicalMaterial
                    color="#29364d"
                    metalness={0.75}
                    roughness={0.3}
                    clearcoat={0.5}
                />
            </RoundedBox>

           <mesh
  position={[0, 0, 0.17]}
  onPointerOver={() => {
    hovered.current = true;
  }}
  onPointerOut={() => {
    hovered.current = false;
  }}
  onClick={(event) => {
  event.stopPropagation();

  console.log("Display clicked");
  console.log("Camera Z:", event.camera.position.z);

  if (event.camera.position.z > -12) return;

  window.dispatchEvent(
    new CustomEvent("reception-view", {
      detail: "display"
    })
  );

  console.log("Camera focus requested");
}}
>
                <planeGeometry args={[7.6, 4.4]} />

                <meshBasicMaterial
                    map={displayTexture}
                    toneMapped={false}
                />
            </mesh>

            <mesh position={[-3.9, 0, 0.18]}>
                <boxGeometry args={[0.045, 4.4, 0.04]} />

                <meshStandardMaterial
                    ref={blueEdge}
                    color="#101827"
                    emissive="#38bdf8"
                    emissiveIntensity={0}
                    toneMapped={false}
                />
            </mesh>

            <mesh position={[3.9, 0, 0.18]}>
                <boxGeometry args={[0.045, 4.4, 0.04]} />

                <meshStandardMaterial
                    ref={violetEdge}
                    color="#101827"
                    emissive="#a855f7"
                    emissiveIntensity={0}
                    toneMapped={false}
                />
            </mesh>
        </group>
    );
}