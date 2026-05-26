export interface Customer {
  n: string;
  u: string;
  m: string;
  c1: string;
  c2: string;
}

export interface Metric {
  v: string;
  l: string;
  a: boolean;
}

export interface Case {
  tab: string;
  kicker: string;
  pre: string;
  em: string;
  post: string;
  before: string;
  desc: string;
  metrics: Metric[];
}

export const CUST: Customer[] = [
  { n: "AkhandJyoti", u: "https://www.akhandjyoti.com/", m: "AJ", c1: "#f5a623", c2: "#e8730a" },
  { n: "Thomas Scott", u: "https://thomasscott.in/", m: "TS", c1: "#1a1a2e", c2: "#3a3a5e" },
  { n: "Equidria", u: "https://www.equidria.com/", m: "EQ", c1: "#0e7c66", c2: "#06b6d4" },
  { n: "PactLabs", u: "http://pactlabs.com/", m: "PL", c1: "#5b5cf6", c2: "#2021f3" },
  { n: "Siftsports", u: "https://www.siftsports.ai/", m: "SS", c1: "#0b8457", c2: "#22c55e" },
  { n: "Voter", u: "https://voterapp.io/", m: "V", c1: "#e23744", c2: "#b3001b" },
  { n: "ModuAi", u: "https://moduai.software/", m: "M", c1: "#6d28d9", c2: "#9d4edd" },
  { n: "Buzzlab", u: "https://www.buzzlab.in/", m: "B", c1: "#0ea5e9", c2: "#2563eb" },
  { n: "Team8", u: "https://team8solutions.com/", m: "T8", c1: "#111827", c2: "#374151" },
  { n: "Signzy", u: "https://www.signzy.com/", m: "S", c1: "#1d4ed8", c2: "#3b82f6" },
];

export const CASES: Case[] = [
  {
    tab: "Retail",
    kicker: "PUBLIC-LISTED APPAREL",
    pre: "From guesswork to ",
    em: "AI-led",
    post: " merchandising",
    before: "One weekly review. Inventory by intuition. Trends spotted too late.",
    desc: "Demand signals, SKU recommendations, and launch decisions on autopilot — thousands of calls a week, made for them.",
    metrics: [
      { v: "−54%", l: "dead stock", a: true },
      { v: "110→40", l: "trend-to-shelf, days", a: false },
      { v: "13.5k", l: "SKU calls / week", a: true },
    ],
  },
  {
    tab: "Energy",
    kicker: "EV CHARGING NETWORK",
    pre: "A charging network with ",
    em: "one brain",
    post: "",
    before: "Hundreds of sites, disconnected. Manual reconciliation. Revenue leaking, unseen.",
    desc: "Every site unified into one operating system — finance, ops, anomaly detection, and automated fixes in a single surface.",
    metrics: [
      { v: "2,000+", l: "sites unified", a: true },
      { v: "6,000+", l: "sessions monitored", a: true },
      { v: "−95%", l: "reconciliation effort", a: true },
    ],
  },
  {
    tab: "Public Sector",
    kicker: "WASTE MANAGEMENT",
    pre: "Field operations, ",
    em: "visible",
    post: " for the first time",
    before: "Vehicles untracked. Staff offline. Coverage gaps no one could see.",
    desc: "Vehicles, staff, wards, complaints, and billing on one live map — tribal knowledge turned into a real-time control room.",
    metrics: [
      { v: "200+", l: "wards live", a: true },
      { v: "1,310", l: "staff tracked", a: true },
      { v: "536k", l: "households covered", a: true },
    ],
  },
  {
    tab: "Fintech",
    kicker: "EMERGING-MARKET CREDIT",
    pre: "Zero to a ",
    em: "production-grade",
    post: " stack",
    before: "No infrastructure. Fragmented tooling. A slow path from idea to deployable.",
    desc: "Portfolio analytics, wallet, card, custody, and compliance — built from scratch into one platform a seed-stage team could deploy on.",
    metrics: [
      { v: "$80M+", l: "loans deployed", a: true },
      { v: "End-to-end", l: "front, mid, back office", a: false },
      { v: "Global", l: "built to expand", a: false },
    ],
  },
];
