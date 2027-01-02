import { useEffect, useRef, useState } from "react";

import {
    Canvas,
    useFrame,
    useThree
} from "@react-three/fiber";

import { PerformanceMonitor } from "@react-three/drei";

import {
    EffectComposer,
    Bloom
} from "@react-three/postprocessing";

import {
    MathUtils,
    Vector3
} from "three";

import { SceneEnvironment } from "./SceneEnvironment.jsx";

import {
    stepJourney
} from "./interactions/journeyNavigation.js";

import {
    tunnelPath,
    journeyLength,
    arrivalDistance
} from "./effects/DigitalTunnel.jsx";

import {
    journeyState,
    resetJourney
} from "./interactions/journeyState.js";

const pathFov = 34;

function World({
    contactProps,
    pageRef,
    compact,
    onReady,
    onFailure,
    onIntroComplete
}) {
    const ready = useRef(false);
    const transition = useRef(0);
    const currentDistance = useRef(0);

    const startPosition = useRef(new Vector3());
    const targetPosition = useRef(new Vector3());
    const lookTarget = useRef(new Vector3());
    const tangent = useRef(new Vector3());

    const robotPosition = useRef(new Vector3());
    const robotDirection = useRef(new Vector3());
    const originalDirection = useRef(new Vector3());

    const forward = useRef(new Vector3(0, 0, -1));

    const callbacks = useRef({});

    callbacks.current = {
        onReady,
        onFailure,
        onIntroComplete
    };

    const { gl } = useThree();

    useEffect(() => {
        resetJourney();

        function contextLost(event) {
            event.preventDefault();
            callbacks.current.onFailure?.();
        }

        gl.domElement.addEventListener(
            "webglcontextlost",
            contextLost
        );

        return () => {
            gl.domElement.removeEventListener(
                "webglcontextlost",
                contextLost
            );
        };
    }, [gl]);

    // SCROLL, TOUCH AND KEYBOARD NAVIGATION

    useEffect(() => {
        const page = pageRef.current;

        if (!page) return;

        let scrollAmount = 0;
        let lastWheelTime = 0;
        let lastDirection = 0;
        let gestureHandled = false;
        let startTouch = null;

        function canTravel(event) {
            return (
                journeyState.entered &&
                !document.querySelector(
                    ".ai-booking-overlay, dialog[open]"
                ) &&
                !event.target.closest?.(
                    "input, textarea, select, .communication-terminal, .ai-service-details"
                )
            );
        }

        function step(direction) {
            const destination =
                arrivalDistance + journeyState.travel;

            if (
                Math.abs(
                    currentDistance.current - destination
                ) > 0.5
            ) {
                return;
            }

            stepJourney(direction);
        }

        function travel(event) {
            if (!canTravel(event) || event.ctrlKey) return;

            event.preventDefault();

            const now = performance.now();
            const direction = Math.sign(event.deltaY);

            if (!direction) return;

            if (
                now - lastWheelTime > 100 ||
                direction !== lastDirection
            ) {
                scrollAmount = 0;
                gestureHandled = false;
            }

            lastWheelTime = now;
            lastDirection = direction;

            if (gestureHandled) return;

            const multiplier =
                event.deltaMode === 1
                    ? 16
                    : event.deltaMode === 2
                        ? 600
                        : 1;

            scrollAmount += Math.abs(
                event.deltaY * multiplier
            );

            if (scrollAmount < 20) return;

            step(direction);
            gestureHandled = true;
        }

        function touchStart(event) {
            startTouch =
                event.touches.length === 1 &&
                canTravel(event)
                    ? event.touches[0]
                    : null;
        }

        function touchEnd(event) {
            if (!startTouch || !canTravel(event)) {
                startTouch = null;
                return;
            }

            const end = event.changedTouches[0];

            const dy =
                startTouch.clientY - end.clientY;

            const dx =
                startTouch.clientX - end.clientX;

            startTouch = null;

            if (
                Math.abs(dy) >
                Math.max(45, Math.abs(dx))
            ) {
                step(Math.sign(dy));
            }
        }

        function keyDown(event) {
            if (
                event.defaultPrevented ||
                event.altKey ||
                event.ctrlKey ||
                event.metaKey
            ) return;

            const direction = {
                ArrowDown: 1,
                PageDown: 1,
                ArrowUp: -1,
                PageUp: -1
            }[event.key];

            if (!direction || !canTravel(event)) return;

            event.preventDefault();

            if (!event.repeat) {
                step(direction);
            }
        }

        page.addEventListener(
            "wheel",
            travel,
            { passive: false }
        );

        page.addEventListener(
            "touchstart",
            touchStart,
            { passive: true }
        );

        page.addEventListener(
            "touchend",
            touchEnd
        );

        window.addEventListener(
            "keydown",
            keyDown
        );

        return () => {
            page.removeEventListener("wheel", travel);
            page.removeEventListener("touchstart", touchStart);
            page.removeEventListener("touchend", touchEnd);
            window.removeEventListener("keydown", keyDown);
        };
    }, [pageRef]);

    // CINEMATIC CAMERA BLENDING

    function blendCamera(
        camera,
        blend,
        x,
        y,
        z,
        directionY,
        fov
    ) {
        if (blend <= 0) return;

        robotPosition.current.set(x, y, z);

        camera.position.lerp(
            robotPosition.current,
            blend
        );

        camera.getWorldDirection(
            originalDirection.current
        );

        robotDirection.current.set(
            0,
            directionY,
            -1
        ).normalize();

        originalDirection.current.lerp(
            robotDirection.current,
            blend
        ).normalize();

        lookTarget.current
            .copy(camera.position)
            .add(originalDirection.current);

        camera.lookAt(lookTarget.current);

        camera.fov = MathUtils.lerp(
            camera.fov,
            fov,
            blend
        );
    }

    // MAIN CAMERA CONTROLLER

    function updateCamera(camera, distance) {
        const progress = MathUtils.clamp(
            distance / journeyLength,
            0,
            1
        );

        tunnelPath.getPointAt(
            progress,
            targetPosition.current
        );

        tunnelPath.getTangentAt(
            progress,
            tangent.current
        );

        const z = targetPosition.current.z;

        camera.userData.pathZ = z;

        const stacked = camera.aspect < 1.1;

        const alignment = MathUtils.smoothstep(
            -z,
            48,
            90
        );

        camera.position.set(
            targetPosition.current.x * (1 - alignment),
            targetPosition.current.y * (1 - alignment),
            z
        );

        tangent.current.lerp(
            forward.current,
            alignment
        ).normalize();

        lookTarget.current
            .copy(camera.position)
            .addScaledVector(tangent.current, 8);

        camera.lookAt(lookTarget.current);

        camera.rotateZ(
            Math.sin(progress * Math.PI * 8) *
            0.035 *
            (1 - alignment)
        );

        // CORRECTED MOTHERBOARD CAMERA

        const onBoard = MathUtils.smoothstep(
            -z,
            97,
            100
        );

        const halfFov = Math.tan(
            MathUtils.degToRad(pathFov / 2)
        );

        const tilt = MathUtils.degToRad(
            stacked ? 11 : 17
        );

        const sectionHeight =
            stacked ? 35 : 11.8;

        const span = Math.max(
            (stacked ? 22 : 24) / camera.aspect,
            sectionHeight
        );

        const distanceToBoard =
            span / (2 * halfFov);

        camera.fov = MathUtils.lerp(
            65,
            pathFov,
            onBoard
        );

        camera.position.y = MathUtils.lerp(
            camera.position.y,
            -7.62 + distanceToBoard * Math.cos(tilt),
            onBoard
        );

        // Stable orientation without looking backward

        if (z > -106) {
            camera.position.z = z;

            camera.rotateX(
                -Math.PI / 2 * onBoard
            );
        } else {
            camera.position.z +=
                distanceToBoard *
                Math.sin(tilt) *
                onBoard;

            camera.rotateX(
                (tilt - Math.PI / 2) * onBoard
            );
        }

        // ROBOT CAMERA SYSTEM

        if (journeyState.entered) {
            const robotScale =
                stacked ? 1.5 : 2.3;

            const mouthY =
                -2 + (2.6 - 0.78) * robotScale;

            const mouthZ =
                -123 + 0.92 * robotScale;

            const approachBlend =
                MathUtils.smoothstep(-z, 104, 115);

            const exitBlend =
                1 - MathUtils.smoothstep(-z, 137, 145);

            const gatewayBlend =
                approachBlend * exitBlend;

            if (gatewayBlend > 0) {
                let cameraZ;
                let cameraY;
                let robotFov;

                if (z >= -115) {
                    cameraZ =
                        -123 + (stacked ? 20 : 17);

                    cameraY =
                        -2 + 1.4 * robotScale;

                    robotFov = stacked ? 55 : 50;

                } else if (z >= -122) {
                    const t = MathUtils.smoothstep(
                        -z,
                        115,
                        122
                    );

                    cameraZ = MathUtils.lerp(
                        -123 + (stacked ? 20 : 17),
                        mouthZ + 0.15,
                        t
                    );

                    cameraY = MathUtils.lerp(
                        -2 + 1.4 * robotScale,
                        mouthY,
                        t
                    );

                    robotFov = MathUtils.lerp(
                        50,
                        65,
                        t
                    );

                } else {
                    const t = MathUtils.clamp(
                        (-z - 122) / 15,
                        0,
                        1
                    );

                    cameraZ = MathUtils.lerp(
                        mouthZ + 0.15,
                        -137,
                        t
                    );

                    cameraY = mouthY;
                    robotFov = 65;
                }

                blendCamera(
                    camera,
                    gatewayBlend,
                    0,
                    cameraY,
                    cameraZ,
                    0,
                    robotFov
                );
            }
        }

        // BENEFITS FACTORY CAMERA

        if (journeyState.entered) {
            const factoryBlend =
                MathUtils.smoothstep(-z, 140, 145) *
                (
                    1 -
                    MathUtils.smoothstep(-z, 150, 165)
                );

            blendCamera(
                camera,
                factoryBlend,
                0,
                1.5,
                z + (stacked ? 28 : 24),
                0,
                stacked ? 60 : 55
            );
        }

        // AI SOLUTIONS CAMERA

        if (journeyState.entered) {
            const solutionsBlend =
                MathUtils.smoothstep(-z, 175, 190) *
                (
                    1 -
                    MathUtils.smoothstep(-z, 195, 205)
                );

            const viewingDistance =
                stacked
                    ? Math.max(32, 19 / camera.aspect)
                    : 29;

            blendCamera(
                camera,
                solutionsBlend,
                0,
                stacked ? 2 : 1.8,
                z + viewingDistance,
                -0.025,
                stacked ? 65 : 58
            );
        }

        // INDUSTRIES SMART CITY CAMERA

        if (journeyState.entered) {
            const cityBlend =
                MathUtils.smoothstep(-z, 230, 250) *
                (
                    1 -
                    MathUtils.smoothstep(-z, 255, 270)
                );

            const cityDistance =
                stacked
                    ? Math.max(45, 30 / camera.aspect)
                    : 42;

            blendCamera(
                camera,
                cityBlend,
                0,
                stacked ? 14 : 12,
                z + cityDistance,
                -0.28,
                stacked ? 65 : 58
            );
        }

        // CONTINUOUS WORLD TRANSITIONS

        if (journeyState.entered) {
            const transitionBlend = Math.max(
                MathUtils.smoothstep(-z, 155, 165) *
                (
                    1 -
                    MathUtils.smoothstep(-z, 175, 190)
                ),

                MathUtils.smoothstep(-z, 195, 205) *
                (
                    1 -
                    MathUtils.smoothstep(-z, 230, 250)
                )
            );

            blendCamera(
                camera,
                transitionBlend,
                0,
                2,
                z + 18,
                0,
                65
            );
        }

        camera.updateProjectionMatrix();
    }

    // MAIN ANIMATION LOOP

    useFrame(({ camera, pointer }, delta) => {
        const dt = Math.min(delta, 0.05);

        if (!ready.current) {
            ready.current = true;
            callbacks.current.onReady?.(true);
        }

        // BRAIN WELCOME VIEW

        if (
            !journeyState.entering &&
            !journeyState.entered
        ) {
            camera.position.x = MathUtils.damp(
                camera.position.x,
                pointer.x * 0.25,
                4,
                dt
            );

            camera.position.y = MathUtils.damp(
                camera.position.y,
                pointer.y * 0.15,
                4,
                dt
            );

            camera.position.z = MathUtils.damp(
                camera.position.z,
                9,
                4,
                dt
            );

            camera.lookAt(0, 0, 0);

            return;
        }

        // BRAIN TO MOTHERBOARD ENTRANCE

        if (
            journeyState.entering &&
            !journeyState.entered
        ) {
            if (transition.current === 0) {
                startPosition.current.copy(
                    camera.position
                );
            }

            transition.current = Math.min(
                1,
                transition.current + dt / 5.2
            );

            const progress = transition.current;

            if (progress < 0.10) {
                const t = progress / 0.10;

                const eased =
                    t * t * (3 - 2 * t);

                targetPosition.current.set(0, 0, 0);

                camera.position.lerpVectors(
                    startPosition.current,
                    targetPosition.current,
                    eased
                );

                camera.lookAt(0, 0, -6);

                return;
            }

            const t = MathUtils.clamp(
                (progress - 0.10) / 0.90,
                0,
                1
            );

            const eased =
                t * t * (3 - 2 * t);

            currentDistance.current =
                arrivalDistance * eased;

            updateCamera(
                camera,
                currentDistance.current
            );

            if (progress >= 1) {
                currentDistance.current =
                    arrivalDistance;

                journeyState.entering = false;
                journeyState.entered = true;
                journeyState.travel = 0;

                document.body.style.cursor = "";

                callbacks.current.onIntroComplete?.();
            }

            return;
        }

        // MOVEMENT BETWEEN DESTINATIONS

        const destination =
            arrivalDistance + journeyState.travel;

        const z =
            camera.userData.pathZ ??
            camera.position.z;

        const insideRobot =
            z < -115 && z > -137;

        currentDistance.current = MathUtils.damp(
            currentDistance.current,
            destination,
            insideRobot ? 1.6 : 4,
            dt
        );

        if (
            Math.abs(
                currentDistance.current - destination
            ) < 0.01
        ) {
            currentDistance.current = destination;
        }

        updateCamera(
            camera,
            currentDistance.current
        );

    }, -1);

    return (
        <SceneEnvironment
            contactProps={contactProps}
            compact={compact}
        />
    );
}

// MAIN EXPERIENCE CANVAS

export default function ExperienceCanvas({
    pageRef,
    visible,
    contactProps,
    onReady,
    onFailure,
    onIntroComplete
}) {
    const [lowerQuality, setLowerQuality] =
        useState(false);

    const [smallScreen, setSmallScreen] =
        useState(() =>
            window.matchMedia(
                "(max-width: 760px)"
            ).matches
        );

    const compact =
        smallScreen || lowerQuality;

    useEffect(() => {
        const query = window.matchMedia(
            "(max-width: 760px)"
        );

        function update() {
            setSmallScreen(query.matches);
        }

        query.addEventListener("change", update);

        return () => {
            query.removeEventListener("change", update);
        };
    }, []);

    return (
        <Canvas
            eventSource={pageRef}
            eventPrefix="client"
            dpr={compact ? 1 : [1, 1.45]}
            frameloop={visible ? "always" : "never"}

            camera={{
                position: [0, 0, 9],
                fov: 65,
                near: 0.03,
                far: 300
            }}

            gl={{
                antialias: !compact,
                powerPreference: "default"
            }}
        >

            {!compact && visible && (
                <PerformanceMonitor
                    iterations={6}
                    ms={400}
                    onDecline={() => setLowerQuality(true)}
                />
            )}

            <World
                contactProps={contactProps}
                pageRef={pageRef}
                compact={compact}
                onReady={onReady}
                onFailure={onFailure}
                onIntroComplete={onIntroComplete}
            />

            {!compact && (
                <EffectComposer multisampling={0}>
                    <Bloom
                        intensity={0.3}
                        luminanceThreshold={1}
                        luminanceSmoothing={0.15}
                        mipmapBlur
                    />
                </EffectComposer>
            )}

        </Canvas>
    );
}