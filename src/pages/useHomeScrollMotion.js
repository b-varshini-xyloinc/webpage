import { useEffect } from "react";

export function useHomeScrollMotion(pageRef, backToTopRef, solutions) {
  useEffect(() => {
    const page = pageRef.current;
    const backToTop = backToTopRef.current;
    if (!page) return undefined;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(page.querySelectorAll("[data-scroll-motion]"), (element) => ({
      element,
      mode: element.dataset.scrollMotion,
      progress: null
    }));
    let frame = null;
    let pageProgress = null;

    function updateScenes() {
      frame = null;
      const scroller = document.scrollingElement || document.documentElement;
      const viewportHeight = scroller.clientHeight;
      const scrollTop = window.scrollY;

      if (backToTop) {
        const scrollRange = Math.max(1, scroller.scrollHeight - viewportHeight);
        const progress = Math.max(0, Math.min(1, scrollTop / scrollRange)).toFixed(4);
        if (progress !== pageProgress) {
          backToTop.style.setProperty("--page-progress", progress);
          pageProgress = progress;
        }
        backToTop.toggleAttribute("data-visible", scrollTop >= viewportHeight * 0.7);
      }

      if (motionPreference.matches || !viewportHeight) return;

      const progressValues = scenes.map(({ element, mode }) => {
        const { top, height } = element.getBoundingClientRect();
        // Cards settle before they reach the middle of the viewport.
        const progress = mode === "hero"
          ? scrollTop / Math.min(height, viewportHeight)
          : (0.96 * viewportHeight - top) / (0.46 * viewportHeight);
        return Math.max(0, Math.min(1, progress)).toFixed(4);
      });

      scenes.forEach((scene, index) => {
        const progress = progressValues[index];
        if (progress === scene.progress) return;
        scene.element.style.setProperty("--scroll-progress", progress);
        scene.progress = progress;
      });
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(updateScenes);
    }

    const resizeObserver = typeof ResizeObserver === "function"
      ? new ResizeObserver(scheduleUpdate)
      : null;
    resizeObserver?.observe(page);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("pageshow", scheduleUpdate);
    motionPreference.addEventListener("change", scheduleUpdate);
    scheduleUpdate();

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("pageshow", scheduleUpdate);
      motionPreference.removeEventListener("change", scheduleUpdate);
      scenes.forEach(({ element }) => element.style.removeProperty("--scroll-progress"));
      backToTop?.style.removeProperty("--page-progress");
      backToTop?.removeAttribute("data-visible");
    };
  }, [pageRef, backToTopRef, solutions]);
}
