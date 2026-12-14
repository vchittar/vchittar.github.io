// All site content lives here — edit this file to update the page.

export const profile = {
  name: "Vishnu Chittari",
  tagline: "Software engineer",
  intro:
    "I build full-stack web apps, distributed backends, and data-driven systems — and I like automating the tedious parts of everyday life.",
  about: [
    "I've been writing software for over a decade, starting with systems programming in C and algorithms coursework, and moving through MEAN-stack and Vue apps into today's TypeScript, Java, and Python work.",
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
};

export const featured: Project[] = [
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
  {
    name: "reconcile-comics",
    summary:
      "Library automation for a self-hosted Komga comics server that reclaims disk space safely.",
    details: [
      "Finds single issues and trade paperbacks fully superseded by an owned omnibus edition",
      "Guarded, dry-run-by-default apply step that repoints read lists before deleting",
      "Generates a weekly dashboard of pending decisions, progress, and health checks",
    ],
    stack: ["Python", "Komga", "Claude Code"],
    private: true,
  },
];

export const earlier: Project[] = [
  {
    name: "gesturelink",
    summary: "Website for a team gesture-recognition project.",
    details: [],
    stack: ["Python"],
    href: "https://github.com/vchittar/gesturelink",
  },
  {
    name: "MallocLab",
    summary: "A custom malloc implementation in C with 16-byte alignment.",
    details: [],
    stack: ["C"],
    href: "https://github.com/vchittar/MallocLab",
  },
  {
    name: "BufferBomb",
    summary: "Buffer-overflow exploitation lab from a systems course.",
    details: [],
    stack: ["C"],
    href: "https://github.com/vchittar/BufferBomb-Lab-CSC-252",
  },
  {
    name: "CSC 252 / 254",
    summary: "Computer organization and programming-language-design coursework.",
    details: [],
    stack: ["C"],
    href: "https://github.com/vchittar/CSC-254",
  },
  {
    name: "N-Queens",
    summary: "N-Queens solvers in Java and Scheme (Racket).",
    details: [],
    stack: ["Java", "Racket"],
    href: "https://github.com/vchittar/nQueens",
  },
  {
    name: "K-Means & Clustering",
    summary: "K-means and hierarchical clustering implementations for an AI course.",
    details: [],
    stack: ["Java"],
    href: "https://github.com/vchittar/K-Means",
  },
  {
    name: "Sandbox",
    summary: "A MEAN-stack (MongoDB, Express, Angular, Node) app.",
    details: [],
    stack: ["JavaScript"],
    href: "https://github.com/vchittar/Sandbox",
  },
];
