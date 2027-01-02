import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";

import {
    Copy,
    SectionLayout,
    useStackedLayout
} from "./SectionLayout.jsx";

import RobotGuide from "./RobotGuide.jsx";
import RobotGateway from "./RobotGateway.jsx";
import GatewayInstructions from "./GatewayInstructions.jsx";

import BenefitsUniverse from "./BenefitsUniverse.jsx";
import SolutionsUniverse from "./SolutionsUniverse.jsx";
import IndustriesUniverse from "./IndustriesUniverse.jsx";
import ConsultationUniverse from "./ConsultationUniverse.jsx";
import ContactUniverse from "./ContactUniverse.jsx";
import FooterUniverse from "./FooterUniverse.jsx";

import {
    travelToZ
} from "../../interactions/journeyNavigation.js";

import {
    journeyState
} from "../../interactions/journeyState.js";

export default function DigitalUniverse({ contactProps }) {
    const stacked = useStackedLayout();

    const introduction = useRef(null);
    const benefits = useRef(null);
    const gateway = useRef(null);

    const [mouthOpened, setMouthOpened] = useState(false);
    const [showInstructions, setShowInstructions] = useState(false);

    const instructionVisible = useRef(false);

    useFrame(({ camera }, delta) => {
        const z =
            camera.userData.pathZ ??
            camera.position.z;

        const entered = journeyState.entered;

        const showIntroduction =
            entered && z < -75 && z > -106;

        const showGateway =
            entered && z <= -106 && z > -126;

        const showBenefits =
            entered && z < -140 && z > -160;

        if (introduction.current) {
            const scale = MathUtils.damp(
                introduction.current.scale.x,
                showIntroduction ? 1 : 0,
                5,
                delta
            );

            introduction.current.scale.setScalar(scale);

            introduction.current.visible =
                showIntroduction && scale > 0.01;
        }

        if (gateway.current) {
            gateway.current.visible = showGateway;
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
                showBenefits && scale > 0.01;
        }

        // Display instructions while facing the robot

        const instructions =
            entered &&
            z < -110 &&
            z > -118;

        if (instructionVisible.current !== instructions) {
            instructionVisible.current = instructions;

            setShowInstructions(instructions);
        }

        if (mouthOpened !== journeyState.robotMouthOpened) {
            setMouthOpened(journeyState.robotMouthOpened);
        }
    });

    function handleMouthChange(opened) {
        journeyState.robotMouthOpened = opened;
        setMouthOpened(opened);
    }

    return (
        <>
            {/* Original XYLO introduction */}

            <SectionLayout id="home">
                <group
                    ref={introduction}
                    scale={0}
                    visible={false}
                >
                    <group
                        position={
                            stacked
                                ? [0, 10.6, 0]
                                : [11, 0, 0]
                        }
                        scale={stacked ? 1.6 : 2.35}
                    >
                        <RobotGuide />
                    </group>

                    <group
                        position={
                            stacked
                                ? [0, -4, 0]
                                : [-19, 0, 0]
                        }
                    >
                        <Copy left={!stacked} y={9} size={1.3}>
                            XYLO4AI
                        </Copy>

                        <Copy
                            left={!stacked}
                            y={6.8}
                            color="#81b5c8"
                        >
                            Practical AI for growing businesses
                        </Copy>

                        <Copy
                            left={!stacked}
                            y={4.5}
                            size={stacked ? 1.4 : 1.9}
                        >
                            {"Transforming Businesses\nwith AI Intelligence"}
                        </Copy>

                        <Copy
                            left={!stacked}
                            y={-1}
                            width={stacked ? 17 : 23}
                            color="#b8c5d1"
                        >
                            Install revenue-generating AI inside your
                            business. More sales, less workload,
                            faster growth, smarter decisions.
                        </Copy>

                        {[
                            ["24/7", "AI Operations"],
                            ["60%", "Cost Reduction"],
                            ["3×", "Faster Growth"]
                        ].map(([value, label], index) => (
                            <group
                                key={label}
                                position={[
                                    stacked
                                        ? (index - 1) * 6
                                        : index * 8,
                                    stacked ? -7.5 : -6,
                                    0
                                ]}
                            >
                                <Copy
                                    left={!stacked}
                                    y={0}
                                    size={1.35}
                                    color="#81b5c8"
                                >
                                    {value}
                                </Copy>

                                <Copy
                                    left={!stacked}
                                    y={-2}
                                    size={0.7}
                                >
                                    {label}
                                </Copy>
                            </group>
                        ))}
                    </group>
                </group>
            </SectionLayout>

            {/* New robot gateway */}

            <group
                ref={gateway}
                position={[0, -2, -123]}
                visible={false}
            >
                <RobotGateway
                    scale={stacked ? 1.5 : 2.3}
                    onMouthChange={handleMouthChange}
                />
            </group>

            {/* Animated user instructions */}

            {showInstructions && (
                <GatewayInstructions opened={mouthOpened} />
            )}

            {/* Benefits */}

            <SectionLayout id="about">
                <group
                    ref={benefits}
                    scale={0}
                    visible={false}
                >
                    <BenefitsUniverse />
                </group>
            </SectionLayout>

            <SolutionsUniverse />

            <IndustriesUniverse />

            <ConsultationUniverse />

            <ContactUniverse contactProps={contactProps} />

            <FooterUniverse travelToZ={travelToZ} />
        </>
    );
}