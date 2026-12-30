import { Component, lazy, Suspense, useEffect, useState } from "react";
import "./ImmersiveExperience.css";

const ExperienceCanvas = lazy(() => import("./ExperienceCanvas.jsx"));

class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn("The 3D scene could not start. Using the lightweight view.", error);
    this.props.onFailure();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function useAutomaticExperience() {
  const [available, setAvailable] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = navigator.connection;
    const supportsScene = Boolean(window.WebGL2RenderingContext)
      && (navigator.deviceMemory ?? 4) > 2
      && (navigator.hardwareConcurrency ?? 4) > 2;
    function sync() {
      const canRender = supportsScene && !preference.matches && !connection?.saveData;
      setAvailable(canRender);
      setChecked(true);
      if (!canRender) setReady(false);

    }
    sync();
    preference.addEventListener("change", sync);
    connection?.addEventListener("change", sync);
    return () => {
      preference.removeEventListener("change", sync);
      connection?.removeEventListener("change", sync);
    };
  }, []);

  const canRender = available && !failed;
  return {
    checked,
    canRender,
    ready: canRender && ready,
    onFailure: () => setFailed(true),
    onReady: setReady
  };
}


export default function ImmersiveExperience({
  pageRef,
  onReady,
  onFailure,
  onIntroComplete,
  hasEntered,
  contactProps
}) {
  const [visible, setVisible] = useState(!document.hidden);

  useEffect(() => {
    let pageVisible = true;
    const update = () => setVisible(pageVisible && !document.hidden);
    const observer = typeof IntersectionObserver === "function"
      ? new IntersectionObserver(([entry]) => {
        pageVisible = entry.isIntersecting;
        update();
      })
      : null;
    observer?.observe(pageRef.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [pageRef]);

  return (
    <div className="immersive-canvas">
      <SceneBoundary onFailure={onFailure}>
        <Suspense fallback={null}>
          <ExperienceCanvas
            pageRef={pageRef}
            visible={visible}
            onReady={onReady}
            onFailure={onFailure}
            onIntroComplete={onIntroComplete}
            hasEntered={hasEntered}
            contactProps={contactProps}
          />

        </Suspense>
      </SceneBoundary>
    </div>
  );
}
