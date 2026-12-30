import CitySkyline from "./CitySkyline.jsx";
import PanoramicWindows from "./PanoramicWindows.jsx";
import LoungeFurniture from "./LoungeFurniture.jsx";
import ContactBrandWall from "./ContactBrandWall.jsx";
import ContactInformation from "./ContactInformation.jsx";

export default function ContactRoom({ contactProps }) {
        return (
        <group position={[-9, 0, -117]}>
            <CitySkyline />
            <PanoramicWindows />
            <LoungeFurniture />
            <ContactBrandWall />
            <ContactInformation />

            {/* Floor */}
            <mesh
                position={[0, -3.5, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
            >
                <planeGeometry args={[30, 26]} />

                <meshStandardMaterial
                    color="#64748b"
                    metalness={0.25}
                    roughness={0.4}
                />
            </mesh>

            {/* Entrance wall sections */}
            {[-7.75, 7.75].map((z) => (
                <mesh
                    key={z}
                    position={[-14.98, 0.5, z]}
                >
                    <boxGeometry args={[0.3, 8, 10.5]} />

                    <meshStandardMaterial
                        color="#202b3d"
                        roughness={0.45}
                    />
                </mesh>
            ))}

            {/* Wall above entrance */}
            <mesh position={[-14.98, 3.5, 0]}>
                <boxGeometry args={[0.3, 2, 5]} />

                <meshStandardMaterial color="#202b3d" />
            </mesh>

            {/* Right-side wall */}
            <mesh position={[0, 0.5, 13]}>
                <boxGeometry args={[30, 8, 0.3]} />

                <meshStandardMaterial
                    color="#29364d"
                    roughness={0.45}
                />
            </mesh>

           
            {/* Far-end wall */}
            <mesh position={[15, 0.5, 0]}>
                <boxGeometry args={[0.3, 8, 26]} />

                <meshStandardMaterial color="#202b3d" />
            </mesh>

            {/* Ceiling */}
            <mesh position={[0, 4.5, 0]}>
                <boxGeometry args={[30, 0.3, 26]} />

                <meshStandardMaterial color="#141c2e" />
            </mesh>

            {/* Soft interior lighting */}
            <pointLight
                position={[0, 3.5, 0]}
                color="#e8f0ff"
                intensity={65}
                distance={25}
                decay={2}
            />

            {/* Secondary lighting */}
            <pointLight
                position={[10, 3.5, -5]}
                color="#b8d8ff"
                intensity={40}
                distance={20}
                decay={2}
            />

        </group>
    );
}