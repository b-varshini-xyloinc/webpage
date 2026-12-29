import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";

export default function SolutionsEntrance() {
  const leftDoor = useRef(null);
  const rightDoor = useRef(null);

  useFrame(({ camera }, delta) => {
    if (!leftDoor.current || !rightDoor.current) return;

    const shouldOpen =
      Math.abs(camera.position.x - 9.5) < 3 &&
      Math.abs(camera.position.z + 57) < 9;

    leftDoor.current.position.x = MathUtils.damp(
      leftDoor.current.position.x,
      shouldOpen ? -3.75 : -1.25,
      4,
      delta
    );

    rightDoor.current.position.x = MathUtils.damp(
      rightDoor.current.position.x,
      shouldOpen ? 3.75 : 1.25,
      4,
      delta
    );
  });

  return (
    <group position={[0, -3.5, -12]}>

      {/* Metallic entrance pillars */}
      {[-2.4, 2.4].map((x) => (
        <mesh key={x} position={[x, 3, 0]}>
          <boxGeometry args={[0.2, 6, 0.65]} />

          <meshStandardMaterial
            color="#29364d"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Upper frame */}
      <mesh position={[0, 5.9, 0]}>
        <boxGeometry args={[5, 0.2, 0.65]} />

        <meshStandardMaterial
          color="#29364d"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Automatic sliding doors */}
      <mesh
        ref={leftDoor}
        position={[-1.25, 2.9, -0.25]}
      >
        <boxGeometry args={[2.48, 5.8, 0.16]} />

        <meshStandardMaterial
          color="#344155"
          metalness={0.65}
          roughness={0.25}
        />
      </mesh>

      <mesh
        ref={rightDoor}
        position={[1.25, 2.9, -0.25]}
      >
        <boxGeometry args={[2.48, 5.8, 0.16]} />

        <meshStandardMaterial
          color="#344155"
          metalness={0.65}
          roughness={0.25}
        />
      </mesh>

      {/* Entrance illumination */}
      <mesh position={[0, 6.1, 0.2]}>
        <boxGeometry args={[4.8, 0.035, 0.08]} />

        <meshStandardMaterial
          color="#67e8f9"
          emissive="#67e8f9"
          emissiveIntensity={1.5}
          toneMapped={false}
        />
      </mesh>

      <Text
        position={[0, 6.65, 0.2]}
        fontSize={0.28}
        color="#164e75"
        letterSpacing={0.08}
      >
        AI SOLUTIONS CENTRE
      </Text>

    </group>
  );
}