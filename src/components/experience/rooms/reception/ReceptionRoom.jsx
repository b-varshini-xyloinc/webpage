import { MeshReflectorMaterial } from "@react-three/drei";
import marbleTexture from "./MarbleTexture.js";
import ReceptionFloorDetails from "./ReceptionFloorDetails.jsx";
import ReceptionCeiling from "./ReceptionCeiling.jsx";
import ReceptionDesk from "./ReceptionDesk.jsx";
import ReceptionBrandWall from "./ReceptionBrandWall.jsx";
import ReceptionWallPanels from "./ReceptionWallPanels.jsx";
import ReceptionSofa from "./ReceptionSofa.jsx";
import ReceptionCoffeeTable from "./ReceptionCoffeeTable.jsx";
import ReceptionPlant from "./ReceptionPlant.jsx";
import ReceptionGlassPanel from "./ReceptionGlassPanel.jsx";
import ReceptionDisplay from "./ReceptionDisplay.jsx";
import InteractiveSculpture from "./InteractiveSculpture.jsx";
import LabEntrance from "./LabEntrance.jsx";
import LabSlidingDoors from "./LabSlidingDoors.jsx";
import ReceptionRobot from "./ReceptionRobot.jsx";

export default function ReceptionRoom({ compact }) {
    return (
        <group position={[0, 0, -24]}>
            <ReceptionDesk />
            <ReceptionRobot />
            <ReceptionFloorDetails />
            <ReceptionCeiling />
            <ReceptionBrandWall />
            <LabEntrance />
            <LabSlidingDoors />
            <ReceptionDisplay />
            <InteractiveSculpture />
            <ReceptionWallPanels />
            <ReceptionSofa />
            <ReceptionCoffeeTable />
            <ReceptionGlassPanel
                position={[-9, -3.5, 3]}
            />
            <ReceptionPlant position={[-11.5, -3.5, -6]} />

            <ReceptionPlant position={[11.5, -3.5, 5.5]} />

            <mesh
                position={[0, -3.5, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
            >
                <planeGeometry args={[26, 18]} />

                <MeshReflectorMaterial
                    color="#ffffff"
                    map={marbleTexture}
                    resolution={compact ? 128 : 256}
                    blur={compact ? [0, 0] : [250, 100]}
                    mixBlur={compact ? 0 : 1}

                    mixStrength={1.2}
                    mirror={0.4}
                    metalness={0.4}
                    roughness={0.35}
                />
            </mesh>

            <mesh position={[-13, 0.5, 0]}>
                <boxGeometry args={[0.3, 8, 18]} />

                <meshStandardMaterial
                    color="#101827"
                    metalness={0.45}
                    roughness={0.35}
                />
            </mesh>

            <mesh position={[13, 0.5, 0]}>
                <boxGeometry args={[0.3, 8, 18]} />

                <meshStandardMaterial
                    color="#101827"
                    metalness={0.45}
                    roughness={0.35}
                />
            </mesh>

           {/* Back wall - left section */}
<mesh position={[-3, 0.5, -9]}>
    <boxGeometry args={[20, 8, 0.3]} />

    <meshStandardMaterial
        color="#182235"
        metalness={0.45}
        roughness={0.35}
    />
</mesh>

{/* Back wall - right section */}
<mesh position={[12.5, 0.5, -9]}>
    <boxGeometry args={[1, 8, 0.3]} />

    <meshStandardMaterial
        color="#182235"
        metalness={0.45}
        roughness={0.35}
    />
</mesh>

{/* Wall above laboratory doorway */}
<mesh position={[9.5, 3.5, -9]}>
    <boxGeometry args={[5, 2, 0.3]} />

    <meshStandardMaterial
        color="#182235"
        metalness={0.45}
        roughness={0.35}
    />
</mesh>
            <mesh position={[0, 4.5, 0]}>
                <boxGeometry args={[26, 0.3, 18]} />

                <meshStandardMaterial
                    color="#141c2e"
                    metalness={0.4}
                    roughness={0.35}
                />
            </mesh>
            {[-8, 0, 8].map((x) => (
                <mesh key={x} position={[x, 4.3, 0]}>
                    <boxGeometry args={[0.15, 0.08, 15]} />

                    <meshStandardMaterial
                        color="#dce8ff"
                        emissive="#dce8ff"
                        emissiveIntensity={1.5}
                        toneMapped={false}
                    />
                </mesh>
            ))}
            <pointLight
                position={[-8, 3.5, -2]}
                color="#38bdf8"
                intensity={45}
                distance={22}
                decay={2}
            />

            <pointLight
                position={[8, 3.5, -2]}
                color="#a855f7"
                intensity={45}
                distance={22}
                decay={2}
            />

            <pointLight
                position={[0, 3.5, -3]}
                color="#e8f0ff"
                intensity={65}
                distance={25}
                decay={2}
            />
            <mesh position={[-11, 0.5, 9]}>
                <boxGeometry args={[4, 8, 0.3]} />

                <meshStandardMaterial
                    color="#101827"
                    metalness={0.45}
                    roughness={0.35}
                />
            </mesh>

            <mesh position={[11, 0.5, 9]}>
                <boxGeometry args={[4, 8, 0.3]} />

                <meshStandardMaterial
                    color="#101827"
                    metalness={0.45}
                    roughness={0.35}
                />
            </mesh>
        </group>
    );
} 