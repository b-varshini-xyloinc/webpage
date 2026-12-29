import { RoundedBox } from "@react-three/drei";

export default function ReceptionMonitor() {
  return (
    <group position={[1.8, 2.46, -0.2]}>

      <RoundedBox
        args={[0.85, 0.08, 0.5]}
        radius={0.03}
        smoothness={3}
        position={[0, 0.04, 0]}
      >
        <meshStandardMaterial
          color="#29364d"
          metalness={0.8}
          roughness={0.3}
        />
      </RoundedBox>

      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[0.12, 0.6, 0.12]} />

        <meshStandardMaterial
          color="#52647e"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      <RoundedBox
        args={[1.65, 1, 0.1]}
        radius={0.045}
        smoothness={4}
        position={[0, 1, 0]}
      >
        <meshPhysicalMaterial
  color="#b8c5d9"
  metalness={0.65}
  roughness={0.25}
  clearcoat={0.5}
/>
      </RoundedBox>

      <mesh position={[0, 1, 0.06]}>
        <planeGeometry args={[1.53, 0.88]} />

<meshBasicMaterial color="#164e75" />
      </mesh>
    
     

    </group>
  );
}
