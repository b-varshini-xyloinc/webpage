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

import { MathUtils, Vector3 } from "three";

import { SceneEnvironment } from "./SceneEnvironment.jsx";

import {
  tunnelPath,
  journeyLength,
  arrivalDistance
} from "./effects/DigitalTunnel.jsx";

import {
  journeyState,
  resetJourney
} from "./interactions/journeyState.js";

function World({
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

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    function travel(event) {
      if (document.querySelector(".ai-booking-overlay")) {
    return;
}
      if (
        event.target.closest?.(
          "button, a, input, textarea, select, dialog, .immersive-contact-overlay, .ai-service-details, .ai-final-footer"
        )
      ) return;

      if (document.querySelector("dialog[open]")) return;
      event.preventDefault();

      if (!journeyState.entered) return;

      const multiplier =
        event.deltaMode === 1 ? 16 :
          event.deltaMode === 2 ? 600 : 1;

      journeyState.travel = MathUtils.clamp(
        journeyState.travel +
        event.deltaY * multiplier * 0.018,
        0,
        journeyLength - arrivalDistance - 5
      );
    }

    page.addEventListener("wheel", travel, {
      passive: false
    });

    return () => {
      page.removeEventListener("wheel", travel);
    };
  }, [pageRef]);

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

    camera.position.copy(targetPosition.current);

    lookTarget.current
      .copy(camera.position)
      .addScaledVector(tangent.current, 8);

    camera.lookAt(lookTarget.current);

    // Banking only while travelling through tunnel
    const banking = MathUtils.smoothstep(
      camera.position.z,
      -65,
      -35
    );

    camera.rotateZ(
      Math.sin(progress * Math.PI * 8)
      * 0.035
      * banking
    );
  }

  useFrame(({ camera, pointer }, delta) => {
    const dt = Math.min(delta, 0.05);

    if (!ready.current) {
      ready.current = true;
      callbacks.current.onReady?.(true);
    }

    // Brain welcome view
    if (!journeyState.entering &&
      !journeyState.entered) {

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

    // Automatic cinematic entrance
    if (journeyState.entering &&
      !journeyState.entered) {

      if (transition.current === 0) {
        startPosition.current.copy(
          camera.position
        );
      }

      transition.current = Math.min(
        1,
        transition.current + dt / 3.5
      );

      const progress = transition.current;

      // Approach internal processor
      if (progress < 0.10) {
        const t = progress / 0.10;

        const eased = t * t * (3 - 2 * t);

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

      // Travel quickly, then smoothly decelerate
      const eased = t + t ** 4 - t ** 5;

      currentDistance.current =
        arrivalDistance * eased;

      updateCamera(
        camera,
        currentDistance.current
      );

      // Complete only after reaching the universe
      if (progress >= 1) {
        currentDistance.current = arrivalDistance;

        journeyState.entering = false;
        journeyState.entered = true;
        journeyState.travel = 0;

        document.body.style.cursor = "";

        callbacks.current.onIntroComplete?.();
      }

      return;
    }

    // Continue travelling inside the digital universe
    const destination =
      arrivalDistance + journeyState.travel;

    currentDistance.current = MathUtils.damp(
      currentDistance.current,
      destination,
      3.5,
      dt
    );

    updateCamera(
      camera,
      currentDistance.current
    );

  }, -1);

  return <SceneEnvironment compact={compact} />;
}

export default function ExperienceCanvas({
  pageRef,
  visible,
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

  const compact = smallScreen || lowerQuality;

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
        pageRef={pageRef}
        compact={compact}
        onReady={onReady}
        onFailure={onFailure}
        onIntroComplete={onIntroComplete}
      />

      {!compact && (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={1.1}
            luminanceThreshold={0.75}
            luminanceSmoothing={0.3}
            mipmapBlur
          />
        </EffectComposer>
      )}
    </Canvas>
  );
}