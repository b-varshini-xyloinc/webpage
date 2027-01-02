import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";

import BrainProcessor from "./BrainProcessor.jsx";
import BrainCircuits from "./BrainCircuits.jsx";
import BrainSignals from "./BrainSignals.jsx";
import BrainShell from "./BrainShell.jsx";

import {
    journeyState,
    enterUniverse
} from "../../interactions/journeyState.js";

export default function AIBrain() {
    const brain = useRef(null);
    const progress = useRef(0);

    const [opened, setOpened] = useState(false);

    const dragging = useRef(false);
    const moved = useRef(false);

    const pointer = useRef({ x: 0, y: 0 });
    const start = useRef({ x: 0, y: 0 });

    const rotation = useRef({
        x: 0,
        y: 0
    });

    useEffect(() => {
        return () => {
            document.body.style.cursor = "";
        };
    }, []);

    function isFacingFront() {
        if (!brain.current) return false;

        const x = brain.current.rotation.x;

        const y = Math.atan2(
            Math.sin(brain.current.rotation.y),
            Math.cos(brain.current.rotation.y)
        );

        return (
            Math.abs(x) < 0.18 &&
            Math.abs(y) < 0.18
        );
    }

    useFrame(({ camera }, delta) => {
        if (!brain.current) return;

        if (journeyState.entering || opened) {
            rotation.current.x = 0;
            rotation.current.y = 0;
        }

        brain.current.rotation.x = MathUtils.damp(
            brain.current.rotation.x,
            rotation.current.x,
            6,
            delta
        );

        brain.current.rotation.y = MathUtils.damp(
            brain.current.rotation.y,
            rotation.current.y,
            6,
            delta
        );

        progress.current = MathUtils.damp(
            progress.current,
            opened ? 1 : 0,
            3.5,
            delta
        );

        // Preserve smaller brain size

        const size = Math.min(
            0.95,
            camera.aspect * 0.65
        );

        brain.current.scale.setScalar(size);

    }, -0.5);

    function startDrag(event) {
        if (journeyState.entering) return;
        if (event.button !== 0) return;

        event.stopPropagation();

        moved.current = false;

        if (opened) return;

        dragging.current = true;

        pointer.current = {
            x: event.clientX,
            y: event.clientY
        };

        start.current = {
            ...pointer.current
        };

        event.target.setPointerCapture(
            event.pointerId
        );

        document.body.style.cursor = "grabbing";
    }

    function moveDrag(event) {
        if (!dragging.current || opened) return;

        event.stopPropagation();

        const dx =
            event.clientX - pointer.current.x;

        const dy =
            event.clientY - pointer.current.y;

        if (
            Math.hypot(
                event.clientX - start.current.x,
                event.clientY - start.current.y
            ) > 5
        ) {
            moved.current = true;
        }

        if (moved.current) {
            rotation.current.y += dx * 0.008;

            rotation.current.x = MathUtils.clamp(
                rotation.current.x + dy * 0.008,
                -Math.PI / 3,
                Math.PI / 3
            );
        }

        pointer.current = {
            x: event.clientX,
            y: event.clientY
        };
    }

    function stopDrag(event) {
        dragging.current = false;

        if (
            event.target.hasPointerCapture(
                event.pointerId
            )
        ) {
            event.target.releasePointerCapture(
                event.pointerId
            );
        }

        // Normalize horizontal rotation

        rotation.current.y = Math.atan2(
            Math.sin(rotation.current.y),
            Math.cos(rotation.current.y)
        );

        // Snap gently into the original front position

        if (
            Math.abs(rotation.current.x) < 0.25 &&
            Math.abs(rotation.current.y) < 0.25
        ) {
            rotation.current.x = 0;
            rotation.current.y = 0;
        }

        document.body.style.cursor =
            opened ? "pointer" : "grab";
    }

    function toggleBrain(event) {
        event.stopPropagation();

        if (
            moved.current ||
            event.delta > 5 ||
            journeyState.entering
        ) return;

        // Opening allowed only in the front position

        if (!opened && !isFacingFront()) return;

        const next = !opened;

        rotation.current.x = 0;
        rotation.current.y = 0;

        setOpened(next);

        journeyState.opened = next;
    }

    return (
        <group
            ref={brain}
            scale={0.95}
            rotation={[0, 0, 0]}

            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={stopDrag}
            onPointerCancel={stopDrag}

            onClick={toggleBrain}

            onPointerOver={() => {
                document.body.style.cursor =
                    opened ? "pointer" : "grab";
            }}

            onPointerOut={() => {
                if (!dragging.current) {
                    document.body.style.cursor = "";
                }
            }}
        >

            {/* Permanent internal electronics */}

            <group
                scale={0.7}
                position={[0, 0, -0.15]}
            >

                <BrainCircuits />

                <group
                    onClick={event => {
                        if (
                            !opened ||
                            progress.current < 0.8
                        ) return;

                        event.stopPropagation();

                        if (
                            !moved.current &&
                            event.delta <= 5 &&
                            !journeyState.entering
                        ) {
                            enterUniverse();
                        }
                    }}

                    onPointerOver={event => {
                        if (!opened) return;

                        event.stopPropagation();

                        document.body.style.cursor =
                            "pointer";
                    }}
                >
                    <BrainProcessor />
                </group>

                <BrainSignals />

            </group>

            <BrainShell progress={progress} />

        </group>
    );
}