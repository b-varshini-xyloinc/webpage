import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";
import { industries } from "../../../../data/siteContent.js";

const industry = industries.find(
    ([name]) => name === "Healthcare"
);

function HospitalBed({ position }) {
    return (
        <group position={position}>

            {/* Bed support */}
            <mesh position={[0, 0.3, 0]}>
                <boxGeometry args={[0.8, 0.6, 1.6]} />
                <meshStandardMaterial color="#94a3b8" />
            </mesh>

            {/* Mattress */}
            <mesh position={[0, 0.65, 0]}>
                <boxGeometry args={[1, 0.2, 1.9]} />
                <meshStandardMaterial color="#ffffff" />
            </mesh>

            {/* Blanket */}
            <mesh position={[0, 0.78, 0.25]}>
                <boxGeometry args={[0.95, 0.08, 1.2]} />
                <meshStandardMaterial color="#7dd3fc" />
            </mesh>

            {/* Pillow */}
            <mesh position={[0, 0.8, -0.65]}>
                <boxGeometry args={[0.65, 0.15, 0.4]} />
                <meshStandardMaterial color="#f1f5f9" />
            </mesh>

            {/* Headboard */}
            <mesh position={[0, 0.85, -0.98]}>
                <boxGeometry args={[1.05, 0.8, 0.1]} />
                <meshStandardMaterial color="#64748b" />
            </mesh>

            {/* Medical monitor support */}
            <mesh position={[0.8, 0.7, -0.6]}>
                <cylinderGeometry
                    args={[0.04, 0.04, 1.4, 8]}
                />
                <meshStandardMaterial color="#94a3b8" />
            </mesh>

            {/* Medical monitor */}
            <mesh position={[0.8, 1.5, -0.6]}>
                <boxGeometry args={[0.65, 0.45, 0.12]} />
                <meshStandardMaterial color="#101827" />
            </mesh>

            <Text
                position={[0.8, 1.5, -0.53]}
                fontSize={0.09}
                color="#86efac"
            >
                MONITOR
            </Text>

        </group>
    );
}

export default function HealthcareStation() {
    const hovered = useRef(false);
    const appointmentTime = useRef(0);
    const speed = useRef(1);
    const display = useRef(null);
    const previousStatus = useRef("");

    useFrame((_, delta) => {
        speed.current = MathUtils.damp(
            speed.current,
            hovered.current ? 1.5 : 1,
            3,
            delta
        );

        appointmentTime.current +=
            delta * speed.current;

        const time = appointmentTime.current % 9;

        const status =
            time < 3
                ? "APPOINTMENT REQUEST"
                : time < 6
                    ? "CHECKING AVAILABILITY"
                    : "APPOINTMENT CONFIRMED";

        if (
            display.current &&
            previousStatus.current !== status
        ) {
            display.current.text = status;
            display.current.sync();

            previousStatus.current = status;
        }
    });

    return (
        <group
            position={[-12, -3.5, 8]}
            rotation={[0, Math.PI * 0.75, 0]}
            onPointerOver={() => {
                hovered.current = true;
            }}
            onPointerOut={() => {
                hovered.current = false;
            }}
        >

            {/* Hospital floor */}
            <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[6.4, 0.2, 5.2]} />
                <meshStandardMaterial color="#dbe5e8" />
            </mesh>

            {/* Hospital back wall */}
            <mesh position={[0, 1.8, -2.5]}>
                <boxGeometry args={[6.4, 3.2, 0.15]} />
                <meshStandardMaterial color="#f1f5f9" />
            </mesh>

            {/* Patient beds */}
            <HospitalBed position={[-1.8, 0.2, -0.6]} />

            <HospitalBed position={[1.4, 0.2, -0.6]} />

            {/* Hospital reception counter */}
            <mesh position={[0, 0.7, 1.8]}>
                <boxGeometry args={[2.5, 1, 0.8]} />
                <meshStandardMaterial color="#94a3b8" />
            </mesh>

            <mesh position={[0, 1.23, 1.8]}>
                <boxGeometry args={[2.65, 0.1, 0.95]} />
                <meshStandardMaterial color="#e2e8f0" />
            </mesh>

            <Text
                position={[0, 0.75, 2.21]}
                fontSize={0.2}
                color="#164e63"
            >
                PATIENT SUPPORT
            </Text>

            {/* Medical cross */}
            <group position={[0, 2.85, -2.38]}>

                <mesh>
                    <boxGeometry args={[0.22, 0.65, 0.08]} />
                    <meshBasicMaterial color="#dc2626" />
                </mesh>

                <mesh position={[0, 0, 0.01]}>
                    <boxGeometry args={[0.65, 0.22, 0.08]} />
                    <meshBasicMaterial color="#dc2626" />
                </mesh>

            </group>

            {/* Appointment display */}
            <mesh position={[0, 2, -2.35]}>
                <boxGeometry args={[4.5, 0.9, 0.12]} />
                <meshStandardMaterial color="#101827" />
            </mesh>

            <Text
                position={[0, 2.23, -2.27]}
                fontSize={0.16}
                color="#67e8f9"
            >
                AI APPOINTMENT SYSTEM
            </Text>

            <Text
                ref={display}
                position={[0, 1.88, -2.27]}
                fontSize={0.16}
                maxWidth={4.2}
                textAlign="center"
                color="#86efac"
            >
                APPOINTMENT REQUEST
            </Text>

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