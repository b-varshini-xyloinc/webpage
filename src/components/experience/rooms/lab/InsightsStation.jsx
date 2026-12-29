import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Line } from "@react-three/drei";
import { MathUtils } from "three";
import { benefits } from "../../../../data/siteContent.js";

const insightsBenefit = benefits.find(
  (benefit) => benefit.icon === "insights"
);

const nodes = Array.from({ length: 24 }, (_, index) => {
  const y = 1 - (index / 23) * 2;

  const radius = Math.sqrt(1 - y * y);

  const angle = index * 2.39996;

  return [
    Math.cos(angle) * radius * 1.2,
    y * 1.2,
    Math.sin(angle) * radius * 1.2
  ];
});

const connections = [];

nodes.forEach((node, i) => {
  nodes.forEach((other, j) => {
    if (j <= i) return;

    const distance = Math.hypot(
      node[0] - other[0],
      node[1] - other[1],
      node[2] - other[2]
    );

    if (distance < 0.95) {
      connections.push([node, other]);
    }
  });
});

export default function InsightsStation() {
  const sphere = useRef(null);
  const coreMaterial = useRef(null);
  const hovered = useRef(false);
  const speed = useRef(0.25);

  useFrame(({ clock }, delta) => {
    if (!sphere.current) return;

    speed.current = MathUtils.damp(
      speed.current,
      hovered.current ? 0.9 : 0.25,
      3,
      delta
    );

    sphere.current.rotation.y +=
      delta * speed.current;

    sphere.current.position.y =
      2.5 + Math.sin(clock.elapsedTime * 1.5) * 0.1;

    if (coreMaterial.current) {
      coreMaterial.current.emissiveIntensity =
        MathUtils.damp(
          coreMaterial.current.emissiveIntensity,
          hovered.current ? 2.5 : 1.2,
          4,
          delta
        );
    }
  });

  return (
    <group
      position={[8, -3.5, 5]}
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
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.5}
          toneMapped={false}
        />
      </mesh>

      {/* Predictive intelligence sphere */}
      <group
        ref={sphere}
        position={[0, 2.5, 0]}
      >
        {nodes.map((position, index) => (
          <mesh key={index} position={position}>
            <sphereGeometry args={[0.065, 12, 8]} />

            <meshBasicMaterial
              color="#a5f3fc"
              toneMapped={false}
            />
          </mesh>
        ))}

        {connections.map((points, index) => (
          <Line
            key={index}
            points={points}
            color="#38bdf8"
            lineWidth={1}
            transparent
            opacity={0.55}
          />
        ))}

        {/* Central intelligence core */}
        <mesh>
          <icosahedronGeometry args={[0.45, 1]} />

          <meshStandardMaterial
            ref={coreMaterial}
            color="#818cf8"
            emissive="#818cf8"
            emissiveIntensity={1.2}
            metalness={0.5}
            roughness={0.25}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Original website content */}
      <Text
        position={[0, 4.9, 0]}
        fontSize={0.45}
        color="#164e75"
      >
        {insightsBenefit.title}
      </Text>

      <Text
        position={[0, 4.4, 0]}
        fontSize={0.22}
        maxWidth={4.8}
        textAlign="center"
        color="#164e75"
      >
        {insightsBenefit.text}
      </Text>
    </group>
  );
}