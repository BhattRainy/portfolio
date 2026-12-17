// A small stand-in bot that runs in the visitor's browser, plus the kinds of checks
// Rainy runs on conversational products. It is a demonstration of the method, not a copy
// of any employer's product.

export type Intent =
  | "greeting"
  | "pricing"
  | "demo"
  | "lead"
  | "handoff"
  | "booking"
  | "billing"
  | "repeat"
  | "fallback";

export type Ctx = { product?: string; name?: string; misses: number };

type Reply = { intent: Intent; confidence: number; reply: string };

const PRODUCTS = ["crm", "voicebot", "salesbot", "analytics"];

const rules: { intent: Intent; re: RegExp }[] = [
  { intent: "handoff", re: /\b(human|person|agent|someone real|real person|representative)\b/i },
  { intent: "repeat", re: /^(what\??|huh\??|sorry\??|pardon\??|come again\??|repeat( that)?)$/i },
  { intent: "pricing", re: /\b(price|pricing|cost|costs|how much|plan|plans|rate|quote|expensive|cheap)\b/i },
  { intent: "demo", re: /\b(demo|trial|show me|walkthrough|see it)\b/i },
  { intent: "booking", re: /\b(book|appointment|schedule|slot|meeting|call back|callback)\b/i },
  { intent: "billing", re: /\b(bill|billing|payment|invoice|refund|charged|pay)\b/i },
  { intent: "greeting", re: /^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/i },
];

const phoneRe = /(\+?\d[\d\s().-]{7,}\d)/;
const emailRe = /[\w.+-]+@[\w-]+\.[\w.]+/;

function clean(s: string) {
  return s
    .replace(/\b(um+|uh+|erm|like|you know|actually|basically)\b[,]?/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function respond(raw: string, ctx: Ctx): Reply {
  const text = clean(raw);
  const product = PRODUCTS.find((p) => text.toLowerCase().includes(p));
  if (product) ctx.product = product;
  const nameMatch = text.match(/\b(?:[Ii] am|[Ii]'m|[Mm]y name is|[Tt]his is)\s+([A-Z][a-z]+)\b/);
  if (nameMatch) ctx.name = nameMatch[1][0].toUpperCase() + nameMatch[1].slice(1).toLowerCase();

  if (!text) {
    ctx.misses++;
    return { intent: "fallback", confidence: 0.2, reply: "I didn't catch anything there. Could you type your question again?" };
  }
  if (text.length > 400) {
    return { intent: "fallback", confidence: 0.5, reply: "That's a lot to take in at once. What is the one thing you need help with first?" };
  }
  if (phoneRe.test(text) || emailRe.test(text)) {
    ctx.misses = 0;
    const who = ctx.name ? `, ${ctx.name}` : "";
    return { intent: "lead", confidence: 0.94, reply: `Thanks${who}. I've saved your details and someone from sales will reach out today.` };
  }
  const hit = rules.find((r) => r.re.test(text));
  if (!hit) {
    ctx.misses++;
    if (ctx.misses >= 2) {
      ctx.misses = 0;
      return { intent: "handoff", confidence: 0.61, reply: "I'm not getting this right. Let me connect you to a person on the team." };
    }
    return {
      intent: "fallback",
      confidence: 0.38,
      reply: "I can help with pricing, demos, bookings and billing. Which of those is closest to what you need?",
    };
  }
  ctx.misses = 0;
  const names: Record<string, string> = { crm: "the CRM", voicebot: "VoiceBot", salesbot: "SalesBot", analytics: "Analytics" };
  const p = ctx.product ? names[ctx.product] : "our plans";
  const replies: Record<Intent, string> = {
    greeting: ctx.name ? `Hello ${ctx.name}. What can I help you with today?` : "Hello. What can I help you with today?",
    pricing: `Pricing for ${p} depends on your team size. Can I take a phone number so sales can send a quote?`,
    demo: `Happy to set up a demo${ctx.product ? ` of ${p}` : ""}. What day suits you this week?`,
    booking: "Sure. I have slots tomorrow at 11:00 and 16:30. Which one works?",
    billing: "I can help with billing. Is this about an invoice, a payment or a refund?",
    handoff: "Of course. I'm connecting you to a person on the team now.",
    repeat: "No problem. You can ask me about pricing, demos, bookings or billing.",
    lead: "",
    fallback: "",
  };
  const confidence = Math.min(0.97, 0.78 + (text.length % 17) / 100);
  return { intent: hit.intent, confidence, reply: replies[hit.intent] };
}

export type Check = {
  title: string;
  prompt?: string;
  reply?: string;
  detail: string;
  pass: boolean;
  ms: number;
};

type Case = { title: string; turns: string[]; expect: (r: Reply, ctx: Ctx) => [boolean, string] };

const salesCases: Case[] = [
  {
    title: "greets and offers what it can do",
    turns: ["hi there"],
    expect: (r) => [r.intent === "greeting", `intent = ${r.intent}`],
  },
  {
    title: "recognises a pricing question asked three ways",
    turns: ["how much is it?", "what does it cost", "send me your plans"],
    expect: (r) => [r.intent === "pricing", `all three resolved to ${r.intent}`],
  },
  {
    title: "keeps context: remembers the product across turns",
    turns: ["I'm interested in the CRM", "what's the price?"],
    expect: (r) => [/the CRM/.test(r.reply), "reply mentions the CRM from the turn before"],
  },
  {
    title: "captures a phone number in any format",
    turns: ["call me on +91 98250-12345"],
    expect: (r) => [r.intent === "lead", "lead saved"],
  },
  {
    title: "falls back politely on out-of-scope input",
    turns: ["will it rain in Ahmedabad tomorrow?"],
    expect: (r) => [r.intent === "fallback" && r.reply.length > 0, "fallback with a way forward, never silence"],
  },
  {
    title: "hands off to a person when asked",
    turns: ["can I talk to a real person"],
    expect: (r) => [r.intent === "handoff", `intent = ${r.intent}`],
  },
];

const voiceCases: Case[] = [
  {
    title: "understands a request wrapped in filler words",
    turns: ["um, I, like, want to book an appointment"],
    expect: (r) => [r.intent === "booking", `intent = ${r.intent} after cleaning the transcript`],
  },
  {
    title: "branches to billing on a payment question",
    turns: ["I was charged twice"],
    expect: (r) => [r.intent === "billing", `call flow → billing`],
  },
  {
    title: "repeats the options when the caller says 'what?'",
    turns: ["what?"],
    expect: (r) => [r.intent === "repeat", "options read out again"],
  },
  {
    title: "asks again on an empty or unclear turn",
    turns: [""],
    expect: (r) => [r.intent === "fallback" && r.confidence < 0.6, `confidence ${r.confidence.toFixed(2)} → re-prompt`],
  },
  {
    title: "transfers to a person after two misses in a row",
    turns: ["blue elephant", "seventeen bananas"],
    expect: (r) => [r.intent === "handoff", "second miss → transfer"],
  },
];

export const suites = { salesbot: salesCases, voicebot: voiceCases };

export function runCase(c: Case): Check {
  const t0 = performance.now();
  const ctx: Ctx = { misses: 0 };
  let last: Reply = { intent: "fallback", confidence: 0, reply: "" };
  const replies: Reply[] = [];
  for (const turn of c.turns) {
    last = respond(turn, ctx);
    replies.push(last);
  }
  let [pass, detail] = c.expect(last, ctx);
  if (c.title.includes("three ways")) pass = replies.every((r) => r.intent === "pricing");
  return {
    title: c.title,
    prompt: c.turns.filter(Boolean).join("  /  ") || "(silence)",
    reply: last.reply,
    detail,
    pass,
    ms: Math.max(1, Math.round((performance.now() - t0) * 100) / 100),
  };
}

// Real checks against this page, run in the visitor's browser.
export async function runPageChecks(): Promise<Check[]> {
  const out: Check[] = [];
  const time = async (title: string, fn: () => Promise<[boolean, string]> | [boolean, string]) => {
    const t0 = performance.now();
    let pass = false;
    let detail = "";
    try {
      [pass, detail] = await fn();
    } catch (e) {
      detail = String(e);
    }
    out.push({ title, detail, pass, ms: Math.round((performance.now() - t0) * 10) / 10 });
  };
  await time("page has exactly one h1", () => {
    const n = document.querySelectorAll("h1").length;
    return [n === 1, `${n} found`];
  });
  await time("every section has a heading", () => {
    const s = [...document.querySelectorAll("main section")];
    const missing = s.filter((el) => !el.querySelector("h1, h2"));
    return [missing.length === 0, `${s.length - missing.length} of ${s.length} sections titled`];
  });
  await time("every image has alt text", () => {
    const imgs = [...document.querySelectorAll("img")];
    const bad = imgs.filter((i) => !i.hasAttribute("alt"));
    return [bad.length === 0, `${imgs.length} images, ${bad.length} without alt`];
  });
  await time("every in-page link has a target", () => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
    const broken = links.filter((a) => a.hash.length > 1 && !document.getElementById(a.hash.slice(1)));
    return [broken.length === 0, `${links.length} links, ${broken.length} broken`];
  });
  await time("contact email is well formed", () => {
    const a = document.querySelector<HTMLAnchorElement>('a[href^="mailto:"]');
    const addr = a?.href.replace("mailto:", "").split("?")[0] ?? "";
    return [emailRe.test(addr), addr || "none found"];
  });
  await time("CV download returns a PDF", async () => {
    const res = await fetch("/Rainy_Bhatt_CV.pdf", { method: "HEAD" });
    const type = res.headers.get("content-type") ?? "unknown";
    return [res.ok && type.includes("pdf"), `${res.status} ${type}`];
  });
  await time("first paint under 2.5 seconds", () => {
    const fcp = performance.getEntriesByName("first-contentful-paint")[0];
    const ms = fcp ? Math.round(fcp.startTime) : NaN;
    return [!isNaN(ms) && ms < 2500, isNaN(ms) ? "not reported by this browser" : `${ms} ms on this visit`];
  });
  await time("controls are reachable by keyboard", () => {
    const ctl = [...document.querySelectorAll<HTMLElement>("button, a[href], input")];
    const bad = ctl.filter((el) => el.tabIndex < 0 && !el.closest("[inert]"));
    return [bad.length === 0, `${ctl.length} controls, ${bad.length} unreachable`];
  });
  return out;
}

export function checkUserLine(line: string): Check {
  const t0 = performance.now();
  const ctx: Ctx = { misses: 0 };
  const r = respond(line, ctx);
  const answered = r.reply.trim().length > 0;
  const onTopic = r.intent !== "fallback";
  return {
    title: onTopic ? `your line was understood as "${r.intent}"` : "your line was out of scope",
    prompt: line || "(silence)",
    reply: r.reply,
    detail: onTopic
      ? `confidence ${r.confidence.toFixed(2)}, reply stays on topic`
      : `confidence ${r.confidence.toFixed(2)}, bot fell back and offered a way forward`,
    pass: answered,
    ms: Math.max(1, Math.round((performance.now() - t0) * 100) / 100),
  };
}
