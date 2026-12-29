import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";


function CeilingDownlight({ position }) {
  return (
    <group position={position}>

      <mesh>
        <cylinderGeometry args={[0.24, 0.24, 0.08, 24]} />

        <meshStandardMaterial
          color="#94a3b8"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      <mesh position={[0, -0.045, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.025, 24]} />

        <meshStandardMaterial
          color="#e8f0ff"
          emissive="#e8f0ff"
          emissiveIntensity={1.5}
          toneMapped={false}
        />
      </mesh>

    </group>
  );
}
export default function ReceptionCeiling() {
    const ceilingLight = useRef(null);

    useFrame(({ camera }, delta) => {
        if (!ceilingLight.current) return;

        const target =
            camera.position.z <= -8 ? 2.5 : 0;

        ceilingLight.current.emissiveIntensity =
            MathUtils.damp(
                ceilingLight.current.emissiveIntensity,
                target,
                4,
                delta
            );
    });

    return (
        <group position={[0, 4.05, -1]}>

            <mesh scale={[1.5, 1, 1]}>
                <cylinderGeometry args={[6, 6, 0.3, 64]} />

                <meshPhysicalMaterial
                    color="#dce1eb"
                    metalness={0.25}
                    roughness={0.35}
                    clearcoat={0.4}
                />
            </mesh>

            <mesh
                position={[0, -0.22, 0]}
                scale={[1.5, 1, 1]}
            >
                <cylinderGeometry args={[5.5, 5.5, 0.18, 64]} />

                <meshStandardMaterial
                    color="#29364d"
                    metalness={0.55}
                    roughness={0.35}
                />
            </mesh>
            <mesh
                position={[0, -0.18, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                scale={[1.5, 1, 1]}
            >
                <torusGeometry args={[5.75, 0.045, 8, 96]} />

                <meshStandardMaterial
                    ref={ceilingLight}
                    color="#29364d"
                    emissive="#a5b4fc"
                    emissiveIntensity={0}
                    toneMapped={false}
                />
            </mesh>
            {Array.from({ length: 6 }, (_, i) => {
  const angle = (i / 6) * Math.PI * 2;

  return (
    <CeilingDownlight
      key={i}
      position={[
        Math.cos(angle) * 6.8,
        -0.34,
        Math.sin(angle) * 4.2
      ]}
    />
  );
})}
<mesh
  position={[0, -0.12, 0]}
  rotation={[-Math.PI / 2, 0, 0]}
  scale={[1.5, 1, 1]}
>
  <torusGeometry args={[6, 0.065, 8, 96]} />

  <meshPhysicalMaterial
    color="#a8b5c9"
    metalness={0.9}
    roughness={0.22}
    clearcoat={0.6}
    envMapIntensity={1.2}
  />
</mesh>
        </group>
    );
}