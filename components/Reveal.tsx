"use client";

import { useEffect } from "react";

// Section entrances: each [data-reveal] rises once as it enters. Content stays visible
// without script, because the hidden state only applies under html.js.
export default function Reveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    els.forEach((el, n) => {
      if (!el.style.getPropertyValue("--d")) {
        const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal")) : [];
        el.style.setProperty("--d", `${Math.max(0, sibs.indexOf(el)) * 80}ms`);
      }
      io.observe(el);
    });
    requestAnimationFrame(() => document.documentElement.classList.add("ready"));
    return () => io.disconnect();
  }, []);
  return null;
}
