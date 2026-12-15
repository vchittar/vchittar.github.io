// All site content lives here — edit this file to update the page.

export const profile = {
  name: "Vishnu Chittari",
  tagline: "Software engineer",
  intro:
    "I build full-stack web apps, distributed backends, and data-driven systems — and I like automating the tedious parts of everyday life.",
  about: [
    "I've been writing software for over a decade, from systems programming in C through MEAN-stack and Vue apps into today's TypeScript, Java, and Python work.",
    "Lately I've been focused on three things: practical tools that solve my own problems (like tracking a train commute), service-oriented backends with Spring Cloud, and quantitative trading research — backtesting, signal engines, and automated execution.",
    "I run a homelab, and a lot of my side projects end up as self-hosted services in Docker.",
  ],
  links: {
    github: "https://github.com/vchittar",
    linkedin: "https://www.linkedin.com/in/vishnuchittari",
  },
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "Python", "Java", "JavaScript", "C", "SQL"] },
  { group: "Frontend", items: ["React", "Next.js", "Vue", "Tailwind CSS"] },
  {
    group: "Backend",
    items: ["Node.js", "Spring Boot", "Spring Cloud", "PostgreSQL", "REST APIs", "WebSockets"],
  },
  {
    group: "Infra & tooling",
    items: ["Docker", "GitHub Actions", "Linux / homelab", "LangGraph", "Claude Code"],
  },
];

export type Project = {
  name: string;
  summary: string;
  details: string[];
  stack: string[];
  /** Public repo URL. Omit for private repos. */
  href?: string;
  private?: boolean;
  /** Path to a long-form write-up on this site. */
  post?: string;
};

export const featured: Project[] = [
  {
    name: "reconcile-comics",
    summary:
      "An AI-assisted automation layer for my self-hosted comics library. Claude Code and I built it together; I set the rules and approve every deletion.",
    details: [
      "Reclaimed 55 GB (524 duplicate files) by finding issues already reprinted in owned omnibus editions",
      "Every removal is checked story by story against GCD, ComicVine and Metron, then guarded with snapshot and rollback",
      "Eight scheduled read-only jobs on a self-hosted runner, plus a daily dashboard of decisions waiting on me",
      "538 tests across 52 suites, written as every incident turned into a rule",
    ],
    stack: ["Python", "Claude Code", "GitHub Actions", "Komga"],
    private: true,
    post: "/projects/reconcile-comics/",
  },
  {
    name: "RailCommute",
    summary:
      "An Amtrak commute tracker. Forward your confirmation emails once and everything else is automatic.",
    details: [
      "Parses forwarded booking emails into trips and passes",
      "Publishes an .ics feed that syncs to Apple and Google Calendar",
      "Tracks spend and alerts you when a fare you already paid for drops",
      "Multi-date fare search and a split-ticket finder to see the whole fare curve",
    ],
    stack: ["TypeScript", "Next.js", "PostgreSQL"],
    private: true,
  },
  {
    name: "The Usual",
    summary:
      "Backend for a social platform for discovering restaurant secret menus, built as Spring Cloud microservices.",
    details: [
      "Eureka service discovery, Git-backed config server, and an API gateway with circuit breaking",
      "Backend-for-frontend service that aggregates data for the UI",
      "Maps service integrating Mapbox for location and route endpoints",
      "Separate TypeScript UI, config, and API-dataset repos",
    ],
    stack: ["Java", "Spring Cloud", "Docker", "TypeScript"],
    private: true,
  },
  {
    name: "RobinhoodStrats",
    summary:
      "An automated equities trading system that combines a six-layer strategy engine with sentiment analysis and AI-assisted decisions.",
    details: [
      "Signals computed every 30 minutes in GitHub Actions (VWAP/RSI overlays, VADER sentiment)",
      "Three-agent LangGraph system: technical + sentiment agents feed a decision agent",
      "Nightly AutoHypothesis backtests tune strategy parameters",
      "Golden-cross and volume-trend strategies with stop-loss management",
    ],
    stack: ["Python", "LangGraph", "GitHub Actions", "Docker"],
    private: true,
  },
  {
    name: "PolyBTCMarkets",
    summary:
      "A pure-math scalper for Polymarket's 5-minute BTC up/down binary markets.",
    details: [
      "Pivot-break trend-shift detection across 1m / 5m / 1h BTC bars",
      "Confidence buckets calibrated from a backtest of historically resolved markets",
      "Ride-to-resolution exits that respect the path-dependence of binary contracts",
      "Live Coinbase and Polymarket WebSocket feeds with a monitoring dashboard",
    ],
    stack: ["Python", "WebSockets", "Docker"],
    private: true,
  },
];
