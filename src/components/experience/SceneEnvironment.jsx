import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

import {
    Environment,
    Lightformer
} from "@react-three/drei";

import NeuralParticles from "./effects/NeuralParticles.jsx";
import NeuralNetwork from "./effects/NeuralNetwork.jsx";
import DigitalTunnel from "./effects/DigitalTunnel.jsx";

import AIBrain from "./models/brain/AIBrain.jsx";
import DigitalUniverse from "./scenes/universe/DigitalUniverse.jsx";

import { journeyState } from "./interactions/journeyState.js";
import AIProcessingEnvironment from "./scenes/universe/AIProcessingEnvironment.jsx";

export function SceneEnvironment({ compact }) {
    const entrance = useRef(null);

    useFrame(() => {
        if (!entrance.current) return;

        entrance.current.visible =
            !journeyState.entered;
    });

    return (
        <>
            <color
                attach="background"
                args={["#03050b"]}
            />

            <ambientLight intensity={0.65} />

            <directionalLight
                position={[4, 7, 6]}
                color="#d5e7ff"
                intensity={2.4}
            />

            <Environment
                resolution={compact ? 64 : 128}
                frames={1}
            >
                <Lightformer
                    intensity={3}
                    color="#ffffff"
                    position={[4, 4, 5]}
                    scale={[5, 3, 1]}
                />

                <Lightformer
                    intensity={2}
                    color="#818cf8"
                    position={[-4, 2, 3]}
                    scale={[3, 5, 1]}
                />
            </Environment>

            <group ref={entrance}>
                <NeuralParticles compact={compact} />
                <NeuralNetwork compact={compact} />
                <AIBrain />
            </group>

            <DigitalTunnel compact={compact} />

            <AIProcessingEnvironment />

            <DigitalUniverse compact={compact} />
        </>
    );
}