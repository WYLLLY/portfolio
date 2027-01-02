import { fintechProjects } from "./fintech-projects";
import { plannedProjects } from "./planned-projects";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  focus: string;
  category?: "dsa";
  status: "in-development" | "completed" | "planned";
  completionNote?: string;
  progressNote?: string;
  overview: string;
  challenge: string;
  scope: string[];
  validation: string[];
  verifiedSections?: {
    title:
      | "Architecture"
      | "Data Model"
      | "Engineering Decisions & Tradeoffs"
      | "Reliability & Security"
      | "Testing & Observability"
      | "Performance Evidence"
      | "Failure Experiments"
      | "Lessons Learned"
      | "Limitations"
      | "Local Interface";
    paragraphs: string[];
  }[];
  sectionLabels?: {
    overview?: string;
    challenge?: string;
    scope?: string;
    validation?: string;
  };
  repository?: string;
  repositoryVisibility?: "private" | "public";
  plan?: {
    projectNumber: number;
    goals: string[];
    stack: string[];
    architecture: { label: string; detail: string }[];
    architectureNote: string;
    challenges: string[];
    development: string[];
  };
  evidence?: {
    kind: "Result" | "Metric" | "Demo" | "Screenshot" | "Artifact";
    title: string;
    description: string;
    href?: string;
  }[];
};

export const projects: Project[] = [
  {
    slug: "payment-ledger-system",
    title: "Payment & Ledger System",
    summary:
      "A completed FastAPI/PostgreSQL backend with an immutable double-entry ledger, idempotent transfers, and recoverable asynchronous payments.",
    focus: "Financial correctness",
    status: "completed",
    repository: "https://github.com/WYLLLY/payment-ledger-system",
    repositoryVisibility: "public",
    evidence: [
      { kind: "Result", title: "Main branch CI", description: "GitHub Actions passed on 2026-12-17 at 444a5e4. PostgreSQL and HTTP regression checks, plus the runtime image scan.", href: "https://github.com/WYLLLY/payment-ledger-system/actions/runs/50092496239" },
      { kind: "Result", title: "Earlier GitHub Actions run", description: "GitHub Actions passed on 2026-12-02 at e5a49cb. Includes the PostgreSQL and HTTP jobs.", href: "https://github.com/WYLLLY/payment-ledger-system/actions/runs/46996712487" },
    ],
    completionNote:
      "All six milestones are complete and merged. Verified on 13 October 2026: 317 tests passed, with no failures or skipped tests, and GitHub Actions passed on main. This project uses fictional funds and a simulated provider. Source code is publicly available on GitHub.",
    overview:
      "A Python backend for EUR, USD, and JPY wallets, internal transfers, and outgoing payments. PostgreSQL enforces balanced, immutable ledger entries and nonnegative user balances. Monetary values use integer minor units without currency conversion.",
    challenge:
      "A provider timeout does not reveal whether a payment happened. The system must recover after remote acceptance or a worker crash without paying twice, releasing uncertain reservations, or allowing concurrent requests to overspend.",
    scope: [
      "Implemented registration, Argon2id passwords, opaque hashed sessions, ownership checks, and transactional wallet creation.",
      "Built immutable double-entry posting, retained API idempotency, atomic transfers, and deterministic account locking.",
      "Implemented payment reservation and a transactional outbox, worker leases and generations, persistent provider idempotency, and bounded recovery.",
      "Added reconciliation, restricted audited operator commands, JSON logs, correlation IDs, operational metrics, PostgreSQL rate limiting, and recovery runbooks.",
    ],
    validation: [
      "317 maintained tests passed: 31 unit and 286 integration, with 0 failed and 0 skipped on the merged main revision.",
      "Real PostgreSQL tests cover financial constraints, allowed and forbidden privileges, migrations, concurrent requests, stale workers, crashes, and reconciliation.",
      "A clean installation with fresh credentials and database volumes passed migrations and both real HTTP smoke flows before the test suite ran.",
      "Ruff, formatting, strict mypy, and GitHub Actions passed. Independent reviews approved the milestones and documented remaining limitations.",
    ],
    verifiedSections: [
      {
        title: "Architecture",
        paragraphs: [
          "One application provides the FastAPI API, outbox worker, and operator CLI. PostgreSQL is the financial source of truth; SQLAlchemy 2 and Alembic manage access and schema changes. The HTTP provider simulator has its own persistent SQLite database.",
          "Payment creation commits the idempotency record, reservation, outbox task, audit, and stored response together. External HTTP happens after that transaction closes. Confirmed success or refusal is finalized in a separate atomic transaction.",
        ],
      },
      {
        title: "Engineering Decisions & Tradeoffs",
        paragraphs: [
          "Database constraints and restricted posting functions protect financial state alongside application validation. Ledger accounts lock in ascending identifier order; retained idempotency responses make concurrent duplicates and lost responses safe to replay.",
          "A stable provider identity and lease generations prevent retries or stale workers from creating duplicate terminal effects. Unknown outcomes retain reserved funds. After retry exhaustion, needs_review permits further reconciliation without treating silence as a refusal.",
          "The architecture uses a monolith and PostgreSQL rather than adding Redis, Kafka, or a distributed transaction. Reconciliation detects inconsistencies without automatically rewriting financial history.",
        ],
      },
      {
        title: "Testing & Observability",
        paragraphs: [
          "The complete CI suite runs against real PostgreSQL and includes migration, privilege, concurrency, and recovery checks. The 317-test total excludes temporary independent-review probes; it is not a throughput benchmark or a production certification.",
          "Structured application logs carry request or payment correlation IDs. Internal metrics expose pending and needs_review payments, outbox age, and expired leases. Operator procedures use a separate restricted role and record recovery actions in an immutable audit.",
        ],
      },
      {
        title: "Limitations",
        paragraphs: [
          "This is a fictional-money portfolio project, without a real banking integration, refunds, or foreign exchange. No public backend deployment is claimed; the source is public on GitHub.",
          "Provider timeouts bound socket inactivity rather than total response duration. External reconciliation is paginated observation, and the operator login uses shared-principal and incident-ticket attribution. Unknown outcomes remain reserved; there is no force-release command.",
          "Production load, backup restoration, host or disk loss, and dependency vulnerabilities have not been independently qualified. Additional composed review probes are not all retained as CI regressions.",
        ],
      },
    ],
  },
  {
    slug: "event-driven-order-processing",
    title: "Event-Driven Order Processing",
    summary:
      "Java and Kafka order orchestration with durable outbox and inbox, idempotent handlers, simulated payment reconciliation, and compensating actions.",
    focus: "Java · Distributed systems",
    status: "completed",
    repository: "https://github.com/WYLLLY/event-driven-order-processing-java",
    repositoryVisibility: "public",
    completionNote:
      "All eight milestones are complete and merged in version 1.0.0. Independent code review and QA approved the implementation; the hosted full-stack verification passed. The system uses fictional payments, stock and notifications; no live payment or production service is claimed.",
    evidence: [
      { kind: "Result", title: "Main branch CI", description: "Merged main at 3aa9beb: Java and Python tests, real PostgreSQL/Kafka integration and five-process packaged workflow; Docker Compose, Prometheus, Grafana and Jaeger smoke.", href: "https://github.com/WYLLLY/event-driven-order-processing-java/actions/runs/53296615265" },
      { kind: "Result", title: "Independent milestone verification", description: "The final reviewed PR passed both CI jobs, including exact distributed trace verification across all five services.", href: "https://github.com/WYLLLY/event-driven-order-processing-java/actions/runs/53286060186" },
      { kind: "Artifact", title: "Version 1.0.0", description: "Public versioned source release with a reproducible Maven build and Docker Compose demo.", href: "https://github.com/WYLLLY/event-driven-order-processing-java/releases/tag/v1.0.0" },
    ],
    overview:
      "Five separately running Spring Boot services coordinate the asynchronous order lifecycle over Kafka. Each service owns its PostgreSQL database and login; Flyway establishes local constraints. A local Docker Compose environment includes Prometheus, a provisioned Grafana dashboard and Jaeger for trace inspection.",
    challenge:
      "A broker acknowledgement, duplicate message or ambiguous provider outcome cannot establish whether a business effect committed. The system must preserve stock and exact-cent accounting across retries and restart, reject illegal state transitions, and compensate only after a definitive simulated outcome.",
    scope: [
      "Java 21, Spring Boot REST, PostgreSQL, Flyway and Kafka; canonical HTTP idempotency, exact integer cents and durable domain transition invariants.",
      "Transactional outboxes and inboxes with stable message identity, per-order ordering, causation/version guards and service-owned data.",
      "Atomic inventory reservation, simulated payment uncertainty and reconciliation without a second charge; confirmed refunds precede stock release on fulfillment failure.",
      "Bounded consumer retry and group-specific dead-letter queues with explicit redrive; producer backoff and durable quarantine isolate failed order keys without permitting their successors to overtake.",
      "Micrometer, OpenTelemetry W3C context through the asynchronous database boundary, Prometheus metrics, Grafana and Jaeger; reproducible Docker Compose demonstration.",
    ],
    validation: [
      "56 Java tests and 2 Python delivery regression tests passed, with no failures or skipped Java tests. CI exercised real PostgreSQL and Kafka using Testcontainers, transactional rollback, duplicate delivery, concurrency, poison message recovery and out-of-order replies.",
      "The packaged five-JVM harness verified successful and ambiguous payment outcomes, fulfillment compensation, insufficient inventory, idempotent retry, restart and full Kafka replay without duplicated business effects.",
      "A synthetic concurrent run submitted 16 orders under finite inventory: nine fulfilled and seven rejected, with exact remaining stock and one terminal notification per order. This validates correctness under contention, not production throughput.",
      "The fresh Compose demo reached FULFILLED v4, REJECTED v1 and CANCELLED v6. Prometheus scraped all five service targets, Grafana exposed the provisioned dashboard, and Jaeger contained the exact request trace across all five service names.",
      "Independent code review and testing were required for every milestone; the full final audit approved the exact reviewed source before merge.",
    ],
    verifiedSections: [
      {
        title: "Engineering Decisions & Tradeoffs",
        paragraphs: [
          "An order transaction commits both the domain state and its outgoing command. At-least-once delivery can still repeat messages; a stable event identity and a local transactional inbox prevent a repeated business effect. The project does not claim distributed exactly-once delivery.",
          "An uncertain simulated charge remains unresolved until reconciliation returns a definite outcome. Cancellation after payment requires a confirmed refund followed by inventory release; a terminal notification is recorded locally rather than sent externally.",
        ],
      },
      {
        title: "Reliability & Security",
        paragraphs: [
          "The producer retains failed outbox rows, uses bounded backoff and quarantines poison heads without blocking unrelated order keys. An operator must repair and explicitly redrive the same event. A consumer acknowledges the source only after its dead-letter publication succeeds.",
          "The broker is an internal trusted boundary in this single-broker local lab. Each of the five databases has a distinct login; an independent check accepted each own-database connection and refused all 20 cross-service connections. Published local demo ports bind to loopback.",
        ],
      },
      {
        title: "Testing & Observability",
        paragraphs: [
          "The verification workflow runs tests against real dependencies and launches the packaged applications. Fault probes cover transaction rollback, broker disruption, duplicate messages and restart; test cases are committed as durable regressions.",
          "The outbox stores only W3C trace context, not arbitrary request baggage. A known HTTP trace was verified across the order, inventory, payment, fulfillment and notification service spans in Jaeger; Prometheus uses bounded metric labels rather than per-order identities.",
        ],
      },
      {
        title: "Limitations",
        paragraphs: [
          "This is a fictional local engineering lab, not a production e-commerce platform, financial system, or distributed exactly-once implementation. The simulated payment provider and notification journal have no real external payment, shipment or message side effects.",
          "The Compose environment uses local synthetic credentials, one Kafka broker and one PostgreSQL cluster. The measured finite-stock exercise is a correctness experiment rather than a capacity benchmark or service-level guarantee.",
        ],
      },
    ],
  },
  {
    slug: "ai-task-execution-platform",
    title: "AI Task Execution Platform",
    summary:
      "A Python backend for bounded AI agents: validated document tools, durable workflows, an OpenAI Responses adapter and SSE progress. Provider tests use simulations.",
    focus: "AI Engineering & durable systems",
    status: "completed",
    repository: "https://github.com/WYLLLY/ai-task-execution-platform",
    repositoryVisibility: "public",
    evidence: [
      { kind: "Result", title: "Main branch CI", description: "GitHub Actions passed on 2026-12-17 at 19aa9d8. Integration, simulated provider, recovery, delivery and release image checks.", href: "https://github.com/WYLLLY/ai-task-execution-platform/actions/runs/50090736764" },
      { kind: "Result", title: "Earlier GitHub Actions run", description: "GitHub Actions passed on 2026-11-15 at 3b29635. Includes local service integration, simulated provider, recovery and delivery checks.", href: "https://github.com/WYLLLY/ai-task-execution-platform/actions/runs/43727193561" },
    ],
    completionNote:
      "All seven backend milestones are merged. The 14–15 November audit records 834 backend tests against local services. Provider verification is synthetic; no paid OpenAI smoke has run. The repository is public.",
    overview:
      "A Python monolith exposes a FastAPI API, background workers, and an administrative CLI. It persists versioned document-analysis workflows, streams owner-scoped progress over SSE, and records external calls and accounting evidence. A direct HTTPX adapter implements the OpenAI Responses protocol; a separate demo report service exercises the remote-effect boundary.",
    challenge:
      "A worker crash or provider timeout can leave a billable request unresolved. The system must preserve that uncertainty across restarts, cancellation, and UTC rollover while preventing stale workers from choosing results, unauthorized tools from running, and concurrent calls from overspending shared budgets.",
    scope: [
      "Implemented durable admission, retained idempotency responses, PostgreSQL polling, leases, generations, cancellation, deadlines, and explicit recovery of ambiguous outcomes.",
      "Built versioned sequential workflows with server-validated document tools, current permission checks, bounded context, and deterministic report delivery.",
      "Integrated a direct Responses adapter, versioned provider configuration, atomic task/owner/global reservations, evidence-based settlement, and audited overrun acknowledgement.",
      "Added bounded SSE, Redis degradation handling, private observability, retention, encrypted restore drills, quarantine, and explicit delivery preflight.",
    ],
    validation: [
      "The 14–15 November audit records 271 unit and 563 integration tests, with zero failures or skips, against local PostgreSQL and Redis. These are historical verification results.",
      "Real PostgreSQL and Redis checks cover migrations, allowed and forbidden privileges, observed lock contention, idempotency, stale workers, lost commit acknowledgements, crashes, and recovery.",
      "The synthetic reference campaign completed 1,000 of 1,000 tasks with 100 concurrent SSE connections, 10,016 reads, zero nominal stream errors, and no duplicate simulated effects.",
      "Independent post-merge review found no new material defect. Live OpenAI smoke was separately skipped because no distinct paid authorization and spending cap were provided.",
    ],
    verifiedSections: [
      {
        title: "Local Interface",
        paragraphs: [
          "Taskroom adds a Next.js workspace for exploring tasks, steps, reports, and confirmed, estimated, or uncertain costs. Sample preview works locally without credentials or Docker; all example outcomes and costs are labelled illustrative. Optional Local API mode reads the existing owner's real task state through a server-side gateway.",
          "Taskroom remains a separate draft pull request, rather than a deployed product. The 14–15 November audit records 17 Node tests, TypeScript, lint, formatting, build and three browser fixture journeys. A connected local exercise created and cancelled a synthetic task through the gateway; it did not run a real-provider analysis.",
          "In November, a disposable local stack verified queued creation, replay, and cancellation of a simulated analysis:1 task through the built server-side gateway. Dispatch stayed closed during this exercise. The extension runs locally with Node.js 24 and pnpm. The browser never receives the owner credential.",
        ],
      },
      {
        title: "Architecture",
        paragraphs: [
          "PostgreSQL owns durable state, permissions, events, and accounting. Redis provides ephemeral wakeups and HTTP limiting; workers continue polling PostgreSQL when notifications are lost. API, worker, and administrative commands share one application image with separate privileges and credentials.",
          "Execution separates lease acquisition, exact-call authorization with budget reservation, and result/accounting commit. Database connections close before external HTTP. Selected Responses items and call IDs persist between turns without exposing opaque provider items publicly or depending on previous_response_id.",
        ],
      },
      {
        title: "Engineering Decisions & Tradeoffs",
        paragraphs: [
          "Unknown model outcomes suspend the task and retain financial provision rather than silently regenerating. Reconciliation uses deduplicated evidence and revisions, replaces provision with confirmed charges, and attributes usage to the authorization day. Actual overruns are recorded in full and block affected new authorizations pending explicit administrative acknowledgement.",
          "The implementation uses a bounded sequential workflow and PostgreSQL transactions rather than a general agent framework or distributed scheduler. The direct HTTPX transport disables hidden retries, redirects, and environment-derived network settings; absolute deadlines also bound slow responses.",
        ],
      },
      {
        title: "Reliability & Security",
        paragraphs: [
          "Current owner and document permissions are checked at server boundaries and before dispatch. The model may request only search_documents and read_excerpt; report delivery is an orchestrator step. Tool names, arguments, cardinality, citations, and structured output are validated independently of provider settings.",
          "The API receives no OpenAI key. Restricted roles, private network services, non-root containers, resource limits, and logging allowlists reduce exposure. Fencing prevents stale local progression but does not cancel a remote request; prompt-injection immunity and exactly-once physical execution are not claimed.",
        ],
      },
      {
        title: "Testing & Observability",
        paragraphs: [
          "The M3–M7 matrices retain behavioral Red/Green evidence and full regression results, including historical failures and corrections. M1/M2 test-first chronology remains unverified under a documented, owner-accepted exception. CI uses protocol fixtures and synthetic HTTP providers; independent physical-request and remote-effect journals remain separate from application rollback.",
          "Owner-scoped SSE, structured logs, metrics, and traces expose progress and operational failures without publishing credentials, raw source bodies, or opaque model items. Separate administrative commands handle accounting, retention, recovery, and delivery controls.",
        ],
      },
      {
        title: "Performance Evidence",
        paragraphs: [
          "Measured on a local 4-vCPU/8-GiB VM with a 40-GiB Docker data disk: 60 seconds of warmup, then 1,000 tasks at one task per second, two worker processes, 100 held SSE connections, a synthetic model delay of 500 ms, and a demo delay of 100 ms.",
          "Observed p95 was 83 ms for creation, 164 ms for queue wait, 1.57 seconds for completion, and 30 ms for reads. Direct and proxied SSE event p95 stayed below one second. These local measurements describe the recorded synthetic workload, not production capacity or real-model latency.",
        ],
      },
      {
        title: "Failure Experiments",
        paragraphs: [
          "A Redis-outage scenario held 100 streams while reads, retained command replay, heartbeat, and PostgreSQL execution continued; new creation returned 503. A separate 120-request overload campaign produced 99 accepted requests, 17 rate limits, and four 503 responses. One ambiguous slow model request retained its provision after deadline cleanup.",
          "Encrypted database restores before dispatch authorization and before task creation exercised lost acceptance, independent remote effects, revoked old credentials, a new execution epoch, quarantine, and evidence-based reopening. These isolated drills demonstrate recovery procedures and possible data loss, not a production recovery SLA.",
        ],
      },
      {
        title: "Limitations",
        paragraphs: [
          "The implemented OpenAI adapter has protocol-fixture coverage, but no paid live-provider smoke or real-model quality campaign has run. A production provider profile is not provisioned. Structural report validation cannot establish factual truth.",
          "No public backend deployment, production TLS rollout, scheduled off-host backup delivery or registry publication is claimed. The repository records local image audits and restore drills; these are not a production security or recovery guarantee.",
          "Source is public. Cancellation cannot prove remote termination, restored backups can lose accepted work, and local measurements do not qualify production security, availability, or capacity.",
        ],
      },
    ],
  },
  {
    slug: "production-platform",
    title: "Production Platform",
    summary: "A local staging platform for two backend services, with an observed isolated rollback and a verified PostgreSQL restore.",
    focus: "Cross-service operations",
    status: "completed",
    completionNote: "Local V1 delivered: two separately deployable services, a shared readiness dashboard, a rollback drill and a verified logical restore. No cloud deployment is claimed.",
    repository: "https://github.com/WYLLLY/production-platform",
    repositoryVisibility: "public",
    overview: "I deployed pinned versions of Payment & Ledger and the AI Task Execution control plane in separate networks with independent databases. A local read-only dashboard watches both services and tracks readiness, errors and probe latency. The AI worker and paid providers are disabled.",
    challenge: "Once several services share an operating environment, a bad release should affect only the service being changed. I built this lab to check that isolation directly, rather than assuming it from a successful single-application deployment.",
    sectionLabels: { challenge: "Why this platform exists", scope: "How the platform works", validation: "What the exercise verified" },
    scope: [
      "Start pinned releases of Payment & Ledger and the AI control plane in Docker Compose. Each API has its own data network and database; neither API publishes a host port.",
      "Expose only the read-only dashboard on loopback. It polls the two APIs independently and displays readiness, probe errors and probe latency, not application-wide performance.",
      "Replace only the AI container with a controlled release returning HTTP 503. Check Payment readiness and read the same test wallet, then restore the original AI image. Separately, restore a Payment backup into a clean, network-isolated PostgreSQL instance.",
    ],
    validation: [
      "AI readiness changed from 200 to a deliberate 503 and back to 200. Payment remained in the same container, recorded zero failed probes across 15 fresh observations, and returned the same synthetic wallet before, during and after.",
      "AI readiness returned 13.72 seconds after issuing rollback in the recorded local run.",
      "The Payment database was restored into a separate PostgreSQL instance; owner, currency and both balances matched for one synthetic wallet.",
    ],
    verifiedSections: [
      {
        title: "Limitations",
        paragraphs: [
          "These are local readiness observations and one logical restore, not a production SLA, an application performance benchmark, an offsite backup, or cloud evidence. No real payment or AI model was called.",
        ],
      },
    ],
  },

  {
    slug: "python-code-analyzer",
    title: "Python Code Analyzer",
    summary: "A Python developer tool that builds import graphs, detects static cycles and produces deterministic reports without executing the analyzed code.",
    focus: "Static analysis & developer tooling",
    status: "completed",
    repository: "https://github.com/WYLLLY/python-code-analyzer-public",
    repositoryVisibility: "public",
    completionNote: "All three milestones are implemented and verified. On 5 November 2026, 682 maintained tests passed with no failures, errors or skips. Independent milestone and global reviews approved the final code; GitHub Actions verifies the source and an installed wheel under Python 3.14.6. A curated source snapshot is publicly available; the original working history is private.",
    overview: "A modular Python 3.14 CLI uses the standard-library AST, Typer and Rich to inspect Python repositories. It maps files to module identities, resolves absolute and relative references where possible, finds cyclic components and reports structural complexity and internal coupling in the terminal or versioned JSON.",
    challenge: "Static imports do not fully describe Python runtime behavior. A useful analyzer must preserve uncertainty around packages, namespace portions, from-import members and dynamic imports while keeping its graph, cycle witnesses and exports reproducible.",
    scope: [
      "Implemented deterministic discovery, Python-aware source decoding and AST parsing with partial results after local errors.",
      "Built filesystem-only import resolution, provenance-preserving graphs and iterative Tarjan cycle detection with real directed witnesses.",
      "Added explicit structural and coupling metrics, terminal rankings and deterministic JSON schema 1.0 with atomic source-protected export."
    ],
    validation: [
      "682 maintained tests passed, with zero failures, errors or skips, both against the source and a wheel installed into a clean environment.",
      "All 512 directed three-node graphs are checked against an independent reachability oracle; 3,000-node chain and cycle cases exercise iterative traversal.",
      "Tests cover encodings, relative packages, root collisions, uncertain imports, moved repositories, process hash seeds, partial reports and source-file aliases during export.",
      "Ruff, formatting, strict mypy and GitHub Actions passed. Separate subagents reviewed M3 and the complete M1–M3 implementation."
    ],
    verifiedSections: [
      {
        title: "Architecture",
        paragraphs: [
          "Discovery, parsing, indexing, import resolution, graph algorithms, metrics and reporting are separate typed modules. The core uses only the standard library; Typer and Rich remain at the command and presentation boundaries. Each AST is released after its facts and metrics are extracted.",
          "Tarjan and witness reconstruction use explicit stacks. Graph traversal is linear in nodes and edges before ordering; source-root selection, prefix construction and report sorting have separately documented costs. No graph library or plugin framework is required."
        ]
      },
      {
        title: "Engineering Decisions & Tradeoffs",
        paragraphs: [
          "Module-name collisions and regular-package/namespace conflicts remain ambiguous instead of being decided by filesystem order. From-import submodules can be candidates alongside certain base references; all occurrences retain provenance. The graph represents explicit static references rather than simulating Python's loader.",
          "Coupling counts distinct internal neighbors, excluding self references. Structural flags use documented decision and nesting rules, with unknown metrics retained as null after failed parsing. These heuristics help inspect code; they do not establish defect severity."
        ]
      },
      {
        title: "Testing & Observability",
        paragraphs: [
          "Behavioral Red, Green and Refactor evidence is retained for each milestone. Synthetic repositories verify file, graph and CLI contracts without importing their code. CI repeats the suite against an independently installed wheel and runs the documented demonstration.",
          "Review identified a case-insensitive filesystem alias that could bypass source protection. A failing regression preceded the fix, which now checks file identity as well as paths. The reviewer repeated the original CLI reproduction and confirmed the source remained intact."
        ]
      },
      {
        title: "Limitations",
        paragraphs: [
          "Dynamic aliases, rebinding, re-exports and runtime path changes are not resolved. Standard-library classification does not validate every submodule. A reported cycle is structural, not a guaranteed runtime import failure; an incomplete graph cannot prove the absence of cycles.",
          "AST parsing does not perform every compiler scoping check. Structural metrics are file-level heuristics, and the tool is not a resource-isolation sandbox for intentionally pathological sources. Local macOS and Ubuntu CI verification do not establish Windows compatibility."
        ]
      }
    ]
  },

  {
    slug: "security-log-analyzer",
    title: "Security Log Analyzer",
    summary: "An offline Python CLI for identifying suspicious SSH authentication patterns in local Linux logs, with explainable alerts.",
    focus: "Defensive security & log analysis",
    status: "completed",
    repository: "https://github.com/WYLLLY/security-log-analyzer-public",
    repositoryVisibility: "public",
    completionNote: "All three milestones are merged. November verification passed 156 tests, an independent alert oracle and a one-million-line synthetic workload. A curated source snapshot is publicly available; the original working history is private.",
    overview: "This Python 3.14 CLI parses local OpenSSH logs, normalizes authentication events to UTC, and correlates them over configurable time windows. Typer and Rich provide the terminal interface. JSON reports contain rule identifiers, source references and supporting events.",
    challenge: "Incomplete timestamps, time zones and malformed lines make correlation uncertain. Detection rules need to explain their evidence and limits without claiming to detect every attack.",
    scope: [
      "Parse rsyslog envelopes with traditional or RFC 3339 timestamps into typed SSH authentication events.",
      "Correlate repeated failures, failures across distinct accounts, and successful logins following repeated failures. Merge chronologically ordered input files with stable tie-breaking.",
      "Produce terminal and deterministic JSON reports with evidence, diagnostics, explicit partial results, and atomic report publication."
    ],
    validation: [
      "All 156 maintained tests passed. A reference model independently matched alert rules, triggers, counts, and windows across 90,000 synthetic events.",
      "CLI checks covered partial reports, exact alerts, and preserving an existing output file. The one-million-line benchmark used a single benign, bounded-state workload.",
      "Analysis runs locally and offline. Accuracy on real-world logs was outside the validation scope."
    ]
  },
  {
      "slug": "snapshot-backup-engine",
      "title": "Snapshot Backup Engine",
      "summary": "A completed Python CLI for versioned, deduplicated local backups, with SHA-256 content storage, SQLite manifests and tested interruption recovery.",
      "focus": "Filesystems, storage & crash consistency",
      "status": "completed",
      "repository": "https://github.com/WYLLLY/snapshot-backup-engine",
      "repositoryVisibility": "public",
      "completionNote": "All three milestones are implemented and merged. Verified on 6 November 2026: 89 maintained tests passed with zero failures, errors or skips. Ruff, strict mypy and GitHub Actions passed on Ubuntu and macOS. Independent final review approved the corrected implementation.",
      "overview": "A compact Python 3.14 CLI creates complete, independent snapshots of a local directory. File bytes live in an immutable SHA-256 content-addressed store; SQLite records paths, permissions, modification times and versioned manifests. Typer and Rich provide backup, listing, restore, integrity verification and recovery commands. There is no application server or network service.",
      "challenge": "SQLite cannot atomically commit filesystem writes with its own transaction. The engine must make validated objects durable before publishing their references, retain old snapshots through interrupted backups and prevent restoration paths or file aliases from changing source data.",
      "scope": [
          "Implemented deterministic filesystem traversal, bounded hashing and content-addressed object storage with temporary writes, revalidation and publication without overwriting existing objects.",
          "Built complete SQLite manifests, transactional publication, cross-snapshot deduplication and restoration into a new, confined destination. Renames reuse content; deleted files remain available in older snapshots.",
          "Added object and manifest integrity checks, conservative recovery, process locking, transactional schema migration and explicit handling of missing or corrupt data.",
          "Documented the installed CLI demonstration and retained test-first evidence, independent reviews and a Python 3.14 CI matrix for Ubuntu and macOS."
      ],
      "validation": [
          "89 maintained tests passed after the final merge, with 0 failures, 0 errors and 0 skipped tests. Ruff lint/format, strict mypy and installed CLI checks passed; merged-main CI passed on Ubuntu and macOS.",
          "Real files and on-disk SQLite tests cover deduplication, modified/renamed/deleted files, permissions, unsafe paths, symlinks, migrations, constraints and inter-process locking.",
          "Barrier-controlled SIGKILL tests interrupt backup at ten checkpoints, restoration at two checkpoints and recovery during cleanup. I/O fault injection covers ENOSPC, EACCES, EIO, partial writes and temporary-content corruption.",
          "The installed CLI demonstration produced three snapshots backed by three distinct objects and restored two historical versions successfully. Global and snapshot-scoped verification and repeated recovery passed."
      ],
      "verifiedSections": [
          {
              "title": "Architecture",
              "paragraphs": [
                  "The CLI delegates to backup, restore and maintenance operations. Filesystem primitives, the content store and SQLite catalog have separate responsibilities. Objects are stored under a two-character hash prefix; each snapshot has a full manifest rather than a chain of incremental deltas.",
                  "Commands serialize through a local process lock. SQLite uses STRICT tables, foreign keys enabled per connection, explicit transactions, a rollback journal and synchronous=EXTRA. A single commit publishes the complete manifest after referenced objects and their directory entries have been synchronized."
              ]
          },
          {
              "title": "Engineering Decisions & Tradeoffs",
              "paragraphs": [
                  "Deduplication operates on whole-file SHA-256 contents. Every backup reads and hashes all source files instead of trusting size and modification time as an identity cache. This favors a compact, inspectable implementation over incremental scanning or chunk-level efficiency.",
                  "An interrupted backup may leave valid unreferenced objects. Recovery keeps those objects and removes only recognized temporary files; a subsequent backup can reuse durable content. There is no automatic object repair, snapshot deletion, retention policy or garbage collection."
              ]
          },
          {
              "title": "Reliability & Security",
              "paragraphs": [
                  "Symlinks and special files are rejected, and sensitive filesystem operations use no-follow opens and directory descriptors. Restore requires a new destination and places its temporary files inside that destination. Restored files never share an inode with source files or the object store.",
                  "Final review reproduced a source hardlink to the SQLite database being changed by a backup commit. A failing regression preceded the correction: the database and its existing sidecars must be regular files with a single link before SQLite opens or recovers them. Additional regressions align missing or unsafe object-storage roots with integrity errors."
              ]
          },
          {
              "title": "Failure Experiments",
              "paragraphs": [
                  "Before publication, a killed process can leave temporary or orphaned objects while SQLite rolls back the uncommitted manifest. After commit but before the success response, the complete snapshot remains present. Tests reopen the repository, repeat recovery and restore historical data in a fresh process.",
                  "Independent reviews identified and verified fixes for directory synchronization on retry, descriptor leaks on I/O or transaction-start failure, SQLite corruption classification and source-file aliases. Behavioral Red/Green traces are retained; green regressions added for existing behavior are not presented as retrospective Red evidence."
              ]
          },
          {
              "title": "Limitations",
              "paragraphs": [
                  "Supported scope is Linux and macOS on a local filesystem, with a trusted account and stable roots. Active sources are not captured at one global instant: identity and metadata checks detect many changes but cannot guarantee application-level consistency across files.",
                  "Restoration is atomic per file, so an interrupted restore may leave a partial destination. Only ordinary permission bits and modification times are preserved; owners, ACLs, extended attributes, symlinks and sparse layout are excluded.",
                  "SIGKILL tests demonstrate process-interruption handling, not physical power-loss durability. Filesystem and hardware synchronization behavior still matters. No throughput benchmark, production recovery SLA, encryption, compression, cloud synchronization or public hosted backup service is claimed."
              ]
          }
      ]
  },

  {
    slug: "distributed-systems-reliability-testing",
    title: "Distributed Systems Reliability Testing",
    summary: "A completed Python lab for testing recovery, idempotency, and data consistency under controlled dependency failures.",
    focus: "Distributed systems & reliability",
    status: "completed",
    completionNote: "Project 10: milestones M1–M5 delivered, with 94 tests passing in the test sandbox.",
    evidence: [
      { kind: "Result", title: "Main branch CI", description: "GitHub Actions passed on 2026-12-17 at a0d96f5. PostgreSQL, HTTP E2E and controlled dependency-fault checks against disposable services.", href: "https://github.com/WYLLLY/distributed-reliability-lab-public/actions/runs/50090819950" },
      { kind: "Result", title: "Earlier GitHub Actions run", description: "Earlier public release: build, PostgreSQL, HTTP E2E, monitoring smoke, and an isolated fault profile.", href: "https://github.com/WYLLLY/distributed-reliability-lab-public/actions/runs/47147983135" },
    ],
    repository: "https://github.com/WYLLLY/distributed-reliability-lab-public",
    repositoryVisibility: "public",
    overview: "I built a disposable reliability lab around a FastAPI reference service, backed by PostgreSQL and Redis. Toxiproxy introduces bounded dependency failures, Locust drives controlled load, and Prometheus and Grafana make runs observable.",
    challenge: "A timeout alone cannot tell you whether an operation committed. Recovery checks need to examine durable state and repeated effects, not just HTTP responses or a dashboard going green.",
    scope: [
      "Run a baseline, inject a bounded dependency fault, restore the dependency, and verify recovery.",
      "Check idempotency and data consistency against PostgreSQL across retries and concurrent requests.",
      "Run bounded load with Locust and inspect the experiment using Prometheus and Grafana.",
    ],
    validation: [
      "94 tests passed: 67 unit, 8 real PostgreSQL integration, 5 HTTP end-to-end, and 14 recovery checks. An independent native replay used PostgreSQL, Redis and Toxiproxy; the container and monitoring stack were verified by GitHub Actions.",
      "CI runs in a disposable sandbox. A separate local smoke recorded 37 successful requests in four seconds. It is not a benchmark, and does not qualify a recovery SLO under combined load and failure.",
    ],
    verifiedSections: [
      {
        title: "Engineering Decisions & Tradeoffs",
        paragraphs: [
          "My development loop starts with tests. After implementation, an independent review checks behavior, failure cases, and missing evidence. I fix the findings and rerun the tests. CI must pass before merge, and I rerun verification on main.",
        ],
      },
      {
        title: "Limitations",
        paragraphs: [
          "Faults were injected locally in a disposable environment. Neither the load experiment nor the test count is evidence of production capacity, availability, or an SLO.",
        ],
      },
    ],
  },

  {
    slug: "automated-infrastructure-cicd",
    title: "Automated Infrastructure & CI/CD",
    summary: "A completed Linux delivery lab that rehearses artifact promotion, rollback without data loss, and PostgreSQL recovery.",
    focus: "Infrastructure & delivery automation",
    status: "completed",
    completionNote: "Project 11: milestones M1–M5 delivered and verified end to end on clean Linux ARM64. The public repository CI passes 37 tests.",
    evidence: [{ kind: "Result", title: "Public release gate", description: "Runs the local-equivalent build, image scan, and smoke gate, not the full incident, rollback, and restore exercises.", href: "https://github.com/WYLLLY/automated-infrastructure-cicd/actions/runs/47172651371" }],
    repository: "https://github.com/WYLLLY/automated-infrastructure-cicd",
    repositoryVisibility: "public",
    overview: "I built reproducible development, staging, and simulated production environments using Linux, Docker Compose, OpenTofu, Ansible, and Nginx. Each release starts from an immutable archive; the same artifact can be promoted or rolled back while retaining the PostgreSQL data.",
    challenge: "Rebuilding an application for each environment makes it harder to know whether the tested artifact is the one being deployed. A bad release and a lost database also require different recovery procedures. I built the lab to rehearse both for one reference application.",
    sectionLabels: { challenge: "Why this delivery lab exists", scope: "How a release moves", validation: "What the exercise verified" },
    scope: [
      "Version the environment and host configuration with OpenTofu and Ansible. Docker Compose and Nginx run the reference application in local development, staging and simulated production.",
      "Build and verify one release archive, then promote that same artifact. If a release fails, redeploy the previous artifact without replacing the PostgreSQL data.",
      "Use private Prometheus, Grafana and alerts to observe releases. For data loss, use the separate PostgreSQL backup and restore procedure and check that pending work can resume without a duplicate effect.",
    ],
    validation: [
      "The local M1–M5 verification passed on a clean Linux ARM64 host with 36 unit tests. The public repository CI passes 37 tests, including a Buildx compatibility regression.",
      "In the restore drill, a pending synthetic order was replayed once, with no duplicate effect. Local recovery took 17.87 seconds in that run.",
      "Each phase and the final pass received independent review and approval.",
    ],
    verifiedSections: [
      {
        title: "Engineering Decisions & Tradeoffs",
        paragraphs: [
          "I define the checks before implementation, then use an independent review to look for missing failure evidence. I fix the findings and rerun the gates before calling the milestone done.",
        ],
      },
      {
        title: "Limitations",
        paragraphs: [
          "The experiments ran in a local simulation; no AWS or other cloud services were provisioned. The restore time is a single local measurement, not a production recovery target or an SLO.",
        ],
      },
    ],
  },

  {
    slug: "fraud-detection-ml-service",
    title: "Fraud Detection ML Service",
    summary: "A local Python scoring API for synthetic transactions, with a reproducible model experiment and explicit out-of-domain rejection.",
    focus: "Applied ML & model delivery",
    status: "completed",
    completionNote: "The public API verification passed on main. The December independent audit replayed 145 tests and a local HTTP smoke on synthetic fixtures.",
    overview: "The project compares logistic regression and a PyTorch MLP on 60,000 synthetic transactions. A versioned logistic regression artifact powers read-only FastAPI inference.",
    challenge: "A usable scoring service needs to separate valid predictions from requests it cannot score. The synthetic training and CI fixtures cannot establish accuracy on real fraud.",
    scope: ["Train and compare candidate models reproducibly on synthetic data.", "Load a selected, versioned artifact in a read-only scoring API.", "Reject invalid or out-of-domain inputs instead of silently assigning a score."],
    validation: ["145 pytest checks and the local HTTP smoke passed in the December audit.", "Three synthetic HTTP scores matched the saved model exactly; boundary requests were rejected as expected."],
    evidence: [{ kind: "Result", title: "GitHub Actions run", description: "GitHub Actions passed on 2026-11-15 at 820441e. Includes Python and container checks with synthetic data.", href: "https://github.com/WYLLLY/fraud-detection-ml-service/actions/runs/43726225789" }],
    repository: "https://github.com/WYLLLY/fraud-detection-ml-service",
    repositoryVisibility: "public",
  },
  {
    slug: "multi-tenant-saas-platform",
    title: "Workspace: Multi-Tenant SaaS (Java)",
    summary: "A Java and React workspace that keeps each organization’s projects and task permissions separate, with HTTPS and a PostgreSQL recovery drill.",
    focus: "Java backend & data isolation",
    status: "completed",
    completionNote: "Four delivery milestones are merged. CI passed on the reviewed main revision. This project is local, with private source.",
    overview: "A Java 21 and Spring Boot modular monolith with a React frontend and PostgreSQL. It is separate from the TypeScript SaaS project.",
    challenge: "Workspace roles and tenant isolation must survive ordinary membership changes, concurrent task edits, and a database restore.",
    scope: ["Verified accounts, organizations, invitations and role-scoped access.", "Shared projects, versioned tasks and scoped dashboards.", "Local HTTPS, operational checks and a disposable database restore drill."],
    validation: ["The November maintenance report records 189 tests including 12 desktop and mobile HTTPS checks, plus a disposable restore drill. These are local results, not evidence of a hosted service."],
    evidence: [
      { kind: "Result", title: "November maintenance report", description: "Read the public summary of verification and limits. The original working history remains private.", href: "/maintenance#multi-tenant-saas-platform" },
      { kind: "Result", title: "December dependency maintenance", description: "Updated two frontend development dependencies and the affected pinned runtime packages: libexpat, NGINX and its matching modules, and BusyBox. The locked install and both npm audit scopes reported zero advisories on 5 December 2026. HTTPS browser tests, the PostgreSQL restore drill, and image scans were rerun. These are point-in-time checks, not a production security guarantee." },
    ],
    repository: "https://github.com/WYLLLY/multi-tenant-saas-platform-public",
    repositoryVisibility: "public",
  },

  {
    slug: "python-dsa",
    category: "dsa",
    title: "Python DSA",
    summary:
      "A collection of 30 Python problems to practise the patterns behind arrays, trees, graphs and dynamic programming.",
    focus: "Algorithms & problem solving",
    status: "completed",
    completionNote:
      "30 exercises, from Easy to Hard. Each one includes a typed Python solution, an explanation and tests. The full collection is available on GitHub.",
    overview:
      "I put this collection together to work on the fundamentals: searching, grouping values, traversing structures and keeping track of state. The aim is to be able to explain why a solution works and when to use it. Each problem has a rewritten statement, a walkthrough and notes on time and space complexity.",
    challenge:
      "The useful part is often a small decision: which pointer can move, what belongs in the stack, or which previous result is worth keeping. The explanations focus on those decisions. Working through duplicates, empty inputs and boundary cases helps make the reasoning precise.",
    scope: [
      "Arrays and hash maps, two pointers and sliding windows: finding useful information without repeatedly scanning the same values.",
      "Stacks, linked lists, binary search, trees and graphs: following links, keeping the right traversal order and knowing which candidates can be discarded.",
      "Heaps, greedy methods and dynamic programming: choosing what to keep now and what information will matter for the next step.",
    ],
    validation: [
      "Each exercise has pytest examples and edge cases. The collection has 207 passing tests, with checks running on Python 3.12, 3.13 and 3.14.",
      "For several problems, a simple brute-force solution acts as a reference on small inputs. It makes mistakes in an optimized solution easier to spot, especially around repeated values and window boundaries.",
    ],
    sectionLabels: {
      overview: "Why I made this",
      challenge: "What takes practice",
      scope: "The patterns covered",
      validation: "Checking the solutions",
    },
    repository: "https://github.com/WYLLLY/python-dsa",
  },

  {
    slug: "api-testing-framework",
    title: "API Testing Framework — Python",
    summary: "A completed Python REST testing framework with OpenAPI validation, reusable HTTP checks, and reproducible reports.",
    focus: "API quality & test automation",
    status: "completed",
    completionNote: "Project 8: the local framework, reference API, reporting gates, and clean-checkout demos are complete. A curated source snapshot is publicly available; the original working history is private.",
    repository: "https://github.com/WYLLLY/api-qa-framework-public",
    repositoryVisibility: "public",
    overview: "I separated reusable HTTPX clients and OpenAPI checks from the task API's business assertions. The same framework exercises a second echo API over real TCP, without depending on the reference application's data model.",
    challenge: "A passing client mock does not establish that HTTP contracts, database constraints, or parallel fixtures behave correctly together. I used separate tests and evidence for each boundary.",
    scope: [
      "Validate HTTP behavior and OpenAPI contracts; exercise generated edge cases with Hypothesis.",
      "Run a FastAPI reference service against real PostgreSQL in an isolated Docker project.",
      "Publish JUnit, Allure and coverage evidence in CI, with at least 90% core branch coverage required.",
    ],
    validation: [
      "135 tests passed in the full clean-checkout Linux demo, with zero skipped tests and 96.38% core branch coverage (133 of 138).",
      "A separate clean-checkout echo API demo passed 2 tests. Both runs produced verified JUnit and Allure reports.",
      "An independent review checked artifact isolation, reporting, coverage policy, reproducibility, and documentation.",
    ],
    verifiedSections: [
      {
        title: "Architecture",
        paragraphs: [
          "pytest drives the generic API QA package. The package checks HTTP and OpenAPI behavior; service-specific tests own fixtures and assertions. The reference task service uses PostgreSQL, while the independent echo service demonstrates reuse.",
        ],
      },
      {
        title: "Testing & Observability",
        paragraphs: [
          "Each run gets an isolated Compose project and a unique report directory. JUnit records outcomes, Allure explains test steps, and the coverage gate checks the branch fraction independently of the combined headline coverage.",
        ],
      },
      {
        title: "Limitations",
        paragraphs: [
          "This is a local synthetic test lab, not a hosted API, a production load benchmark, or a security audit. Diagnostics were checked against maintained synthetic secret canaries. No public package release is claimed.",
        ],
      },
    ],
  },
  {
    slug: "typescript-multi-tenant-saas",
    title: "Multi-Tenant SaaS Platform — Full Stack",
    summary: "A TypeScript B2B workspace with tenant-isolated projects and tasks, role-based access, and simulated subscription billing.",
    focus: "Full stack & tenant isolation",
    status: "completed",
    repository: "https://github.com/WYLLLY/typescript-multi-tenant-saas",
    repositoryVisibility: "public",
    completionNote: "Completed and verified for a reproducible local release. Billing was simulated locally; no real payments or hosted SaaS are claimed.",
    overview: "Organizations can invite members, switch workspaces, manage projects and tasks, and inspect activity in a scoped dashboard. The Next.js frontend and backend-for-frontend sit in front of a private NestJS API.",
    challenge: "A shared application and database must keep data scoped when users switch tenants, requests reuse pooled connections, and asynchronous work continues outside the original request.",
    scope: [
      "Organization membership, invitations, session recovery, role-based permissions and organization switching.",
      "Tenant-scoped projects, tasks and comments, with management views and audit history.",
      "A durable local billing simulator and idempotent handling of signed synthetic events.",
      "Containerized local release with HTTPS, image verification, restart and backup/restore drills.",
    ],
    validation: [
      "167 unit tests and 156 real PostgreSQL integration tests passed locally.",
      "81 Chromium checks passed in each of two HTTPS environments: 9 real-network journeys and 72 checks with selected responses mocked per environment.",
      "Fresh database startup, container restart and encrypted backup/restore drills passed locally. An independent reviewer approved the verified release candidate.",
    ],
    verifiedSections: [
      {
        title: "Architecture",
        paragraphs: [
          "Caddy terminates local HTTPS. Next.js handles the browser UI and BFF. NestJS owns authorization and business rules; Prisma accesses PostgreSQL, where row-level security adds a second tenant boundary.",
          "A background worker handles local email and simulated billing. The simulator retains its own provider state so billing behavior can be checked without contacting an external payment service.",
        ],
      },
      {
        title: "Engineering Decisions & Tradeoffs",
        paragraphs: [
          "The application checks membership and role while PostgreSQL independently scopes records. Integration checks use real PostgreSQL to test tenant isolation and connection reuse.",
          "Signed synthetic events test idempotent billing without creating real subscriptions, invoices or payments.",
        ],
      },
      {
        title: "Limitations",
        paragraphs: [
          "Local simulation only. No live Stripe integration, production deployment, high-availability claim or security certification. The release scan records two bounded exceptions for the local Caddy configuration.",
        ],
      },
    ],
    evidence: [
      { kind: "Result", title: "Local release verification", description: "Independent source review, HTTPS browser checks, real PostgreSQL tests, and restart and restore drills." },
    ],
  },
  {
    slug: "agent-evaluation-lab",
    title: "Agent Evaluation Lab",
    summary: "An offline Python lab that checks whether an agent did the right thing, using real state changes and an independent tool journal.",
    focus: "AI evaluation & regression testing",
    status: "completed",
    repository: "https://github.com/WYLLLY/agent-evaluation-lab",
    repositoryVisibility: "public",
    completionNote: "The local lab and its isolated upstream replay are complete. All workloads are synthetic. No live model or hosted deployment was evaluated.",
    overview: "I built a companion to AI Task Execution. It runs scripted strategies against the same versioned ticket scenarios, starts each run in a fresh SQLite database, and scores the observed outcome rather than the agent’s final message.",
    challenge: "An agent can say “Completed” without taking an action. Even a correct final state can hide an extra write that was later reversed. I made the scorer check the complete state, exact effects, and independently recorded tool calls. An unsuccessful write attempt also fails an explicitly read-only scenario.",
    sectionLabels: {
      overview: "What this lab does",
      challenge: "Why the final message is not enough",
      scope: "How the evaluation works",
      validation: "What the local runs verified",
    },
    scope: [
      "Use versioned fixtures with bounded tools and deterministic faults. Each strategy receives the same task and starting state, but no expected answers or fault script.",
      "Record tool attempts and writes in an append-only SQLite journal. Compare exact state and effects; check required observations such as recovering a lost response without writing twice.",
      "Replay the evidence before comparing cases. Reject missing or duplicate cases and mismatched datasets, scorers or simulators. A regressed case blocks the gate even when aggregate results improve.",
    ],
    validation: [
      "Across 14 synthetic scenarios, the baseline passed 4/14, the guarded strategy passed 14/14 and the no-op passed 1/14. These are scripted controls, not a benchmark of language models.",
      "The no-op reports “Completed” without calling a tool. Compared with the guarded strategy, it triggered 13 regressions and the gate rejected the candidate.",
      "A separate isolated replay of AI Task Execution’s report-delivery demo confirmed exactly one persisted report effect in PostgreSQL after a lost response. The stored payload, invocation journal and terminal receipt agreed. This result is separate from the 14 SQLite scenarios.",
    ],
    evidence: [
      { kind: "Result", title: "Main branch CI", description: "GitHub Actions passed on 2026-12-17 at 6db5e8f. Offline evaluation tests, checked-in example consistency and the comparison gate.", href: "https://github.com/WYLLLY/agent-evaluation-lab/actions/runs/50090853579" },
      { kind: "Artifact", title: "Checked-in comparison JSON", description: "Inspect the scripted strategy results, scenario outcomes and gate decision. This is a regression fixture, not a model benchmark.", href: "https://github.com/WYLLLY/agent-evaluation-lab/blob/6db5e8f20238fcf0dc64d4a1b8766b50b328fef6/examples/comparison.json" },
    ],
    verifiedSections: [
      {
        title: "Engineering Decisions & Tradeoffs",
        paragraphs: [
          "A fresh database per attempt separates one strategy’s effects from another’s. Paired comparisons work case by case; timings are local diagnostics and never a pass condition. Neither token usage nor inference cost applies to the scripted runs.",
          "The Python strategies are trusted implementations, not untrusted plugins. The narrow tool interface demonstrates how to separate a strategy from its evaluation oracle, not how to sandbox arbitrary Python.",
        ],
      },
    ],
  },
  {
    slug: "postgresql-migration-lab",
    title: "PostgreSQL Migration Lab",
    summary: "A local PostgreSQL lab for moving payment amounts from decimal euros to integer cents without discarding the original data.",
    focus: "Schema evolution & rollback",
    status: "completed",
    completionNote: "Completed local lab: verified backfill restart, tested read cutover and rollback under synthetic HTTP traffic. No live migration or availability claim.",
    repository: "https://github.com/WYLLLY/postgresql-migration-lab",
    repositoryVisibility: "public",
    overview: "The lab starts with synthetic EUR payment data and an application that reads a decimal amount. I keep that column as the source of truth while PostgreSQL derives a second representation in integer cents. This is a separate lab with no shared datastore, code dependency, or live payment integration with Payment & Ledger.",
    challenge: "A batch job can pause or restart while old application instances still write. The migration needs to preserve the same amount in both forms, prove that all rows agree before V2 reads cents, and keep a safe route back to V1.",
    sectionLabels: {
      scope: "Migration sequence",
      validation: "What the local demonstration verified",
    },
    scope: [
      "Expand the schema with a nullable cents column. The old decimal EUR amount remains authoritative; a PostgreSQL trigger derives cents for new or changed amounts.",
      "Backfill older rows in restartable batches. Rerunning the job should finish any remaining rows without changing values already brought into agreement.",
      "Before routing reads to V2, validate that no row is missing cents and each cents amount is exactly equivalent to the decimal amount.",
      "After cutover, leave the original decimal column and trigger in place. Roll back reads to V1 without reversing the schema change or replaying writes.",
    ],
    validation: [
      "After a 200-row batch committed, a separate backfill worker was stopped with SIGKILL. It resumed and the lab verified parity, switched V2 reads to cents, then returned them to euros without reverting the schema.",
      "The interrupted rollout recorded 600/600 successful HTTP responses across separate V1 and V2 processes. An independent oracle reconciled 328 distinct committed write receipts and 12,000 accounts with no mismatch.",
      "In one matched macOS comparison, both arms returned 360/360 successful responses. Observed HTTP p99 was 22.01 ms in a single transaction and 7.20 ms in batches; total migration time was higher in the phased arm. These are local observations, not a performance guarantee.",
    ],
    evidence: [
      { kind: "Result", title: "Main branch CI", description: "GitHub Actions passed on 2026-12-17 at d1d54cc. PostgreSQL integration and synthetic migration checks.", href: "https://github.com/WYLLLY/postgresql-migration-lab/actions/runs/50090917664" },
      { kind: "Result", title: "Recorded synthetic run", description: "Inspect the measured counters, exact workload and limitations.", href: "https://github.com/WYLLLY/postgresql-migration-lab/blob/main/examples/verified-demo-macos.json" },
    ],
    verifiedSections: [
      {
        title: "Limitations",
        paragraphs: [
          "This case study concerns a disposable local lab. It does not establish zero downtime, production availability, a latency budget, or effects on real payments.",
          "The old amount remains in place for the rollback window. Removing it would be a separate migration, outside this lab’s scope.",
        ],
      },
    ],
  },
  ...fintechProjects,
  ...plannedProjects,
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
