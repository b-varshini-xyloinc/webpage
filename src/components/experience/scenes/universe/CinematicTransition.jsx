import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";
import { journeyState } from "../../interactions/journeyState.js";

const boundaries = [
    -106,
    -140,
    -165,
    -175,
    -205,
    -230,
    -270
];

export default function CinematicTransition() {
    const overlay = useRef(null);
    const material = useRef(null);

    useFrame(({ camera }) => {
        if (!overlay.current || !material.current) return;

        if (!journeyState.entered) {
            overlay.current.visible = false;
            return;
        }

        const z =
            camera.userData.pathZ ??
            camera.position.z;

        let opacity = 0;

        boundaries.forEach(boundary => {
            const distance = Math.abs(z - boundary);

            const fade =
                1 - MathUtils.smoothstep(
                    distance,
                    0.3,
                    4.5
                );

            opacity = Math.max(opacity, fade);
        });

        overlay.current.visible = opacity > 0.001;

        material.current.opacity = opacity;

        overlay.current.position.copy(camera.position);

        overlay.current.quaternion.copy(camera.quaternion);

        overlay.current.translateZ(-0.2);
    });

    return (
        <mesh
            ref={overlay}
            visible={false}
            renderOrder={99999}
            frustumCulled={false}
            raycast={() => null}
        >
            <planeGeometry args={[10, 10]} />

            <meshBasicMaterial
                ref={material}
                color="#03050b"
                transparent
                opacity={0}
                depthTest={false}
                depthWrite={false}
                toneMapped={false}
                fog={false}
            />
        </mesh>
    );
}