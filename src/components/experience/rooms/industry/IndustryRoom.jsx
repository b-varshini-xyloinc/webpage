import IndustryLighting from "./IndustryLighting.jsx";
import RealEstateStation from "./RealEstateStation.jsx";
import EdTechStation from "./EdTechStation.jsx";

export default function IndustryRoom() {
  return (
    <group position={[-21.5, 0, -83.5]}>

        <IndustryLighting />
        <RealEstateStation />
        <EdTechStation />

      {/* Floor */}
      <mesh
        position={[0, -3.5, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[36, 26]} />

        <meshPhysicalMaterial
          color="#354740"
          metalness={0.35}
          roughness={0.3}
          clearcoat={0.5}
        />
      </mesh>

      {/* Side walls */}
      {[-13, 13].map((z) => (
        <mesh key={z} position={[0, 0.5, z]}>
          <boxGeometry args={[36, 8, 0.3]} />

          <meshStandardMaterial
            color="#182b29"
            metalness={0.4}
            roughness={0.4}
          />
        </mesh>
      ))}

      {/* Back wall */}
      <mesh position={[-18, 0.5, 0]}>
        <boxGeometry args={[0.3, 8, 26]} />

        <meshStandardMaterial
          color="#203b36"
          roughness={0.4}
        />
      </mesh>

      {/* Entrance wall sections */}
      {[-7.75, 7.75].map((z) => (
        <mesh key={z} position={[17.98, 0.5, z]}>
          <boxGeometry args={[0.3, 8, 10.5]} />

          <meshStandardMaterial
            color="#182b29"
            roughness={0.4}
          />
        </mesh>
      ))}

      {/* Wall above entrance */}
      <mesh position={[17.98, 3.5, 0]}>
        <boxGeometry args={[0.3, 2, 5]} />

        <meshStandardMaterial color="#182b29" />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, 4.5, 0]}>
        <boxGeometry args={[36, 0.3, 26]} />

        <meshStandardMaterial color="#142522" />
      </mesh>

      {/* Room lighting */}
      <pointLight
        position={[-9, 3.5, 0]}
        color="#34d399"
        intensity={55}
        distance={25}
        decay={2}
      />

      <pointLight
        position={[9, 3.5, 0]}
        color="#e8f0ff"
        intensity={65}
        distance={25}
        decay={2}
      />

    </group>
  );
}