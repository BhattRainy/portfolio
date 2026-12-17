"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/content";
import Fragment from "./Fragments";

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const span = r.height - window.innerHeight;
        if (span <= 0) return;
        const p = Math.min(0.999, Math.max(0, -r.top / span));
        setActive(Math.floor(p * projects.length));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const jump = (n: number) => {
    const el = ref.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + (span * (n + 0.5)) / projects.length;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const p = projects[active];

  return (
    <section className="work" id="work" aria-labelledby="work-title" style={{ ["--n" as string]: projects.length }}>
      <div className="work-head">
        <h2 id="work-title" className="h-display" data-reveal>What I&apos;ve tested</h2>
        <p data-reveal>
          Five products across food delivery, customer support, pharma and AI. For each one, what it is
          and what I was responsible for checking.
        </p>
      </div>

      <div className="work-track" ref={ref}>
        <div className="work-stage">
          <div className="work-left">
            <div className="work-card" key={p.id}>
              <p className="work-kind">{p.kind}</p>
              <h3 className="work-h">{p.name}</h3>
              <p>{p.summary}</p>
              <p><b>What I tested:</b> {p.tested}</p>
            </div>
            <ul className="work-index" aria-label="Projects">
              {projects.map((x, n) => (
                <li key={x.id}>
                  <button
                    className={n === active ? "work-row is-on" : "work-row"}
                    aria-current={n === active ? "true" : undefined}
                    onClick={() => jump(n)}
                  >
                    <span className="work-name">{x.name}</span>
                    <span className="work-tags">{x.tags}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="work-right">
            {projects.map((x, n) => (
              <figure
                key={x.id}
                className={`work-pic${n <= active ? " is-open" : ""}${x.picture.type === "ui" ? " is-ui" : ""}`}
                aria-hidden={n !== active}
              >
                {x.picture.type === "photo" ? (
                  <>
                    <img
                      className="photo"
                      src={x.picture.src}
                      width={x.picture.w}
                      height={x.picture.h}
                      alt={x.picture.alt}
                      loading="lazy"
                    />
                    <figcaption className="pic-bar">{x.picture.caption}</figcaption>
                  </>
                ) : (
                  <div className="work-ui">
                    <Fragment kind={x.picture.ui} label={`${x.name} interface, sample screen`} />
                  </div>
                )}
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Phone layout: every project stacked */}
      <div className="work-stack">
        {projects.map((x) => (
          <article key={x.id} className="work-item" data-reveal>
            <div className="work-item-pic">
              {x.picture.type === "photo" ? (
                <img className="photo" src={x.picture.src} width={x.picture.w} height={x.picture.h} alt={x.picture.alt} loading="lazy" />
              ) : (
                <Fragment kind={x.picture.ui} label={`${x.name} interface, sample screen`} />
              )}
            </div>
            <p className="work-kind">{x.kind}</p>
            <h3 className="work-h">{x.name}</h3>
            <p>{x.summary}</p>
            <p><b>What I tested:</b> {x.tested}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
