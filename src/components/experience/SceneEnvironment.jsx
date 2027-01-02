import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { MathUtils } from "three";

import NeuralParticles from "./effects/NeuralParticles.jsx";
import NeuralNetwork from "./effects/NeuralNetwork.jsx";
import DigitalTunnel from "./effects/DigitalTunnel.jsx";

import AIBrain from "./models/brain/AIBrain.jsx";

import DigitalUniverse from "./scenes/universe/DigitalUniverse.jsx";
import AIProcessingEnvironment from "./scenes/universe/AIProcessingEnvironment.jsx";
import RobotChamber from "./scenes/universe/RobotChamber.jsx";
import RobotInterior from "./scenes/universe/RobotInterior.jsx";
import BenefitsLaboratory from "./scenes/universe/BenefitsLaboratory.jsx";
import SolutionsEnvironment from "./scenes/universe/SolutionsEnvironment.jsx";
import WorldTransition from "./scenes/universe/WorldTransition.jsx";

import { journeyState } from "./interactions/journeyState.js";
import CinematicTransition from "./scenes/universe/CinematicTransition.jsx";

export function SceneEnvironment({ compact, contactProps }) {
    const entrance = useRef(null);
    const processingEnvironment = useRef(null);
    const robotEnvironment = useRef(null);

    const ambient = useRef(null);
    const mainLight = useRef(null);
    const brainLight = useRef(null);
    const rimLight = useRef(null);
    const fillLight = useRef(null);

    useFrame(({ camera }, delta) => {
        const z =
            camera.userData.pathZ ??
            camera.position.z;

        const brainActive =
            !journeyState.entered &&
            camera.position.z > -6;

        const robotActive =
            journeyState.entered &&
            z <= -106 &&
            z > -140;

        const chamberActive =
            robotActive && z > -124;

        const benefitsActive =
            journeyState.entered &&
            z <= -140 &&
            z > -165;

        const solutionsActive =
            journeyState.entered &&
            z < -175 &&
            z > -205;

        const industriesActive =
            journeyState.entered &&
            z < -230 &&
            z > -270;

        const transitionActive =
            journeyState.entered &&
            (
                (z <= -165 && z >= -175) ||
                (z <= -205 && z >= -230)
            );

        if (entrance.current) {
            entrance.current.visible = brainActive;
        }

        // Motherboard remains only in Introduction
        // and the sections not yet redesigned.

        if (processingEnvironment.current) {
            processingEnvironment.current.visible =
                (
                    journeyState.entering &&
                    camera.position.z < -42
                ) ||
                (
                    journeyState.entered &&
                    (z > -106 || z <= -270)
                );
        }

        if (robotEnvironment.current) {
            robotEnvironment.current.visible =
                chamberActive;
        }

        if (ambient.current) {
            const intensity =
                brainActive ? 0.35 :
                robotActive ? 0.5 :
                benefitsActive ? 1.2 :
                solutionsActive ? 0.85 :
                industriesActive ? 1.2 :
                transitionActive ? 0.4 : 4;

            ambient.current.intensity =
                MathUtils.damp(
                    ambient.current.intensity,
                    intensity,
                    4,
                    delta
                );
        }

        if (mainLight.current) {
            const intensity =
                brainActive ? 0.5 :
                robotActive ? 0.65 :
                benefitsActive ? 1.5 :
                solutionsActive ? 1.2 :
                industriesActive ? 1.4 :
                transitionActive ? 0.5 : 1.3;

            mainLight.current.intensity =
                MathUtils.damp(
                    mainLight.current.intensity,
                    intensity,
                    4,
                    delta
                );
        }

        if (brainLight.current) {
            brainLight.current.intensity =
                MathUtils.damp(
                    brainLight.current.intensity,
                    brainActive ? 2.5 : 0,
                    5,
                    delta
                );
        }

        if (rimLight.current) {
            rimLight.current.intensity =
                MathUtils.damp(
                    rimLight.current.intensity,
                    brainActive ? 2 : 0,
                    5,
                    delta
                );
        }

        if (fillLight.current) {
            fillLight.current.intensity =
                MathUtils.damp(
                    fillLight.current.intensity,
                    brainActive ? 0.65 : 0,
                    5,
                    delta
                );
        }
    });

    return (
        <>
            <color attach="background" args={["#03050b"]} />

            <fog attach="fog" args={["#03050b", 105, 200]} />

            <ambientLight
                ref={ambient}
                intensity={0.35}
            />

            <directionalLight
                ref={mainLight}
                position={[4, 7, 6]}
                color="#d5e7ff"
                intensity={0.5}
            />

            <directionalLight
                ref={brainLight}
                position={[-4, 5, 6]}
                color="#f2f5ff"
                intensity={2.5}
            />

            <directionalLight
                ref={rimLight}
                position={[3, 2, -5]}
                color="#78b8dc"
                intensity={2}
            />

            <directionalLight
                ref={fillLight}
                position={[5, -1, 4]}
                color="#b8c5d1"
                intensity={0.65}
            />

            <Environment
                resolution={compact ? 128 : 256}
                frames={1}
            >
                <Lightformer
                    intensity={2.5}
                    color="#ffffff"
                    position={[-4, 5, 5]}
                    scale={[5, 3, 1]}
                />

                <Lightformer
                    intensity={1.5}
                    color="#a8c9e0"
                    position={[4, 2, -3]}
                    scale={[2, 5, 1]}
                />

                <Lightformer
                    intensity={0.8}
                    color="#dce6ed"
                    position={[0, -4, 3]}
                    scale={[4, 2, 1]}
                />
            </Environment>

            <group ref={entrance}>
                <NeuralParticles compact={compact} />
                <NeuralNetwork compact={compact} />
                <AIBrain />
            </group>

            <DigitalTunnel compact={compact} />

            <group
                ref={processingEnvironment}
                visible={false}
            >
                <AIProcessingEnvironment compact={compact} />
            </group>

            <group
                ref={robotEnvironment}
                visible={false}
            >
                <RobotChamber compact={compact} />
            </group>

            <RobotInterior compact={compact} />

            <BenefitsLaboratory compact={compact} />

            <SolutionsEnvironment compact={compact} />

            {/* Seamless world transitions */}

            <WorldTransition compact={compact} />

            <DigitalUniverse
                compact={compact}
                contactProps={contactProps}
            />
        <CinematicTransition />
    </>
    );
}