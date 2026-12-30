import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";
import { industries } from "../../../../data/siteContent.js";

const industry = industries.find(
  ([name]) => name === "E-commerce"
);

const productColors = [
  "#dc2626",
  "#2563eb",
  "#eab308",
  "#16a34a"
];

function ProductShelf({ position }) {
  return (
    <group position={position}>

      {/* Shelf back panel */}
      <mesh position={[0, 1.2, -0.25]}>
        <boxGeometry args={[1.8, 2.4, 0.1]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>

      {/* Shelf levels */}
      {[0.2, 0.9, 1.6].map((y) => (
        <group key={y} position={[0, y, 0]}>

          <mesh>
            <boxGeometry args={[1.8, 0.08, 0.65]} />
            <meshStandardMaterial color="#c4b5a5" />
          </mesh>

          {/* Products */}
          {productColors.map((color, index) => (
            <mesh
              key={index}
              position={[
                -0.6 + index * 0.4,
                0.24,
                0
              ]}
            >
              <boxGeometry args={[0.26, 0.4, 0.3]} />

              <meshStandardMaterial color={color} />
            </mesh>
          ))}

        </group>
      ))}

    </group>
  );
}

export default function RetailStation() {
  const parcel = useRef(null);
  const hovered = useRef(false);
  const progress = useRef(0);
  const speed = useRef(0.2);
  const orderStatus = useRef(null);
const orderTime = useRef(0);
const previousStatus = useRef("");

  useFrame((_, delta) => {
    speed.current = MathUtils.damp(
      speed.current,
      hovered.current ? 0.4 : 0.2,
      3,
      delta
    );

    orderTime.current +=
  delta * (speed.current / 0.2);

const time = orderTime.current % 8;

progress.current = MathUtils.clamp(
  (time - 3) / 4,
  0,
  1
);

if (parcel.current) {
  parcel.current.position.x =
    -1.4 + progress.current * 2.8;
}

const status =
  time < 1.5
    ? "ORDER RECEIVED"
    : time < 3
      ? "PROCESSING"
      : time < 7
        ? "PACKING ORDER"
        : "READY TO DISPATCH";

if (
  orderStatus.current &&
  previousStatus.current !== status
) {
  orderStatus.current.text = status;
  orderStatus.current.sync();

  previousStatus.current = status;
}
  });

  return (
    <group
      position={[-2, -3.5, -8]}
      rotation={[0, Math.PI / 4, 0]}
      onPointerOver={() => {
        hovered.current = true;
      }}
      onPointerOut={() => {
        hovered.current = false;
      }}
    >

      {/* Store floor */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[6.4, 0.2, 5.2]} />
        <meshStandardMaterial color="#d6d3d1" />
      </mesh>

      {/* Store back wall */}
      <mesh position={[0, 1.8, -2.5]}>
        <boxGeometry args={[6.4, 3.2, 0.15]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>

      {/* Product shelves */}
      <ProductShelf position={[-2, 0.2, -1.8]} />

      <ProductShelf position={[0, 0.2, -1.8]} />

      <ProductShelf position={[2, 0.2, -1.8]} />

      {/* Checkout counter */}
      <mesh position={[-1.9, 0.7, 0.2]}>
        <boxGeometry args={[1.6, 1, 0.9]} />
        <meshStandardMaterial color="#475569" />
      </mesh>

      {/* Checkout monitor */}
      <mesh position={[-1.9, 1.55, 0.2]}>
        <boxGeometry args={[0.75, 0.6, 0.12]} />
        <meshStandardMaterial color="#101827" />
      </mesh>

      <Text
  ref={orderStatus}
  position={[-1.9, 1.55, 0.27]}
  fontSize={0.075}
  maxWidth={0.65}
  textAlign="center"
  color="#86efac"
>
  ORDER RECEIVED
</Text>
      {/* Package conveyor */}
      <mesh position={[0, 0.65, 1.65]}>
        <boxGeometry args={[3.8, 0.25, 0.85]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* Conveyor support */}
      {[-1.5, 1.5].map((x) => (
        <mesh key={x} position={[x, 0.35, 1.65]}>
          <boxGeometry args={[0.2, 0.4, 0.65]} />
          <meshStandardMaterial color="#64748b" />
        </mesh>
      ))}

      {/* Automatically moving parcel */}
      <group ref={parcel} position={[-1.4, 1, 1.65]}>

        <mesh>
          <boxGeometry args={[0.55, 0.45, 0.55]} />
          <meshStandardMaterial color="#b88a54" />
        </mesh>

        {/* Packaging tape */}
        <mesh position={[0, 0.23, 0]}>
          <boxGeometry args={[0.12, 0.008, 0.55]} />
          <meshStandardMaterial color="#e8d4ae" />
        </mesh>

      </group>

      {/* Store sign */}
      <Text
        position={[0, 3.05, -2.4]}
        fontSize={0.32}
        color="#164e63"
      >
        SMART RETAIL STORE
      </Text>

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