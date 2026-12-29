import { CatmullRomCurve3, Vector3 } from "three";
import { RoundedBox } from "@react-three/drei";

const eyeCurve = new CatmullRomCurve3([
    new Vector3(-0.18, 0, 0),
    new Vector3(-0.09, 0.13, 0),
    new Vector3(0, 0.17, 0),
    new Vector3(0.09, 0.13, 0),
    new Vector3(0.18, 0, 0)
]);

export default function RobotHead() {
    return (
        <group>
            <RoundedBox
                args={[2.6, 2.15, 1.7]}
                radius={0.84}
                smoothness={8}
            >
                <meshPhysicalMaterial
                    color="#e8f0ff"
                    metalness={0.35}
                    roughness={0.22}
                    clearcoat={1}
                    clearcoatRoughness={0.15}
                />
            </RoundedBox>
            {/* Illuminated face border */}
            <mesh
                position={[0, 0.04, 0.85]}
                scale={[1.02, 0.73, 0.13]}
            >
                <sphereGeometry args={[1, 64, 64]} />

                <shaderMaterial
                    vertexShader={`
      varying vec2 vUv;

      void main() {
        vUv = uv;

        gl_Position = projectionMatrix *
                      modelViewMatrix *
                      vec4(position, 1.0);
      }
    `}
                    fragmentShader={`
      varying vec2 vUv;

      void main() {
        vec3 blue = vec3(0.02, 0.45, 1.0);
        vec3 violet = vec3(0.65, 0.12, 1.0);

        vec3 color = mix(blue, violet, vUv.y);

        gl_FragColor = vec4(color, 1.0);

        #include <colorspace_fragment>
      }
    `}
                />
            </mesh>

            <mesh
                position={[0, 0.04, 0.87]}
                scale={[0.95, 0.66, 0.13]}
            >
                <sphereGeometry args={[1, 64, 64]} />

                <meshPhysicalMaterial
                    color="#03143d"
                    metalness={0.1}
                    roughness={0.3}
                    clearcoat={0.4}
                    clearcoatRoughness={0.35}
                    envMapIntensity={0.35}
                    specularIntensity={0.25}
                />
            </mesh>
            <mesh position={[-0.38, 0.06, 1.01]}>
                <tubeGeometry args={[eyeCurve, 48, 0.045, 12, false]} />

                <meshBasicMaterial
                    color="#65dfff"
                    toneMapped={false}
                />
            </mesh>

            <mesh position={[0.38, 0.06, 1.01]}>
                <tubeGeometry args={[eyeCurve, 48, 0.045, 12, false]} />

                <meshBasicMaterial
                    color="#65dfff"
                    toneMapped={false}
                />
            </mesh>
        </group>
    );
}