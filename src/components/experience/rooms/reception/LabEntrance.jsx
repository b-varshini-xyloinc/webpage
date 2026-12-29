import { Text } from "@react-three/drei";

export default function LabEntrance() {
  return (
    <group position={[9.5, -3.5, -9]}>

      {[-2.4, 2.4].map((x) => (
        <mesh key={x} position={[x, 3, 0]}>
          <boxGeometry args={[0.2, 6, 0.65]} />

          <meshStandardMaterial
            color="#a8b5c9"
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>
      ))}

      <mesh position={[0, 5.9, 0]}>
        <boxGeometry args={[5, 0.2, 0.65]} />

        <meshStandardMaterial
          color="#a8b5c9"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      <Text
        position={[0, 6.5, 0.2]}
        fontSize={0.25}
        color="#67e8f9"
        letterSpacing={0.12}
        anchorX="center"
        anchorY="middle"
      >
AI INNOVATION LAB
      </Text>

    </group>
  );
}