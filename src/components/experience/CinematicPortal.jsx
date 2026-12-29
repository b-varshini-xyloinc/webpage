export default function CinematicPortal() {
  return (
    <group position={[0, 0, -3]}>
      <mesh>
        <torusGeometry args={[3.5, 0.12, 32, 128]} />

        <meshStandardMaterial
          color="#8098c5"
          metalness={0.95}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}