export default function LabLighting() {
  return (
    <group>
      {[-8, 8].map((x) => (
        <mesh
          key={x}
          position={[x, 4.25, 0]}
        >
          <boxGeometry args={[0.15, 0.08, 22]} />

          <meshStandardMaterial
            color="#67e8f9"
            emissive="#67e8f9"
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </mesh>
      ))}

      {[-4, 4].map((x) => (
        <mesh
          key={x}
          position={[x, -3.47, 0]}
        >
          <boxGeometry args={[0.06, 0.025, 22]} />

          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={1.2}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}