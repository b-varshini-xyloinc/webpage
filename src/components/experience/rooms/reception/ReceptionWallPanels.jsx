import { RoundedBox } from "@react-three/drei";

const panelPositions = [-11, -8];

export default function ReceptionWallPanels() {
  return (
    <group>
      {panelPositions.map((x) => (
        <group key={x} position={[x, 0.5, -8.5]}>

          <RoundedBox
            args={[2.5, 7.2, 0.35]}
            radius={0.08}
            smoothness={3}
          >
            <meshStandardMaterial
              color="#29364d"
              metalness={0.65}
              roughness={0.35}
            />
          </RoundedBox>

          <mesh position={[0, 0, 0.2]}>
            <boxGeometry args={[1.9, 6.6, 0.08]} />

            <meshStandardMaterial
              color="#111827"
              metalness={0.5}
              roughness={0.4}
            />
          </mesh>

          <mesh position={[0, 0, 0.26]}>
            <boxGeometry args={[0.045, 6, 0.04]} />

            <meshStandardMaterial
              color={x < 0 ? "#38bdf8" : "#a855f7"}
              emissive={x < 0 ? "#38bdf8" : "#a855f7"}
              emissiveIntensity={1.5}
              toneMapped={false}
            />
          </mesh>

        </group>
      ))}
    </group>
  );
}