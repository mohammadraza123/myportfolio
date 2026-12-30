import * as THREE from "three";
import {gsap, ScrollTrigger} from "../gsap";
import {clamp01, finePointer, smoothstep} from "../utils";

THREE.ColorManagement.enabled = false;

const RADIUS = 6;
const CAMERA = 9; // distance from the camera to the front card
const W = 3;
const H = W / 1.6;
const STEP = 0.64; // angle between cards, in radians
const HFOV = 0.94;
const ENTER = 1.3; // scroll units before the first card arrives
const ZOOM = 1.5; // scroll units for the closing zoom

const vertex = `
uniform float uAngle, uFlat, uRise;
varying vec2 vUv;
varying float vFacing;
void main() {
  vUv = uv;
  float a = uAngle + position.x / ${RADIUS.toFixed(1)};
  vec3 onRing = vec3(sin(a), 0., cos(a)) * ${RADIUS.toFixed(1)};
  vec3 flatPos = vec3(position.x, 0., ${RADIUS.toFixed(1)});
  vec3 p = mix(onRing, flatPos, uFlat);
  p.y = position.y + uRise;
  vFacing = mix(cos(a), 1., uFlat);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
}`;

const fragment = `
uniform sampler2D uMap;
uniform float uReady, uBlur, uHover, uAlpha;
varying vec2 vUv;
varying float vFacing;
void main() {
  vec2 p = abs(vUv - .5) * vec2(1.6, 1.) - vec2(.8, .5) + .035;
  float edge = length(max(p, 0.)) + min(max(p.x, p.y), 0.) - .035;
  float shape = 1. - smoothstep(-fwidth(edge), fwidth(edge), edge);
  if (shape <= 0.) discard;
  vec3 c = vec3(0.);
  for (int i = 0; i < 7; i++) c += texture2D(uMap, vUv + vec2((float(i) / 3. - 1.) * uBlur, 0.)).rgb;
  c = mix(vec3(.16), c / 7., uReady);
  c = mix(vec3(.078, .078, .07), c, .2 + .8 * smoothstep(-.2, .85, vFacing));
  gl_FragColor = vec4(c + uHover * .05, shape * uAlpha);
}`;

// Closing card: it fills the screen and hands over to the "More work" list.
const closingCard = () => {
  const c = document.createElement("canvas");
  c.width = 1600;
  c.height = 1000;
  const x = c.getContext("2d");
  x.fillStyle = "#1D1E1B";
  x.fillRect(0, 0, 1600, 1000);
  x.strokeStyle = "rgba(236,233,225,.06)";
  x.lineWidth = 2;
  for (let i = 100; i < 1600; i += 100) {
    x.strokeRect(i, -10, 0, 1020);
    x.strokeRect(-10, i, 1620, 0);
  }
  x.textAlign = "center";
  x.fillStyle = "#FF5B1F";
  x.font = '500 26px "JetBrains Mono", monospace';
  x.fillText("KEEP SCROLLING", 800, 380);
  x.fillStyle = "#ECE9E1";
  x.font = '600 170px "Bricolage Grotesque Variable", sans-serif';
  x.fillText("More work", 800, 555);
  x.fillStyle = "#8D8A80";
  x.font = '400 40px "Bricolage Grotesque Variable", sans-serif';
  x.fillText("Stores, marketplaces and brand sites", 800, 640);
  return c;
};

export default function orbit({stage, canvas, headline, bar, projects, onFront}) {
  const renderer = new THREE.WebGLRenderer({canvas, alpha: true, antialias: true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
  const ring = new THREE.Group();
  scene.add(ring);

  const last = projects.length; // index of the closing card
  const units = ENTER + last + ZOOM;
  const geometry = new THREE.PlaneGeometry(W, H, 48, 1);
  let dirty = true;
  let disposed = false;

  const cards = [...projects, null].map((project, i) => {
    const u = {
      uMap: {value: null},
      uAngle: {value: 0},
      uFlat: {value: 0},
      uRise: {value: i === last ? 0 : [0, 0.2, -0.16][i % 3]},
      uReady: {value: 0},
      uBlur: {value: 0},
      uHover: {value: 0},
      uAlpha: {value: 1}
    };
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({uniforms: u, vertexShader: vertex, fragmentShader: fragment, transparent: true})
    );
    mesh.frustumCulled = false;
    ring.add(mesh);
    const use = texture => {
      if (disposed) return texture.dispose();
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      u.uMap.value = texture;
      gsap.to(u.uReady, {value: 1, duration: 0.8, onUpdate: () => (dirty = true)});
      return undefined;
    };
    if (project) new THREE.TextureLoader().load(project.image, use);
    else document.fonts.ready.then(() => use(new THREE.CanvasTexture(closingCard())));
    return {mesh, u, project};
  });

  // Scroll position → ring angle, settling briefly whenever a card faces front.
  const angleAt = s => {
    if (s < ENTER) return -1.9 * Math.pow(1 - s / ENTER, 2);
    const x = Math.min(s - ENTER, last);
    const n = Math.floor(x);
    return STEP * (n + smoothstep(0.14, 0.86, x - n));
  };

  const state = {s: 0};
  const tween = gsap.to(state, {
    s: units,
    ease: "none",
    onUpdate: () => (dirty = true),
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: () => `+=${Math.round(window.innerHeight * units * 0.75)}`,
      pin: true,
      scrub: 0.8,
      invalidateOnRefresh: true,
      onUpdate: self => {
        bar.style.transform = `scaleX(${self.progress})`;
      }
    }
  });

  const resize = () => {
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    camera.aspect = stage.clientWidth / stage.clientHeight;
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(HFOV / 2) / camera.aspect));
    camera.updateProjectionMatrix();
    dirty = true;
  };
  resize();
  window.addEventListener("resize", resize);

  // Cursor chip + click target: test the pointer against each card's screen box.
  const chip = document.createElement("div");
  chip.className = "chip mono";
  chip.innerHTML = "Visit<br>site ↗";
  chip.setAttribute("aria-hidden", "true");
  stage.appendChild(chip);
  let pointer = null;
  let hot = null;
  const corner = new THREE.Vector3();
  const contains = card => {
    const xs = [];
    const ys = [];
    [-1, 1].forEach(sx =>
      [-1, 1].forEach(sy => {
        const a = card.u.uAngle.value + (sx * W) / 2 / RADIUS;
        corner.set(Math.sin(a) * RADIUS, (sy * H) / 2 + card.u.uRise.value, Math.cos(a) * RADIUS);
        ring.localToWorld(corner).project(camera);
        xs.push(((corner.x + 1) / 2) * stage.clientWidth);
        ys.push(((1 - corner.y) / 2) * stage.clientHeight);
      })
    );
    return (
      pointer.x > Math.min(...xs) && pointer.x < Math.max(...xs) && pointer.y > Math.min(...ys) && pointer.y < Math.max(...ys)
    );
  };
  const move = e => {
    const r = stage.getBoundingClientRect();
    pointer = {x: e.clientX - r.left, y: e.clientY - r.top};
    chip.style.left = `${pointer.x}px`;
    chip.style.top = `${pointer.y}px`;
    dirty = true;
  };
  const leave = () => {
    pointer = null;
    dirty = true;
  };
  const click = () => {
    if (hot) window.open(hot.project.url, "_blank", "noopener");
  };
  canvas.addEventListener("click", click);
  if (finePointer()) {
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
  }

  let visible = false;
  const seen = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    dirty = true;
  });
  seen.observe(stage);

  let front = -1;
  let before = angleAt(0);
  let blur = 0;
  const tick = () => {
    if (!visible) return;
    const angle = angleAt(state.s);
    const zoom = smoothstep(0, 1, (state.s - ENTER - last) / ZOOM);
    const nextBlur = blur + (Math.min(0.04, Math.abs(angle - before) * 0.7) - blur) * 0.2;
    before = angle;
    if (Math.abs(nextBlur - blur) > 1e-4) dirty = true;
    blur = nextBlur;
    if (!dirty) return;
    dirty = false;

    ring.rotation.set(0.07 * (1 - zoom), 0, 0.09 * (1 - zoom));
    ring.position.y = 0.55 * (1 - zoom);
    ring.updateMatrixWorld();

    const tanX = Math.tan(HFOV / 2);
    const cover = Math.min(W / (2 * tanX), (H * camera.aspect) / (2 * tanX)) * 0.98;
    camera.position.z = RADIUS + CAMERA + (cover - CAMERA) * zoom;
    camera.updateMatrixWorld();

    cards.forEach((card, i) => {
      const a = angle - i * STEP;
      card.u.uAngle.value = a;
      card.u.uFlat.value = i === last ? zoom : 0;
      card.u.uBlur.value = blur;
      // hide cards past the back of the ring so the ends never overlap
      const near = 1 - smoothstep(2, 2.7, Math.abs(a));
      card.u.uAlpha.value = near * (i === last ? 1 : 1 - clamp01(zoom * 2));
      card.mesh.visible = card.u.uAlpha.value > 0.001;
      card.mesh.renderOrder = Math.cos(a) * 10;
    });
    headline.style.opacity = 1 - smoothstep(-0.95, -0.25, angle);

    const k = Math.round(angle / STEP);
    const now = zoom < 0.02 && k >= 0 && k < last && Math.abs(angle - k * STEP) < STEP * 0.4 ? k : -1;
    if (now !== front) {
      front = now;
      onFront(front);
    }

    hot = null;
    if (pointer && zoom < 0.02) {
      hot = cards.filter(c => c.project && Math.cos(c.u.uAngle.value) > 0.3).find(contains) || null;
    }
    chip.classList.toggle("is-on", Boolean(hot));
    canvas.style.cursor = hot ? "pointer" : "";
    cards.forEach(card => {
      const goal = card === hot ? 1 : 0;
      card.u.uHover.value += (goal - card.u.uHover.value) * 0.2;
      if (Math.abs(goal - card.u.uHover.value) > 0.01) dirty = true;
    });
    renderer.render(scene, camera);
  };
  gsap.ticker.add(tick);
  // sections below were measured before this pin added its scroll distance
  ScrollTrigger.sort();
  ScrollTrigger.refresh();

  return () => {
    disposed = true;
    gsap.ticker.remove(tick);
    tween.scrollTrigger.kill(true);
    tween.kill();
    seen.disconnect();
    window.removeEventListener("resize", resize);
    canvas.removeEventListener("click", click);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", leave);
    chip.remove();
    cards.forEach(({mesh, u}) => {
      mesh.material.dispose();
      if (u.uMap.value) u.uMap.value.dispose();
    });
    geometry.dispose();
    renderer.dispose();
  };
}
