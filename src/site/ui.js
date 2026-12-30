import React, {useEffect, useState} from "react";
import {profile} from "./content";

export function Arrow({dir = "ne"}) {
  const d = {ne: "M6 18 18 6M8 6h10v10", down: "M12 4v16M5 13l7 7 7-7"}[dir];
  return (
    <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

// Label whose letters roll upwards when the closest .rolls parent is hovered.
export function Roll({children}) {
  return (
    <span className="roll">
      <span className="sr">{children}</span>
      {[...children].map((c, i) => (
        <span key={i} className="roll__c" aria-hidden="true" data-c={c} style={{"--i": i}}>
          {c}
        </span>
      ))}
    </span>
  );
}

// Pill button that fills from the point where the cursor enters.
export function PillLink({tone = "solid", icon, children, ...rest}) {
  const enter = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <a className={`pill pill--${tone} rolls mono`} onPointerEnter={enter} {...rest}>
      <Roll>{children}</Roll>
      {icon && <Arrow dir={icon} />}
    </a>
  );
}

export function SectionHead({id, title, note}) {
  return (
    <div className="head">
      <h2 className="h2" id={id} data-wipe>
        {title}
      </h2>
      <span className="mono">{note}</span>
    </div>
  );
}

const time = () =>
  `${new Intl.DateTimeFormat("en-GB", {
    timeZone: profile.timeZone,
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date())} ${profile.zoneLabel}`;

export function Clock() {
  const [now, setNow] = useState(time);
  useEffect(() => {
    const id = setInterval(() => setNow(time()), 10000);
    return () => clearInterval(id);
  }, []);
  return <span>{now}</span>;
}

export const external = {target: "_blank", rel: "noopener noreferrer"};
