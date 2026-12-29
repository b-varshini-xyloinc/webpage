import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";

export default function AnalyticsConversation() {
  const question = useRef(null);
  const answer = useRef(null);

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;
    const progress = (time % 6) / 6;

    if (question.current) {
      question.current.scale.y = MathUtils.damp(
        question.current.scale.y,
        progress < 0.85 ? 1 : 0.01,
        5,
        delta
      );

      question.current.position.y =
        3.3 + Math.sin(time * 1.5) * 0.06;
    }

    if (answer.current) {
      answer.current.scale.y = MathUtils.damp(
        answer.current.scale.y,
        progress > 0.4 && progress < 0.95
          ? 1
          : 0.01,
        5,
        delta
      );

      answer.current.position.y =
        1.8 + Math.sin(time * 1.5) * 0.06;
    }
  });

  return (
    <group>

      {/* Business question */}
      <group
        ref={question}
        position={[-1.3, 3.3, 1.1]}
        scale={[1, 0.01, 1]}
      >
        <mesh>
          <boxGeometry args={[2.6, 0.65, 0.06]} />

          <meshStandardMaterial
            color="#142d45"
            emissive="#164e75"
            emissiveIntensity={0.4}
          />
        </mesh>

        <Text
          position={[0, 0.13, 0.04]}
          fontSize={0.12}
          color="#67e8f9"
        >
          BUSINESS QUESTION
        </Text>

        <Text
          position={[0, -0.1, 0.04]}
          fontSize={0.15}
          color="#ffffff"
          maxWidth={2.4}
          textAlign="center"
        >
          How are sales performing?
        </Text>
      </group>

      {/* AI response */}
      <group
        ref={answer}
        position={[1.3, 1.8, 1.1]}
        scale={[1, 0.01, 1]}
      >
        <mesh>
          <boxGeometry args={[2.6, 0.65, 0.06]} />

          <meshStandardMaterial
            color="#252b50"
            emissive="#4338ca"
            emissiveIntensity={0.4}
          />
        </mesh>

        <Text
          position={[0, 0.13, 0.04]}
          fontSize={0.12}
          color="#a5b4fc"
        >
          AI INSIGHT
        </Text>

        <Text
          position={[0, -0.1, 0.04]}
          fontSize={0.15}
          color="#ffffff"
        >
          Sales trend analysed.
        </Text>
      </group>

      <Text
        position={[0, 1.12, 1.5]}
        fontSize={0.12}
        color="#94a3b8"
      >
        ILLUSTRATIVE DEMONSTRATION
      </Text>

    </group>
  );
}