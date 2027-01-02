import { ArchitectureExplorer, type ArchitectureScenario, type ScenarioKey } from "./ArchitectureExplorer";
import type { Project } from "@/content/projects";

type Pair = readonly [string, string];
type Scenario = { label: string; heading: string; outcome: string; stages: readonly Pair[] };
type Diagram = { flow: string; description: string; nodes: readonly [Pair, Pair, Pair, Pair, Pair]; scenarios: readonly [Scenario, Scenario, Scenario] };
const diagrams: Record<string, Diagram> = {
  "event-driven-order-processing": {
    flow: "Accept → outbox → Kafka → saga → terminal", description: "Explore the verified local five-service workflow. This is a simplified architecture map, not a production performance chart.",
    nodes: [["Order API", "Validate the canonical idempotency key and persist the order with its outgoing command."], ["PostgreSQL outbox", "Persist each command and W3C context atomically with the local business state."], ["Kafka workflow", "Deliver keyed events at least once; stable IDs preserve identity on replay."], ["Independent workers", "Inventory, simulated payment, fulfillment and notification each own a database, inbox and outbox."], ["Saga & observability", "Guard state/version and causation; preserve uncertainty, compensate safely and follow the same trace across services."]],
    scenarios: [
      {label:"Normal flow",heading:"Reconcile an uncertain payment before completing fulfillment.",outcome:"One simulated charge · FULFILLED",stages:[["order → reserve","Commit the order and reserve stock once."],["payment → reconcile","Resolve the durable simulated provider result without charging twice."],["fulfillment → terminal","Finish the order and journal its notification; the Compose demo reached FULFILLED v4."]]},
      {label:"Duplicate replay",heading:"Replay the same messages after every service restarts.",outcome:"Same business effects after replay",stages:[["outbox → publish","A lost acknowledgement can cause duplicate Kafka delivery."],["inbox → same identity","Deduplicate a stable ID in the local transaction and reject wrong causation."],["replay → inspect","The packaged five-process test restarted all consumers and replayed every event with unchanged durable effects."]]},
      {label:"Compensation",heading:"Refund before releasing inventory after definitive fulfillment failure.",outcome:"Refund confirmed · stock released · CANCELLED",stages:[["payment → confirmed","A definitive simulated charge precedes the failed fulfillment command."],["refund → reconcile","Confirm the fictional refund before requesting inventory release."],["release → cancel","Restore stock exactly once and journal the terminal notification; the Compose demo reached CANCELLED v6."]]},
    ],
  },
  "production-platform": {
    flow:"Pinned releases → isolated services → probes",description:"Follow the local staging platform's demonstrated isolation and recovery.",
    nodes:[["Pinned releases","Docker Compose starts pinned images of the two services."],["Payment API","Payment and its database have their own data network."],["AI control plane","The control plane has its own database; workers and paid providers are disabled."],["Read-only dashboard","Independent readiness probes report errors and latency on loopback."],["Rollback and restore","Restore the original AI image or recover a Payment database into an isolated PostgreSQL instance."]],
    scenarios:[
      {label:"Readiness",heading:"Observe both services independently.",outcome:"Independent readiness observations",stages:[["compose → start releases","Deploy the pinned services in separate networks."],["dashboard → poll Payment","Check its readiness independently."],["dashboard → poll AI","Show both probe results without modifying either service."]]},
      {label:"Isolated failure",heading:"Keep Payment available during an AI release fault.",outcome:"Payment remained ready in the recorded drill",stages:[["AI → deliberate HTTP 503","Replace only the AI container with a controlled failing release."],["Payment → check wallet","Read the same synthetic wallet and check readiness."],["AI → rollback","Restore the original AI image and observe readiness recover."]]},
      {label:"Restore",heading:"Rehearse a database restore separately.",outcome:"Synthetic wallet values matched",stages:[["backup → separate instance","Restore the Payment backup to a network-isolated database."],["PostgreSQL → verify","Compare owner, currency and both balances."],["wallet → matched","Keep this evidence scoped to the one checked synthetic wallet."]]},
    ],
  },
  "python-code-analyzer": {
    flow:"Discover → parse → resolve → report",description:"Follow static source analysis without importing the inspected code.",
    nodes:[["Source discovery","Enumerate source files deterministically and map paths to module identities."],["Python AST","Decode and parse files without running them."],["Import resolution","Resolve filesystem references where possible and keep uncertain candidates explicit."],["Graph and metrics","Use iterative Tarjan for cycles and document structural and coupling metrics."],["Text and JSON","Report stable results and publish JSON atomically with source protection."]],
    scenarios:[
      {label:"Find cycle",heading:"Report a real directed witness.",outcome:"Static cycle witness reported",stages:[["files → parse imports","Read the AST of each discovered source."],["graph → resolve edges","Retain provenance for explicit references."],["Tarjan → cycle witness","Find cyclic components and report an actual path."]]},
      {label:"Ambiguous import",heading:"Preserve uncertainty instead of guessing.",outcome:"Ambiguity remains explicit",stages:[["source → conflicting identity","A module can match multiple candidates."],["resolver → retain candidates","Do not decide by filesystem order."],["report → uncertainty","Expose unresolved or ambiguous portions of the graph."]]},
      {label:"Malformed file",heading:"Keep a partial result honest.",outcome:"Partial report with unknown metrics",stages:[["source → parse error","One local source file cannot be parsed."],["analysis → continue","Preserve facts from other readable files."],["JSON → partial status","Retain unknown metrics rather than inventing values."]]},
    ],
  },
  "security-log-analyzer": {
    flow:"Read logs → normalize → correlate → report",description:"Explore local SSH log analysis with explainable evidence and bounded claims.",
    nodes:[["Local SSH logs","Read local OpenSSH authentication records without a network service."],["Typed parser","Recognize supported rsyslog envelopes and authentication events."],["UTC normalization","Normalize timestamps and safely merge ordered files."],["Correlation rules","Check repeated failures, account diversity and successes following repeated failures."],["Evidence report","Include supporting events, diagnostics and atomic JSON publication."]],
    scenarios:[
      {label:"Repeated failures",heading:"Correlate events in a configured window.",outcome:"Explainable alert with supporting events",stages:[["log → parse records","Extract authentication events and source references."],["window → correlate","Apply the configured rule to the event sequence."],["report → evidence","Output the rule identifier and supporting events."]]},
      {label:"Malformed line",heading:"Expose partial analysis.",outcome:"Diagnostics accompany partial results",stages:[["line → invalid data","A line cannot be normalized reliably."],["parser → diagnostic","Record uncertainty rather than fabricating a timestamp."],["report → partial","Make partial analysis explicit."]]},
      {label:"Output failure",heading:"Avoid destroying an existing report.",outcome:"Existing output protected by atomic publication",stages:[["report → prepare JSON","Create a deterministic result."],["publication → error","The replacement cannot be published safely."],["output → preserve","Keep the previous output intact."]]},
    ],
  },
  "distributed-systems-reliability-testing": {
    flow:"Baseline → inject → recover → verify",description:"Follow a disposable reference-service reliability experiment, not a production benchmark.",
    nodes:[["Load and test driver","Locust and tests drive bounded synthetic traffic."],["FastAPI reference service","The reference API owns the application behavior under test."],["PostgreSQL and Redis","Inspect durable effects and dependency behavior directly."],["Toxiproxy","Introduce controlled dependency faults and restore connectivity."],["Observability","Prometheus, Grafana and assertions expose readiness, recovery and consistency."]],
    scenarios:[
      {label:"Baseline",heading:"Establish the baseline before injecting faults.",outcome:"Baseline observations recorded",stages:[["driver → bounded traffic","Start a controlled run in an isolated stack."],["API → handle requests","Observe reference-service behavior."],["metrics → record","Keep the baseline for comparison."]]},
      {label:"Dependency fault",heading:"Check recovery, not just HTTP status.",outcome:"Recovery and durable effects checked",stages:[["Toxiproxy → inject fault","Fail a dependency in a controlled way."],["dependency → restore","Restore connectivity and let work recover."],["PostgreSQL → verify","Check state and repeated effects against the expected result."]]},
      {label:"Concurrent retry",heading:"Distinguish a timeout from a failed commit.",outcome:"Idempotency verified against state",stages:[["request → timeout","The response alone cannot establish commit status."],["client → retry","Exercise repeated and concurrent requests."],["database → reconcile","Inspect the durable result for unintended duplication."]]},
    ],
  },
  "automated-infrastructure-cicd": {
    flow:"Build → validate → promote → recover",description:"Explore artifact promotion and the distinct rollback and restore drills.",
    nodes:[["OpenTofu and Ansible","Version local environment and host configuration."],["Immutable release","Build and verify one release archive before promotion."],["Docker and Nginx","Run the reference application in separately configured environments."],["Monitoring","Observe releases and faults with private metrics, dashboards and alerts."],["PostgreSQL recovery","Keep data during application rollback; restore from backup for data loss."]],
    scenarios:[
      {label:"Promote",heading:"Promote the exact tested artifact.",outcome:"Same release artifact across environments",stages:[["build → release archive","Create a single immutable release."],["gate → verify","Run the release checks before promotion."],["environment → deploy","Promote that archive rather than rebuilding it."]]},
      {label:"Rollback",heading:"Rollback the app without replacing data.",outcome:"Previous application artifact restored",stages:[["release → fails","The newly deployed application is unsuitable."],["deployment → previous artifact","Redeploy the prior release."],["PostgreSQL → keep data","Do not treat the application rollback as database recovery."]]},
      {label:"Restore",heading:"Recover data and resume pending work.",outcome:"Pending synthetic order replayed once",stages:[["database → restore backup","Run the separate database recovery procedure."],["worker → resume","Recover pending work from the restored state."],["verification → check effect","Verify the one synthetic order did not duplicate."]]},
    ],
  },
  "fraud-detection-ml-service": {
    flow:"Synthetic data → experiment → artifact → score",description:"Follow a reproducible local scoring experiment; no real-world fraud performance is claimed.",
    nodes:[["Synthetic transactions","Use generated fixtures for reproducible model experiments."],["Model comparison","Compare logistic regression and a PyTorch MLP."],["Versioned artifact","Select the saved logistic regression model for inference."],["FastAPI validation","Validate requests and explicitly reject unsupported inputs."],["Read-only score","Return a score for valid synthetic inputs without changing transaction state."]],
    scenarios:[
      {label:"Score input",heading:"Score a valid synthetic transaction.",outcome:"Valid score from the selected artifact",stages:[["HTTP → valid fixture","Submit a supported feature vector."],["model → inference","Use the selected saved model."],["API → score","Return the read-only result."]]},
      {label:"Invalid input",heading:"Reject an out-of-domain request.",outcome:"Invalid request rejected",stages:[["HTTP → boundary input","Submit an unsupported value."],["API → validate","Check the supported domain before inference."],["response → reject","Do not silently assign a score."]]},
      {label:"Reproduce",heading:"Compare API output to the saved model.",outcome:"Synthetic scores matched the saved model",stages:[["fixture → known features","Use documented synthetic cases."],["artifact → reference score","Evaluate the selected artifact directly."],["HTTP → compare","Compare predictions with the reference result."]]},
    ],
  },
  "multi-tenant-saas-platform": {
    flow:"HTTPS → workspace roles → tasks → scoped data",description:"Explore the local Java workspace and its tenant-access boundaries.",
    nodes:[["React workspace","User interface for projects, tasks and organization switching."],["Spring Boot API","Modular Java monolith handles workspace operations."],["Roles and membership","Verify organization invitations, membership and role-scoped access."],["Versioned task state","Represent project and task updates with version checks."],["PostgreSQL and recovery","Persist organization-scoped state and rehearse a disposable restore."]],
    scenarios:[
      {label:"Edit task",heading:"Update a task within the active workspace.",outcome:"Scoped task update",stages:[["browser → authenticated request","Select the task in the active organization."],["API → check membership","Validate workspace and role permissions."],["task → versioned update","Persist the eligible task change."]]},
      {label:"Wrong tenant",heading:"Keep organization data separate.",outcome:"Cross-tenant access is not authorized",stages:[["request → another organization","A user references another workspace."],["authorization → check scope","Check the user's organization and role."],["API → deny access","Do not expose another tenant's protected task."]]},
      {label:"Restore drill",heading:"Rehearse recovery in a disposable database.",outcome:"Local recovery drill verified",stages:[["backup → disposable restore","Restore data in a controlled local environment."],["workspace → inspect state","Check the recovered application state."],["tests → verify","Use the retained local test and restore evidence."]]},
    ],
  },
  "python-dsa": {
    flow:"Read → model → solve → verify → explain",description:"Follow the problem-solving workflow behind the exercise collection.",
    nodes:[["Problem statement","Read the constraints, expected inputs and outputs."],["Invariant and pattern","Choose a suitable data structure or algorithmic invariant."],["Typed Python solution","Implement a solution with precise state transitions."],["Reference and edge cases","Exercise examples, edge inputs and small reference comparisons where available."],["Complexity explanation","Document why the solution works and its time and space tradeoffs."]],
    scenarios:[
      {label:"Solve",heading:"Choose a pattern from the constraints.",outcome:"Solution and explanation",stages:[["problem → constraints","Understand the input size and expected result."],["pattern → invariant","Choose and maintain a useful invariant."],["solution → explanation","Record the algorithm and its complexity."]]},
      {label:"Edge case",heading:"Challenge the invariant with boundaries.",outcome:"Boundary behavior checked",stages:[["input → duplicates or empty","Choose a relevant adversarial case."],["test → assert expected result","Check the result and boundary handling."],["reasoning → refine","Explain why the state transition holds."]]},
      {label:"Reference check",heading:"Compare an optimized approach on small cases.",outcome:"Reference comparison on applicable exercises",stages:[["input → small case","Generate a manageable test case."],["reference → brute force","Calculate the expected answer using a simpler method."],["optimized → compare","Check equivalence for exercises with a reference."]]},
    ],
  },
  "api-testing-framework": {
    flow:"pytest → HTTPX → contract → evidence",description:"Explore the same reusable API QA checks across separate local services.",
    nodes:[["pytest driver","Run common checks and service-specific assertions."],["HTTPX client","Exercise actual HTTP interfaces over TCP."],["OpenAPI and Hypothesis","Validate contracts and generate relevant edge cases."],["Reference and echo APIs","Run an isolated FastAPI/PostgreSQL reference API and an independent echo service."],["JUnit, Allure and coverage","Publish isolated report artifacts and enforce an independent core branch-coverage gate."]],
    scenarios:[
      {label:"Contract check",heading:"Verify HTTP and schema together.",outcome:"HTTP contract assertions recorded",stages:[["pytest → request","Send a real HTTP request to the service."],["OpenAPI → validate","Check response status and schema expectations."],["report → result","Record the test outcome separately from coverage."]]},
      {label:"Generated case",heading:"Exercise boundary behavior.",outcome:"Generated cases evaluated",stages:[["Hypothesis → inputs","Generate boundary and varied data."],["HTTPX → send","Exercise the reference API's contract."],["assertions → inspect","Compare observed behavior to the relevant expectation."]]},
      {label:"Second API",heading:"Prove framework reuse on an independent service.",outcome:"Two echo API checks passed in documented demo",stages:[["echo → separate stack","Start the independent service over real TCP."],["framework → reusable checks","Run the generic HTTP checks without task-specific fixtures."],["reports → isolate","Publish the separate verified results."]]},
    ],
  },
  "typescript-multi-tenant-saas": {
    flow:"HTTPS → BFF → authorization → scoped database",description:"Follow local tenant boundaries, scoped tasks and simulated billing.",
    nodes:[["Caddy and Next.js","Terminate local HTTPS and expose the browser UI and backend-for-frontend."],["NestJS API","Own business rules and authorize requests."],["Tenant membership","Check organization membership and role before access."],["Prisma and PostgreSQL","Row-level security adds a second tenant boundary."],["Worker and simulator","Handle local email and durable signed synthetic billing events."]],
    scenarios:[
      {label:"Switch tenant",heading:"Scope records to the active organization.",outcome:"Workspace data stays tenant-scoped",stages:[["browser → switch organization","Select a permitted workspace."],["NestJS → authorize membership","Check the active organization and role."],["PostgreSQL → scoped records","Use the tenant boundary to restrict the result."]]},
      {label:"Cross-tenant request",heading:"Use an independent database boundary.",outcome:"Unauthorized tenant data is not exposed",stages:[["request → mismatched tenant","An attempted access refers to another tenant."],["API → validate authorization","Reject unauthorized access at the application layer."],["database → enforce scope","Row-level security independently scopes records."]]},
      {label:"Duplicate billing",heading:"Handle repeated synthetic billing events.",outcome:"Idempotent local billing handling",stages:[["simulator → signed event","Deliver a synthetic billing event."],["worker → repeat event","Exercise a repeated delivery under idempotent handling."],["state → verify","Keep the result local without real invoices or payments."]]},
    ],
  },
};

export function ProjectArchitecture({ project }: { project: Project }) {
  const diagram = diagrams[project.slug];
  if (!diagram) throw new Error(`Missing architecture for ${project.slug}`);
  const keys: readonly ScenarioKey[] = ["success", "failure", "timeout"];
  const scenarios = {} as Record<ScenarioKey, ArchitectureScenario>;
  const labels = {} as Record<ScenarioKey, string>;
  keys.forEach((key, index) => {
    const item = diagram.scenarios[index];
    scenarios[key] = { eyebrow: `${String(index + 1).padStart(2, "0")} / ${item.label.toUpperCase()}`, heading: item.heading, outcome: item.outcome, trace: item.stages.map(([trace]) => trace), steps: item.stages.map(([, step]) => step) };
    labels[key] = item.label;
  });
  const node = ([label, detail]: Pair, index: number) => ({ id: `step-${index}`, number: String(index + 1).padStart(2, "0"), label, detail });
  const [first, ...rest] = diagram.nodes;
  const note = project.status === "completed" ? "Illustrative behavior map based on the documented project scope and evidence. It is not a live execution or an additional test result." : "Target design only. These scenarios describe intended behavior and are not evidence of completed implementation or tests.";
  return <ArchitectureExplorer nodes={[node(first,0), ...rest.map((item,index) => node(item,index+1))]} initialNodeId="step-0" scenarios={scenarios} scenarioLabels={labels} flowLabel={diagram.flow} scenarioLabel={`${project.title} scenarios`} traceLabel="BEHAVIOR TRACE" description={diagram.description} note={note} systemLabel={project.status !== "completed" ? "TARGET SYSTEM / DESIGN VIEW" : project.category === "dsa" ? "EXERCISE COLLECTION / SIMPLIFIED VIEW" : undefined} />;
}
