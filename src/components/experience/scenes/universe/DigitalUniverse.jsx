import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Html } from "@react-three/drei";
import { MathUtils } from "three";

import RobotGuide from "./RobotGuide.jsx";
import BenefitsUniverse from "./BenefitsUniverse.jsx";

import {
    journeyState
} from "../../interactions/journeyState.js";

import {
    tunnelPath,
    journeyLength,
    arrivalDistance
} from "../../effects/DigitalTunnel.jsx";

import "./DigitalUniverse.css";
import SolutionsUniverse from "./SolutionsUniverse.jsx";
import IndustriesUniverse from "./IndustriesUniverse.jsx";
import ConsultationUniverse from "./ConsultationUniverse.jsx";
import ContactUniverse from "./ContactUniverse.jsx";
import FooterUniverse from "./FooterUniverse.jsx";
import {
    navigateTo,
    destinations
} from "../../interactions/journeyNavigation.js";

function travelToZ(z) {
    let closest = Infinity;
    let distance = 0;

    for (let i = 0; i <= 1000; i++) {
        const t = i / 1000;
        const point = tunnelPath.getPointAt(t);
        const difference = Math.abs(point.z - z);

        if (difference < closest) {
            closest = difference;
            distance = t * journeyLength;
        }
    }

    journeyState.travel = MathUtils.clamp(
        distance - arrivalDistance,
        0,
        journeyLength - arrivalDistance - 5
    );
}

export default function DigitalUniverse({ compact }) {
    const introduction = useRef(null);
    const benefits = useRef(null);

    const [entered, setEntered] = useState(false);
    const enteredRef = useRef(false);

    useFrame(({ camera }, delta) => {
        const z = camera.position.z;

        if (enteredRef.current !== journeyState.entered) {
            enteredRef.current = journeyState.entered;
            setEntered(journeyState.entered);
        }

        const showIntroduction =
            z < -75 && z > -120;

        const showBenefits =
            z < -130 && z > -160;

        if (introduction.current) {
            const scale = MathUtils.damp(
                introduction.current.scale.x,
                showIntroduction ? 1 : 0,
                5,
                delta
            );

            introduction.current.scale.setScalar(scale);

            introduction.current.visible =
                scale > 0.01;
        }

        if (benefits.current) {
            const scale = MathUtils.damp(
                benefits.current.scale.x,
                showBenefits ? 1 : 0,
                5,
                delta
            );

            benefits.current.scale.setScalar(scale);

            benefits.current.visible =
                scale > 0.01;
        }
    });

    return (
        <>
            {/* Clean company introduction */}
            <group position={[0, 0, -125]}>
                <group
                    ref={introduction}
                    scale={0}
                    visible={false}
                >
                    {/* Subtle background illumination */}
                    <pointLight
                        position={[6, 3, 5]}
                        color="#b8eaff"
                        intensity={8}
                        distance={15}
                    />

                    {/* Original robot image */}
                    <group
                        position={[5, 0, 2]}
                        scale={compact ? 0.85 : 1.15}
                    >
                        <RobotGuide />
                    </group>

                    {/* Original company content */}
                    <group position={[-4.5, 0, 1]}>

                        <Text
                            position={[0, 4.5, 0]}
                            fontSize={0.85}
                            color="#ffffff"
                        >
                            XYLO4AI
                        </Text>

                        <Text
                            position={[0, 3.3, 0]}
                            fontSize={0.32}
                            color="#8edfff"
                        >
                            Practical AI for growing businesses
                        </Text>

                        <Text
                            position={[0, 1.5, 0]}
                            fontSize={0.9}
                            maxWidth={9}
                            textAlign="center"
                            lineHeight={1.2}
                            color="#ffffff"
                        >
                            Transforming Businesses with AI Intelligence
                        </Text>

                        <Text
                            position={[0, -0.9, 0]}
                            fontSize={0.4}
                            maxWidth={8.5}
                            textAlign="center"
                            lineHeight={1.5}
                            color="#dce6f2"
                        >
                            Install revenue-generating AI inside your
                            business. More sales, less workload,
                            faster growth, smarter decisions.
                        </Text>

                        {/* Original statistics */}
                        {[
                            ["24/7", "AI Operations"],
                            ["60%", "Cost Reduction"],
                            ["3×", "Faster Growth"]
                        ].map(([value, label], index) => (
                            <group
                                key={label}
                                position={[
                                    -3.1 + index * 3.1,
                                    -3.2,
                                    0
                                ]}
                            >
                                <Text
                                    fontSize={0.7}
                                    color="#67e8f9"
                                >
                                    {value}
                                </Text>

                                <Text
                                    position={[0, -0.65, 0]}
                                    fontSize={0.26}
                                    color="#dce6f2"
                                >
                                    {label}
                                </Text>
                            </group>
                        ))}

                    </group>
                </group>
            </group>

            {/* Separate benefits destination */}
            <group position={[0, 0, -165]}>
                <group
                    ref={benefits}
                    scale={0}
                    visible={false}
                >
                    <group position={[0, 0, 165]}>
                        <BenefitsUniverse />
                    </group>
                </group>
            </group>
            <SolutionsUniverse />

            <IndustriesUniverse />

            <ConsultationUniverse />

            <ContactUniverse />

            <FooterUniverse travelToZ={travelToZ} />

            {/* Visible navigation */}
            {entered && (
                <Html fullscreen style={{ pointerEvents: "none" }}>
                    <div className="universe-navigation">
                        <button
    type="button"
    onClick={() => navigateTo("consultation")}
>
    Start AI Journey
</button>

<button
    type="button"
    onClick={() => navigateTo("solutions")}
>
    View Solutions
</button>

                        {[
                            ["Introduction", -100],
                            ["Benefits", -145],
                            ["AI Solutions", -190],
                            ["Industries", -250],
                            ["Consultation", -300],
                            ["Contact", -360],
                            ["Footer", -420]
                        ].map(([label, destination]) => (
                            <button
                                key={label}
                                type="button"
                                onClick={() => travelToZ(destination)}
                            >
                                {label}
                            </button>
                        ))}

                    </div>
                </Html>
            )}

        </>
    );
}