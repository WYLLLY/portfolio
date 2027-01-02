type Point = readonly [x: number, y: number, label: string];

type ProjectDiagram = {
  title: string;
  summary: string;
  description: string;
  points: readonly Point[];
  paths: readonly string[];
};

// The curves are schematic; they are not telemetry or production measurements.
const diagrams: Record<string, ProjectDiagram> = {
  "payment-ledger-system": {
    title: "Converge on one transfer.",
    summary: "Two concurrent calls. One transfer.",
    description: "Both calls use the same idempotency key and payload. The PostgreSQL integration test verifies that both receive the same result and that only one transfer and journal entry are created.",
    points: [[48, 49, "Call A"], [48, 117, "Call B"], [363, 83, "One transfer"]],
    paths: ["M48 49 H135 C206 49 204 83 274 83 H363", "M48 117 H135 C206 117 204 83 274 83"],
  },
  "ai-task-execution-platform": {
    title: "Resume from the checkpoint.",
    summary: "A worker stops. The workflow resumes.",
    description: "The system retains workflow state in PostgreSQL so work can resume after interruption. The map shows a simplified worker recovery path. Provider behavior is verified with simulations.",
    points: [[49, 70, "Task"], [166, 70, "Checkpoint"], [272, 112, "New worker"], [397, 70, "Resume"]],
    paths: ["M49 70 H397", "M166 70 C190 70 194 112 239 112 H281 C336 112 333 70 397 70"],
  },
  "agent-evaluation-lab": {
    title: "Score what actually happened.",
    summary: "State and journal decide whether the task passed.",
    description: "A bounded tool records its action independently. The scorer compares the resulting state and effect journal with the scenario. An agent’s completion claim does not count as evidence.",
    points: [[49, 81, "Task"], [158, 48, "State"], [158, 112, "Journal"], [284, 81, "Score"], [390, 81, "Gate"]],
    paths: ["M49 81 H82 Q107 81 116 62 T158 48 H182 C227 48 228 81 284 81 H390", "M49 81 H82 Q107 81 116 99 T158 112 H182 C227 112 228 81 284 81"],
  },
  "matching-engine-java": {
    title: "Commit before matching.",
    summary: "One sequence feeds the book and its replay.",
    description: "The command journal is authoritative. The engine still returns the committed book and accepts cancellations when diagnostic storage fails.",
    points: [[52, 48, "Order"], [152, 48, "Journal"], [258, 48, "Book"], [361, 100, "Replay"]],
    paths: ["M52 48 H258", "M152 48 C182 48 183 100 231 100 H361", "M258 48 H304 Q361 48 361 100"],
  },
  "trading-simulator-java": {
    title: "Reconcile every fill.",
    summary: "Cash and lots move in exact units.",
    description: "Matching output changes the ledger only after validation. The browser reads the committed portfolio revision.",
    points: [[47, 76, "Order"], [155, 44, "Fill"], [155, 116, "Cancel"], [278, 76, "Ledger"], [390, 76, "Portfolio"]],
    paths: ["M47 76 C97 76 103 44 155 44 S238 76 278 76 H390", "M47 76 C97 76 103 116 155 116 S238 76 278 76"],
  },
  "event-driven-order-processing": {
    title: "Replay without repeating effects.",
    summary: "Durable commands. One verified terminal state.",
    description: "A simplified behavior map: the order saga publishes durable Kafka commands, consumes replies from the service-owned databases and reaches fulfillment or compensation. The verified packaged workflow retained the same business effects after restart and full event replay.",
    points: [[45, 80, "Order"], [135, 80, "Kafka"], [238, 38, "Reserve"], [238, 114, "Payment"], [389, 80, "Terminal"]],
    paths: ["M45 80 H135 C173 80 192 38 238 38 H265 C317 38 334 80 389 80", "M135 80 C173 80 192 114 238 114 H265 C317 114 334 80 389 80"],
  },
  "production-platform": {
    title: "Close the operational loop.",
    summary: "Deploy, observe, recover.",
    description: "The project is intended to make releases observable and repeatable and to rehearse rollbacks. This map is a design under development, not evidence of a live deployment.",
    points: [[49, 67, "Build"], [154, 67, "Deploy"], [279, 67, "Observe"], [388, 119, "Rollback"]],
    paths: ["M49 67 H279 C338 67 324 119 388 119", "M388 119 H188 Q154 119 154 94 V67"],
  },
  "python-code-analyzer": {
    title: "Follow the imports.",
    summary: "An import cycle becomes a report.",
    description: "Static imports form a directed graph. The analyzer detects cycles without running project code and writes deterministic output.",
    points: [[61, 77, "Module A"], [164, 40, "Module B"], [165, 125, "Module C"], [371, 80, "Report"]],
    paths: ["M61 77 Q109 39 164 40 Q199 79 165 125 Q107 125 61 77", "M165 125 C236 125 254 80 371 80"],
  },
  "security-log-analyzer": {
    title: "Correlate the evidence.",
    summary: "Raw events become an explainable alert.",
    description: "The offline CLI normalizes SSH log timestamps, groups events in windows and records the evidence behind each alert. Validation used synthetic data.",
    points: [[48, 43, "SSH logs"], [48, 115, ""], [185, 80, "UTC window"], [374, 80, "Alert + proof"]],
    paths: ["M48 43 H99 Q136 43 148 66 Q160 80 185 80 H374", "M48 115 H99 Q136 115 148 95 Q160 80 185 80"],
  },
  "snapshot-backup-engine": {
    title: "Publish only durable snapshots.",
    summary: "Two versions can reuse the same file bytes.",
    description: "Unchanged content is reused by SHA-256. A complete SQLite manifest is published only after the referenced objects are durable. The picture shows reuse, not a storage benchmark.",
    points: [[50, 42, "Version 1"], [50, 119, "Version 2"], [201, 80, "SHA-256"], [385, 80, "Manifest"]],
    paths: ["M50 42 H94 Q131 42 150 66 Q169 80 201 80 H385", "M50 119 H94 Q131 119 150 98 Q169 80 201 80"],
  },
  "python-dsa": {
    title: "Reason, then test.",
    summary: "A typed solution meets examples and edge cases.",
    description: "The collection contains 30 practice exercises and 207 passing pytest tests. For several exercises, a brute-force solution acts as a reference on small inputs.",
    points: [[47, 81, "Problem"], [185, 42, "Solution"], [185, 120, "Edge cases"], [385, 81, "Tests"]],
    paths: ["M47 81 Q107 81 129 57 T185 42 H221 Q280 42 303 68 T385 81", "M47 81 Q107 81 129 105 T185 120 H221 Q280 120 303 94 T385 81"],
  },
  "api-testing-framework": {
    title: "Check the contract.",
    summary: "Fixtures and edge cases feed an API report.",
    description: "The proposed framework would use HTTPX for requests, OpenAPI and generated cases for validation, and sanitized diagnostics for reporting.",
    points: [[50, 54, "Fixtures"], [50, 117, "Edge cases"], [194, 82, "HTTP + spec"], [385, 82, "Report"]],
    paths: ["M50 54 H113 C157 54 156 82 194 82 H385", "M50 117 H113 C157 117 156 82 194 82"],
  },
  "typescript-multi-tenant-saas": {
    title: "Draw the tenant boundary.",
    summary: "Each organization gets its own scoped path.",
    description: "NestJS checks the role in the current organization before accessing records. PostgreSQL row-level security reinforces the two tenant scopes in the shared database.",
    points: [[55, 45, "Tenant A"], [55, 117, "Tenant B"], [211, 45, "Role check"], [211, 117, "Role check"], [371, 45, "A records"], [371, 117, "B records"]],
    paths: ["M55 45 H371", "M55 117 H371"],
  },
  "distributed-systems-reliability-testing": {
    title: "Run the failure experiment.",
    summary: "Baseline, bounded fault, recovery.",
    description: "The lab establishes a baseline, injects a bounded fault, restores the dependency, and checks durable invariants. This diagram shows the experiment sequence, not a production measurement.",
    points: [[48, 83, "Baseline"], [191, 115, "Inject fault"], [309, 81, "Restore"], [401, 59, "Verify"]],
    paths: ["M48 83 H108 Q150 83 156 105 T191 115 Q240 115 261 88 T309 81 Q354 81 362 68 T401 59"],
  },
  "automated-infrastructure-cicd": {
    title: "Gate the release.",
    summary: "Promote one archive; keep data through rollback.",
    description: "Versioned infrastructure and release checks gate the promotion of the immutable archive. A rollback changes the application artifact, not the database. The sequence shows local simulation, not production behavior.",
    points: [[46, 48, "Infra plan"], [46, 114, "Build checks"], [202, 81, "Gate"], [371, 81, "Release"]],
    paths: ["M46 48 H121 C164 48 164 81 202 81 H371", "M46 114 H121 C164 114 164 81 202 81"],
  },
  "fraud-detection-ml-service": {
    title: "Score only what is in scope.",
    summary: "Validate, then return a score or an explicit refusal.",
    description: "The inference boundary validates synthetic transaction inputs before passing supported cases to the versioned model. No real fraud accuracy is implied.",
    points: [[50, 82, "Request"], [195, 82, "Validate"], [374, 49, "Score"], [374, 116, "Unscorable"]],
    paths: ["M50 82 H195", "M195 82 H265 Q305 82 310 49 H374", "M195 82 H265 Q305 82 310 116 H374"],
  },
  "multi-tenant-saas-platform": {
    title: "Scope each workspace.",
    summary: "The role check and database enforce the same tenant boundary.",
    description: "A Java service applies membership and roles before accessing tenant-scoped PostgreSQL records. The two paths are kept separate.",
    points: [[52, 48, "Tenant A"], [52, 114, "Tenant B"], [211, 48, "Role check"], [211, 114, "Role check"], [371, 48, "A records"], [371, 114, "B records"]],
    paths: ["M52 48 H371", "M52 114 H371"],
  },
  "postgresql-migration-lab": {
    title: "Migrate without losing the source.",
    summary: "Backfill cents, validate both amounts, then switch reads.",
    description: "The decimal EUR column remains authoritative. Trigger updates and a restartable backfill keep the cents column derived from it. Validation gates the V2 read switch; the retained decimal column remains available for V1 rollback.",
    points: [[55, 74, "Decimal EUR"], [158, 74, "Backfill"], [267, 74, "Validate"], [374, 111, "V1 rollback"], [374, 45, "V2 reads"]],
    paths: ["M55 74 H267 C320 74 322 45 374 45", "M374 45 H404 Q419 45 419 62 V95 Q419 111 404 111 H374"],
  },
};

export function getProjectDiagram(slug: string): ProjectDiagram {
  if (!Object.hasOwn(diagrams, slug)) throw new Error(`Missing diagram for project: ${slug}`);
  return diagrams[slug];
}
