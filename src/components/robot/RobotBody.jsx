import { Vector2, SplineCurve } from "three";

const bodyCurve = new SplineCurve([
    new Vector2(0, -1.4),
    new Vector2(0.25, -1.3),
    new Vector2(0.45, -1.05),
    new Vector2(0.65, -0.65),
    new Vector2(0.78, -0.2),
    new Vector2(0.85, 0.25),
    new Vector2(0.8, 0.5),
    new Vector2(0.55, 0.65),
    new Vector2(0, 0.7)
]);

const bodyPoints = bodyCurve.getPoints(80);
export default function RobotBody() {
    return (
        <group>

            <mesh position={[0, -1.12, 0]}>
                <cylinderGeometry args={[0.38, 0.48, 0.24, 64]} />

                <meshStandardMaterial
                    color="#526b91"
                    metalness={0.9}
                    roughness={0.25}
                />
            </mesh>

            <mesh
                position={[0, -1.85, 0]}
                scale={[1, 1, 0.75]}
            >
                <latheGeometry args={[bodyPoints, 96]} />

                <meshPhysicalMaterial
                    color="#e8f0ff"
                    metalness={0.35}
                    roughness={0.22}
                    clearcoat={1}
                    clearcoatRoughness={0.15}
                />
                  </mesh>
    </group>
  );
}