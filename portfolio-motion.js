(() => {
  const progress = document.querySelector("#scroll-progress-bar");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let raf = 0;

  const updateProgress = () => {
    raf = 0;
    if (!progress) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const amount = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    progress.style.transform = `scaleX(${Math.max(0, Math.min(1, amount))})`;
  };

  const requestProgressUpdate = () => {
    if (!raf) raf = window.requestAnimationFrame(updateProgress);
  };

  window.addEventListener("scroll", requestProgressUpdate, { passive: true });
  window.addEventListener("resize", requestProgressUpdate, { passive: true });
  updateProgress();

  if (!reducedMotion.matches && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".hero-product-frame", {
      y: -12,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
    });
  }

  reducedMotion.addEventListener?.("change", event => {
    if (!event.matches || !window.gsap || !window.ScrollTrigger) return;
    ScrollTrigger.getAll().forEach(trigger => {
      if (trigger.trigger?.closest(".hero")) trigger.kill();
    });
    gsap.set(".hero-product-frame", { clearProps: "transform" });
  });

  const sectionLinks = [...document.querySelectorAll("[data-section-target]")];
  const sections = sectionLinks.map(link => document.getElementById(link.dataset.sectionTarget)).filter(Boolean);
  if (sections.length) {
    let activeFrame = 0;
    const updateActiveSection = () => {
      activeFrame = 0;
      const marker = window.scrollY + Math.max(112, Math.min(window.innerHeight * .38, 340));
      let current = sections[0];
      sections.forEach(section => {
        if (section.getBoundingClientRect().top + window.scrollY <= marker) current = section;
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = sections[sections.length - 1];
      sectionLinks.forEach(link => {
        if (link.dataset.sectionTarget === current.id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    const scheduleActiveUpdate = () => {
      if (!activeFrame) activeFrame = window.requestAnimationFrame(updateActiveSection);
    };
    window.addEventListener("scroll", scheduleActiveUpdate, { passive: true });
    window.addEventListener("resize", scheduleActiveUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleActiveUpdate);
    scheduleActiveUpdate();
  }
})();
