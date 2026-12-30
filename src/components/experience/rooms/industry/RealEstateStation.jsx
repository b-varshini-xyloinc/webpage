import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";
import { industries } from "../../../../data/siteContent.js";

const industry = industries.find(
  ([name]) => name === "Real Estate"
);

function Apartment({ position, height }) {
  return (
    <group position={position}>

      {/* Building structure */}
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[1.4, height, 1.5]} />

        <meshStandardMaterial
          color="#e2ddd3"
          roughness={0.65}
        />
      </mesh>

      {/* Flat rooftop */}
      <mesh position={[0, height + 0.06, 0]}>
        <boxGeometry args={[1.55, 0.12, 1.65]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>

      {/* Windows and balconies */}
      {Array.from(
        { length: Math.floor(height / 0.5) },
        (_, floor) => (
          <group
            key={floor}
            position={[0, 0.3 + floor * 0.5, 0]}
          >

            {[-0.36, 0.36].map((x) => (
              <mesh
                key={x}
                position={[x, 0, 0.76]}
              >
                <planeGeometry args={[0.42, 0.3]} />

                <meshStandardMaterial
                  color="#40566b"
                  emissive="#e8c98a"
                  emissiveIntensity={0.35}
                  roughness={0.2}
                />
              </mesh>
            ))}

            {/* Balcony */}
            <mesh position={[0, -0.19, 0.88]}>
              <boxGeometry args={[1.3, 0.07, 0.3]} />
              <meshStandardMaterial color="#b8b3aa" />
            </mesh>

          </group>
        )
      )}
    </group>
  );
}

function GardenTree({ position }) {
  return (
    <group position={position}>

      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 0.44, 6]} />
        <meshStandardMaterial color="#795548" />
      </mesh>

      <mesh position={[0, 0.58, 0]}>
        <icosahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial color="#47834b" />
      </mesh>

    </group>
  );
}

export default function RealEstateStation() {
  const car = useRef(null);
  const hovered = useRef(false);
  const progress = useRef(0);
  const speed = useRef(0.12);
  

  useFrame((_, delta) => {
    speed.current = MathUtils.damp(
      speed.current,
      hovered.current ? 0.22 : 0.12,
      3,
      delta
    );

    progress.current =
      (progress.current + delta * speed.current) % 1;

    if (car.current) {
      const angle = progress.current * Math.PI * 2;

      car.current.position.x = Math.cos(angle) * 2.2;
      car.current.position.z = 1.6 + Math.sin(angle) * 0.4;

      car.current.rotation.y = Math.atan2(
        -Math.sin(angle) * 2.2,
        Math.cos(angle) * 0.4
      );
    }
  });

  return (
    <group
      position={[8, -3.5, -8]}
      rotation={[0, Math.PI / 4, 0]}
      onPointerOver={() => {
        hovered.current = true;
      }}
      onPointerOut={() => {
        hovered.current = false;
      }}
    >

      {/* Residential land */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[6.4, 0.2, 5.2]} />
        <meshStandardMaterial color="#66885b" />
      </mesh>

      {/* Residential apartments */}
      <Apartment
        position={[-1.9, 0.2, -0.65]}
        height={2.2}
      />

      <Apartment
        position={[0, 0.2, -0.65]}
        height={3.1}
      />

      <Apartment
        position={[1.9, 0.2, -0.65]}
        height={2.6}
      />

      {/* Driveway */}
      <mesh position={[0, 0.215, 1.6]}>
        <boxGeometry args={[6, 0.025, 1.5]} />
        <meshStandardMaterial color="#343a40" />
      </mesh>

      {/* Road markings */}
      {[-2, -1, 0, 1, 2].map((x) => (
        <mesh key={x} position={[x, 0.232, 1.6]}>
          <boxGeometry args={[0.45, 0.008, 0.04]} />
          <meshBasicMaterial color="#e2e8f0" />
        </mesh>
      ))}

      {/* Garden trees */}
      {[-2.7, -0.95, 0.95, 2.7].map((x) => (
        <GardenTree
          key={x}
          position={[x, 0.2, 0.65]}
        />
      ))}

      {/* Moving vehicle */}
      <group ref={car} position={[2.2, 0.24, 1.6]}>

        <mesh position={[0, 0.13, 0]}>
          <boxGeometry args={[0.3, 0.2, 0.6]} />
          <meshStandardMaterial color="#2563eb" />
        </mesh>

        <mesh position={[0, 0.28, -0.03]}>
          <boxGeometry args={[0.25, 0.13, 0.3]} />
          <meshStandardMaterial color="#93c5fd" />
        </mesh>

        {/* Vehicle wheels */}
        {[-0.16, 0.16].map((x) =>
          [-0.19, 0.19].map((z) => (
            <mesh
              key={`${x}-${z}`}
              position={[x, 0.07, z]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.08, 0.08, 0.06, 12]} />
              <meshStandardMaterial color="#111827" />
            </mesh>
          ))
        )}

      </group>

      {/* Original website content */}
      <Text
        position={[0, 4.6, 0]}
        fontSize={0.42}
        color="#e8f0ff"
      >
        {industry[0]}
      </Text>

      <Text
        position={[0, 4.05, 0]}
        fontSize={0.22}
        maxWidth={5.5}
        textAlign="center"
        color="#a7f3d0"
      >
        {industry[1]}
      </Text>

    </group>
  );
}