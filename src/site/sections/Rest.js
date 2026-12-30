import React, {useState} from "react";
import {about, kit, profile, statement, steps} from "../content";
import {Arrow, Clock, Roll, SectionHead, external} from "../ui";

export function Statement() {
  return (
    <section className="statement" data-tone="paper" aria-label="Introduction">
      <p className="mono">(00) — Field notes</p>
      <p className="statement__text" data-ink>
        {statement.text.split(" ").map((w, i) => (
          <React.Fragment key={i}>
            <span>{w}</span>{" "}
          </React.Fragment>
        ))}
        <span>
          <em>{statement.emphasis}</em>
        </span>
      </p>
    </section>
  );
}

const ROUTE = "M0 45C130-12 270 102 400 45S670-12 800 45 1070 102 1200 45";

export function Approach() {
  return (
    <section className="approach dark" id="approach" data-tone="ink" aria-labelledby="approach-h">
      <SectionHead id="approach-h" title="From idea to launch" note="(02) — Route" />
      <div className="route" aria-hidden="true">
        <svg viewBox="0 0 1200 90" preserveAspectRatio="none">
          <path d={ROUTE} />
        </svg>
        <svg className="route__live" viewBox="0 0 1200 90" preserveAspectRatio="none">
          <path d={ROUTE} />
        </svg>
        {steps.map((s, i) => (
          <i key={s.title} style={{left: `${(i * 100) / 3}%`}} />
        ))}
      </div>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title} data-reveal>
            <span className="mono">Waypoint 0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <div className="tags mono">
              {s.tags.map(t => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function LogRow({item}) {
  return (
    <li>
      <span className="mono log__time">{item.time}</span>
      <div>
        <h4>{item.role}</h4>
        <p>{item.text}</p>
      </div>
      <span className="mono log__org">{item.org}</span>
    </li>
  );
}

export function About() {
  return (
    <section className="about" id="about" data-tone="paper" aria-labelledby="about-h">
      <SectionHead id="about-h" title="Engineered end to end" note="(03) — About" />
      <div className="about__grid">
        <div className="about__copy">
          <p className="about__lead" data-reveal>
            {about.lead} <em>{about.emphasis}</em>
          </p>
          <dl className="facts" data-reveal>
            {about.facts.map(([k, v]) => (
              <div key={k}>
                <dt className="mono">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="about__text" data-reveal>
            {about.text}
          </p>
          <h3 className="mono log__title">Work log</h3>
          <ol className="log" data-reveal>
            {about.log.map(l => (
              <LogRow key={l.org} item={l} />
            ))}
          </ol>
          <h3 className="mono log__title">Education</h3>
          <ol className="log" data-reveal>
            <LogRow item={about.education} />
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Kit() {
  return (
    <section className="kit" data-tone="paper" aria-labelledby="kit-h">
      <SectionHead id="kit-h" title="Field kit" note="(04) — Legend" />
      <ul className="legend" data-reveal>
        {kit.map(([sym, name, use]) => (
          <li key={name} className="rolls">
            <i aria-hidden="true">{sym}</i>
            <span className="legend__name">
              <Roll>{name}</Roll>
            </span>
            <span className="legend__dots" />
            <span className="legend__use mono">{use}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CopyEmail() {
  const [label, setLabel] = useState("Copy email");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setLabel("Copied");
    } catch (e) {
      setLabel("Couldn't copy");
    }
    setTimeout(() => setLabel("Copy email"), 2200);
  };
  return (
    <button className="copy mono" type="button" onClick={copy}>
      <span role="status">{label}</span>
    </button>
  );
}

export function Contact() {
  const links = [
    ["WhatsApp", profile.whatsapp],
    ["LinkedIn", profile.linkedin],
    ["GitHub", profile.github],
    ["Resume", profile.resume]
  ];
  return (
    <section className="contact" id="contact" data-tone="signal" aria-labelledby="contact-h">
      <div className="head">
        <span className="mono">(05) — Say hello</span>
        <span className="mono">
          <Clock /> in {profile.city}
        </span>
      </div>
      <h2 className="contact__h" id="contact-h" data-wipe>
        Let's build your next product.
      </h2>
      <div className="mail">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <CopyEmail />
      </div>
      <ul className="socials">
        {links.map(([name, url]) => (
          <li key={name}>
            <a className="rolls" href={url} {...(name === "Resume" ? {download: true} : external)}>
              <Roll>{name}</Roll>
              <Arrow dir={name === "Resume" ? "down" : "ne"} />
            </a>
          </li>
        ))}
      </ul>
      <footer className="foot mono">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{profile.coords}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}
