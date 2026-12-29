import { RoundedBox } from "@react-three/drei";
import { CanvasTexture, RepeatWrapping } from "three";


function createFabricTexture() {
  const canvas = document.createElement("canvas");

  canvas.width = 128;
  canvas.height = 128;

  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#888888";
  ctx.fillRect(0, 0, 128, 128);

  for (let i = 0; i < 128; i += 4) {
    ctx.fillStyle = "#aaaaaa";
    ctx.fillRect(i, 0, 1, 128);

    ctx.fillStyle = "#666666";
    ctx.fillRect(0, i, 128, 1);
  }

  const texture = new CanvasTexture(canvas);

  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(6, 6);

  return texture;
}

const fabricTexture = createFabricTexture();
export default function ReceptionSofa() {
  return (
    <group
      position={[-10, -3.5, -1]}
      rotation={[0, Math.PI / 2, 0]}
    >
      <RoundedBox
        args={[5.5, 0.35, 2]}
        radius={0.15}
        smoothness={4}
        position={[0, 0.25, 0]}
      >
        <meshStandardMaterial
          color="#202b40"
          metalness={0.65}
          roughness={0.3}
        />
      </RoundedBox>

      <RoundedBox
        args={[5.3, 0.65, 1.9]}
        radius={0.25}
        smoothness={5}
        position={[0, 0.7, 0]}
      >
        <meshStandardMaterial
          color="#c8d0df"
          metalness={0}
          roughness={0.9}
          bumpMap={fabricTexture}
          bumpScale={0.015}
        />
      </RoundedBox>
      <RoundedBox
        args={[5.3, 1.4, 0.55]}
        radius={0.25}
        smoothness={4}
        position={[0, 1.45, -0.75]}
      >
        <meshStandardMaterial
          color="#dce1eb"
          metalness={0}
          roughness={0.9}
          bumpMap={fabricTexture}
          bumpScale={0.015}
        />
      </RoundedBox>
      {[-2.45, 2.45].map((x) => (
        <RoundedBox
          key={x}
          args={[0.55, 0.85, 1.9]}
          radius={0.25}
          smoothness={4}
          position={[x, 1.15, 0]}
        >
          <meshStandardMaterial
            color="#dce1eb"
            metalness={0}
            roughness={0.9}
            bumpMap={fabricTexture}
            bumpScale={0.015}
          />
        </RoundedBox>
      ))}
      {[-1.6, 0, 1.6].map((x) => (
        <RoundedBox
          key={x}
          args={[1.5, 1.05, 0.4]}
          radius={0.19}
          smoothness={4}
          position={[x, 1.55, -0.38]}
          rotation={[-0.08, 0, 0]}
        >
          <meshStandardMaterial
            color="#e2e6ee"
            metalness={0}
            roughness={0.95}
            bumpMap={fabricTexture}
            bumpScale={0.015}
          />
        </RoundedBox>
      ))}
      {[-1.6, 0, 1.6].map((x) => (
  <RoundedBox
    key={`seam-${x}`}
    args={[1.53, 1.08, 0.12]}
    radius={0.055}
    smoothness={3}
    position={[x, 1.55, -0.32]}
    rotation={[-0.08, 0, 0]}
  >
    <meshStandardMaterial
      color="#a8b2c3"
      metalness={0}
      roughness={0.95}
    />
  </RoundedBox>
))}
    </group>
  );
}