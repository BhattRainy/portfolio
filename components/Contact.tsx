"use client";

import { FormEvent, useState } from "react";
import { person } from "@/lib/content";

export default function Contact() {
  const [msg, setMsg] = useState("");

  const send = (e: FormEvent) => {
    e.preventDefault();
    const body = msg.trim() || "Hello Rainy,";
    const href = `mailto:${person.email}?subject=${encodeURIComponent("From your portfolio")}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-col">
        <h2 id="contact-title" className="contact-prompt" data-reveal>
          <span>Hiring a tester?</span> Write me one line.
        </h2>
        <form className="contact-form" onSubmit={send} data-reveal action={`mailto:${person.email}`}>
          <label htmlFor="msg" className="sr">Your message to Rainy</label>
          <input
            id="msg"
            name="body"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="We're hiring an SDET for…"
            autoComplete="off"
            aria-describedby="msg-note"
          />
          <button type="submit" aria-label="Send the message by email">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </form>
        <p className="contact-note" id="msg-note">Sending opens your email app with this message to Rainy.</p>
        <dl className="contact-rows" data-reveal>
          <div><dt>Email</dt><dd><a href={`mailto:${person.email}`}>{person.email}</a></dd></div>
          <div><dt>Phone</dt><dd><a href={person.phoneHref}>{person.phone}</a></dd></div>
          <div><dt>City</dt><dd>{person.city}</dd></div>
          <div><dt>LinkedIn</dt><dd><a href={person.linkedin} target="_blank" rel="noreferrer">rainy-bhatt</a></dd></div>
        </dl>
      </div>
      <figure className="contact-pic">
        <img
          className="photo"
          src="/media/clock-tower-ahmedabad.jpg"
          width={1920}
          height={2879}
          alt="The 1942 clock tower in Ahmedabad's old city"
          loading="lazy"
        />
      </figure>
    </section>
  );
}
