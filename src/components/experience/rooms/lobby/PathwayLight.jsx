import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";

export default function PathwayLight({ x, z, color }) {
  const materialRef = useRef(null);

  useFrame(({ camera }, delta) => {
    if (!materialRef.current) return;

    const distanceAhead = camera.position.z - z;

    const shouldActivate = distanceAhead <= 14;

    const targetIntensity = shouldActivate ? 3 : 0;

    materialRef.current.emissiveIntensity = MathUtils.damp(
      materialRef.current.emissiveIntensity,
      targetIntensity,
      10,
      delta
    );
  });

  return (
    <mesh position={[x, 0.5, z]}>
      <boxGeometry args={[0.08, 5.8, 0.18]} />

      <meshStandardMaterial
        ref={materialRef}
        color="#080d19"
        emissive={color}
        emissiveIntensity={0}
        toneMapped={false}
      />
    </mesh>
  );
}