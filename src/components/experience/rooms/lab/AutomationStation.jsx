import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";
import { benefits } from "../../../../data/siteContent.js";

const automationBenefit = benefits.find(
  (benefit) => benefit.icon === "automation"
);

export default function AutomationStation() {
  const hovered = useRef(false);
  const particles = useRef([]);
  const core = useRef(null);

  const progress = useRef(0);
  const speed = useRef(0.25);

  useFrame((_, delta) => {
    speed.current = MathUtils.damp(
      speed.current,
      hovered.current ? 0.85 : 0.25,
      3,
      delta
    );

    progress.current =
      (progress.current + delta * speed.current) % 1;

    particles.current.forEach((particle, index) => {
      if (!particle) return;

      const movement =
        (progress.current + index / 6) % 1;

      particle.position.x = -1.8 + movement * 3.6;
    });

    if (core.current) {
      core.current.rotation.y += delta * speed.current;

      core.current.material.emissiveIntensity =
        MathUtils.damp(
          core.current.material.emissiveIntensity,
          hovered.current ? 2.5 : 1.2,
          4,
          delta
        );
    }
  });

  return (
    <group
      position={[8, -3.5, -4]}
      onPointerOver={() => {
        hovered.current = true;
      }}
      onPointerOut={() => {
        hovered.current = false;
      }}
    >
      {/* Supporting platform */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[5, 1, 2.8]} />

        <meshStandardMaterial
          color="#52647e"
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>

      {/* Connecting energy line */}
      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[3.6, 0.035, 0.035]} />

        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Input and output nodes */}
      {[-1.8, 1.8].map((x) => (
        <mesh key={x} position={[x, 2, 0]}>
          <sphereGeometry args={[0.45, 24, 16]} />

          <meshStandardMaterial
            color="#38bdf8"
            metalness={0.4}
            roughness={0.25}
            emissive="#164e75"
            emissiveIntensity={1.2}
          />
        </mesh>
      ))}

      {/* Rotating central AI core */}
      <mesh ref={core} position={[0, 2, 0]}>
        <icosahedronGeometry args={[0.65, 0]} />

        <meshStandardMaterial
          color="#818cf8"
          emissive="#818cf8"
          emissiveIntensity={1.2}
          metalness={0.5}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>

      {/* Moving energy particles */}
      {Array.from({ length: 6 }, (_, index) => (
        <mesh
          key={index}
          ref={(element) => {
            particles.current[index] = element;
          }}
          position={[-1.8, 2, 0]}
        >
          <sphereGeometry args={[0.065, 8, 8]} />

          <meshBasicMaterial
            color="#a5f3fc"
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Original website content */}
      <Text
        position={[0, 4.7, 0]}
        fontSize={0.45}
        color="#164e75"
      >
        {automationBenefit.title}
      </Text>

      <Text
        position={[0, 4.05, 0]}
        fontSize={0.22}
        maxWidth={4.8}
        textAlign="center"
        color="#164e75"
      >
        {automationBenefit.text}
      </Text>

    </group>
  );
}