"use client";

import { useEffect, useRef, useState } from "react";
import { practices } from "@/lib/content";
import Fragment from "./Fragments";

export default function Practice() {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const userPicked = useRef(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() - userPicked.current < 1200) return;
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(Number((hit.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  const pick = (n: number) => {
    userPicked.current = Date.now();
    setActive(n);
  };

  return (
    <section className="practice" id="practice" aria-labelledby="practice-title">
      <div className="practice-pic" aria-hidden="false">
        {practices.map((p, n) => (
          <div key={p.id} className={n === active ? "practice-frag is-on" : "practice-frag"} aria-hidden={n !== active}>
            <Fragment kind={p.ui} label={`${p.name}: sample ${p.with} screen`} />
          </div>
        ))}
      </div>
      <div className="practice-list">
        <h2 id="practice-title" className="h-section" data-reveal>How I test</h2>
        <ul>
          {practices.map((p, n) => (
            <li
              key={p.id}
              data-i={n}
              ref={(el) => {
                rows.current[n] = el;
              }}
              className={n === active ? "prow is-on" : "prow"}
              data-reveal
              style={{ ["--d" as string]: `${n * 60}ms` }}
            >
              <button
                className="prow-btn"
                aria-expanded={n === active}
                aria-controls={`pr-${p.id}`}
                onClick={() => pick(n)}
                onMouseEnter={() => pick(n)}
                onFocus={() => pick(n)}
              >
                <span className="prow-name">{p.name}</span>
                <span className="prow-with">{p.with}</span>
              </button>
              <div className="prow-text" id={`pr-${p.id}`}>
                <p>{p.text}</p>
                {n === active && (
                  <div className="prow-frag">
                    <Fragment kind={p.ui} label={`${p.name}: sample ${p.with} screen`} />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
