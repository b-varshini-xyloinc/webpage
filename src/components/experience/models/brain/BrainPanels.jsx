import { useMemo, useEffect } from "react";
import { SphereGeometry, DoubleSide } from "three";
import { shapeBrainGeometry } from "./brainGeometry.js";

export default function BrainPanels({ side }) {
    const startAngle =
        side === "left"
            ? -Math.PI / 2
            : Math.PI / 2;

    const panels = useMemo(() => {
        const columns = 5;
        const rows = 4;

        const phiSize = Math.PI / columns;
        const thetaSize = Math.PI / rows;

        const gap = 0.025;

        return Array.from({ length: rows }, (_, row) =>
            Array.from({ length: columns }, (_, column) => {
                const geometry = new SphereGeometry(
                    2.65,
                    12,
                    10,
                    startAngle + column * phiSize + gap,
                    phiSize - gap * 2,
                    row * thetaSize + gap,
                    thetaSize - gap * 2
                );

                shapeBrainGeometry(geometry);

                return {
                    geometry,
                    color: (row + column) % 3 === 0
                        ? "#394957"
                        : "#9baab8"
                };
            })
        ).flat();
    }, [startAngle]);

    useEffect(() => {
        return () => {
            panels.forEach(({ geometry }) => {
                geometry.dispose();
            });
        };
    }, [panels]);

    return (
        <group scale={[0.85, 1.05, 1.15]}>

            {panels.map((panel, index) => (
                <mesh
                    key={index}
                    geometry={panel.geometry}
                >
                    <meshPhysicalMaterial
                        color={panel.color}
                        metalness={0.95}
                        roughness={0.38}
                        clearcoat={0.25}
                        clearcoatRoughness={0.4}
                        envMapIntensity={1.3}
                        side={DoubleSide}
                    />
                </mesh>
            ))}

        </group>
    );
}