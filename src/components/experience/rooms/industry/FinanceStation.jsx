import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { MathUtils } from "three";
import { industries } from "../../../../data/siteContent.js";

const industry = industries.find(
    ([name]) => name === "Finance"
);

function BankCounter({ position }) {
    return (
        <group position={position}>

            {/* Counter body */}
            <mesh position={[0, 0.6, 0]}>
                <boxGeometry args={[1.5, 1.2, 0.8]} />
                <meshStandardMaterial color="#d6d3d1" />
            </mesh>

            {/* Counter surface */}
            <mesh position={[0, 1.23, 0]}>
                <boxGeometry args={[1.65, 0.1, 0.95]} />
                <meshStandardMaterial color="#475569" />
            </mesh>

            {/* Computer monitor */}
            <mesh position={[0, 1.65, -0.15]}>
                <boxGeometry args={[0.65, 0.45, 0.08]} />
                <meshStandardMaterial color="#101827" />
            </mesh>

            <Text
                position={[0, 1.65, -0.1]}
                fontSize={0.09}
                color="#86efac"
            >
                ONLINE
            </Text>

        </group>
    );
}

export default function FinanceStation() {
    const hovered = useRef(false);
    const reportTime = useRef(0);
    const speed = useRef(1);
    const report = useRef(null);
    const previousStatus = useRef("");

    useFrame((_, delta) => {
        speed.current = MathUtils.damp(
            speed.current,
            hovered.current ? 1.5 : 1,
            3,
            delta
        );

        reportTime.current += delta * speed.current;

        const time = reportTime.current % 9;

        const status =
            time < 3
                ? "ANALYSING DATA"
                : time < 6
                    ? "ASSESSING RISK"
                    : "REPORT GENERATED";

        if (
            report.current &&
            previousStatus.current !== status
        ) {
            report.current.text = status;
            report.current.sync();

            previousStatus.current = status;
        }
    });

    return (
        <group
            position={[-10, -3.5, -7]}
            rotation={[0, Math.PI / 4, 0]}
            onPointerOver={() => {
                hovered.current = true;
            }}
            onPointerOut={() => {
                hovered.current = false;
            }}
        >

            {/* Bank floor */}
            <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[6.4, 0.2, 5.2]} />
                <meshStandardMaterial color="#d6d3d1" />
            </mesh>

            {/* Back wall */}
            <mesh position={[0, 1.8, -2.5]}>
                <boxGeometry args={[6.4, 3.2, 0.15]} />
                <meshStandardMaterial color="#e2e8f0" />
            </mesh>

            {/* Bank service counters */}
            {[-2, 0, 2].map((x) => (
                <BankCounter
                    key={x}
                    position={[x, 0.2, -1.5]}
                />
            ))}

            {/* ATM machine */}
            <group position={[-2.2, 0.2, 1.2]}>

                <mesh position={[0, 1, 0]}>
                    <boxGeometry args={[0.9, 2, 0.65]} />
                    <meshStandardMaterial color="#64748b" />
                </mesh>

                {/* ATM screen */}
                <mesh position={[0, 1.5, 0.33]}>
                    <planeGeometry args={[0.65, 0.5]} />
                    <meshBasicMaterial color="#101827" />
                </mesh>

                <Text
                    position={[0, 1.5, 0.34]}
                    fontSize={0.13}
                    color="#67e8f9"
                >
                    ATM
                </Text>

                {/* Card slot */}
                <mesh position={[0, 1, 0.34]}>
                    <boxGeometry args={[0.35, 0.05, 0.04]} />
                    <meshBasicMaterial color="#111827" />
                </mesh>

            </group>

            {/* Waiting seats */}
            {[0.5, 1.4, 2.3].map((x) => (
                <group
                    key={x}
                    position={[x, 0.2, 1.5]}
                >
                    <mesh position={[0, 0.4, 0]}>
                        <boxGeometry args={[0.75, 0.15, 0.7]} />
                        <meshStandardMaterial color="#164e63" />
                    </mesh>

                    <mesh position={[0, 0.75, 0.3]}>
                        <boxGeometry args={[0.75, 0.65, 0.1]} />
                        <meshStandardMaterial color="#164e63" />
                    </mesh>

                    <mesh position={[0, 0.16, 0]}>
                        <boxGeometry args={[0.5, 0.32, 0.5]} />
                        <meshStandardMaterial color="#64748b" />
                    </mesh>
                </group>
            ))}

            {/* Financial report display */}
            <mesh position={[0, 2.65, -2.35]}>
                <boxGeometry args={[4.5, 1.1, 0.12]} />
                <meshStandardMaterial color="#101827" />
            </mesh>

            <Text
                position={[0, 2.9, -2.27]}
                fontSize={0.2}
                color="#67e8f9"
            >
                INTELLIGENT FINANCE
            </Text>

            <Text
                ref={report}
                position={[0, 2.5, -2.27]}
                fontSize={0.18}
                color="#86efac"
            >
                ANALYSING DATA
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