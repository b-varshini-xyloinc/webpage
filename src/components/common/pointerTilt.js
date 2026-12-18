export const pointerTilt = {
  onPointerMove(event) {
    if (event.pointerType === "touch") return;

    const target = event.currentTarget;
    const bounds = target.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));

    target.style.setProperty("--tilt-x", `${(0.5 - y) * 18}deg`);
    target.style.setProperty("--tilt-y", `${(x - 0.5) * 18}deg`);
    target.style.setProperty("--light-x", `${x * 100}%`);
    target.style.setProperty("--light-y", `${y * 100}%`);
  },
  onPointerLeave: resetTilt,
  onPointerCancel: resetTilt
};

function resetTilt(event) {
  const { style } = event.currentTarget;
  style.removeProperty("--tilt-x");
  style.removeProperty("--tilt-y");
  style.removeProperty("--light-x");
  style.removeProperty("--light-y");
}
