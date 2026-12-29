import EntranceDoors from "./EntranceDoors.jsx";
import { MeshReflectorMaterial } from "@react-three/drei";
import PathwayLight from "./PathwayLight.jsx";
import pathwayTileTexture from "./PathwayTileTexture.js";
import PathwayFloorLights from "./PathwayFloorLights.jsx";

export default function WelcomeLobby({ hasEntered, compact }) {
    const panelPositions = [-12, -8, -4, 0, 4, 8, 12];

    return (
        <group>
            <EntranceDoors hasEntered={hasEntered} />
            <mesh
                position={[0, -3.5, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
            >
                <planeGeometry args={[18, 30]} />

                <MeshReflectorMaterial
                    color="#ffffff"
                    map={pathwayTileTexture}
                    resolution={compact ? 128 : 512}
                    blur={compact ? [0, 0] : [300, 100]}
                    mixBlur={compact ? 0 : 1}
                    mixStrength={1.5}
                    mirror={0.5}
                    metalness={0.5}
                    roughness={0.3}
                />
            </mesh>
            <PathwayFloorLights />

            <mesh position={[-9, 0.5, 0]}>
                <boxGeometry args={[0.3, 8, 30]} />

                <meshStandardMaterial
                    color="#080d19"
                    metalness={0.45}
                    roughness={0.35}
                />
            </mesh>
            <mesh position={[9, 0.5, 0]}>
                <boxGeometry args={[0.3, 8, 30]} />

                <meshStandardMaterial
                    color="#080d19"
                    metalness={0.45}
                    roughness={0.35}
                />
            </mesh>
            <mesh position={[0, 4.5, 0]}>
                <boxGeometry args={[18, 0.3, 30]} />

                <meshStandardMaterial
                    color="#141c2e"
                    metalness={0.4}
                    roughness={0.35}
                />
            </mesh>

            {panelPositions.map((z) => (
                <group key={z}>

                    <mesh position={[-8.7, 0.5, z]}>
                        <boxGeometry args={[0.35, 6.8, 3.5]} />

                        <meshStandardMaterial
                            color="#101827"
                            metalness={0.65}
                            roughness={0.28}
                        />
                    </mesh>

                    <mesh position={[8.7, 0.5, z]}>
                        <boxGeometry args={[0.35, 6.8, 3.5]} />

                        <meshStandardMaterial
                            color="#29364d"
                            metalness={0.65}
                            roughness={0.28}
                        />
                    </mesh>

                    <PathwayLight
                        x={-8.2}
                        z={z}
                        color="#38bdf8"
                    />

                    <PathwayLight
                        x={8.2}
                        z={z}
                        color="#a855f7"
                    />


                </group>
            ))}
            <mesh position={[-5, 4.3, 0]} visible={false}>
                <boxGeometry args={[0.12, 0.06, 28]} />

                <meshBasicMaterial
                    color="#38bdf8"
                    toneMapped={false}
                />
            </mesh>
            <mesh position={[5, 4.3, 0]} visible={false}>
                <boxGeometry args={[0.12, 0.06, 28]} />

                <meshBasicMaterial
                    color="#a855f7"
                    toneMapped={false}
                />
            </mesh>
            <pointLight
                position={[-6, 2.8, 0]}
                color="#38bdf8"
                intensity={25}
                distance={22}
                decay={2}
            />

            <pointLight
                position={[6, 2.8, 0]}
                color="#a855f7"
                intensity={25}
                distance={22}
                decay={2}
            />

            <pointLight
                position={[0, 3.8, -8]}
                color="#dce8ff"
                intensity={15}
                distance={20}
                decay={2}
            />

        </group>
    );
}   