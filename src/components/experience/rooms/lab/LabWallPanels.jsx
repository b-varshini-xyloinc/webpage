export default function LabWallPanels() {
  return (
    <group>
      {[-12.75, 12.75].map((x) => (
        <group key={x}>
          {[-9, -3, 3, 9].map((z) => (
            <mesh
              key={z}
              position={[x, 0.5, z]}
            >
              <boxGeometry args={[0.15, 6.8, 5.6]} />

              <meshStandardMaterial
                color="#b8c5d9"
                metalness={0.45}
                roughness={0.35}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}