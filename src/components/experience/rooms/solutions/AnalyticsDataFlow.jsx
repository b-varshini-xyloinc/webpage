import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils, Vector3 } from "three";

const input = new Vector3(-1.3, 3.3, 1.1);
const core = new Vector3(0, 2.5, 0);
const output = new Vector3(1.3, 1.8, 1.1);

export default function AnalyticsDataFlow({ hovered }) {
  const particles = useRef([]);
  const progress = useRef(0);
  const speed = useRef(0.4);

  useFrame((_, delta) => {
    speed.current = MathUtils.damp(
      speed.current,
      hovered.current ? 1 : 0.4,
      3,
      delta
    );

    progress.current =
      (progress.current + delta * speed.current) % 1;

    particles.current.forEach((particle, index) => {
      if (!particle) return;

      const movement =
        (progress.current + (index % 5) / 5) % 1;

      if (index < 5) {
        particle.position.lerpVectors(
          input,
          core,
          movement
        );
      } else {
        particle.position.lerpVectors(
          core,
          output,
          movement
        );
      }
    });
  });

  return (
    <group>
      {Array.from({ length: 10 }, (_, index) => (
        <mesh
          key={index}
          ref={(element) => {
            particles.current[index] = element;
          }}
        >
          <sphereGeometry args={[0.045, 8, 8]} />

          <meshBasicMaterial
            color={index < 5 ? "#67e8f9" : "#a78bfa"}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}