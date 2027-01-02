import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Object3D } from "three";

import { journeyState } from "../../interactions/journeyState.js";

const transitions = [
    { start: -165, end: -175 },
    { start: -205, end: -230 }
];

const ignoreRaycast = () => null;

function EnergyPassage({ start, end, compact }) {
    const root = useRef(null);
    const signals = useRef(null);
    const rings = useRef([]);

    const length = Math.abs(end - start);
    const count = compact ? 60 : 160;

    const dummy = useMemo(() => new Object3D(), []);

    useFrame(({ camera, clock }, delta) => {
        const z = camera.userData.pathZ ?? camera.position.z;

        const active =
            journeyState.entered &&
            z <= start &&
            z >= end;

        if (root.current) {
            root.current.visible = active;
        }

        if (!active) return;

        const time = clock.elapsedTime;

        rings.current.forEach((ring, i) => {
            if (!ring) return;

            ring.rotation.z +=
                delta * (i % 2 === 0 ? 0.15 : -0.12);
        });

        if (!signals.current) return;

        for (let i = 0; i < count; i++) {
            const angle = i * 2.39996;
            const radius = 4.5 + (i % 7) * 0.35;

            const progress =
                (time * 0.6 + i * 0.137) % 1;

            dummy.position.set(
                Math.cos(angle) * radius,
                Math.sin(angle) * radius,
                30 - progress * (length + 60)
            );

            dummy.scale.set(
                0.7,
                0.7,
                1 + Math.sin(time * 3 + i) * 0.4
            );

            dummy.updateMatrix();

            signals.current.setMatrixAt(
                i,
                dummy.matrix
            );
        }

        signals.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <group
            ref={root}
            position={[0, 2, start]}
            visible={false}
        >

            {/* Floating mechanical energy rings */}

            {Array.from(
                { length: Math.ceil((length + 60) / 3) },
                (_, i) => (
                    <group
                        key={i}
                        ref={el => {
                            rings.current[i] = el;
                        }}
                        position={[0, 0, 30 - i * 3]}
                    >

                        <mesh raycast={ignoreRaycast}>
                            <torusGeometry
                                args={[7, 0.055, 8, 64]}
                            />

                            <meshStandardMaterial
                                color="#354650"
                                metalness={0.8}
                                roughness={0.4}
                            />
                        </mesh>

                        {[0, 1, 2, 3].map(j => (
                            <group
                                key={j}
                                rotation={[
                                    0,
                                    0,
                                    j * Math.PI / 2
                                ]}
                            >
                                <mesh
                                    position={[7, 0, 0]}
                                    raycast={ignoreRaycast}
                                >
                                    <boxGeometry
                                        args={[0.12, 0.8, 0.15]}
                                    />

                                    <meshBasicMaterial
                                        color="#168ba4"
                                        toneMapped={false}
                                    />
                                </mesh>
                            </group>
                        ))}

                    </group>
                )
            )}

            {/* High-speed electrical signals */}

            <instancedMesh
                ref={signals}
                args={[undefined, undefined, count]}
                frustumCulled={false}
                raycast={ignoreRaycast}
            >
                <boxGeometry args={[0.035, 0.035, 0.8]} />

                <meshBasicMaterial
                    color="#56c9e2"
                    toneMapped={false}
                />
            </instancedMesh>

        </group>
    );
}

export default function WorldTransition({ compact }) {
    return (
        <>
            {transitions.map(transition => (
                <EnergyPassage
                    key={transition.start}
                    {...transition}
                    compact={compact}
                />
            ))}
        </>
    );
}