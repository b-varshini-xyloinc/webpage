import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import {
  EffectComposer,
  Bloom
} from "@react-three/postprocessing";
import { CatmullRomCurve3, MathUtils, Vector3 } from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SceneEnvironment } from "./SceneEnvironment.jsx";
import { interactionState } from "./interactionState.js";


gsap.registerPlugin(ScrollTrigger);
const cameraPath = new CatmullRomCurve3([
  new Vector3(0, 0.65, -16),
  new Vector3(-0.9, 0.95, -16.5),
  new Vector3(0.7, 0.78, -17),
  new Vector3(0.25, 0.43, -17.5),
  new Vector3(-0.62, 1.1, -18),
  new Vector3(0, 0.8, -19)
]);
const labPath = new CatmullRomCurve3([
  // Reception
  new Vector3(0, 0.65, -16),
  new Vector3(3.5, 0.65, -20),
  new Vector3(9.5, 0.65, -21),
  new Vector3(9.5, 0.65, -26),

  // Innovation Lab entrance
  new Vector3(9.5, 0.65, -30),
  new Vector3(9.5, 0.65, -33),

  // Innovation Lab
  new Vector3(9.5, 0.65, -38),
  new Vector3(9.5, 0.65, -42),
  new Vector3(9.5, 0.65, -49),

  // Solutions Centre entrance
  new Vector3(9.5, 0.65, -54),
  new Vector3(9.5, 0.65, -57),

  // Solutions Centre
  new Vector3(9.5, 0.65, -63),
  new Vector3(9.5, 0.65, -70),
  new Vector3(9.5, 0.65, -77),

  // Gradual left turn
  new Vector3(8.5, 0.65, -81),
  new Vector3(6, 0.65, -83.5),
  new Vector3(2, 0.65, -83.5),

  // Industry entrance
  new Vector3(-3.5, 0.65, -83.5),


  // Industry Exhibition Hall
  new Vector3(-9, 0.65, -83.5),
  new Vector3(-15, 0.65, -83.5),
  new Vector3(-21.5, 0.65, -83.5),
  new Vector3(-29, 0.65, -83.5),
  new Vector3(-33, 0.65, -83.5),

  // Gradual right turn
  new Vector3(-35, 0.65, -85),
  new Vector3(-36, 0.65, -88),
  new Vector3(-36, 0.65, -92),

  // Consultation entrance
  new Vector3(-36, 0.65, -96.5),


  // Consultation Room
  new Vector3(-36, 0.65, -101),
  new Vector3(-36, 0.65, -106),
  new Vector3(-36, 0.65, -112),
  new Vector3(-36, 0.65, -114.5),

  // Smooth right turn
  new Vector3(-34, 0.65, -116.5),
  new Vector3(-31, 0.65, -117),
  new Vector3(-27, 0.65, -117),

  // Contact Centre entrance
  new Vector3(-24, 0.65, -117),

  // Contact Centre
  new Vector3(-19, 0.65, -117),
  new Vector3(-13, 0.65, -117),
  new Vector3(-7, 0.65, -117),
  new Vector3(0, 0.65, -117)
]);

function World({
  pageRef,
  compact,
  onReady,
  onFailure,
  onIntroComplete,
  hasEntered,
  contactProps
}) {
  const ready = useRef(false);
  const entrance = useRef(0);
  const scroll = useRef({ progress: 0 });
  const interaction = useRef({ x: 0, y: 0 });
  const motion = useRef({ pointerX: 0, pointerY: 0, travel: 0 });
  const callbacks = useRef({
    onReady,
    onFailure,
    onIntroComplete
  });

  callbacks.current = {
    onReady,
    onFailure,
    onIntroComplete
  };

  const { gl } = useThree();
  const cameraPosition = useMemo(() => new Vector3(), []);

  const cameraTarget = useMemo(
    () => new Vector3(0, -0.05, -32),
    []
  );

  const receptionTarget = useRef({
    x: 0,
    y: -0.05,
    z: -32
  });
  const selectedView = useRef("main");
  const dragging = useRef(false);

  const lastPointer = useRef({
    x: 0,
    y: 0
  });

  const dragRotation = useRef({
    x: 0,
    y: 0
  });

  const smoothRotation = useRef({
    x: 0,
    y: 0
  });

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    function startDrag(event) {
      if (interactionState.objectDragging) return;
      if (entrance.current < 0.999) return;

      if (
        event.pointerType !== "mouse" &&
        event.pointerType !== "touch"
      ) return;

      if (!event.isPrimary) return;

      if (event.button !== 0) return;

      if (event.target.closest(
        "button, a, input, textarea, select, .hero-copy, .hero-mascot, .robot-guide"
      )) return;

      dragging.current = true;

      lastPointer.current.x = event.clientX;
      lastPointer.current.y = event.clientY;

      page.setAttribute("data-dragging", "true");
    }

    function moveDrag(event) {
      if (!dragging.current) return;
      if (interactionState.objectDragging) {
        stopDrag();
        return;
      }

      const movementX =
        event.clientX - lastPointer.current.x;

      const movementY =
        event.clientY - lastPointer.current.y;

      dragRotation.current.x = MathUtils.clamp(
        dragRotation.current.x - movementX * 0.004,
        -0.8,
        0.8
      );

      if (event.pointerType === "mouse") {
        dragRotation.current.y = MathUtils.clamp(
          dragRotation.current.y - movementY * 0.003,
          -0.35,
          0.35
        );
      }
      if (
        event.pointerType === "touch" &&
        Math.abs(movementY) > Math.abs(movementX)
      ) {
        lastPointer.current.x = event.clientX;
        lastPointer.current.y = event.clientY;
        return;
      }
      lastPointer.current.x = event.clientX;
      lastPointer.current.y = event.clientY;
    }

    function stopDrag() {
      dragging.current = false;
      page.removeAttribute("data-dragging");
    }

    page.addEventListener("pointerdown", startDrag);

    window.addEventListener("pointermove", moveDrag);
    window.addEventListener("pointerup", stopDrag);
    window.addEventListener("pointercancel", stopDrag);
    window.addEventListener("blur", stopDrag);

    return () => {
      stopDrag();

      page.removeEventListener("pointerdown", startDrag);

      window.removeEventListener("pointermove", moveDrag);
      window.removeEventListener("pointerup", stopDrag);
      window.removeEventListener("pointercancel", stopDrag);
      window.removeEventListener("blur", stopDrag);
    };
  }, [pageRef]);
  const viewOffset = useMemo(
    () => new Vector3(),
    []
  );
  useEffect(() => {
    function changeReceptionView(event) {
      const views = {
        main: { x: 0, y: -0.05, z: -32 },
        desk: { x: 0, y: -2, z: -29 },
        waiting: { x: -9, y: -2, z: -25 },
        display: { x: 12.48, y: 0.5, z: -27 }
      };
      const nextView = views[event.detail];

      if (nextView) {
        receptionTarget.current = nextView;
        selectedView.current = event.detail;
        dragRotation.current.x = 0;
        dragRotation.current.y = 0;


      }
    }

    window.addEventListener(
      "reception-view",
      changeReceptionView
    );

    return () => {
      window.removeEventListener(
        "reception-view",
        changeReceptionView
      );
    };
  }, []);

  useEffect(() => {
    if (!hasEntered) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const tween = gsap.to(entrance, {
      current: 1,
      delay: reducedMotion ? 0 : 2.8,
      duration: reducedMotion ? 0 : 5,
      ease: "power2.inOut",
      onComplete: () => {
        callbacks.current.onIntroComplete?.();
      }
    });

    return () => tween.kill();
  }, [hasEntered]);

  useEffect(() => {
    const page = pageRef.current;
    const tween = gsap.to(scroll.current, {
      progress: 1,
      ease: "none",
      scrollTrigger: {
        trigger: page,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.85
      }
    });
    const observer = typeof ResizeObserver === "function"
      ? new ResizeObserver(() => tween.scrollTrigger?.refresh())
      : null;
    observer?.observe(page);

    function pointer(event) {
      interaction.current.x = event.clientX / window.innerWidth * 2 - 1;
      interaction.current.y = 1 - event.clientY / window.innerHeight * 2;
    }
    function resetPointer() {
      interaction.current.x = 0;
      interaction.current.y = 0;
    }
    function contextLost(event) {
      event.preventDefault();
      callbacks.current.onFailure();
    }
    window.addEventListener("pointermove", pointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", resetPointer);
    window.addEventListener("pointerup", resetTouch);
    window.addEventListener("pointercancel", resetTouch);
    gl.domElement.addEventListener("webglcontextlost", contextLost);
    function resetTouch(event) {
      if (event.pointerType !== "mouse") resetPointer();
    }

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      observer?.disconnect();
      window.removeEventListener("pointermove", pointer);
      document.documentElement.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("pointerup", resetTouch);
      window.removeEventListener("pointercancel", resetTouch);
      gl.domElement.removeEventListener("webglcontextlost", contextLost);
    };
  }, [gl, pageRef]);

  useFrame(({ camera, size }, delta) => {
    if (!size.height || !size.width) return;
    const world = motion.current;
    const pointer = interaction.current;
    const travel = MathUtils.clamp(scroll.current.progress, 0, 1);

    world.travel = travel;
    world.pointerX = MathUtils.damp(world.pointerX, pointer.x, 5, delta);
    world.pointerY = MathUtils.damp(world.pointerY, pointer.y, 5, delta);

    const labTravel = MathUtils.clamp(
      travel,
      0,
      1
    );

    if (entrance.current >= 0.999) {
      labPath.getPoint(labTravel, cameraPosition);
    } else {
      labPath.getPoint(0, cameraPosition);
    }
    cameraPosition.z += (1 - entrance.current) * 37.4;
    if (entrance.current < 0.999) {
      cameraPosition.x = 0;
      cameraPosition.y = 0.5;
    }
    if (entrance.current >= 0.999) {
      cameraPosition.x += world.pointerX * 0.24;
      cameraPosition.y += world.pointerY * 0.14;
    }
    if (entrance.current >= 0.999) {
      const offsets = {
        main: [0, 0, 0],
        desk: [0, -0.4, -1.5],
        waiting: [-2.5, -0.4, -1.5],
        display: [4.5, -0.15, -11]
      };

      const offset = labTravel > 0.02
        ? offsets.main
        : offsets[selectedView.current];

      viewOffset.x = MathUtils.damp(
        viewOffset.x,
        offset[0],
        3,
        delta
      );

      viewOffset.y = MathUtils.damp(
        viewOffset.y,
        offset[1],
        3,
        delta
      );

      viewOffset.z = MathUtils.damp(
        viewOffset.z,
        offset[2],
        3,
        delta
      );

      if (
        selectedView.current === "display" &&
        labTravel <= 0.02
      ) {
        cameraPosition.set(
          viewOffset.x,
          0.65 + viewOffset.y,
          -16 + viewOffset.z
        );
      } else {
        cameraPosition.add(viewOffset);
      }
    }
    camera.position.copy(cameraPosition);
    const contactReady =
      entrance.current >= 0.999 &&
      cameraPosition.x >= -19 &&
      cameraPosition.x <= 2 &&
      Math.abs(cameraPosition.z + 117) < 3;

    const page = pageRef.current;

    if (page) {
      page.toggleAttribute(
        "data-contact-ready",
        contactReady
      );
    }

    if (entrance.current < 0.999) {
      camera.lookAt(0, 0.5, -32);
    } else {
      const travelling = labTravel > 0.02;

      const direction = labPath.getTangent(labTravel);

      const destination = travelling
        ? {
          x: cameraPosition.x + direction.x * 12,
          y: 0.5,
          z: cameraPosition.z + direction.z * 12
        }
        : receptionTarget.current;
      cameraTarget.x = MathUtils.damp(
        cameraTarget.x,
        destination.x + world.pointerX * 0.18,
        4,
        delta
      );

      cameraTarget.y = MathUtils.damp(
        cameraTarget.y,
        destination.y,
        4,
        delta
      );

      cameraTarget.z = MathUtils.damp(
        cameraTarget.z,
        destination.z,
        4,
        delta
      );

      camera.lookAt(cameraTarget);
      smoothRotation.current.x = MathUtils.damp(
        smoothRotation.current.x,
        travelling ? 0 : dragRotation.current.x,
        6,
        delta
      );

      smoothRotation.current.y = MathUtils.damp(
        smoothRotation.current.y,
        travelling ? 0 : dragRotation.current.y,
        6,
        delta
      );

      camera.rotateY(smoothRotation.current.x);
      camera.rotateX(smoothRotation.current.y);
    }
    const revealProgress = MathUtils.smoothstep(
      entrance.current,
      0.7,
      1
    );

    const targetFov = MathUtils.lerp(
      43,
      65,
      revealProgress
    );
    const nextFov = MathUtils.damp(
      camera.fov,
      targetFov,
      4,
      delta
    );

    if (Math.abs(camera.fov - nextFov) > 0.01) {
      camera.fov = nextFov;
      camera.updateProjectionMatrix();
    }
    camera.updateMatrixWorld();

    if (!ready.current) {
      ready.current = true;
      callbacks.current.onReady(true);
    }
  }, -1);

  return (
    <SceneEnvironment
      motion={motion}
      compact={compact}
      hasEntered={hasEntered}
      contactProps={contactProps}
    />
  );

}

export default function ExperienceCanvas({
  pageRef,
  visible,
  onReady,
  onFailure,
  onIntroComplete,
  hasEntered,
  contactProps
}) {

  const [smallScreen, setSmallScreen] = useState(() => window.matchMedia("(max-width: 760px)").matches);
  const [lowerQuality, setLowerQuality] = useState(false);
  const compact = smallScreen || lowerQuality;

  useEffect(() => {
    const query = window.matchMedia("(max-width: 760px)");
    const update = () => setSmallScreen(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (

    <Canvas
      eventSource={pageRef}
      eventPrefix="client"
      dpr={compact ? 1 : [1, 1.45]}
      frameloop={visible ? "always" : "never"}
      camera={{ position: [0, 0.65, 9.4], fov: 43, near: 0.1, far: 80 }}
      gl={{ alpha: true, antialias: !compact, powerPreference: "default" }}
    >
      {!compact && visible && <PerformanceMonitor iterations={6} ms={400} onDecline={() => setLowerQuality(true)} />}
      <World
        pageRef={pageRef}
        compact={compact}
        onReady={onReady}
        onFailure={onFailure}
        onIntroComplete={onIntroComplete}
        hasEntered={hasEntered}
        contactProps={contactProps}

      />
      {!compact && (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.8}
            luminanceThreshold={0.85}
            luminanceSmoothing={0.3}
            mipmapBlur
          />
        </EffectComposer>
      )}
    </Canvas>
  );
}
