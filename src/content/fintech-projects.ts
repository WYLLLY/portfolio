import type { Project } from "./projects";

const matchingEngine = "https://github.com/WYLLLY/matching-engine-java";
const tradingSimulator = "https://github.com/WYLLLY/trading-simulator-java";

export const fintechProjects: Project[] = [
  {
    slug: "matching-engine-java",
    title: "Matching Engine",
    summary: "A Java limit order book with price–time priority, PostgreSQL command replay and live execution events.",
    focus: "Java / Market microstructure",
    status: "completed",
    completionNote: "Completed educational exchange demo. The order book uses fictional instruments and integer ticks and lots.",
    repository: matchingEngine,
    repositoryVisibility: "public",
    overview: "The framework-free core matches limit orders and price-bounded market orders. A Spring Boot service sequences incoming commands, persists them to PostgreSQL, and serves committed book snapshots and WebSocket events.",
    challenge: "Concurrent order arrivals need a single, replayable sequence. A failed diagnostic write must leave traders able to read the committed book and cancel orders.",
    scope: [
      "Best price first, FIFO within each price level, and the resting order’s price for each execution.",
      "Partial fills, market residual cancellation, self-trade prevention and owner-scoped cancellation.",
      "Bounded command admission, exact-key retries and deterministic recovery by replaying the PostgreSQL journal.",
    ],
    validation: [
      "33 Java tests passed locally, including 500 jqwik trials and a 10,000-order concurrent FIFO sweep.",
      "Docker Compose replay restored the book before retry. A PostgreSQL diagnostic fault left the book readable and cancellation available.",
    ],
    verifiedSections: [
      { title: "Architecture", paragraphs: [
        "REST requests enter a bounded sequencer. A single worker appends each new command before applying it to the core. Result events feed the WebSocket stream.",
        "The command journal holds the authoritative history. Snapshot diagnostics use a separate PostgreSQL session, so a diagnostic socket timeout leaves the writer session intact.",
      ] },
      { title: "Failure Experiments", paragraphs: [
        "The fault tests deny diagnostic writes with a database constraint and trigger a diagnostic socket timeout. They verify that the engine can still return a committed snapshot and durably cancel a resting order.",
        "A separate regression verifies that an uncertain command append still requires restart and replay before processing resumes.",
      ] },
      { title: "Limitations", paragraphs: [
        "The demo runs locally with one writer. Owner IDs are simulation labels. Journal retention, authenticated identities and sustained service throughput remain outside the verified scope.",
      ] },
    ],
    evidence: [
      { kind: "Result", title: "Remediation CI", description: "Exact pull request checks for the diagnostic isolation fix.", href: matchingEngine + "/actions/runs/53261028786" },
      { kind: "Artifact", title: "Independent audit and verification", description: "Read the failure reproduction, local test results and remaining findings.", href: matchingEngine + "/blob/88bbe610fd0fcd9c2ca1449267260f0272a70dc8/reviews/independent-audit.md" },
    ],
  },
  {
    slug: "trading-simulator-java",
    title: "Trading Simulator",
    summary: "A paper-trading app with exact-cent accounting, order and collateral management, and a live portfolio.",
    focus: "Java / Portfolio settlement",
    status: "completed",
    completionNote: "Completed local paper-trading demo with seeded markets, fictional cash and positions, and simulated fills.",
    repository: tradingSimulator,
    repositoryVisibility: "public",
    overview: "A React dashboard sends authenticated order requests to a Spring Boot API. The simulator uses a pinned Matching Engine core to match orders and maintains a PostgreSQL journal for each account.",
    challenge: "Order holds must reconcile with fills, partial cancellations and retries. Hitting the placement cap should still allow a trader to cancel open orders and release collateral.",
    scope: [
      "Integer-cent settlement, reserved cash and lots, weighted-average cost basis, and realized and unrealized P&L.",
      "Seeded market scenarios, account isolation, idempotent order requests and guarded resets.",
      "Live portfolio snapshots over WebSocket and recovery from an uncertain order response.",
    ],
    validation: [
      "43 Java tests, 9 frontend tests and 4 browser scenarios against Docker Compose passed locally.",
      "The mixed-flow accounting test reconciled 19,200 command prefixes. Concurrent cancellations at the journal limit released cash and lot holds while preserving the original fill and P&L.",
    ],
    verifiedSections: [
      { title: "Architecture", paragraphs: [
        "PostgreSQL serializes account writes with a row lock. The service replays the journal into a disposable candidate, validates the execution results, and commits only a valid candidate.",
        "Matching Engine determines fills. The simulator owns reservations, settlement and the portfolio view. Browser tabs receive complete committed snapshots with monotonic revisions.",
      ] },
      { title: "Engineering Decisions & Tradeoffs", paragraphs: [
        "New placements stop at 2,000 journal entries. Valid cancellations remain available because each one closes an already admitted trader order.",
        "Replay keeps the persistence model simple. Reads and writes require more work as the journal grows, especially near the placement cap.",
      ] },
      { title: "Limitations", paragraphs: [
        "The simulator runs locally. It uses synthetic market data with zero fees, no leverage and no short selling. There is no broker connection or real-money settlement.",
      ] },
    ],
    evidence: [
      { kind: "Result", title: "Remediation CI", description: "Exact pull request checks for the cancellation-at-capacity fix.", href: tradingSimulator + "/actions/runs/53261032798" },
      { kind: "Artifact", title: "Independent audit and verification", description: "Read the accounting invariants, PostgreSQL regressions and browser verification.", href: tradingSimulator + "/blob/fed3c8fb841ee1b3a8e722c6627046c90d8f5189/reviews/independent-audit.md" },
    ],
  },
];
