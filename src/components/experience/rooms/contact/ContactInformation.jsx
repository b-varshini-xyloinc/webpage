import { RoundedBox, Text } from "@react-three/drei";

export default function ContactInformation() {
    return (
        <group
            position={[0, -0.2, 12.5]}
            rotation={[0, Math.PI, 0]}
        >

            {/* Metallic frame */}
            <RoundedBox
                args={[8, 5, 0.2]}
                radius={0.08}
                smoothness={2}
            >
                <meshStandardMaterial
                    color="#475569"
                    metalness={0.5}
                    roughness={0.4}
                />
            </RoundedBox>

            {/* Screen background */}
            <mesh position={[0, 0, 0.12]}>
                <planeGeometry args={[7.8, 4.8]} />
                <meshBasicMaterial color="#080f1e" />
            </mesh>

            {/* Heading */}
            <Text
                position={[0, 1.85, 0.16]}
                fontSize={0.4}
                color="#67e8f9"
            >
                CONNECT WITH US
            </Text>

            <Text
                position={[0, 1.25, 0.16]}
                fontSize={0.26}
                color="#e8f0ff"
            >
                Let's build the future together.
            </Text>

            {/* Email */}
            <Text
                position={[0, 0.65, 0.16]}
                fontSize={0.2}
                color="#94a3b8"
            >
                EMAIL
            </Text>

            <Text
                position={[0, 0.25, 0.16]}
                fontSize={0.32}
                color="#67e8f9"
                onClick={(event) => {
                    event.stopPropagation();
                    window.location.href =
                        "mailto:xylo4ai@xyloinc.com";
                }}
                onPointerOver={() => {
                    document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                    document.body.style.cursor = "";
                }}
            >
                xylo4ai@xyloinc.com
            </Text>

            {/* Indian phone number */}
            <Text
                position={[0, -0.25, 0.16]}
                fontSize={0.2}
                color="#94a3b8"
            >
                INDIA
            </Text>

            <Text
                position={[0, -0.65, 0.16]}
                fontSize={0.32}
                color="#e8f0ff"
            >
                +91 97311 75646
            </Text>

            {/* US phone number */}
            <Text
                position={[0, -1.1, 0.16]}
                fontSize={0.2}
                color="#94a3b8"
            >
                UNITED STATES
            </Text>

            <Text
                position={[0, -1.5, 0.16]}
                fontSize={0.32}
                color="#e8f0ff"
            >
                +1 (223) 312-1415
            </Text>

            <Text
                position={[0, -2.05, 0.16]}
                fontSize={0.19}
                color="#94a3b8"
            >
                We usually respond within 24 hours.
            </Text>

        </group>
    );
}