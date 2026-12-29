import LabWallPanels from "./LabWallPanels.jsx";
import LabLighting from "./LabLighting.jsx";
import SalesStation from "./SalesStation.jsx";
import AutomationStation from "./AutomationStation.jsx";
import GrowthStation from "./GrowthStation.jsx";
import InsightsStation from "./InsightsStation.jsx";
import SolutionsEntrance from "./SolutionsEntrance.jsx";

export default function InnovationLab() {
    return (
        <group position={[9.5, 0, -45]}>
            <LabWallPanels />
            <LabLighting />
            <SalesStation />
            <AutomationStation />
            <GrowthStation />
            <InsightsStation />
            <SolutionsEntrance />
            {/* Floor */}
            <mesh
                position={[0, -3.5, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
            >
                <planeGeometry args={[26, 24]} />

                <meshPhysicalMaterial
                    color="#a8b5c9"
                    metalness={0.35}
                    roughness={0.28}
                    clearcoat={0.7}
                    clearcoatRoughness={0.25}
                />
            </mesh>

            {/* Left and right walls */}
            {[-13, 13].map((x) => (
                <mesh key={x} position={[x, 0.5, 0]}>
                    <boxGeometry args={[0.3, 8, 24]} />

                    <meshStandardMaterial
                        color="#dce1eb"
                        metalness={0.2}
                        roughness={0.45}
                    />
                </mesh>
            ))}

            {/* Back wall */}
            {/* Left back wall */}
            <mesh position={[-7.75, 0.5, -12]}>
                <boxGeometry args={[10.5, 8, 0.3]} />

                <meshStandardMaterial
                    color="#c8d0df"
                    roughness={0.4}
                />
            </mesh>

            {/* Right back wall */}
            <mesh position={[7.75, 0.5, -12]}>
                <boxGeometry args={[10.5, 8, 0.3]} />

                <meshStandardMaterial
                    color="#c8d0df"
                    roughness={0.4}
                />
            </mesh>

            {/* Wall above doorway */}
            <mesh position={[0, 3.5, -12]}>
                <boxGeometry args={[5, 2, 0.3]} />

                <meshStandardMaterial
                    color="#c8d0df"
                    roughness={0.4}
                />
            </mesh>

            {/* Ceiling */}
            <mesh position={[0, 4.5, 0]}>
                <boxGeometry args={[26, 0.3, 24]} />

                <meshStandardMaterial
                    color="#e2e8f0"
                    roughness={0.4}
                />
            </mesh>

            {/* Room lighting */}
            <pointLight
                position={[0, 3.5, 0]}
                color="#e8f0ff"
                intensity={65}
                distance={30}
                decay={2}
            />

        </group>
    );
}