import {gsap, ScrollTrigger} from "./gsap";

// Highlighter wipe: a bar sweeps over each word and leaves the text behind.
const wipe = el => {
  const text = el.textContent.trim();
  el.setAttribute("aria-label", text);
  el.innerHTML = "";
  const tl = gsap.timeline({scrollTrigger: {trigger: el, start: "top 86%", once: true}});
  text.split(/\s+/).forEach((word, i) => {
    const box = document.createElement("span");
    box.className = "wipe";
    box.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.textContent = word;
    const bar = document.createElement("i");
    box.append(label, bar);
    el.append(box, " ");
    const at = i * 0.09;
    tl.fromTo(bar, {scaleX: 0, transformOrigin: "0 50%"}, {scaleX: 1, duration: 0.36, ease: "power3.in"}, at)
      .fromTo(label, {opacity: 0}, {opacity: 1, duration: 0.01}, at + 0.36)
      .set(bar, {transformOrigin: "100% 50%"}, at + 0.37)
      .to(bar, {scaleX: 0, duration: 0.5, ease: "power3.out"}, at + 0.38);
  });
};

// Everything that reacts to scrolling, apart from the two WebGL scenes.
// The headings, [data-reveal] and [data-ink] nodes are static React output, so
// it is safe to restructure them here once.
export function startScrollMotion(root) {
  const all = s => [...root.querySelectorAll(s)];
  all("[data-wipe]").forEach(wipe);

  all("[data-reveal]").forEach(el =>
    gsap.from(el, {opacity: 0, y: 28, duration: 1.1, ease: "expo.out", scrollTrigger: {trigger: el, start: "top 90%", once: true}})
  );
  all("[data-ink]").forEach(el =>
    gsap.from(el.children, {
      opacity: 0.14,
      stagger: 0.1,
      ease: "none",
      scrollTrigger: {trigger: el, start: "top 80%", end: "bottom 45%", scrub: true}
    })
  );
  gsap.to(".hero__name", {
    yPercent: 18,
    ease: "none",
    scrollTrigger: {trigger: ".hero", start: "top top", end: "bottom top", scrub: true}
  });
  const pins = all(".route > i");
  gsap.fromTo(
    ".route__live",
    {clipPath: "inset(-20px 100% -20px 0)"},
    {
      clipPath: "inset(-20px 0% -20px 0)",
      ease: "none",
      scrollTrigger: {
        trigger: ".route",
        start: "top 90%",
        end: "center 55%",
        scrub: 0.6,
        onUpdate: self => pins.forEach((p, i) => p.classList.toggle("is-on", self.progress > i / 3))
      }
    }
  );
}

// Project covers in the list layout, uncovered top to bottom by a scan line.
export function scanCovers(root) {
  const seen = new IntersectionObserver(
    entries =>
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-scanned");
        seen.unobserve(e.target);
      }),
    {threshold: 0.15}
  );
  root.querySelectorAll("[data-scan]").forEach(f => seen.observe(f));
  return () => seen.disconnect();
}

export function heroIntro() {
  gsap
    .timeline({defaults: {ease: "expo.out"}})
    .fromTo(".hero__c", {yPercent: 112}, {yPercent: 0, duration: 1.4, stagger: 0.04})
    .from(".hero__meta > *", {opacity: 0, y: 10, duration: 1, stagger: 0.08}, 0.45);
}

export {ScrollTrigger, gsap};
