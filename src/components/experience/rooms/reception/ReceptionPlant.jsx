export default function ReceptionPlant({ position }) {
  return (
    <group position={position}>

      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.6, 0.45, 1, 32]} />

        <meshStandardMaterial
          color="#29364d"
          metalness={0.65}
          roughness={0.35}
        />
      </mesh>

      <mesh position={[0, 1.01, 0]}>
        <cylinderGeometry args={[0.53, 0.53, 0.04, 32]} />

        <meshStandardMaterial
          color="#30251c"
          roughness={1}
        />
      </mesh>

      <mesh position={[0, 1.9, 0]}>
        <cylinderGeometry args={[0.035, 0.06, 1.8, 8]} />

        <meshStandardMaterial
          color="#416b35"
          roughness={0.9}
        />
      </mesh>

      {Array.from({ length: 8 }, (_, i) => {
        const angle = i * 2.4;

        return (
          <group
            key={i}
            position={[0, 1.3 + i * 0.2, 0]}
            rotation={[0, angle, 0]}
          >
            <mesh
              position={[0.38, 0.25, 0]}
              rotation={[0, 0, -0.65]}
              scale={[0.23, 0.65, 0.055]}
            >
              <sphereGeometry args={[1, 16, 12]} />

              <meshStandardMaterial
                color={i % 2 === 0 ? "#387b45" : "#52965a"}
                roughness={0.65}
                metalness={0}
              />
            </mesh>
          </group>
        );
      })}

    </group>
  );
}