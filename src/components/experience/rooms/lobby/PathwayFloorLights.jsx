import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";

const positions = [12, 8, 4, 0, -4, -8, -12];

function FloorLight({ x, z, color }) {
  const material = useRef(null);

  useFrame(({ camera }, delta) => {
    if (!material.current) return;

    const shouldActivate =
      camera.position.z <= z + 16;

    material.current.emissiveIntensity =
      MathUtils.damp(
        material.current.emissiveIntensity,
        shouldActivate ? 2.5 : 0,
        6,
        delta
      );
  });

  return (
    <mesh position={[x, -3.46, z]}>
      <boxGeometry args={[0.12, 0.04, 3.5]} />

      <meshStandardMaterial
        ref={material}
        color="#101827"
        emissive={color}
        emissiveIntensity={0}
        toneMapped={false}
      />
    </mesh>
  );
}

export default function PathwayFloorLights() {
  return (
    <group>
      {positions.map((z) => (
        <group key={z}>
          <FloorLight
            x={-3.5}
            z={z}
            color="#38bdf8"
          />

          <FloorLight
            x={3.5}
            z={z}
            color="#a855f7"
          />
        </group>
      ))}
    </group>
  );
}