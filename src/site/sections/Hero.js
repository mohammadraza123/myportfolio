import React, {useEffect, useRef, useState} from "react";
import {hero, profile} from "../content";
import {canAnimate, finePointer} from "../utils";
import {Clock, PillLink} from "../ui";

function Rotator({words}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!canAnimate()) return undefined;
    const id = setInterval(() => setI(n => (n + 1) % words.length), 2900);
    return () => clearInterval(id);
  }, [words]);
  return (
    <span className="rot">
      {words.map((w, n) => (
        <span
          key={w}
          className={n === i ? "is-in" : n === (i + words.length - 1) % words.length ? "is-out" : ""}
        >
          {w}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const root = useRef(null);
  const canvas = useRef(null);
  const cross = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    let off;
    let dead = false;
    import("../gl/contourMap")
      .then(m => {
        if (!dead) off = m.default(canvas.current, root.current);
      })
      .catch(() => {}); // no WebGL: the CSS contour fallback stays visible
    return () => {
      dead = true;
      if (off) off();
    };
  }, []);

  // Crosshair that reads out map coordinates around Karachi.
  useEffect(() => {
    if (!canAnimate() || !finePointer()) return undefined;
    const el = root.current;
    const c = cross.current;
    const [h, v, tag] = c.children;
    const move = e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      c.classList.toggle("is-on", !e.target.closest("a"));
      h.style.transform = `translateY(${y}px)`;
      v.style.transform = `translateX(${x}px)`;
      const flip = x > r.width - 230;
      tag.style.transform = `translate(${x + (flip ? -14 : 14)}px, ${y + 14}px) translateX(${flip ? "-100%" : 0})`;
      const lat = profile.lat + (0.5 - y / r.height) * 0.05;
      const lon = profile.lon + (x / r.width - 0.5) * 0.05;
      tag.textContent = `N ${lat.toFixed(4)}° · E ${lon.toFixed(4)}°`;
    };
    const leave = () => c.classList.remove("is-on");
    el.addEventListener("pointermove", move, {passive: true});
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <header className="hero" id="top" data-tone="paper" ref={root}>
      <div className="hero__fallback" aria-hidden="true" />
      <canvas className="hero__map" ref={canvas} aria-hidden="true" />
      <div className="cross" ref={cross} aria-hidden="true">
        <i className="cross__h" />
        <i className="cross__v" />
        <span className="cross__tag mono" />
      </div>
      <div className="hero__body">
        <p className="hero__lede">
          <span className="sr">
            {hero.lede} {hero.rotating.join(", ")}.
          </span>
          <span aria-hidden="true">
            {hero.lede} <Rotator words={hero.rotating} />
          </span>
        </p>
        <div className="hero__aside">
          <p>{hero.aside}</p>
          <div className="ctas">
            <PillLink icon="down" href="#work">
              Selected work
            </PillLink>
            <PillLink tone="ghost" href="#contact">
              Start a project
            </PillLink>
          </div>
        </div>
      </div>
      <h1 className="hero__name" aria-label={profile.name}>
        {[profile.first, profile.last].map(word => (
          <span className="hero__word" key={word} aria-hidden="true">
            {[...word].map((c, i) => (
              <span className="hero__c" key={i}>
                {c}
              </span>
            ))}
          </span>
        ))}
      </h1>
      <div className="hero__meta mono">
        <span>{profile.coords}</span>
        <span className="hero__loc">
          {profile.city}, {profile.country} — <Clock />
        </span>
        <span>
          <i className="live" aria-hidden="true" />
          Available for new projects
        </span>
      </div>
    </header>
  );
}
