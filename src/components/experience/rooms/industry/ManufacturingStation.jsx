import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";
import { industries } from "../../../../data/siteContent.js";

const industry = industries.find(
    ([name]) => name === "Manufacturing"
);

export default function ManufacturingStation() {
    const arm = useRef(null);
    const elbow = useRef(null);
    const parcel = useRef(null);

    const hovered = useRef(false);
    const speed = useRef(1);
    const phase = useRef(0);
    const inventoryDisplay = useRef(null);
    const previousStatus = useRef("");

    useFrame((_, delta) => {
        speed.current = MathUtils.damp(
            speed.current,
            hovered.current ? 1.5 : 1,
            3,
            delta
        );

        phase.current += delta * speed.current;

       const time = phase.current % 8;

const inspecting = time >= 2 && time < 5;

if (arm.current) {
  arm.current.rotation.z = MathUtils.damp(
    arm.current.rotation.z,
    inspecting ? -0.45 : 0,
    3,
    delta
  );
}

if (elbow.current) {
  elbow.current.rotation.z = MathUtils.damp(
    elbow.current.rotation.z,
    inspecting ? -1.8 : -0.6,
    3,
    delta
  );
}

if (parcel.current) {
  parcel.current.position.x =
    time < 2
      ? -2 + time
      : time < 5
        ? 0
        : ((time - 5) / 3) * 2;
}

const status =
  time < 2
    ? "PACKAGE ARRIVING"
    : time < 5
      ? "INSPECTING PACKAGE"
      : "INVENTORY UPDATED";

if (
  inventoryDisplay.current &&
  previousStatus.current !== status
) {
  inventoryDisplay.current.text = status;
  inventoryDisplay.current.sync();

  previousStatus.current = status;
}
});
    return (
        <group
            position={[-2, -3.5, 8]}
            rotation={[0, Math.PI * 0.75, 0]}
            onPointerOver={() => {
                hovered.current = true;
            }}
            onPointerOut={() => {
                hovered.current = false;
            }}
        >

            {/* Factory floor */}
            <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[6.4, 0.2, 5.2]} />
                <meshStandardMaterial color="#64748b" />
            </mesh>

            {/* Conveyor belt */}
            <mesh position={[0, 0.8, 1]}>
                <boxGeometry args={[5.5, 0.3, 1.1]} />
                <meshStandardMaterial color="#334155" />
            </mesh>

            {/* Conveyor rollers */}
            {Array.from({ length: 12 }, (_, i) => (
                <mesh
                    key={i}
                    position={[-2.5 + i * 0.45, 1, 1]}
                    rotation={[Math.PI / 2, 0, 0]}
                >
                    <cylinderGeometry
                        args={[0.08, 0.08, 1, 12]}
                    />

                    <meshStandardMaterial
                        color="#94a3b8"
                        metalness={0.6}
                        roughness={0.4}
                    />
                </mesh>
            ))}

            {/* Conveyor supports */}
            {[-2, 2].map((x) => (
                <mesh key={x} position={[x, 0.4, 1]}>
                    <boxGeometry args={[0.25, 0.6, 0.9]} />
                    <meshStandardMaterial color="#475569" />
                </mesh>
            ))}

            {/* Moving package */}
            <mesh ref={parcel} position={[-2, 1.33, 1]}>
                <boxGeometry args={[0.5, 0.5, 0.5]} />
                <meshStandardMaterial color="#b88a54" />
            </mesh>

            {/* Industrial robotic arm */}
            <group position={[0, 0.2, -1.2]}>

                {/* Robot base */}
                <mesh position={[0, 0.2, 0]}>
                    <cylinderGeometry
                        args={[0.55, 0.65, 0.4, 24]}
                    />
                    <meshStandardMaterial color="#334155" />
                </mesh>

                {/* Shoulder joint */}
                <group ref={arm} position={[0, 0.6, 0]}>

                    <mesh>
                        <sphereGeometry args={[0.25, 16, 12]} />
                        <meshStandardMaterial color="#475569" />
                    </mesh>

                    {/* Upper arm */}
                    <mesh position={[0, 0.65, 0]}>
                        <boxGeometry args={[0.32, 1.3, 0.35]} />
                        <meshStandardMaterial color="#f59e0b" />
                    </mesh>

                    {/* Elbow joint */}
                    <group
                        ref={elbow}
                        position={[0, 1.3, 0]}
                    >

                        <mesh>
                            <sphereGeometry args={[0.23, 16, 12]} />
                            <meshStandardMaterial color="#475569" />
                        </mesh>

                        {/* Forearm */}
                        <mesh position={[0, 0.5, 0]}>
                            <boxGeometry args={[0.26, 1, 0.28]} />
                            <meshStandardMaterial color="#f59e0b" />
                        </mesh>

                        {/* Mechanical gripper */}
                        <group position={[0, 1.05, 0]}>

                            {[-0.18, 0.18].map((x) => (
                                <mesh key={x} position={[x, 0.12, 0]}>
                                    <boxGeometry
                                        args={[0.1, 0.35, 0.2]}
                                    />
                                    <meshStandardMaterial color="#334155" />
                                </mesh>
                            ))}

                        </group>
                    </group>
                </group>
            </group>
{/* Inventory monitoring display */}
<group position={[2.1, 0.2, -1.6]}>

  {/* Monitor support */}
  <mesh position={[0, 0.65, 0]}>
    <boxGeometry args={[0.15, 1.3, 0.15]} />
    <meshStandardMaterial color="#64748b" />
  </mesh>

  {/* Monitor screen */}
  <mesh position={[0, 1.7, 0]}>
    <boxGeometry args={[1.8, 1.1, 0.12]} />
    <meshStandardMaterial color="#101827" />
  </mesh>

  <Text
    position={[0, 2, 0.07]}
    fontSize={0.16}
    color="#67e8f9"
  >
    INVENTORY AI
  </Text>

  <Text
    ref={inventoryDisplay}
    position={[0, 1.65, 0.07]}
    fontSize={0.12}
    maxWidth={1.6}
    textAlign="center"
    color="#86efac"
  >
    PACKAGE ARRIVING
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