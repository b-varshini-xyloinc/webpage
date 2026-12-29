import { RoundedBox, Text } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";

export default function ReceptionBrandWall() {
  const blueLight = useRef(null);
  const violetLight = useRef(null);

  useFrame(({ camera }, delta) => {
    if (!blueLight.current || !violetLight.current) return;

    const target = camera.position.z <= -10 ? 2.5 : 0;

    blueLight.current.emissiveIntensity = MathUtils.damp(
      blueLight.current.emissiveIntensity,
      target,
      3,
      delta
    );

    violetLight.current.emissiveIntensity = MathUtils.damp(
      violetLight.current.emissiveIntensity,
      target,
      3,
      delta
    );
  });

  return (
    <group position={[0, 1.8, -8.65]}>

      <RoundedBox
        args={[11, 3.4, 0.3]}
        radius={0.15}
        smoothness={4}
      >
        <meshPhysicalMaterial
          color="#101827"
          metalness={0.65}
          roughness={0.3}
          clearcoat={0.4}
        />
      </RoundedBox>
      <mesh position={[-5.3, 0, 0.18]}>
  <boxGeometry args={[0.06, 3, 0.04]} />

  <meshStandardMaterial
    ref={blueLight}
    color="#080d19"
    emissive="#38bdf8"
    emissiveIntensity={0}
    toneMapped={false}
  />
</mesh>

<mesh position={[5.3, 0, 0.18]}>
  <boxGeometry args={[0.06, 3, 0.04]} />

  <meshStandardMaterial
    ref={violetLight}
    color="#080d19"
    emissive="#a855f7"
    emissiveIntensity={0}
    toneMapped={false}
  />
</mesh>

      <Text
        position={[0, 0.35, 0.2]}
        fontSize={0.85}
        color="#e8f0ff"
        letterSpacing={0.1}
        anchorX="center"
        anchorY="middle"
      >
        XYLO4AI
      </Text>

      <Text
        position={[0, -0.65, 0.2]}
        fontSize={0.25}
        color="#67e8f9"
        letterSpacing={0.2}
        anchorX="center"
        anchorY="middle"
      >
        RECEPTION
      </Text>

    </group>
  );
}