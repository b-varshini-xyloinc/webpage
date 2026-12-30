import ConferenceTable from "./ConferenceTable.jsx";
import ConferenceChairs from "./ConferenceChairs.jsx";
import ConsultationScreen from "./ConsultationScreen.jsx";
import ConsultationTerminal from "./ConsultationTerminal.jsx";
import ConsultationDecor from "./ConsultationDecor.jsx";
import ContactEntrance from "./ContactEntrance.jsx";


export default function ConsultationRoom() {
    return (
        <group position={[-36, 0, -108.5]}>
            <ConferenceTable />
            <ConferenceChairs />
            <ConsultationScreen />
            <ConsultationTerminal />
            <ConsultationDecor />
            <ContactEntrance />

            {/* Floor */}
            <mesh
                position={[0, -3.5, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
            >
                <planeGeometry args={[24, 24]} />

                <meshStandardMaterial
                    color="#626b78"
                    metalness={0.25}
                    roughness={0.45}
                />
            </mesh>

            {/* Side walls */}
            {/* Complete left wall */}
            <mesh position={[-12, 0.5, 0]}>
                <boxGeometry args={[0.3, 8, 24]} />

                <meshStandardMaterial
                    color="#202b3d"
                    roughness={0.45}
                />
            </mesh>

            {/* Long right wall */}
            <mesh position={[12, 0.5, 3]}>
                <boxGeometry args={[0.3, 8, 18]} />

                <meshStandardMaterial
                    color="#202b3d"
                    roughness={0.45}
                />
            </mesh>

            {/* Short right wall */}
            <mesh position={[12, 0.5, -11.5]}>
                <boxGeometry args={[0.3, 8, 1]} />

                <meshStandardMaterial
                    color="#202b3d"
                    roughness={0.45}
                />
            </mesh>

            {/* Wall above doorway */}
            <mesh position={[12, 3.5, -8.5]}>
                <boxGeometry args={[0.3, 2, 5]} />

                <meshStandardMaterial
                    color="#202b3d"
                    roughness={0.45}
                />
            </mesh>

            {/* Back wall */}
            <mesh position={[0, 0.5, -12]}>
                <boxGeometry args={[24, 8, 0.3]} />

                <meshStandardMaterial
                    color="#29364d"
                    roughness={0.45}
                />
            </mesh>

            {/* Front wall sections */}
            {[-7.25, 7.25].map((x) => (
                <mesh
                    key={x}
                    position={[x, 0.5, 12.02]}
                >
                    <boxGeometry args={[9.5, 8, 0.3]} />

                    <meshStandardMaterial
                        color="#202b3d"
                        roughness={0.45}
                    />
                </mesh>
            ))}

            {/* Wall above entrance */}
            <mesh position={[0, 3.5, 12.02]}>
                <boxGeometry args={[5, 2, 0.3]} />

                <meshStandardMaterial
                    color="#202b3d"
                />
            </mesh>

            {/* Ceiling */}
            <mesh position={[0, 4.5, 0]}>
                <boxGeometry args={[24, 0.3, 24]} />

                <meshStandardMaterial
                    color="#141c2e"
                />
            </mesh>

            {/* Soft white lighting */}
            <pointLight
                position={[0, 3.5, 2]}
                color="#e8f0ff"
                intensity={65}
                distance={24}
                decay={2}
            />

            {/* Secondary lighting */}
            <pointLight
                position={[0, 3.5, -7]}
                color="#b8d8ff"
                intensity={45}
                distance={20}
                decay={2}
            />

        </group>
    );
}