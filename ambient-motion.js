const SVG = "http://www.w3.org/2000/svg";
const host = document.querySelector("#ambient-circuits");
// Obsolete visual treatment. Set data-feature-state="active" on the host to re-enable it.
const circuitsEnabled = host?.dataset.featureState === "active";
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const smallScreen = matchMedia("(max-width: 700px)");

if (host && circuitsEnabled) {
  let width = Math.max(1, window.innerWidth);
  let height = Math.max(1, window.innerHeight);
  let svg = createSvg(width, height);
  let raf = 0;
  let lastFrame = 0;
  let paused = document.visibilityState === "hidden";
  let resizeTimer = 0;
  let id = 0;
  const circuits = [];

  host.append(svg);

  function createSvg(w, h) {
    const element = document.createElementNS(SVG, "svg");
    element.setAttribute("class", "ambient-circuit-field");
    element.setAttribute("viewBox", `0 0 ${w} ${h}`);
    element.setAttribute("preserveAspectRatio", "none");
    element.setAttribute("aria-hidden", "true");
    return element;
  }

  const element = (name, attributes = {}) => {
    const node = document.createElementNS(SVG, name);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
    return node;
  };

  const random = (min, max) => min + Math.random() * (max - min);
  const choose = values => values[Math.floor(Math.random() * values.length)];
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const ease = value => 1 - (1 - value) ** 3;
  const distance = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);

  function routeFrom(start) {
    const margin = smallScreen.matches ? 22 : 34;
    const horizontal = width >= height * 1.15;
    const mode = choose(horizontal ? ["horizontal", "horizontal", "diagonal", "vertical"] : ["vertical", "vertical", "diagonal", "horizontal"]);
    const signX = Math.random() < .5 ? -1 : 1;
    const signY = Math.random() < .5 ? -1 : 1;
    const xTravel = random(smallScreen.matches ? 115 : 190, Math.min(smallScreen.matches ? 340 : 680, Math.max(180, width * .58)));
    const yTravel = random(smallScreen.matches ? 100 : 140, Math.min(smallScreen.matches ? 260 : 390, Math.max(150, height * .48)));
    let end = {
      x: clamp(start.x + signX * (mode === "vertical" ? random(22, 115) : xTravel), margin, Math.max(margin, width - margin)),
      y: clamp(start.y + signY * (mode === "horizontal" ? random(20, 105) : yTravel), margin, Math.max(margin, height - margin)),
    };

    if (distance(start, end) < 82) {
      end = {
        x: clamp(start.x - signX * Math.min(xTravel, width * .28), margin, Math.max(margin, width - margin)),
        y: clamp(start.y - signY * Math.min(yTravel, height * .25), margin, Math.max(margin, height - margin)),
      };
    }

    const points = [{ ...start }];
    if (mode === "vertical") {
      const y1 = start.y + (end.y - start.y) * random(.22, .43);
      const x1 = start.x + (end.x - start.x) * random(.35, .68);
      const y2 = start.y + (end.y - start.y) * random(.62, .82);
      points.push({ x: start.x, y: y1 }, { x: x1, y: y1 });
      if (Math.random() < .72) points.push({ x: x1, y: y2 });
      points.push({ x: end.x, y: points.at(-1).y }, { ...end });
    } else if (mode === "horizontal") {
      const x1 = start.x + (end.x - start.x) * random(.22, .43);
      const y1 = start.y + (end.y - start.y) * random(.34, .68);
      const x2 = start.x + (end.x - start.x) * random(.62, .82);
      points.push({ x: x1, y: start.y }, { x: x1, y: y1 });
      if (Math.random() < .72) points.push({ x: x2, y: y1 });
      points.push({ x: points.at(-1).x, y: end.y }, { ...end });
    } else if (Math.random() < .5) {
      const x1 = start.x + (end.x - start.x) * random(.25, .48);
      const y1 = start.y + (end.y - start.y) * random(.28, .55);
      const x2 = start.x + (end.x - start.x) * random(.55, .78);
      points.push({ x: x1, y: start.y }, { x: x1, y: y1 }, { x: x2, y: y1 }, { x: x2, y: end.y }, { ...end });
    } else {
      const y1 = start.y + (end.y - start.y) * random(.25, .48);
      const x1 = start.x + (end.x - start.x) * random(.28, .55);
      const y2 = start.y + (end.y - start.y) * random(.55, .78);
      points.push({ x: start.x, y: y1 }, { x: x1, y: y1 }, { x: x1, y: y2 }, { x: end.x, y: y2 }, { ...end });
    }

    return { points: compactPoints(points), end };
  }

  function compactPoints(points) {
    const compact = points.filter((point, index) => index === 0 || distance(point, points[index - 1]) > 2);
    return compact.filter((point, index) => {
      if (index === 0 || index === compact.length - 1) return true;
      const a = compact[index - 1], b = point, c = compact[index + 1];
      return Math.abs((b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x)) > .5;
    });
  }

  function roundedPath(points) {
    if (points.length < 2) return "";
    let path = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 1; i < points.length - 1; i++) {
      const previous = points[i - 1], corner = points[i], next = points[i + 1];
      const incoming = distance(previous, corner), outgoing = distance(corner, next);
      const radius = Math.min(6, incoming * .28, outgoing * .28);
      const entry = { x: corner.x - (corner.x - previous.x) / incoming * radius, y: corner.y - (corner.y - previous.y) / incoming * radius };
      const exit = { x: corner.x + (next.x - corner.x) / outgoing * radius, y: corner.y + (next.y - corner.y) / outgoing * radius };
      path += ` L ${entry.x.toFixed(1)} ${entry.y.toFixed(1)} Q ${corner.x.toFixed(1)} ${corner.y.toFixed(1)} ${exit.x.toFixed(1)} ${exit.y.toFixed(1)}`;
    }
    const last = points.at(-1);
    return `${path} L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  }

  function addNode(circuit, point, active = false) {
    const node = element("circle", {
      class: `ambient-terminal${active ? " is-live" : ""}`,
      cx: point.x.toFixed(1), cy: point.y.toFixed(1), r: active ? 2.15 : 1.65,
    });
    circuit.nodesLayer.append(node);
    circuit.nodes.push(node);
    if (circuit.nodes.length > 10) circuit.nodes.shift().remove();
    return node;
  }

  function makeSegment(circuit, start) {
    const { points, end } = routeFrom(start);
    const d = roundedPath(points);
    const group = element("g", { class: "ambient-trail" });
    const defs = element("defs");
    const maskId = `circuit-mask-${++id}`;
    const mask = element("mask", { id: maskId, maskUnits: "userSpaceOnUse", maskContentUnits: "userSpaceOnUse", x: 0, y: 0, width, height });
    mask.append(
      element("rect", { x: 0, y: 0, width, height, fill: "white" }),
      element("path", { class: "ambient-eraser", d, pathLength: 1, fill: "none", stroke: "black", "stroke-width": 12, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": "1 1", "stroke-dashoffset": 1 }),
    );
    defs.append(mask);
    const strokeGroup = element("g", { mask: `url(#${maskId})` });
    const base = element("path", { class: "ambient-trail-base", d, pathLength: 1, fill: "none", "stroke-dasharray": "1 1", "stroke-dashoffset": 1 });
    const glow = element("path", { class: "ambient-trail-glow", d, pathLength: 1, fill: "none", "stroke-dasharray": "1 1", "stroke-dashoffset": 1 });
    const signal = element("path", { class: "ambient-trail-signal", d, pathLength: 1, fill: "none", "stroke-dasharray": "1 1", "stroke-dashoffset": 1 });
    strokeGroup.append(base, glow, signal);
    group.append(defs, strokeGroup);
    circuit.trailsLayer.append(group);
    return { group, mask, eraser: mask.querySelector(".ambient-eraser"), paths: [base, glow, signal], end };
  }

  function beginConnection(circuit) {
    circuit.endpointNode = addNode(circuit, circuit.current.end, true);
    circuit.pulse = element("circle", { class: "ambient-pulse", cx: circuit.current.end.x.toFixed(1), cy: circuit.current.end.y.toFixed(1), r: 1, opacity: 0 });
    circuit.nodesLayer.append(circuit.pulse);
    circuit.phase = "connect";
    circuit.elapsed = 0;
    circuit.duration = random(480, 760);
  }

  function beginTransition(circuit) {
    const old = circuit.current;
    circuit.retiring = old;
    circuit.phase = "erase";
    circuit.elapsed = 0;
    circuit.duration = random(2100, 3400);
  }

  function createCircuit(index, count) {
    const group = element("g", { class: "ambient-circuit", "data-circuit": index });
    const trailsLayer = element("g", { class: "ambient-trails" });
    const nodesLayer = element("g", { class: "ambient-nodes" });
    group.append(trailsLayer, nodesLayer);
    svg.append(group);
    const margin = smallScreen.matches ? 26 : 42;
    const start = { x: random(margin, Math.max(margin + 1, width - margin)), y: random(margin, Math.max(margin + 1, height - margin)) };
    const circuit = { group, trailsLayer, nodesLayer, nodes: [], current: null, retiring: null, endpointNode: null, pulse: null, phase: "waiting", elapsed: -random(0, 7400), duration: 0, index };
    addNode(circuit, start, true);
    circuit.current = makeSegment(circuit, start);

    if (reducedMotion.matches) {
      circuit.current.paths.forEach(path => path.setAttribute("stroke-dashoffset", "0"));
      addNode(circuit, circuit.current.end);
      circuit.phase = "static";
    } else if (index < Math.max(2, count / 2)) {
      circuit.elapsed = random(0, 1500);
    }
    circuits.push(circuit);
  }

  function drawFrame(now) {
    if (paused || reducedMotion.matches) return;
    if (now - lastFrame < 30) { raf = requestAnimationFrame(drawFrame); return; }
    const dt = Math.min(60, lastFrame ? now - lastFrame : 30);
    lastFrame = now;

    for (const circuit of circuits) {
      if (circuit.phase === "static") continue;
      circuit.elapsed += dt;
      if (circuit.phase === "waiting") {
        if (circuit.elapsed >= 0) {
          circuit.phase = "build";
          circuit.elapsed = 0;
          circuit.duration = random(2800, 6100);
        }
        continue;
      }
      if (circuit.phase === "build") {
        const progress = ease(clamp(circuit.elapsed / circuit.duration, 0, 1));
        const offset = (1 - progress).toFixed(4);
        circuit.current.paths.forEach(path => path.setAttribute("stroke-dashoffset", offset));
        if (progress >= 1) beginConnection(circuit);
        continue;
      }
      if (circuit.phase === "connect") {
        const progress = clamp(circuit.elapsed / circuit.duration, 0, 1);
        const eased = ease(progress);
        circuit.endpointNode?.setAttribute("r", (1.7 + eased * .6).toFixed(2));
        circuit.endpointNode?.classList.add("is-live");
        circuit.pulse?.setAttribute("r", (1.5 + eased * 8).toFixed(2));
        circuit.pulse?.setAttribute("opacity", ((1 - progress) * .42).toFixed(3));
        if (progress >= 1) {
          circuit.pulse?.remove();
          circuit.pulse = null;
          circuit.nodes.slice(0, -1).forEach(node => node.classList.remove("is-live"));
          beginTransition(circuit);
        }
        continue;
      }
      if (circuit.phase === "erase") {
        const progress = ease(clamp(circuit.elapsed / circuit.duration, 0, 1));
        const offset = (1 - progress).toFixed(4);
        circuit.retiring?.eraser.setAttribute("stroke-dashoffset", offset);
        if (progress >= 1) {
          circuit.retiring?.group.remove();
          circuit.retiring?.mask.remove();
          circuit.retiring = null;
          circuit.current = makeSegment(circuit, circuit.current.end);
          circuit.phase = "build";
          circuit.elapsed = 0;
          circuit.duration = random(2800, 6100);
        }
        continue;
      }
      if (circuit.phase === "transition") {
        const progress = ease(clamp(circuit.elapsed / circuit.duration, 0, 1));
        const offset = (1 - progress).toFixed(4);
        circuit.current.paths.forEach(path => path.setAttribute("stroke-dashoffset", offset));
        if (progress >= 1) beginConnection(circuit);
      }
    }
    raf = requestAnimationFrame(drawFrame);
  }

  function start() {
    if (!reducedMotion.matches && !paused && !raf) {
      lastFrame = 0;
      raf = requestAnimationFrame(drawFrame);
    }
  }

  function pause() {
    paused = true;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function rebuild() {
    pause();
    circuits.length = 0;
    svg.remove();
    width = Math.max(1, window.innerWidth);
    height = Math.max(1, window.innerHeight);
    svg = createSvg(width, height);
    host.append(svg);
    const count = smallScreen.matches ? 5 : width < 1000 ? 7 : 10;
    for (let i = 0; i < count; i++) createCircuit(i, count);
    paused = document.visibilityState === "hidden";
    start();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") pause();
    else { paused = false; start(); }
  });
  reducedMotion.addEventListener?.("change", rebuild);
  smallScreen.addEventListener?.("change", rebuild);
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(rebuild, 220);
  }, { passive: true });

  rebuild();
}
