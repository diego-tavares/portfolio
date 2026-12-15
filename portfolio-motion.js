import { animate, scroll } from "motion";

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const progressBar = document.querySelector("#scroll-progress-bar");
if (progressBar) scroll(progress => { progressBar.style.transform = `scaleX(${progress})`; });

const hero = document.querySelector(".hero");
const heroFrame = document.querySelector(".hero-product-frame");
if (hero && heroFrame && !reducedMotion.matches) {
  scroll(progress => { heroFrame.style.transform = `translate3d(0, ${progress * -14}px, 0)`; }, {
    target: hero,
    offset: ["start start", "end start"],
  });
}

const sectionLinks = [...document.querySelectorAll("[data-section-target]")];
const topLinks = [...document.querySelectorAll("[data-section-link]")];
const sections = sectionLinks.map(link => document.getElementById(link.dataset.sectionTarget)).filter(Boolean);
if (sections.length) {
  let activeId = "";
  let brandLabelToken = 0;
  const updateActiveSection = () => {
    const marker = Math.max(112, Math.min(innerHeight * .38, 340));
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= marker) current = section;
      else break;
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) current = sections.at(-1);
    if (activeId === current.id) return;
    activeId = current.id;
    sectionLinks.forEach(link => {
      if (link.dataset.sectionTarget === activeId) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    topLinks.forEach(link => {
      if (link.dataset.sectionLink === activeId) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    const sectionLabels = {
      inicio: "produto & sistemas",
      principios: "princípios",
      projetos: "sistemas e produtos",
      solucoes: "soluções corporativas",
      "ia-aplicada": "IA aplicada",
      resultados: "experiência & resultados",
      sobre: "método de trabalho",
      contato: "contato",
    };
    const brandLabel = document.querySelector(".site-header .wordmark-label");
    const nextBrandLabel = sectionLabels[activeId] || sectionLabels.inicio;
    if (brandLabel && brandLabel.textContent !== nextBrandLabel) {
      const token = ++brandLabelToken;
      if (reducedMotion.matches) brandLabel.textContent = nextBrandLabel;
      else animate(brandLabel, { opacity: [1, 0] }, { duration: .12 }).finished.then(() => {
        if (token !== brandLabelToken) return;
        brandLabel.textContent = nextBrandLabel;
        animate(brandLabel, { opacity: [0, 1] }, { duration: .18, ease: [.22, 1, .36, 1] });
      });
    }
    document.querySelectorAll(".nav-group").forEach(group => {
      const active = group.querySelector(`[data-section-link="${activeId}"]`);
      group.classList.toggle("has-active", !!active);
      animate(group.querySelector(".nav-group-trigger"), { color: active ? "#e8aa57" : "#c5d0d1" }, { duration: .2 });
    });
  };
  scroll(updateActiveSection);
  updateActiveSection();
  addEventListener("hashchange", updateActiveSection);
}
