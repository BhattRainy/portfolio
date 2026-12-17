"use client";

import { useEffect, useState } from "react";
import { heroPhotos, person } from "@/lib/content";
import Letter from "./Letter";

export default function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: number | undefined;
    const start = () => {
      stop();
      id = window.setInterval(() => setI((n) => (n + 1) % heroPhotos.length), 6400);
    };
    const stop = () => id && window.clearInterval(id);
    const vis = () => (document.hidden ? stop() : start());
    start();
    document.addEventListener("visibilitychange", vis);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  return (
    <div className="stage" id="top">
      <div className="stage-photo">
        <div className="stage-frame">
          {heroPhotos.map((p, n) => (
            <img
              key={p.src}
              src={p.src}
              width={p.w}
              height={p.h}
              alt={n === i ? p.alt : ""}
              aria-hidden={n !== i}
              className={`photo stage-img${n === i ? " is-on" : ""}`}
              fetchPriority={n === 0 ? "high" : "low"}
              loading={n === 0 ? "eager" : "lazy"}
            />
          ))}
          <div className="stage-bar">
            <span>Ahmedabad, Gujarat · <span className="stage-cap">{heroPhotos[i].caption}</span></span>
            <span>Looking for a QA or SDET role</span>
          </div>
        </div>
      </div>

      <div className="stage-sheet">
        <section className="hero" aria-labelledby="hero-title">
          <nav className="hero-nav" aria-label="Main">
            <a href="#work" className="link">Work</a>
            <a href="#top" className="wordmark" aria-label="Rainy Bhatt, back to top">Rainy Bhatt</a>
            <a href={person.cv} className="link" download>CV</a>
          </nav>
          <div className="hero-body">
            <h1 id="hero-title" className="hero-title" data-rise>
              Rainy Bhatt tests what AI says
            </h1>
            <p className="hero-lead" data-rise style={{ ["--d" as string]: "90ms" }}>
              SDET and AI automation engineer in Ahmedabad. I test chatbots, voicebots and the web and
              mobile apps around them, by hand and with Cypress, Postman and JMeter.
            </p>
            <div className="hero-actions" data-rise style={{ ["--d" as string]: "180ms" }}>
              <a className="btn" href={`mailto:${person.email}?subject=${encodeURIComponent("A QA role for you")}`}>
                Email Rainy
              </a>
              <a className="link" href="#bot">Try to break the bot</a>
            </div>
          </div>
        </section>
        <Letter />
      </div>
    </div>
  );
}
