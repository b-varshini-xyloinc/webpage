import SolutionsLighting from "./SolutionsLighting.jsx";
import AnalyticsStation from "./AnalyticsStation.jsx";
import SocialMediaStation from "./SocialMediaStation.jsx";
import WebsiteChatStation from "./WebsiteChatStation.jsx";
import EcommerceStation from "./EcommerceStation.jsx";
import IndustryEntrance from "./IndustryEntrance.jsx";


export default function SolutionsRoom() {
  return (
    <group position={[9.5, 0, -72]}>
       <SolutionsLighting />
        <AnalyticsStation />
        <SocialMediaStation />
        <WebsiteChatStation />
        <EcommerceStation />
        <IndustryEntrance />

      {/* Floor */}
      <mesh
        position={[0, -3.5, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[26, 30]} />

        <meshPhysicalMaterial
          color="#344155"
          metalness={0.4}
          roughness={0.3}
          clearcoat={0.5}
        />
      </mesh>

      {/* Side walls */}
      {/* Complete right wall */}
<mesh position={[13, 0.5, 0]}>
  <boxGeometry args={[0.3, 8, 30]} />

  <meshStandardMaterial
    color="#101827"
    metalness={0.4}
    roughness={0.4}
  />
</mesh>

{/* Long left wall */}
<mesh position={[-13, 0.5, 3]}>
  <boxGeometry args={[0.3, 8, 24]} />

  <meshStandardMaterial
    color="#101827"
    metalness={0.4}
    roughness={0.4}
  />
</mesh>

{/* Short left wall */}
<mesh position={[-13, 0.5, -14.5]}>
  <boxGeometry args={[0.3, 8, 1]} />

  <meshStandardMaterial
    color="#101827"
    metalness={0.4}
    roughness={0.4}
  />
</mesh>

{/* Wall above the left doorway */}
<mesh position={[-13, 3.5, -11.5]}>
  <boxGeometry args={[0.3, 2, 5]} />

  <meshStandardMaterial
    color="#101827"
    metalness={0.4}
    roughness={0.4}
  />
</mesh>

      {/* Back wall */}
      <mesh position={[0, 0.5, -15]}>
        <boxGeometry args={[26, 8, 0.3]} />

        <meshStandardMaterial
          color="#182235"
          roughness={0.4}
        />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, 4.5, 0]}>
        <boxGeometry args={[26, 0.3, 30]} />

        <meshStandardMaterial
          color="#141c2e"
          roughness={0.4}
        />
      </mesh>

      {/* Cyan room lighting */}
      <pointLight
        position={[-7, 3.5, 0]}
        color="#67e8f9"
        intensity={55}
        distance={25}
        decay={2}
      />

      {/* Violet room lighting */}
      <pointLight
        position={[7, 3.5, 0]}
        color="#818cf8"
        intensity={55}
        distance={25}
        decay={2}
      />

    </group>
  );
}