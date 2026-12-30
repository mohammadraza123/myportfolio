import React, {useCallback, useEffect, useRef, useState} from "react";
import {canAnimate} from "./utils";
import {ScrollTrigger, gsap, heroIntro, scanCovers, startScrollMotion} from "./motion";
import Preloader from "./sections/Preloader";
import Nav from "./sections/Nav";
import Hero from "./sections/Hero";
import Work from "./sections/Work";
import {About, Approach, Contact, Kit, Statement} from "./sections/Rest";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./site.css";

// The intro plays once per visit, and never over a direct link to a section.
const wantsIntro = () => {
  if (!canAnimate() || window.location.hash) return false;
  try {
    if (sessionStorage.getItem("intro")) return false;
    sessionStorage.setItem("intro", "1");
  } catch (e) {
    return true;
  }
  return true;
};

export default function Site() {
  const root = useRef(null);
  const lenis = useRef(null);
  const [intro] = useState(wantsIntro);

  useEffect(() => {
    if (!canAnimate()) return undefined;
    let dead = false;
    let raf;
    document.documentElement.classList.add("moves");
    const ctx = gsap.context(() => startScrollMotion(root.current), root);
    if (!intro) ctx.add(heroIntro);

    import("lenis").then(({default: Lenis}) => {
      if (dead) return;
      const l = new Lenis({lerp: 0.1, autoRaf: false});
      lenis.current = l;
      l.on("scroll", ScrollTrigger.update);
      raf = t => l.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    });
    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts) document.fonts.ready.then(refresh);
    return () => {
      dead = true;
      if (raf) gsap.ticker.remove(raf);
      if (lenis.current) lenis.current.destroy();
      ctx.revert();
      document.documentElement.classList.remove("moves");
    };
  }, [intro]);

  // Smooth in-page links, with focus moved for keyboard users.
  useEffect(() => {
    const click = e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis.current) lenis.current.scrollTo(id === "#top" ? 0 : target, {duration: 1.4, force: true});
      else target.scrollIntoView();
      target.setAttribute("tabindex", "-1");
      target.focus({preventScroll: true});
      window.history.replaceState(null, "", id === "#top" ? window.location.pathname : id);
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);

  const stopScan = useRef(null);
  const onLayout = useCallback(() => {
    if (!canAnimate()) return;
    if (stopScan.current) stopScan.current();
    stopScan.current = scanCovers(root.current || document);
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="site" ref={root}>
      {intro && <Preloader onReveal={heroIntro} />}
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />
      <Nav />
      <Hero />
      <main id="main">
        <Statement />
        <Work onLayout={onLayout} />
        <Approach />
        <About />
        <Kit />
        <Contact />
      </main>
    </div>
  );
}
