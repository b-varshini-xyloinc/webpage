import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";

import BrainPanels from "./BrainPanels.jsx";

export default function BrainShell({ progress }) {
    const left = useRef(null);
    const right = useRef(null);

    useFrame(() => {
        const t = progress.current;

        const distance = MathUtils.lerp(
            -0.035,
            1.65,
            t
        );

        if (left.current) {
            left.current.position.set(
                -distance,
                0,
                0
            );
        }

        if (right.current) {
            right.current.position.set(
                distance,
                0,
                0
            );
        }
    });

    return (
        <group>

            <group
                ref={left}
                position={[0.035, 0, 0]}
            >
                <BrainPanels side="left" />
            </group>

            <group
                ref={right}
                position={[-0.035, 0, 0]}
            >
                <BrainPanels side="right" />
            </group>

        </group>
    );
}