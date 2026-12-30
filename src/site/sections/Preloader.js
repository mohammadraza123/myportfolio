import React, {useEffect, useRef, useState} from "react";
import {profile} from "../content";
import {clamp01} from "../utils";

const DURATION = 1900;
const MESSAGES = ["Starting up", "Plotting contours", `Locating ${profile.city}`, "Found your engineer"];

// Closed, slightly wobbly loop, like an elevation line on a map.
const contour = index => {
  const pts = [];
  for (let step = 0; step < 90; step++) {
    const a = (step / 90) * Math.PI * 2;
    const r =
      (50 + index * 58) *
      (1 + 0.07 * Math.sin(a * 3 + index * 1.4) + 0.04 * Math.cos(a * 5 - index));
    pts.push(`${(Math.cos(a) * r * 1.12).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
};
const RINGS = Array.from({length: 8}, (_, i) => contour(i));

export default function Preloader({onReveal}) {
  const el = useRef(null);
  const reveal = useRef(onReveal);
  const [progress, setProgress] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let raf;
    let revealed = false;
    let start;
    const far = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 40;
    window.scrollTo(0, 0);
    const frame = now => {
      if (start === undefined) start = now;
      const t = now - start;
      if (t < DURATION) {
        const x = t / DURATION;
        setProgress(1 - Math.pow(1 - x, 2.2));
      } else {
        setProgress(1);
        const x = clamp01((t - DURATION - 450) / 1050);
        el.current.classList.toggle("is-leaving", t > DURATION + 200);
        const eased = x < 0.5 ? 8 * x ** 4 : 1 - Math.pow(2 - 2 * x, 4) / 2;
        el.current.style.setProperty("--hole", `${eased * far}px`);
        if (x > 0.2 && !revealed) {
          revealed = true;
          reveal.current();
        }
        if (x >= 1) {
          setGone(true);
          return;
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;
  const digits = String(Math.round(progress * 100)).padStart(3, "0");
  return (
    <div className="pre" ref={el} aria-hidden="true">
      <svg className="pre__rings" viewBox="-500 -500 1000 1000">
        {RINGS.map((d, i) => (
          <path key={i} d={d} pathLength="1" style={{strokeDashoffset: 1 - clamp01((progress - i * 0.07) / 0.45)}} />
        ))}
      </svg>
      <i className="pre__h" style={{transform: `scaleX(${progress})`}} />
      <i className="pre__v" style={{transform: `scaleY(${progress})`}} />
      <i className="pre__dot" />
      <div className="pre__label pre__label--tl brand">
        <i className="brand__dot" />
        {profile.name}
      </div>
      <div className="pre__label pre__label--tr mono">{profile.role} · Portfolio</div>
      <div className="pre__label pre__label--bl mono">
        <b>{MESSAGES[Math.min(3, Math.floor(progress * 3.4))]}</b>
        <br />
        {profile.coords}
      </div>
      <div className="pre__label pre__count">
        {digits}
        <sup>%</sup>
      </div>
    </div>
  );
}
