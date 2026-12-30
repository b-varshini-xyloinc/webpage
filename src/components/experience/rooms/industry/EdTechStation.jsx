import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";
import { industries } from "../../../../data/siteContent.js";

const industry = industries.find(
  ([name]) => name === "EdTech"
);

function StudentDesk({ position }) {
  return (
    <group position={position}>

      {/* Desk surface */}
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[1, 0.1, 0.65]} />
        <meshStandardMaterial color="#c49a6c" />
      </mesh>

      {/* Desk legs */}
      {[-0.4, 0.4].map((x) =>
        [-0.25, 0.25].map((z) => (
          <mesh
            key={`${x}-${z}`}
            position={[x, 0.3, z]}
          >
            <boxGeometry args={[0.06, 0.6, 0.06]} />
            <meshStandardMaterial color="#64748b" />
          </mesh>
        ))
      )}

      {/* Chair seat */}
      <mesh position={[0, 0.35, 0.65]}>
        <boxGeometry args={[0.55, 0.08, 0.5]} />
        <meshStandardMaterial color="#2563eb" />
      </mesh>

      {/* Chair support */}
      <mesh position={[0, 0.16, 0.65]}>
        <boxGeometry args={[0.4, 0.32, 0.4]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>

      {/* Chair backrest */}
      <mesh position={[0, 0.65, 0.88]}>
        <boxGeometry args={[0.55, 0.6, 0.08]} />
        <meshStandardMaterial color="#2563eb" />
      </mesh>

      {/* Notebook */}
      <mesh position={[0, 0.72, 0]}>
        <boxGeometry args={[0.35, 0.035, 0.45]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>

    </group>
  );
}

export default function EdTechStation() {
  const explanation = useRef(null);
  const hovered = useRef(false);
  const lessonTime = useRef(0);
  const speed = useRef(1);

  useFrame((_, delta) => {
    speed.current = MathUtils.damp(
      speed.current,
      hovered.current ? 1.5 : 1,
      3,
      delta
    );

    lessonTime.current += delta * speed.current;

    const time = lessonTime.current % 8;

    if (explanation.current) {
      explanation.current.scale.y = MathUtils.damp(
        explanation.current.scale.y,
        time > 2.5 && time < 7.5 ? 1 : 0.001,
        5,
        delta
      );
    }
  });

  return (
    <group
      position={[8, -3.5, 8]}
      rotation={[0, Math.PI * 0.75, 0]}
      onPointerOver={() => {
        hovered.current = true;
      }}
      onPointerOut={() => {
        hovered.current = false;
      }}
    >

      {/* Classroom floor */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[6.4, 0.2, 5.2]} />
        <meshStandardMaterial color="#c4b5a5" />
      </mesh>

      {/* Classroom back wall */}
      <mesh position={[0, 1.8, -2.5]}>
        <boxGeometry args={[6.4, 3.2, 0.15]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>

      {/* Student desks */}
      {[-1.8, 0, 1.8].map((x) =>
        [-0.5, 1.1].map((z) => (
          <StudentDesk
            key={`${x}-${z}`}
            position={[x, 0.2, z]}
          />
        ))
      )}

      {/* Digital smartboard */}
      <mesh position={[0, 2.1, -2.35]}>
        <boxGeometry args={[4.8, 1.9, 0.12]} />
        <meshStandardMaterial color="#17253b" />
      </mesh>

      <Text
        position={[0, 2.75, -2.27]}
        fontSize={0.22}
        color="#67e8f9"
      >
        AI LEARNING ASSISTANT
      </Text>

      <Text
        position={[0, 2.3, -2.27]}
        fontSize={0.23}
        color="#ffffff"
      >
        What is photosynthesis?
      </Text>

      {/* Automatic AI explanation */}
      <group
        ref={explanation}
        position={[0, 1.75, -2.27]}
        scale={[1, 0.001, 1]}
      >
        <Text
          fontSize={0.19}
          maxWidth={4.2}
          textAlign="center"
          color="#a7f3d0"
        >
          Plants use sunlight, water and carbon
          dioxide to make food.
        </Text>
      </group>

      {/* Original website content */}
      <Text
        position={[0, 4.6, 0]}
        fontSize={0.42}
        color="#e8f0ff"
      >
        {industry[0]}
      </Text>

      <Text
        position={[0, 4.05, 0]}
        fontSize={0.22}
        maxWidth={5.5}
        textAlign="center"
        color="#a7f3d0"
      >
        {industry[1]}
      </Text>

    </group>
  );
}