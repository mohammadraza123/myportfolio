import * as THREE from "three";
import {isDark, reducedMotion} from "../utils";

THREE.ColorManagement.enabled = false;

const fragment = `
precision highp float;
uniform vec2 uSize, uPointer;
uniform float uTime, uLift;
uniform vec3 uLine, uGround, uSignal;

float rand(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5453); }
float value(vec2 p) {
  vec2 c = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(rand(c), rand(c + vec2(1, 0)), f.x),
             mix(rand(c + vec2(0, 1)), rand(c + vec2(1, 1)), f.x), f.y);
}
float terrain(vec2 p) {
  float h = value(p) * .55;
  h += value(p * 2.03 + 17.) * .24;
  h += value(p * 4.1 + 5.) * .08;
  return h;
}
void main() {
  vec2 p = gl_FragCoord.xy / uSize.y;
  vec2 q = uPointer * vec2(uSize.x / uSize.y, 1.);
  float d = distance(p, q);
  float h = terrain(p * 1.25 + uTime * vec2(.013, .009));
  h += .22 * terrain(p * 1.8 - uTime * vec2(0., .012) + h);
  h += uLift * .26 * exp(-d * d * 6.);

  float level = h * 17.;
  float id = floor(level + .5);
  float major = step(mod(id, 5.), .5);
  float px = abs(level - id) / max(fwidth(level), 1e-4);
  float line = 1. - smoothstep(.35 + major * .5, 1.1 + major * .6, px);

  vec3 c = mix(uGround, uLine, line * mix(.16, .42, major));
  c = mix(c, uSignal, line * exp(-d * d * 9.) * uLift * (.55 + .4 * major));
  gl_FragColor = vec4(c, 1.);
}`;

// Topographic lines behind the hero; the ground rises under the pointer.
export default function contourMap(canvas, host) {
  const still = reducedMotion();
  const renderer = new THREE.WebGLRenderer({canvas, powerPreference: "low-power"});
  const u = {
    uSize: {value: new THREE.Vector2(1, 1)},
    uPointer: {value: new THREE.Vector2(0.7, 0.55)},
    uTime: {value: 0},
    uLift: {value: still ? 0.8 : 0},
    uLine: {value: new THREE.Color()},
    uGround: {value: new THREE.Color()},
    uSignal: {value: new THREE.Color("#FF5B1F")}
  };
  const scene = new THREE.Scene();
  const camera = new THREE.Camera();
  const material = new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader: "void main() { gl_Position = vec4(position.xy, 0., 1.); }",
    fragmentShader: fragment
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  scene.add(quad);

  const draw = () => renderer.render(scene, camera);
  const paint = () => {
    u.uLine.value.set(isDark() ? "#ECE9E1" : "#141412");
    u.uGround.value.set(isDark() ? "#1C1C19" : "#ECE9E1");
    draw();
  };
  const fit = () => {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    renderer.getDrawingBufferSize(u.uSize.value);
    draw();
  };

  const goal = new THREE.Vector2(0.7, 0.55);
  let moved = -Infinity;
  let visible = true;
  let raf = 0;
  const frame = now => {
    raf = 0;
    if (!visible || document.hidden) return;
    const t = now / 1000;
    if (now - moved > 2500) goal.set(0.62 + 0.22 * Math.sin(t * 0.24), 0.5 + 0.2 * Math.cos(t * 0.3));
    u.uTime.value = t;
    u.uPointer.value.lerp(goal, 0.06);
    u.uLift.value += (1 - u.uLift.value) * 0.04;
    draw();
    raf = requestAnimationFrame(frame);
  };
  const wake = () => {
    if (!raf && !still) raf = requestAnimationFrame(frame);
  };
  const move = e => {
    const r = host.getBoundingClientRect();
    goal.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
    moved = performance.now();
  };
  const size = new ResizeObserver(fit);
  const seen = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) wake();
  });

  paint();
  size.observe(host);
  seen.observe(host);
  host.addEventListener("pointermove", move, {passive: true});
  document.addEventListener("visibilitychange", wake);
  window.addEventListener("modechange", paint);
  canvas.classList.add("is-live");

  return () => {
    cancelAnimationFrame(raf);
    size.disconnect();
    seen.disconnect();
    host.removeEventListener("pointermove", move);
    document.removeEventListener("visibilitychange", wake);
    window.removeEventListener("modechange", paint);
    quad.geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
