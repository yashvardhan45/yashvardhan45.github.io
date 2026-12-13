import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const visual = document.querySelector(".hero-visual");
const canvas = document.querySelector(".three-canvas");
const motionToggle = document.querySelector(".motion-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const scrollProgress = document.querySelector(".scroll-progress");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const cursorRing = document.querySelector(".cursor-ring");
const cursorDot = document.querySelector(".cursor-dot");
const cursorLabel = document.querySelector(".cursor-label");

if (cursorRing && cursorDot && cursorLabel) {
  let cursorFrame = 0;
  let targetX = -100;
  let targetY = -100;
  let ringX = targetX;
  let ringY = targetY;

  function closestElement(target, selector) {
    return target instanceof Element ? target.closest(selector) : null;
  }

  function syncCursorAvailability() {
    document.documentElement.classList.toggle(
      "cursor-enabled",
      finePointer.matches && !reducedMotion.matches,
    );
    if (reducedMotion.matches || !finePointer.matches) {
      cursorRing.classList.remove("is-visible", "is-hovering", "is-pressed");
      document
        .querySelectorAll(".magnetic")
        .forEach((element) => element.classList.remove("magnetic"));
    }
  }

  function animateCursor() {
    ringX += (targetX - ringX) * 0.2;
    ringY += (targetY - ringY) * 0.2;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    if (Math.abs(targetX - ringX) + Math.abs(targetY - ringY) > 0.5) {
      cursorFrame = window.requestAnimationFrame(animateCursor);
    } else {
      cursorFrame = 0;
    }
  }

  function setCursorTarget(element) {
    if (!element) {
      cursorRing.classList.remove("is-hovering");
      cursorLabel.textContent = "";
      return;
    }
    cursorRing.classList.add("is-hovering");
    cursorLabel.textContent =
      element.dataset.cursorLabel ??
      (element.matches("button") ? "CLICK" : "OPEN");
  }

  syncCursorAvailability();
  finePointer.addEventListener("change", syncCursorAvailability);
  reducedMotion.addEventListener("change", syncCursorAvailability);

  document.addEventListener("pointermove", (event) => {
    if (!document.documentElement.classList.contains("cursor-enabled")) return;
    if (event.pointerType !== "mouse") return;

    targetX = event.clientX;
    targetY = event.clientY;
    cursorRing.classList.add("is-visible");
    cursorDot.style.left = `${targetX}px`;
    cursorDot.style.top = `${targetY}px`;
    if (!cursorFrame) cursorFrame = window.requestAnimationFrame(animateCursor);

    const magnetic = closestElement(
      event.target,
      ".button, .nav-contact, .hero-links a",
    );
    if (magnetic) {
      const bounds = magnetic.getBoundingClientRect();
      magnetic.classList.add("magnetic");
      magnetic.style.setProperty(
        "--magnetic-x",
        `${(event.clientX - bounds.left - bounds.width / 2) * 0.12}px`,
      );
      magnetic.style.setProperty(
        "--magnetic-y",
        `${(event.clientY - bounds.top - bounds.height / 2) * 0.12}px`,
      );
    }
  });

  document.addEventListener("pointerover", (event) => {
    if (!document.documentElement.classList.contains("cursor-enabled")) return;
    if (event.pointerType && event.pointerType !== "mouse") return;
    setCursorTarget(closestElement(event.target, "a, button"));
  });

  document.addEventListener("pointerout", (event) => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    const previousInteractive = closestElement(event.target, "a, button");
    const nextInteractive = closestElement(event.relatedTarget, "a, button");
    if (previousInteractive !== nextInteractive) setCursorTarget(nextInteractive);

    const previousMagnetic = closestElement(
      event.target,
      ".button, .nav-contact, .hero-links a",
    );
    const nextMagnetic = closestElement(
      event.relatedTarget,
      ".button, .nav-contact, .hero-links a",
    );
    if (previousMagnetic && previousMagnetic !== nextMagnetic) {
      previousMagnetic.classList.remove("magnetic");
      previousMagnetic.style.removeProperty("--magnetic-x");
      previousMagnetic.style.removeProperty("--magnetic-y");
    }
  });

  document.addEventListener("pointerdown", () => {
    if (document.documentElement.classList.contains("cursor-enabled")) {
      cursorRing.classList.add("is-pressed");
    }
  });
  document.addEventListener("pointerup", () =>
    cursorRing.classList.remove("is-pressed"),
  );
  document.addEventListener("pointerleave", () => {
    cursorRing.classList.remove("is-visible", "is-hovering");
  });
}

let scrollFrame = 0;
function updateScrollProgress() {
  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(() => {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress =
      scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    scrollProgress?.style.setProperty("--scroll-progress", String(progress));
    scrollFrame = 0;
  });
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

if (visual && canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(visual.clientWidth, visual.clientHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 0, 6.4);

  const sculpture = new THREE.Group();
  scene.add(sculpture);

  scene.add(new THREE.AmbientLight(0xc9f0a1, 1.2));
  const keyLight = new THREE.PointLight(0xc7f58a, 18, 12);
  keyLight.position.set(2.4, 2.8, 3.2);
  scene.add(keyLight);
  const rimLight = new THREE.PointLight(0xe8875b, 9, 10);
  rimLight.position.set(-2.8, -1.5, 1);
  scene.add(rimLight);

  const proceduralModel = new THREE.Group();
  sculpture.add(proceduralModel);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.65, 2),
    new THREE.MeshStandardMaterial({
      color: 0x73934d,
      emissive: 0x293d1c,
      emissiveIntensity: 0.8,
      metalness: 0.72,
      roughness: 0.24,
      flatShading: true,
    }),
  );
  proceduralModel.add(core);

  const shell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.79, 1),
    new THREE.MeshBasicMaterial({
      color: 0xcdf589,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    }),
  );
  proceduralModel.add(shell);

  const ringMaterial = new THREE.MeshStandardMaterial({
    color: 0x99b77a,
    emissive: 0x24351c,
    emissiveIntensity: 0.55,
    metalness: 0.7,
    roughness: 0.28,
  });
  const rings = [
    { radius: 1.05, rotation: [0.35, 0.15, -0.5] },
    { radius: 1.28, rotation: [1.1, 0.55, 0.2] },
    { radius: 1.5, rotation: [0.7, -0.75, -0.35] },
  ].map(({ radius, rotation }) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.008, 8, 160),
      ringMaterial,
    );
    ring.rotation.set(...rotation);
    sculpture.add(ring);
    return ring;
  });

  const orbiters = [
    { radius: 1.52, speed: 0.32, phase: 0.2, color: 0xcdf589, tilt: 0.5 },
    { radius: 1.3, speed: -0.24, phase: 2.6, color: 0xe8875b, tilt: 1.2 },
    { radius: 1.08, speed: 0.4, phase: 4.4, color: 0x9cadf0, tilt: 2.1 },
  ].map(({ radius, speed, phase, color, tilt }) => {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 16, 12),
      new THREE.MeshBasicMaterial({ color }),
    );
    sculpture.add(mesh);
    return { mesh, radius, speed, phase, tilt };
  });

  const particleCount = 180;
  const particlePositions = new Float32Array(particleCount * 3);
  for (let index = 0; index < particleCount; index += 1) {
    const offset = index * 3;
    particlePositions[offset] = (Math.random() - 0.5) * 4.4;
    particlePositions[offset + 1] = (Math.random() - 0.5) * 4.4;
    particlePositions[offset + 2] = (Math.random() - 0.5) * 2.2;
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(particlePositions, 3),
  );
  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({
      color: 0xcdf589,
      size: 0.012,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    }),
  );
  scene.add(particles);

  const clock = new THREE.Clock();
  const pointer = new THREE.Vector2();
  const targetRotation = new THREE.Vector2();
  let visible = true;
  let paused = reducedMotion.matches;
  let frameId = 0;
  let disposed = false;

  function resize() {
    if (disposed) return;
    const { clientWidth, clientHeight } = visual;
    if (!clientWidth || !clientHeight) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderFrame() {
    if (disposed || !visible || paused) {
      frameId = 0;
      return;
    }

    const elapsed = clock.getElapsedTime();
    sculpture.rotation.y += (targetRotation.x - sculpture.rotation.y) * 0.035;
    sculpture.rotation.x += (targetRotation.y - sculpture.rotation.x) * 0.035;
    sculpture.rotation.z = Math.sin(elapsed * 0.18) * 0.05;
    core.rotation.y = elapsed * 0.16;
    shell.rotation.y = -elapsed * 0.12;
    rings.forEach((ring, index) => {
      ring.rotation.z += (index % 2 === 0 ? 1 : -1) * 0.0007;
    });

    orbiters.forEach(({ mesh, radius, speed, phase, tilt }) => {
      const angle = elapsed * speed + phase;
      mesh.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius * Math.sin(tilt),
        Math.sin(angle) * radius * Math.cos(tilt),
      );
    });

    particles.rotation.y = elapsed * 0.018;
    renderer.render(scene, camera);
    frameId = window.requestAnimationFrame(renderFrame);
  }

  function startAnimation() {
    if (!frameId && visible && !paused && !disposed) {
      frameId = window.requestAnimationFrame(renderFrame);
    }
  }

  function setPaused(nextPaused) {
    paused = nextPaused;
    if (motionToggle) {
      motionToggle.setAttribute("aria-pressed", String(paused));
      motionToggle.setAttribute(
        "aria-label",
        paused ? "Resume 3D animation" : "Pause 3D animation",
      );
      motionToggle.querySelector(".motion-toggle-icon").textContent = paused
        ? "▶"
        : "Ⅱ";
      motionToggle.querySelector(".motion-toggle-label").textContent = paused
        ? "RESUME MOTION"
        : "PAUSE MOTION";
    }
    if (paused && frameId) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
      renderer.render(scene, camera);
    } else {
      clock.start();
      startAnimation();
    }
  }

  visual.addEventListener("pointermove", (event) => {
    const bounds = visual.getBoundingClientRect();
    pointer.set(
      (event.clientX - bounds.left) / bounds.width - 0.5,
      (event.clientY - bounds.top) / bounds.height - 0.5,
    );
    targetRotation.set(pointer.x * 0.22, -pointer.y * 0.16);
  });
  visual.addEventListener("pointerleave", () => targetRotation.set(0, 0));
  motionToggle?.addEventListener("click", () => setPaused(!paused));
  reducedMotion.addEventListener("change", (event) => setPaused(event.matches));

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(visual);

  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) startAnimation();
    else if (frameId) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    }
  });
  visibilityObserver.observe(visual);

  async function loadBlenderModel() {
    const modelUrl = new URL("../assets/orbital-core.glb", import.meta.url);
    const response = await fetch(modelUrl, { method: "HEAD" });
    if (!response.ok) return;

    const { scene: model } = await new GLTFLoader().loadAsync(modelUrl.href);
    model.traverse((object) => {
      if (object.isMesh) {
        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];
        materials.forEach((material) => {
          material.side = THREE.DoubleSide;
        });
      }
    });
    model.scale.setScalar(1);
    sculpture.add(model);
    proceduralModel.visible = false;
  }

  loadBlenderModel().catch((error) => {
    console.error("Could not load the optional Blender orbital model.", error);
  });

  visual.classList.add("three-ready");
  document.documentElement.classList.add("js-motion");

  resize();
  if (paused) renderer.render(scene, camera);
  else startAnimation();

  window.addEventListener("pagehide", () => {
    disposed = true;
    window.cancelAnimationFrame(frameId);
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    renderer.dispose();
    particleGeometry.dispose();
    particles.material.dispose();
    core.geometry.dispose();
    core.material.dispose();
    shell.geometry.dispose();
    shell.material.dispose();
    ringMaterial.dispose();
    rings.forEach((ring) => ring.geometry.dispose());
  }, { once: true });
}

const revealTargets = document.querySelectorAll(
  ".section-heading, .work-card, .game-card, .timeline-entry, .about-details, .skills-panel, .milestone-mount, .impact-stat, .contact-inner h2, .quiz-heading, .quiz-card",
);

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          const count = entry.target.querySelector("[data-count]");
          if (count) {
            const target = Number(count.dataset.count);
            const suffix = count.dataset.suffix ?? "";
            const duration = 1100;
            const start = performance.now();

            function animateCount(now) {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - (1 - progress) ** 3;
              count.textContent = `${Math.round(target * eased)}${suffix}`;
              if (progress < 1) window.requestAnimationFrame(animateCount);
            }

            window.requestAnimationFrame(animateCount);
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 },
  );

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty("--reveal-delay", `${(index % 4) * 90}ms`);
    revealObserver.observe(element);
  });
}

document.querySelectorAll(".work-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  });
});
