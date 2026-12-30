export const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const finePointer = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const canAnimate = () =>
  "IntersectionObserver" in window && !reducedMotion();

export const pad = n => String(n).padStart(2, "0");

export const clamp01 = x => Math.min(1, Math.max(0, x));

export const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const isDark = () => document.documentElement.dataset.mode === "dark";
