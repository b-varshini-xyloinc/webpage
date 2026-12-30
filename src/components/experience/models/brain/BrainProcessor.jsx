import { RoundedBox, Text } from "@react-three/drei";
import BrainConnectors from "./BrainConnectors.jsx";


export default function BrainProcessor() {
    return (
        <group>
            <BrainConnectors />
            {/* Main processor substrate */}
            <RoundedBox
                args={[1.65, 1.65, 0.22]}
                radius={0.06}
                smoothness={3}
            >
                <meshStandardMaterial
                    color="#15212c"
                    metalness={0.65}
                    roughness={0.35}
                />
            </RoundedBox>

            {/* Metallic processor casing */}
            <RoundedBox
                args={[1.15, 1.15, 0.16]}
                radius={0.05}
                position={[0, 0, 0.17]}
            >
                <meshStandardMaterial
                    color="#a3b8cc"
                    metalness={0.9}
                    roughness={0.25}
                />
            </RoundedBox>

            {/* Central electronic chip */}
            <RoundedBox
                args={[0.85, 0.85, 0.08]}
                radius={0.03}
                position={[0, 0, 0.28]}
            >
                <meshStandardMaterial
                    color="#081827"
                    metalness={0.7}
                    roughness={0.3}
                />
            </RoundedBox>

            <Text
                position={[0, 0.08, 0.33]}
                fontSize={0.28}
                color="#67e8f9"
            >
                AI
            </Text>

            <Text
                position={[0, -0.22, 0.33]}
                fontSize={0.09}
                color="#94a3b8"
            >
                XYLO4AI
            </Text>

        </group>
    );
}