export default function IndustryLighting() {
  return (
    <group>

      {/* Ceiling lighting strips */}
      {[-9, 0, 9].map((z) => (
        <mesh
          key={z}
          position={[0, 4.25, z]}
        >
          <boxGeometry args={[34, 0.06, 0.1]} />

          <meshStandardMaterial
            color="#a7f3d0"
            emissive="#34d399"
            emissiveIntensity={3}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Illuminated pathway edges */}
      {[-3.5, 3.5].map((z) => (
        <mesh
          key={z}
          position={[0, -3.47, z]}
        >
          <boxGeometry args={[34, 0.025, 0.06]} />

          <meshStandardMaterial
            color="#34d399"
            emissive="#34d399"
            emissiveIntensity={2.5}
            toneMapped={false}
          />
        </mesh>
      ))}

    </group>
  );
}