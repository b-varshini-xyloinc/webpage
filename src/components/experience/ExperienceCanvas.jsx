import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { CatmullRomCurve3, MathUtils, Vector3 } from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SceneEnvironment } from "./SceneEnvironment.jsx";

gsap.registerPlugin(ScrollTrigger);

const cameraPath = new CatmullRomCurve3([
  new Vector3(0, 0.65, 9.4),
  new Vector3(-0.9, 0.95, 10.9),
  new Vector3(0.7, 0.78, 10.1),
  new Vector3(0.25, 0.43, 9.55),
  new Vector3(-0.62, 1.1, 11.2),
  new Vector3(0, 0.8, 12.7)
]);

function World({ pageRef, compact, onReady, onFailure }) {
  const ready = useRef(false);
  const scroll = useRef({ progress: 0 });
  const interaction = useRef({ x: 0, y: 0 });
  const motion = useRef({ pointerX: 0, pointerY: 0, travel: 0 });
  const callbacks = useRef({ onReady, onFailure });
  callbacks.current = { onReady, onFailure };
  const { gl } = useThree();
  const cameraPosition = useMemo(() => new Vector3(), []);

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

    cameraPath.getPoint(travel, cameraPosition);
    cameraPosition.x += world.pointerX * 0.24;
    cameraPosition.y += world.pointerY * 0.14;
    camera.position.copy(cameraPosition);
    camera.lookAt(world.pointerX * 0.18, -0.05, -1.5);
    camera.updateMatrixWorld();

    if (!ready.current) {
      ready.current = true;
      callbacks.current.onReady(true);
    }
  }, -1);

  return <SceneEnvironment motion={motion} compact={compact} />;
}

export default function ExperienceCanvas({ pageRef, visible, onReady, onFailure }) {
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
      dpr={compact ? 1 : [1, 1.45]}
      frameloop={visible ? "always" : "never"}
      camera={{ position: [0, 0.65, 9.4], fov: 43, near: 0.1, far: 80 }}
      gl={{ alpha: true, antialias: !compact, powerPreference: "default" }}
    >
      {!compact && visible && <PerformanceMonitor iterations={6} ms={400} onDecline={() => setLowerQuality(true)} />}
      <World pageRef={pageRef} compact={compact} onReady={onReady} onFailure={onFailure} />
    </Canvas>
  );
}
