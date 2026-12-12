const scenes = Array.from(document.querySelectorAll("[data-home-zone]"), (zone) => ({
  zone,

  travelRatio: zone.classList.contains("home-zone-kurotobari") ? 1.82 : 1.12,
  isFirst: zone.classList.contains("home-zone-lab"),
  progress: null,
}));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let pendingFrame = 0;

function progressBetween(value, start, end) {
  return Math.min(1, Math.max(0, (value - start) / (end - start)));
}

function updateBackgrounds() {
  pendingFrame = 0;
  const height = window.innerHeight;
  const zoneTops = scenes.map(({ zone }) => zone.getBoundingClientRect().top);
  for (const [index, scene] of scenes.entries()) {
    const { zone, travelRatio, isFirst } = scene;
    const travel = Math.max(400, height * travelRatio);
    const progress = reducedMotion.matches ? 1 :
      progressBetween((isFirst ? 0 : height * 0.72) - zoneTops[index], 0, travel);
    if (scene.progress !== progress) {
      scene.progress = progress;
      zone.style.setProperty("--scene-progress", progress);
    }
  }
}

function queueBackgroundUpdate() {
  if (!pendingFrame) {
    pendingFrame = requestAnimationFrame(updateBackgrounds);
  }
}

window.addEventListener("scroll", queueBackgroundUpdate, { passive: true });
window.addEventListener("resize", queueBackgroundUpdate);
window.addEventListener("pageshow", updateBackgrounds);
reducedMotion.addEventListener("change", updateBackgrounds);
updateBackgrounds();
