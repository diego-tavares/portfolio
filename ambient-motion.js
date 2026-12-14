import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

const host = document.querySelector("#ambient-particles");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

if (host && !reducedMotion.matches) {
  loadSlim(tsParticles)
    .then(() => tsParticles.load({
      id: host.id,
      options: {
        fullScreen: { enable: false },
        detectRetina: true,
        fpsLimit: 32,
        pauseOnBlur: true,
        pauseOnOutsideViewport: true,
        background: { color: "transparent" },
        particles: {
          number: { value: matchMedia("(max-width: 700px)").matches ? 13 : 25, density: { enable: true, width: 1100, height: 760 } },
          color: { value: ["#5a9991", "#91b7ad", "#d99c54"] },
          opacity: { value: { min: 0.12, max: 0.36 } },
          size: { value: { min: 1, max: 2.2 } },
          links: { enable: true, distance: 115, color: "#638b85", opacity: 0.13, width: 0.7 },
          move: { enable: true, speed: 0.26, direction: "none", random: true, straight: false, outModes: { default: "out" } },
        },
        interactivity: {
          events: { onHover: { enable: matchMedia("(hover: hover) and (pointer: fine)").matches, mode: "grab" }, resize: { enable: true } },
          modes: { grab: { distance: 125, links: { opacity: 0.22 } } },
        },
      },
    }))
    .catch(() => { /* Os gradientes estáticos continuam como fallback visual. */ });
}
