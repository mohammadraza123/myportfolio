import React, {useEffect, useRef, useState} from "react";
import {archive, projects} from "../content";
import {canAnimate, finePointer, pad} from "../utils";
import {Arrow, SectionHead, external} from "../ui";

const total = pad(projects.length);

function Specs({items}) {
  return (
    <dl className="specs">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt className="mono">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Orbit({onFail}) {
  const stage = useRef(null);
  const canvas = useRef(null);
  const headline = useRef(null);
  const bar = useRef(null);
  const [front, setFront] = useState(-1);
  const [shown, setShown] = useState(0);
  const fail = useRef(onFail);

  useEffect(() => {
    let off;
    let dead = false;
    import("../gl/orbit")
      .then(m => {
        if (dead) return;
        off = m.default({
          stage: stage.current,
          canvas: canvas.current,
          headline: headline.current,
          bar: bar.current,
          projects,
          onFront: i => {
            setFront(i);
            if (i >= 0) setShown(i);
          }
        });
      })
      .catch(() => fail.current());
    return () => {
      dead = true;
      if (off) off();
    };
  }, []);

  const p = projects[shown];
  return (
    <div className="orbit" ref={stage}>
      <p className="orbit__headline" ref={headline} aria-hidden="true">
        Real problems.
        <br />
        <span>
          Shipped software<b>.</b>
        </span>
      </p>
      <canvas ref={canvas} aria-hidden="true" />
      <div className={`orbit__info${front < 0 ? " is-off" : ""}`} key={shown}>
        <div>
          <div className="orbit__meta mono">
            <b>
              Project {pad(shown + 1)} / {total}
            </b>
            <span>{p.type}</span>
            <span>{p.date}</span>
          </div>
          <h3 className="orbit__title">{p.title}</h3>
        </div>
        <div className="orbit__side">
          <p>{p.desc}</p>
          <Specs items={p.specs} />
          <a className="cta mono" href={p.url} {...external} tabIndex={front < 0 ? -1 : 0}>
            Visit live site <Arrow />
          </a>
        </div>
      </div>
      <div className="orbit__bar" aria-hidden="true">
        <span ref={bar} />
      </div>
    </div>
  );
}

function Project({p, i}) {
  return (
    <article className="proj">
      <figure className="proj__fig" data-scan>
        <div className="proj__frame">
          <img src={p.image} width="1600" height="1000" alt={p.alt} loading="lazy" decoding="async" />
        </div>
        <i className="proj__scan" aria-hidden="true" />
        <figcaption className="mono">
          Fig. {pad(i + 1)} — {p.title}
        </figcaption>
      </figure>
      <div className="proj__info">
        <div className="proj__meta mono">
          <b>
            Project {pad(i + 1)} / {total}
          </b>
          <span>{p.type}</span>
          <span>{p.date}</span>
        </div>
        <h3 className="proj__title">{p.title}</h3>
        <p>{p.desc}</p>
        <Specs items={p.specs} />
        <a className="cta mono" href={p.url} {...external}>
          Visit live site <Arrow />
        </a>
      </div>
    </article>
  );
}

function Archive() {
  const preview = useRef(null);
  const [active, setActive] = useState(-1);
  const move = e => {
    if (preview.current) preview.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  };
  return (
    <div className="archive" id="more-work" onPointerMove={move} onPointerLeave={() => setActive(-1)}>
      <div className="archive__head">
        <h3 data-wipe>More work</h3>
        <span className="mono">{pad(archive.length)} projects</span>
      </div>
      <ol>
        {archive.map((a, i) => {
          const Row = a.url ? "a" : "div";
          return (
            <li key={a.title} data-reveal onPointerEnter={() => setActive(a.image ? i : -1)}>
              <Row className="archive__row" {...(a.url ? {href: a.url, ...external} : {})}>
                <span className="mono">{pad(projects.length + i + 1)}</span>
                <span className="archive__title">
                  {a.title}
                  {a.url && <Arrow />}
                </span>
                <span className="archive__type">{a.type}</span>
                <span className="archive__stack mono">{a.stack}</span>
              </Row>
            </li>
          );
        })}
      </ol>
      {finePointer() && (
        <div className="archive__preview" ref={preview} aria-hidden="true">
          <div className={active >= 0 ? "is-on" : ""}>
            {archive.map((a, i) =>
              a.image ? <img key={a.title} src={a.image} alt="" loading="lazy" className={i === active ? "is-on" : ""} /> : null
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// The 3D ring needs room and WebGL; everything else gets the plain list.
const useRing = () => {
  const query = "(min-width: 1081px) and (min-height: 620px)";
  const [ring, setRing] = useState(() => canAnimate() && window.matchMedia(query).matches);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!canAnimate()) return undefined;
    const update = () => setRing(window.matchMedia(query).matches);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return [ring && !failed, () => setFailed(true)];
};

export default function Work({onLayout}) {
  const [ring, fail] = useRing();
  useEffect(() => onLayout(), [ring, onLayout]);
  return (
    <section className="work dark" id="work" data-tone="ink" aria-labelledby="work-h">
      <SectionHead id="work-h" title="Selected projects" note="(01) — 2024—26" />
      <p className="work__intro" data-reveal>
        Recent projects: education platforms, business websites and an HR app. More work is listed
        below them.
      </p>
      {ring ? (
        <div className="bleed">
          <Orbit onFail={fail} />
        </div>
      ) : (
        <div className="list">
          {projects.map((p, i) => (
            <Project key={p.title} p={p} i={i} />
          ))}
        </div>
      )}
      <Archive />
    </section>
  );
}
