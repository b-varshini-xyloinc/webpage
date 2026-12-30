import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";
import BrainPanels from "./BrainPanels.jsx";
import BrainSeams from "./BrainSeams.jsx";

export default function BrainShell({ opened }) {
    const left = useRef(null);
    const right = useRef(null);

    useFrame((_, delta) => {
        const distance = opened ? 2.2 : 0.12;

        if (left.current) {
            left.current.position.x = MathUtils.damp(
                left.current.position.x,
                -distance,
                3,
                delta
            );
        }

        if (right.current) {
            right.current.position.x = MathUtils.damp(
                right.current.position.x,
                distance,
                3,
                delta
            );
        }
    });

    return (
        <group>

            {/* Left mechanical hemisphere */}
            <group
                ref={left}
                position={[-0.12, 0, 0]}
            >
                <BrainSeams side="left" />
                <BrainPanels side="left" />
            </group>

            {/* Right mechanical hemisphere */}
            <group
                ref={right}
                position={[0.12, 0, 0]}
            >
                <BrainSeams side="right" />
                <BrainPanels side="right" />
            </group>

        </group>
    );
}