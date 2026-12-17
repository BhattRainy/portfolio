"use client";

import { FormEvent, useRef, useState } from "react";
import { Mark } from "./Fragments";
import { Check, checkUserLine, runCase, runPageChecks, suites } from "@/lib/bot";

type Tab = "salesbot" | "voicebot" | "page";

const tabs: { id: Tab; label: string; file: string }[] = [
  { id: "salesbot", label: "SalesBot", file: "salesbot.conversation.spec" },
  { id: "voicebot", label: "VoiceBot", file: "voicebot.callflow.spec" },
  { id: "page", label: "This page", file: "portfolio.page.spec" },
];

const pageTitles = [
  "page has exactly one h1",
  "every section has a heading",
  "every image has alt text",
  "every in-page link has a target",
  "contact email is well formed",
  "CV download returns a PDF",
  "first paint under 2.5 seconds",
  "controls are reachable by keyboard",
];

function pending(tab: Tab) {
  return tab === "page" ? pageTitles : suites[tab].map((c) => c.title);
}

export default function Runner() {
  const [tab, setTab] = useState<Tab>("salesbot");
  const [results, setResults] = useState<Check[] | null>(null);
  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(false);
  const [extra, setExtra] = useState<Check[]>([]);
  const [line, setLine] = useState("");
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const choose = (t: Tab) => {
    clear();
    setTab(t);
    setResults(null);
    setShown(0);
    setRunning(false);
    setExtra([]);
  };

  const run = async () => {
    clear();
    setRunning(true);
    setShown(0);
    setExtra([]);
    const res = tab === "page" ? await runPageChecks() : suites[tab].map(runCase);
    setResults(res);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(res.length);
      setRunning(false);
      return;
    }
    res.forEach((_, n) => {
      timers.current.push(window.setTimeout(() => setShown(n + 1), 260 * (n + 1)));
    });
    timers.current.push(window.setTimeout(() => setRunning(false), 260 * (res.length + 1)));
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    const c = checkUserLine(line.trim());
    setExtra((x) => [c, ...x].slice(0, 3));
    setLine("");
  };

  const visible = results ? results.slice(0, shown) : [];
  const done = results && shown >= results.length;
  const passed = results ? results.filter((r) => r.pass).length : 0;
  const total = results ? results.reduce((s, r) => s + r.ms, 0) : 0;
  const file = tabs.find((t) => t.id === tab)!.file;

  return (
    <section className="showcase" id="bot" aria-labelledby="bot-title">
      <div className="showcase-plate" data-reveal>
        <div data-ui className="ui ui-dark runner" aria-live="polite">
          <div className="ui-bar">
            <b>{file}</b>
            <span>{running ? "running…" : done ? "finished" : "ready"}</span>
          </div>
          <div className="runner-list">
            {extra.map((c, n) => (
              <div className="runner-row is-user" key={`u${n}${c.prompt}`}>
                <p className="runner-title">
                  <Mark pass={c.pass} /> {c.title}
                </p>
                <p className="runner-io"><span>you</span> {c.prompt}</p>
                <p className="runner-io"><span>bot</span> {c.reply}</p>
                <p className="runner-detail">{c.detail}</p>
              </div>
            ))}
            {results
              ? visible.map((c) => (
                  <div className="runner-row is-in" key={c.title}>
                    <p className="runner-title">
                      <Mark pass={c.pass} /> {c.title}
                      <em>{c.ms} ms</em>
                    </p>
                    {c.prompt && <p className="runner-io"><span>in</span> {c.prompt}</p>}
                    {c.reply && <p className="runner-io"><span>bot</span> {c.reply}</p>}
                    <p className="runner-detail">{c.detail}</p>
                  </div>
                ))
              : pending(tab).map((t) => (
                  <div className="runner-row is-pending" key={t}>
                    <p className="runner-title"><span className="ui-dot" aria-hidden="true">○</span> {t}</p>
                  </div>
                ))}
          </div>
          <div className="runner-foot">
            {done ? (
              <p className="ui-sum">
                <span className={passed === results!.length ? "ok" : "bad"}>{passed} passing</span>
                <span>{results!.length - passed} failing</span>
                <span>{total.toFixed(1)} ms</span>
              </p>
            ) : (
              <p className="ui-sum"><span>{pending(tab).length} checks</span><span>{running ? "running" : "not run yet"}</span></p>
            )}
            {tab !== "page" && (
              <form className="runner-form" onSubmit={send}>
                <label htmlFor="edge" className="sr">Send the bot your own edge case</label>
                <input
                  id="edge"
                  value={line}
                  onChange={(e) => setLine(e.target.value)}
                  placeholder="Type your own edge case…"
                  autoComplete="off"
                  maxLength={600}
                />
                <button type="submit">Send</button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="showcase-text">
        <div className="tabs" role="tablist" aria-label="Test suite" data-reveal>
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className={tab === t.id ? "tab is-on" : "tab"}
              onClick={() => choose(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="showcase-copy">
          <h2 id="bot-title" className="h-section" data-reveal>Try to break the bot</h2>
          <p data-reveal>
            A small stand-in bot runs in your browser, with the checks I run on conversational products:
            intent, context, phone capture, out-of-scope input, handoff. Run a suite, then send it your
            own strange line. The last tab tests this page itself.
          </p>
        </div>
        <div className="cells" data-reveal>
          <button className="cell cell-ink" onClick={run} disabled={running}>
            {running ? "Running…" : done ? "Run it again" : "Run the suite"}
          </button>
          <a className="cell cell-tone" href="#work">See the products</a>
        </div>
      </div>
    </section>
  );
}
