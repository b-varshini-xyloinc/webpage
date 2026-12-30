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
    const processor = useRef(null);

    const [opened, setOpened] = useState(false);

    const dragging = useRef(false);
    const moved = useRef(false);

    const pointer = useRef({ x: 0, y: 0 });
    const start = useRef({ x: 0, y: 0 });
    const rotation = useRef({ x: 0, y: 0 });

    useEffect(() => {
        return () => {
            document.body.style.cursor = "";
        };
    }, []);

    useFrame(({ clock }, delta) => {
        if (!brain.current) return;

        if (journeyState.entering) {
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

        if (processor.current) {
            const pulse = opened
                ? 1 + Math.sin(clock.elapsedTime * 2) * 0.025
                : 1;

            processor.current.scale.setScalar(pulse);
        }
    });

    function startDrag(event) {
        if (journeyState.entering) return;
        if (event.button !== 0) return;

        event.stopPropagation();

        dragging.current = true;
        moved.current = false;

        pointer.current = {
            x: event.clientX,
            y: event.clientY
        };

        start.current = { ...pointer.current };

        event.target.setPointerCapture(event.pointerId);

        document.body.style.cursor = "grabbing";
    }

    function moveDrag(event) {
        if (!dragging.current) return;

        event.stopPropagation();

        const dx = event.clientX - pointer.current.x;
        const dy = event.clientY - pointer.current.y;

        if (
            Math.hypot(
                event.clientX - start.current.x,
                event.clientY - start.current.y
            ) > 5
        ) {
            moved.current = true;
        }

        rotation.current.y += dx * 0.008;

        rotation.current.x = MathUtils.clamp(
            rotation.current.x + dy * 0.008,
            -Math.PI / 3,
            Math.PI / 3
        );

        pointer.current = {
            x: event.clientX,
            y: event.clientY
        };
    }

    function stopDrag(event) {
        dragging.current = false;

        if (event.target.hasPointerCapture(event.pointerId)) {
            event.target.releasePointerCapture(event.pointerId);
        }

        document.body.style.cursor = "grab";
    }

    function toggleBrain(event) {
        event.stopPropagation();

        if (
            moved.current ||
            event.delta > 5 ||
            journeyState.entering
        ) return;

        const next = !opened;

        setOpened(next);
        journeyState.opened = next;

        rotation.current.x = 0;
        rotation.current.y = 0;
    }

    return (
        <group
            ref={brain}
            scale={0.65}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={stopDrag}
            onPointerCancel={stopDrag}
            onPointerOver={() => {
                document.body.style.cursor = "grab";
            }}
            onPointerOut={() => {
                if (!dragging.current) {
                    document.body.style.cursor = "";
                }
            }}
            onClick={toggleBrain}
        >
            <BrainCircuits />

            <group
                ref={processor}
                onClick={(event) => {
                    if (!opened) return;

                    event.stopPropagation();

                    if (!moved.current && event.delta <= 5) {
                        enterUniverse();
                    }
                }}
                onPointerOver={(event) => {
                    if (!opened) return;

                    event.stopPropagation();
                    document.body.style.cursor = "pointer";
                }}
            >
                <BrainProcessor />
            </group>

            <BrainSignals />

            <BrainShell opened={opened} />
        </group>
    );
}