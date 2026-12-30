import React, {useEffect, useRef, useState} from "react";
import {profile} from "../content";
import {isDark, reducedMotion} from "../utils";
import {Clock, PillLink, external} from "../ui";

const LINKS = [
  ["work", "Work"],
  ["approach", "Approach"],
  ["about", "About"],
  ["contact", "Contact"]
];

function ModeSwitch() {
  const [dark, setDark] = useState(isDark);
  const apply = next => {
    if (next) document.documentElement.dataset.mode = "dark";
    else delete document.documentElement.dataset.mode;
    try {
      localStorage.setItem("mode", next ? "dark" : "light");
    } catch (e) {
      // storage blocked: the choice just won't be remembered
    }
    setDark(next);
    window.dispatchEvent(new Event("modechange"));
  };
  // The new mode spreads out of the button as an uneven blob.
  const toggle = e => {
    const next = !dark;
    if (!document.startViewTransition || reducedMotion()) return apply(next);
    const box = e.currentTarget.getBoundingClientRect();
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    const size = Math.hypot(window.innerWidth, window.innerHeight) * 1.25;
    const blob = scale => {
      const pts = [];
      for (let i = 0; i < 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        const r = size * scale * (1 + 0.09 * Math.sin(a * 3) + 0.05 * Math.cos(a * 7));
        pts.push(`${cx + Math.cos(a) * r}px ${cy + Math.sin(a) * r}px`);
      }
      return `polygon(${pts.join(",")})`;
    };
    document
      .startViewTransition(() => apply(next))
      .ready.then(() =>
        document.documentElement.animate(
          {clipPath: [blob(0), blob(1)]},
          {duration: 850, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)"}
        )
      )
      .catch(() => {});
  };
  return (
    <button className="mode" type="button" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {dark ? (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" fill="currentColor" />
        ) : (
          <g>
            <circle cx="12" cy="12" r="4.6" fill="currentColor" />
            <path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M5 5l1.6 1.6M17.4 17.4 19 19M5 19l1.6-1.6M17.4 6.6 19 5" />
          </g>
        )}
      </svg>
    </button>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState("paper");
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const button = useRef(null);
  const menu = useRef(null);

  useEffect(() => {
    let last = window.scrollY;
    let queued = false;
    const read = () => {
      queued = false;
      const y = window.scrollY;
      setSolid(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > window.innerHeight * 0.6);
        last = y;
      }
      // colour follows whichever section is under the bar
      let current = "paper";
      document.querySelectorAll("[data-tone]").forEach(s => {
        const r = s.getBoundingClientRect();
        if (r.top <= 36 && r.bottom > 36) current = s.dataset.tone;
      });
      setTone(current);
    };
    const queue = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(read);
      }
    };
    window.addEventListener("scroll", queue, {passive: true});
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    menu.current.querySelector("a").focus();
    document.body.style.overflow = "hidden";
    const onKey = e => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const cls = ["nav", `nav--${open ? "ink" : tone}`, solid && !open && "is-solid", hidden && !open && "is-hidden"];
  return (
    <>
      <nav className={cls.filter(Boolean).join(" ")} aria-label="Primary">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <i className="brand__dot" />
          {profile.name}
        </a>
        <ul className="nav__links mono">
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
        </ul>
        <div className="nav__end">
          <ModeSwitch />
          <PillLink tone="nav" icon="down" href={profile.resume} download>
            Resume
          </PillLink>
          <button
            ref={button}
            className="nav__menu mono"
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      <div className={`menu${open ? " is-open" : ""}`} id="menu" ref={menu}>
        <ol>
          {LINKS.map(([id, label], i) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)}>
                {label} <span className="mono">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className="menu__foot mono">
          <a href={profile.resume} download>
            Resume ↓
          </a>
          <a href={profile.whatsapp} {...external}>
            WhatsApp ↗
          </a>
          <Clock />
        </div>
      </div>
    </>
  );
}
