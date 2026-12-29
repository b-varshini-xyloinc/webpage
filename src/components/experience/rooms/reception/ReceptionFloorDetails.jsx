export default function ReceptionFloorDetails() {
  return (
    <group position={[0, -3.48, 0]}>

      {[-9, -6, -3, 0, 3, 6, 9].map((x) => (
        <mesh key={`x-${x}`} position={[x, 0, 0]}>
          <boxGeometry args={[0.025, 0.01, 18]} />

          <meshStandardMaterial
            color="#687386"
            metalness={0.3}
            roughness={0.5}
          />
        </mesh>
      ))}

      {[-6, -3, 0, 3, 6].map((z) => (
        <mesh key={`z-${z}`} position={[0, 0, z]}>
          <boxGeometry args={[26, 0.01, 0.025]} />

          <meshStandardMaterial
            color="#687386"
            metalness={0.3}
            roughness={0.5}
          />
        </mesh>
      ))}

      {[-12, 12].map((x) => (
        <mesh key={`border-${x}`} position={[x, 0, 0]}>
          <boxGeometry args={[0.12, 0.015, 18]} />

          <meshStandardMaterial
            color="#a5afc0"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
      ))}

    </group>
  );
}