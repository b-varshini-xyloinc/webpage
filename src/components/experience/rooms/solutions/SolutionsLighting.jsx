export default function SolutionsLighting() {
  return (
    <group>
      {/* Ceiling lighting frames */}
      {[-10, 0, 10].map((z) => (
        <group key={z} position={[0, 4.25, z]}>

          {[-10, 10].map((x) => (
            <mesh key={x} position={[x, 0, 0]}>
              <boxGeometry args={[0.08, 0.06, 6]} />

              <meshBasicMaterial
                color="#67e8f9"
                toneMapped={false}
              />
            </mesh>
          ))}

          {[-3, 3].map((edge) => (
            <mesh key={edge} position={[0, 0, edge]}>
              <boxGeometry args={[20, 0.06, 0.08]} />

              <meshBasicMaterial
                color="#818cf8"
                toneMapped={false}
              />
            </mesh>
          ))}

        </group>
      ))}

      {/* Illuminated pathway edges */}
      {[-3.5, 3.5].map((x) => (
        <mesh key={x} position={[x, -3.47, 0]}>
          <boxGeometry args={[0.05, 0.025, 28]} />

          <meshBasicMaterial
            color="#67e8f9"
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}
