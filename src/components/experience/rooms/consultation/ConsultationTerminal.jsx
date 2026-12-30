import { RoundedBox, Html, useTexture } from "@react-three/drei";
import "./ConsultationTerminal.css";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { SRGBColorSpace } from "three";

export default function ConsultationTerminal() {
    const images = useTexture([
        "/images/industry-robot.webp",
        "/images/solutions/analytics.webp",
        "/images/solutions/chat.webp",
        "/images/solutions/commerce.webp",
        "/images/solutions/social.webp"
    ]);

    images.forEach((image) => {
        image.colorSpace = SRGBColorSpace;
    });

    const screenMaterial = useRef(null);
    const nextMaterial = useRef(null);
    const elapsed = useRef(0);
    const previousImage = useRef(-1);

    useFrame((_, delta) => {
        elapsed.current += delta;

        const duration = 3.5;
        const transition = 1.2;

        const index =
            Math.floor(elapsed.current / duration)
            % images.length;

        const nextIndex =
            (index + 1) % images.length;

        const time = elapsed.current % duration;

        if (!screenMaterial.current ||
            !nextMaterial.current) return;

        if (previousImage.current !== index) {
            screenMaterial.current.map = images[index];
            nextMaterial.current.map = images[nextIndex];

            screenMaterial.current.needsUpdate = true;
            nextMaterial.current.needsUpdate = true;

            previousImage.current = index;
        }

        const blend = Math.max(
            0,
            Math.min(1, (time - (duration - transition)) / transition)
        );

        nextMaterial.current.opacity =
            blend * blend * (3 - 2 * blend);
    });


    return (
        <group
            position={[-9, -3.5, -4]}
            rotation={[0, Math.PI / 6, 0]}
        >

            {/* Terminal base */}
            <RoundedBox
                args={[3.5, 0.2, 2]}
                radius={0.08}
                position={[0, 0.1, 0]}
            >
                <meshStandardMaterial
                    color="#475569"
                    metalness={0.6}
                    roughness={0.35}
                />
            </RoundedBox>

            {/* Metallic support */}
            <mesh position={[0, 0.7, -0.18]}>
                <boxGeometry args={[0.8, 1.2, 0.35]} />
                <meshStandardMaterial color="#64748b" />
            </mesh>

            {/* Physical PC screen */}
            <RoundedBox
                args={[4.8, 4.6, 0.25]}
                radius={0.1}
                position={[0, 3.6, 0]}
            >
                <meshStandardMaterial color="#29364d" />
            </RoundedBox>
            {/* Current image */}
            <mesh
                position={[0, 3.6, 0.18]}
                renderOrder={1}
            >
                <planeGeometry args={[4.5, 4.3]} />

                <meshBasicMaterial
                    ref={screenMaterial}
                    map={images[0]}
                    toneMapped={false}
                />
            </mesh>

            {/* Next image */}
            <mesh
                position={[0, 3.6, 0.21]}
                renderOrder={2}
            >
                <planeGeometry args={[4.5, 4.3]} />

                <meshBasicMaterial
                    ref={nextMaterial}
                    map={images[1]}
                    transparent={true}
                    opacity={0}
                    depthWrite={false}
                    toneMapped={false}
                />
            </mesh>

            {/* Animated PC display */}
            {/* PC branding and functional demo button */}
            <Html
                transform
                position={[0, 3.6, 0.24]}
                distanceFactor={0.95}
                occlude
                pointerEvents="auto"
            >
                <div className="pc-cinematic-screen">
                    <div className="pc-screen-content">
                        <h2>XYLO<span>4AI</span></h2>

                        <div className="pc-screen-bottom">
                            <h3>Intelligence Beyond Limits</h3>

                            <a href="/request">
                                Book Your Free Demo
                            </a>
                        </div>
                    </div>
                </div>
            </Html>

        </group>
    );
}