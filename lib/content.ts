export const person = {
  name: "Rainy Bhatt",
  role: "SDET, AI automation engineer, AI/LLM testing",
  city: "Ahmedabad, Gujarat",
  email: "bhattrainy2003@gmail.com",
  phone: "+91 77150 25284",
  phoneHref: "tel:+917715025284",
  linkedin: "https://www.linkedin.com/in/rainy-bhatt-b5319a2a4",
  cv: "/Rainy_Bhatt_CV.pdf",
};

export const heroPhotos = [
  {
    src: "/media/pol-houses-of-ahmedabad-2.jpg",
    w: 1920,
    h: 2560,
    alt: "A carved wooden pol house in Ahmedabad's old city, a scooter parked at its door",
    caption: "Pol house, old city",
  },
  {
    src: "/media/clock-tower-ahmedabad.jpg",
    w: 1920,
    h: 2879,
    alt: "The 1942 clock tower in Ahmedabad's old city against a clear sky",
    caption: "Clock tower, 1942",
  },
  {
    src: "/media/desai-ni-pol-ahmedabad-37.jpg",
    w: 1920,
    h: 2560,
    alt: "A school gate in Desai ni Pol, Ahmedabad, with iron grilles over green and orange walls",
    caption: "Desai ni Pol",
  },
];

export type Project = {
  id: string;
  name: string;
  kind: string;
  tags: string;
  summary: string;
  tested: string;
  picture:
    | { type: "photo"; src: string; w: number; h: number; alt: string; caption: string }
    | { type: "ui"; ui: "rx" | "salesbot" };
};

export const projects: Project[] = [
  {
    id: "streefi",
    name: "Streefi",
    kind: "Food delivery for roadside vendors",
    tags: "Two apps, admin, payments",
    summary:
      "A delivery platform built for roadside food vendors: a Vendor app, a Customer app and an Admin Panel that runs onboarding, payments, order tracking and day-to-day operations.",
    tested:
      "Vendor onboarding, order placement and tracking, payments, and the admin workflows that sit behind both apps.",
    picture: {
      type: "photo",
      src: "/media/sangameshwar-reddy-preparing-pani-puri-at-shiva.jpg",
      w: 1920,
      h: 1440,
      alt: "A street food vendor preparing pani puri at his roadside stall",
      caption: "A roadside pani puri stall, the kind of vendor Streefi is built for",
    },
  },
  {
    id: "crm",
    name: "CRM System",
    kind: "Complaints and support, every channel",
    tags: "Tickets, email, calls, WhatsApp",
    summary:
      "A customer relationship platform that turns complaints and support requests from email, calls and WhatsApp into tickets a team can work through.",
    tested:
      "Ticket creation from each channel, tracking and status changes, and the service workflows that close a ticket.",
    picture: {
      type: "photo",
      src: "/media/call-center-8301477546.jpg",
      w: 1920,
      h: 1278,
      alt: "Rows of call centre cubicles with agents wearing headsets",
      caption: "A support floor: the desks a CRM routes its tickets to",
    },
  },
  {
    id: "rx",
    name: "Rx Intel",
    kind: "Pharma workflow for medical reps",
    tags: "Scheduling, reports, tracking",
    summary:
      "A pharmaceutical workflow system covering the whole day of a Medical Representative: scheduling visits, reporting, product information and performance monitoring.",
    tested:
      "Visit scheduling, daily reporting, product info tracking and the performance views managers rely on.",
    picture: { type: "ui", ui: "rx" },
  },
  {
    id: "salesbot",
    name: "SalesBot",
    kind: "AI-driven sales system",
    tags: "LLM replies, leads, follow-ups",
    summary:
      "A sales automation platform that uses AI for conversations, lead tracking and moving deals along. Integration, communication flow and reliability all had to hold.",
    tested:
      "AI replies for accuracy, relevance and context retention; lead capture; follow-up flows; and what the bot does with unexpected or out-of-scope input.",
    picture: { type: "ui", ui: "salesbot" },
  },
  {
    id: "voicebot",
    name: "VoiceBot",
    kind: "AI voice automation platform",
    tags: "Speech, intents, call flows",
    summary:
      "An AI-powered platform that handles automated voice calls and streamlines communication workflows end to end.",
    tested:
      "Speech recognition accuracy, intent detection, call-flow branching and fallback for unclear input, through functional, integration, API and end-to-end runs.",
    picture: {
      type: "photo",
      src: "/media/wac-telephone-switchboard-operators.jpg",
      w: 1920,
      h: 1476,
      alt: "Telephone switchboard operators in headsets connecting calls, 1940s",
      caption: "Switchboard operators in the 1940s: routing calls by hand, the job a voicebot now does",
    },
  },
];

export type Practice = {
  id: string;
  name: string;
  with: string;
  text: string;
  ui: "case" | "cypress" | "cypress-e2e" | "postman" | "jmeter" | "transcript" | "ticket" | "plan";
};

export const practices: Practice[] = [
  {
    id: "functional",
    name: "Functional testing",
    with: "Web and mobile",
    text: "Every screen against its requirement, by hand first, so I know the product before I automate it.",
    ui: "case",
  },
  {
    id: "regression",
    name: "Regression and sanity",
    with: "Cypress",
    text: "Automated regression suites in Cypress, so each release re-checks what already worked without a day of clicking.",
    ui: "cypress",
  },
  {
    id: "e2e",
    name: "Integration and end to end",
    with: "Cypress",
    text: "Whole journeys across apps, admin panels and services, the way a real customer or vendor moves through them.",
    ui: "cypress-e2e",
  },
  {
    id: "api",
    name: "API testing",
    with: "Postman",
    text: "Status codes, response bodies, data handling and the contract between front end and back end, checked in Postman.",
    ui: "postman",
  },
  {
    id: "load",
    name: "Load and performance",
    with: "JMeter",
    text: "Load tests in JMeter to see how a system behaves when many users arrive at once, before they do.",
    ui: "jmeter",
  },
  {
    id: "ai",
    name: "AI and LLM conversations",
    with: "SalesBot, VoiceBot",
    text: "Prompt and response validation, intent accuracy, context retention, and fallback for edge cases and out-of-scope input.",
    ui: "transcript",
  },
  {
    id: "bugs",
    name: "Bug reporting",
    with: "Jira, Mantis, Odoo",
    text: "Clear, reproducible defects with steps, expected and actual results, tracked with developers until they are closed.",
    ui: "ticket",
  },
  {
    id: "docs",
    name: "Test plans and reports",
    with: "Every project",
    text: "Test strategy, test case design and test reports, written so the whole team can see what was covered and what is left.",
    ui: "plan",
  },
];

export const jobs = [
  {
    company: "QuantumBot Private Limited",
    title: "QA automation engineer (SDET)",
    when: "May 2025 to present",
    points: [
      "Test AI/LLM chatbot and voicebot products, SalesBot and VoiceBot: conversation flows, intent recognition, response accuracy and fallback handling across varied input.",
      "Verify bot integrations end to end: API responses, data handling, and consistent replies across repeated and edge-case prompts.",
      "Design and run functional, regression, integration and end-to-end scenarios for web and mobile applications.",
      "Write test plans, test cases and test reports for every assigned project.",
      "API testing in Postman, load and performance testing in JMeter.",
      "Track defects in Jira, Mantis and Odoo, working with developers, designers and product teams until releases are stable.",
    ],
  },
  {
    company: "NicheTech Computer Solutions",
    title: "QA engineer",
    when: "January to May 2025",
    points: [
      "Wrote and ran test plans that made the team's testing more efficient.",
      "Automated critical test scenarios in Cypress, cutting down repeated manual checks.",
      "API testing in Postman for reliable backend integrations.",
      "Reported and tracked defects in Mantis for faster resolution.",
      "Regression, sanity, performance and functional testing for web and mobile apps.",
    ],
  },
];

export const toolkit = [
  {
    group: "Automation and API",
    items: [
      { name: "Cypress", note: "UI and end-to-end automation, automated regression", value: "Automation" },
      { name: "Postman", note: "Requests, assertions, backend integrations", value: "API" },
      { name: "JMeter", note: "Load and performance runs", value: "Load" },
    ],
  },
  {
    group: "Defects and documents",
    items: [
      { name: "Jira", note: "Defects and sprint work at QuantumBot", value: "Tracking" },
      { name: "Mantis", note: "Defect tracking in both roles", value: "Tracking" },
      { name: "Odoo", note: "Project and defect tracking", value: "Tracking" },
      { name: "MS Office, Google Docs, WPS", note: "Test plans, case design, reports", value: "Writing" },
    ],
  },
  {
    group: "AI and platforms",
    items: [
      { name: "Chatbots and voicebots", note: "Prompts, intents, context, fallbacks", value: "AI/LLM" },
      { name: "Web and mobile apps", note: "Vendor, customer and admin apps", value: "Platforms" },
      { name: "Windows and macOS", note: "Day-to-day test environments", value: "Systems" },
    ],
  },
];
