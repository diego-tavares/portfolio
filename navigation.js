import { animate, hover, stagger } from "motion";

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = [.22, 1, .36, 1];

document.querySelectorAll(".site-header").forEach(header => {
  const nav = header.querySelector(".main-nav");
  const menuButton = header.querySelector(".menu-toggle");
  let menuToken = 0;

  const setMenuOpen = async open => {
    if (!nav || !menuButton) return;
    const token = ++menuToken;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Fechar navegação" : "Abrir navegação");
    if (!open) closeGroups();
    if (open) {
      nav.classList.add("nav-open");
      if (!reducedMotion) await animate(nav, { opacity: [0, 1], y: [-10, 0], scale: [.985, 1] }, { duration: .32, ease }).finished.catch(() => {});
    } else if (nav.classList.contains("nav-open") && !reducedMotion && matchMedia("(max-width: 1200px)").matches) {
      await animate(nav, { opacity: [1, 0], y: [0, -5], scale: [1, .99] }, { duration: .18, ease: [ .4, 0, 1, 1 ] }).finished.catch(() => {});
      if (token !== menuToken) return;
      nav.classList.remove("nav-open");
      nav.style.removeProperty("opacity");
      nav.style.removeProperty("transform");
    } else nav.classList.remove("nav-open");
  };

  menuButton?.addEventListener("click", () => setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true"));
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    setMenuOpen(false);
    closeGroups();
  }));
  document.addEventListener("pointerdown", event => {
    if (menuButton?.getAttribute("aria-expanded") === "true" && !header.contains(event.target)) setMenuOpen(false);
  }, { passive: true });

  const groups = [...(nav?.querySelectorAll(".nav-group") || [])];
  const closeGroup = async (group, returnFocus = false) => {
    const trigger = group.querySelector("[data-nav-toggle]");
    const panel = group.querySelector(".nav-submenu");
    if (!trigger || !panel || trigger.getAttribute("aria-expanded") !== "true") return;
    const token = Number(panel.dataset.motionToken || 0) + 1;
    panel.dataset.motionToken = String(token);
    trigger.setAttribute("aria-expanded", "false");
    group.classList.remove("is-open");
    if (!reducedMotion) animate(trigger.querySelector("span"), { rotate: 0 }, { duration: .18, ease });
    if (!reducedMotion) await animate(panel, { opacity: [1, 0], y: [0, -5], scale: [1, .99] }, { duration: .16, ease: [.4, 0, 1, 1] }).finished.catch(() => {});
    if (Number(panel.dataset.motionToken) !== token) return;
    panel.hidden = true;
    panel.style.removeProperty("opacity");
    panel.style.removeProperty("transform");
    if (returnFocus) trigger.focus();
  };
  function closeGroups(except = null) { groups.forEach(group => { if (group !== except) closeGroup(group); }); }

  groups.forEach(group => {
    const trigger = group.querySelector("[data-nav-toggle]");
    const panel = group.querySelector(".nav-submenu");
    if (!trigger || !panel) return;
    trigger.addEventListener("click", async () => {
      const open = trigger.getAttribute("aria-expanded") !== "true";
      closeGroups(group);
      if (!open) { closeGroup(group); return; }
      const token = Number(panel.dataset.motionToken || 0) + 1;
      panel.dataset.motionToken = String(token);
      panel.hidden = false;
      group.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      if (!reducedMotion) {
        animate(trigger.querySelector("span"), { rotate: 180 }, { duration: .18, ease });
        await animate(panel, { opacity: [0, 1], y: [-9, 0], scale: [.985, 1] }, { duration: .3, ease }).finished.catch(() => {});
        animate([...panel.querySelectorAll("a")], { opacity: [0, 1], y: [6, 0] }, { delay: stagger(.035), duration: .24, ease });
      }
    });
    trigger.addEventListener("keydown", event => {
      if (event.key === "ArrowDown" && trigger.getAttribute("aria-expanded") === "true") {
        event.preventDefault(); panel.querySelector("a")?.focus();
      }
    });
    panel.addEventListener("keydown", event => {
      if (event.key === "Escape") { event.preventDefault(); closeGroup(group, true); }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        const links = [...panel.querySelectorAll("a")];
        const index = links.indexOf(document.activeElement);
        if (index < 0) return;
        event.preventDefault();
        links[(index + (event.key === "ArrowDown" ? 1 : links.length - 1)) % links.length]?.focus();
      }
    });
  });
  document.addEventListener("pointerdown", event => {
    groups.forEach(group => {
      if (group.querySelector("[data-nav-toggle]")?.getAttribute("aria-expanded") === "true" && !group.contains(event.target)) closeGroup(group);
    });
  }, { passive: true });
  header.querySelector("[data-command-open]")?.addEventListener("click", () => {
    setMenuOpen(false);
    closeGroups();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      const openGroup = groups.find(group => group.querySelector("[data-nav-toggle]")?.getAttribute("aria-expanded") === "true");
      if (openGroup) closeGroup(openGroup, true);
      if (menuButton?.getAttribute("aria-expanded") === "true") { setMenuOpen(false); menuButton.focus(); }
    }
  });

  const commandTrigger = header.querySelector("[data-command-open]");
  if (commandTrigger && !reducedMotion && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    hover(commandTrigger, () => {
      animate(commandTrigger, { y: -1, borderColor: "#89969b" }, { duration: .18, ease: "easeOut" });
      return () => animate(commandTrigger, { y: 0, borderColor: "#43515a" }, { duration: .2, ease });
    });
  }
});

const dialog = document.querySelector("#site-command");
if (dialog) {
  const panel = dialog.querySelector(".command-panel");
  const input = dialog.querySelector("#command-search");
  const productList = dialog.querySelector("#command-products");
  const productLabel = dialog.querySelector("[data-command-product-label]");
  const projects = window.portfolioProjects || [];
  projects.forEach((project, index) => {
    if (!productList) return;
    const link = document.createElement("a");
    link.className = "command-item";
    link.setAttribute("data-command-item", "");
    link.setAttribute("data-command-product", "");
    link.setAttribute("role", "listitem");
    link.href = project.demo ? `demo.html?produto=${encodeURIComponent(project.id)}` : "systems.html#fattor-case";
    link.dataset.search = [project.name, project.category, project.tagline, project.description, ...(project.features || [])].join(" ");
    const number = document.createElement("span"); number.textContent = project.number || String(index + 1).padStart(2, "0");
    const title = document.createElement("b"); title.textContent = project.name;
    const detail = document.createElement("small"); detail.textContent = project.demo ? "Abrir demonstração local · dados fictícios" : "Abrir case conceitual";
    const arrow = document.createElement("i"); arrow.textContent = "↗";
    link.append(number, title, detail, arrow);
    productList.append(link);
  });
  const items = [...dialog.querySelectorAll("[data-command-item]")];
  const empty = dialog.querySelector(".command-empty");
  const count = dialog.querySelector(".command-count");
  let invoker = null;
  let closing = false;
  const openCommand = trigger => {
    if (dialog.open) return;
    invoker = trigger || document.activeElement;
    filterItems();
    dialog.showModal();
    input?.focus();
    if (!reducedMotion) animate(panel, { opacity: [0, 1], y: [10, 0], scale: [.985, 1] }, { duration: .28, ease });
    if (!reducedMotion) animate(items, { opacity: [0, 1], y: [5, 0] }, { delay: stagger(.035, { startDelay: .04 }), duration: .24, ease });
  };
  const closeCommand = async (restoreFocus = true) => {
    if (!dialog.open || closing) return;
    closing = true;
    if (!reducedMotion) await animate(panel, { opacity: [1, 0], y: [0, 5], scale: [1, .99] }, { duration: .16, ease: [.4, 0, 1, 1] }).finished.catch(() => {});
    dialog.close();
    closing = false;
    if (input) input.value = "";
    items.forEach(item => { item.hidden = false; item.classList.remove("is-active"); });
    if (empty) empty.hidden = true;
    if (restoreFocus) invoker?.focus?.();
  };
  document.querySelectorAll("[data-command-open]").forEach(button => button.addEventListener("click", () => openCommand(button)));
  dialog.querySelector("[data-command-close]")?.addEventListener("click", closeCommand);
  dialog.addEventListener("click", event => { if (event.target === dialog) closeCommand(); });
  dialog.addEventListener("cancel", event => { event.preventDefault(); closeCommand(); });
  items.forEach(item => item.addEventListener("click", event => {
    event.preventDefault();
    const destination = item.getAttribute("href");
    closeCommand(false).then(() => { if (destination) location.href = destination; });
  }));
  dialog.addEventListener("close", () => {
    closing = false;
    if (input) input.value = "";
    items.forEach(item => { item.hidden = false; item.classList.remove("is-active"); });
    if (empty) empty.hidden = true;
  });

  const filterItems = () => {
    const query = (input?.value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR").trim();
    let visible = 0;
    items.forEach(item => {
      const target = item.getAttribute("href")?.split("#").pop();
      const aliases = {
        principios: "princípios processo fluxo dados burocracia trabalho",
        projetos: "sistemas produtos solicita fattor gdoc prisma atlas mobiliza academy desenvolvimento software aplicações",
        solucoes: "microsoft 365 sharepoint power automate power apps business intelligence power bi dados sql infraestrutura segurança governança integração api automação processos",
        "ia-aplicada": "inteligência artificial ia generativa chatgpt claude codex lovable engenharia requisitos código",
        resultados: "experiência resultados liderança gestão economia operações logística automações eficiência",
        sobre: "sobre método trabalho análise arquitetura desenvolvimento integração negócio validação",
        contato: "email linkedin github oportunidades parcerias conversa",
      };
      const text = `${item.dataset.search || ""} ${aliases[target] || ""} ${item.textContent}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
      item.hidden = item.hasAttribute("data-command-product") ? (!query || !text.includes(query)) : (!!query && !text.includes(query));
      if (!item.hidden) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
    if (productLabel) productLabel.hidden = !items.some(item => item.hasAttribute("data-command-product") && !item.hidden);
    if (count) count.textContent = `${visible} ${visible === 1 ? "destino" : "destinos"}`;
    const first = items.find(item => !item.hidden);
    items.forEach(item => item.classList.toggle("is-active", item === first && !!query));
  };
  input?.addEventListener("input", filterItems);
  input?.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      (dialog.querySelector(".command-item.is-active") || items.find(item => !item.hidden))?.click();
      return;
    }
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    const visible = items.filter(item => !item.hidden);
    if (!visible.length) return;
    const active = visible.indexOf(dialog.querySelector(".command-item.is-active"));
    const next = active === -1 ? (event.key === "ArrowDown" ? 0 : visible.length - 1) : (active + (event.key === "ArrowDown" ? 1 : visible.length - 1)) % visible.length;
    visible.forEach((item, index) => item.classList.toggle("is-active", index === next));
    visible[next].focus();
  });
  items.forEach(item => item.addEventListener("focus", () => items.forEach(current => current.classList.toggle("is-active", current === item))));
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowDown" && event.target.matches("[data-command-item]")) {
      event.preventDefault();
      const visible = items.filter(item => !item.hidden), index = visible.indexOf(event.target);
      visible[(index + 1) % visible.length]?.focus();
    }
    if (event.key === "ArrowUp" && event.target.matches("[data-command-item]")) {
      event.preventDefault();
      const visible = items.filter(item => !item.hidden), index = visible.indexOf(event.target);
      visible[(index + visible.length - 1) % visible.length]?.focus();
    }
  });
  document.addEventListener("keydown", event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault(); openCommand(document.activeElement);
    }
  });
  const platform = navigator.userAgentData?.platform || navigator.platform || "";
  const shortcut = /Mac|iPhone|iPad/i.test(platform) ? "⌘ K" : "Ctrl K";
  document.querySelectorAll(".nav-command-trigger kbd").forEach(key => key.textContent = shortcut);
}
