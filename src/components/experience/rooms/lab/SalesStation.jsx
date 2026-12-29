import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";
import { benefits } from "../../../../data/siteContent.js";

const heights = [0.8, 1.4, 2, 2.8];

const salesBenefit = benefits.find(
  (benefit) => benefit.icon === "sales"
);

export default function SalesStation() {
  const bars = useRef([]);
  const hovered = useRef(false);

  const [active, setActive] = useState(false);

  useFrame(({ clock }, delta) => {
  const time = clock.elapsedTime;

  bars.current.forEach((bar, index) => {
    if (!bar) return;

    const pulse =
      Math.sin(time * 1.5 + index * 0.6) * 0.12;

    const target = hovered.current || active
      ? heights[index] * 1.2 + pulse
      : heights[index] * 0.8 + pulse;

    bar.scale.y = MathUtils.damp(
      bar.scale.y,
      target,
      4,
      delta
    );

    bar.position.y = 1 + bar.scale.y / 2;

    bar.material.emissiveIntensity = MathUtils.damp(
      bar.material.emissiveIntensity,
      hovered.current || active ? 2 : 0.8,
      4,
      delta
    );
  });
});
  return (
    <group position={[-8, -3.5, -4]}>

      {/* Supporting platform */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[5, 1, 2.8]} />

        <meshStandardMaterial
          color="#52647e"
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>

      {/* Interactive sales bars */}
      {heights.map((height, index) => (
        <mesh
          key={index}
          ref={(element) => {
            bars.current[index] = element;
          }}
          position={[
            -1.65 + index * 1.1,
            1 + height * 0.2,
            0
          ]}
          scale={[1, height * 0.4, 1]}
          onPointerOver={() => {
            hovered.current = true;
          }}
          onPointerOut={() => {
            hovered.current = false;
          }}
          onClick={(event) => {
            event.stopPropagation();
            setActive((previous) => !previous);
          }}
        >
          <boxGeometry args={[0.7, 1, 0.7]} />

          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.8}
            metalness={0.3}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Original website title */}
      <Text
        position={[0, 4.7, 0]}
        fontSize={0.45}
        color="#164e75"
        anchorX="center"
      >
        {salesBenefit.title}
      </Text>

      {/* Original website description */}
      <Text
        position={[0, 4.05, 0]}
        fontSize={0.22}
        maxWidth={4.8}
        textAlign="center"
        color="#164e75"
      >
        {salesBenefit.text}
      </Text>

    </group>
  );
}