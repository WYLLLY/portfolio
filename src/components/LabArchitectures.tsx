import { ArchitectureExplorer } from "./ArchitectureExplorer";

export function AgentEvaluationArchitecture() {
  return <ArchitectureExplorer
    nodes={[
      { id: "scenario", number: "01", label: "Scenario fixture", detail: "Each versioned scenario starts in a fresh SQLite database. Strategies get the task and tools, not expected outcomes or the fault script." },
      { id: "tools", number: "02", label: "Bounded tools", detail: "The simulator executes the supported operations and injects deterministic faults. Python strategies are trusted code, not sandboxed plugins." },
      { id: "journal", number: "03", label: "Effect journal", detail: "An append-only SQLite journal records attempts and effects independently of the strategy’s final message." },
      { id: "score", number: "04", label: "Independent scorer", detail: "The scorer compares exact domain state, effects and required observations. Even an unsuccessful write attempt can fail a read-only case." },
      { id: "gate", number: "05", label: "Regression gate", detail: "The gate verifies compatible evidence and compares matched cases. A regressed case blocks the candidate even if its aggregate score improves." },
    ]}
    initialNodeId="score"
    flowLabel="Scenario → evidence → decision"
    scenarioLabel="Agent evaluation scenarios"
    scenarioLabels={{ success: "Guarded run", failure: "False completion", timeout: "Lost response" }}
    traceLabel="EVALUATION TRACE"
    description="Follow the observed effects, not the agent’s claim."
    note="These are simplified traces of synthetic runs. The lost-response example is a separate PostgreSQL replay of AI Task Execution, not one of the 14 SQLite evaluation scenarios."
    scenarios={{
      success: {
        eyebrow: "01 / SCRIPTED CONTROL",
        heading: "Verify what was done.",
        steps: ["Run the guarded strategy against a fresh scenario.", "Compare the observed state and journal to the case expectations.", "The guarded strategy passed all 14 synthetic scenarios."],
        outcome: "Expected state and effects match",
        trace: ["fixture → fresh SQLite state", "tool → record attempts and effects", "scorer → verify state and effects"],
      },
      failure: {
        eyebrow: "02 / NO-OP CONTROL",
        heading: "Saying “Completed” is not evidence.",
        steps: ["The no-op says the task is complete without calling a tool.", "The scorer evaluates the unchanged state independently.", "The no-op passed one case and regressed on 13 compared with the guarded control."],
        outcome: "Regression gate blocks the candidate",
        trace: ["strategy → reports completion", "journal → no tool effects", "comparison → 13 regressions"],
      },
      timeout: {
        eyebrow: "03 / SEPARATE UPSTREAM REPLAY",
        heading: "Recover without writing twice.",
        steps: ["The AI Task Execution demo persists a report effect before the response is lost.", "The isolated replay examines persisted PostgreSQL evidence.", "The stored payload, invocation journal and terminal receipt agree."],
        outcome: "One persisted report effect",
        trace: ["report tool → persist effect", "response → lost", "replay → reconcile payload, journal and receipt"],
      },
    }}
  />;
}

export function MigrationArchitecture() {
  return <ArchitectureExplorer
    nodes={[
      { id: "source", number: "01", label: "Decimal source", detail: "The decimal EUR column remains authoritative throughout this local migration and its rollback window." },
      { id: "trigger", number: "02", label: "Write trigger", detail: "A PostgreSQL trigger derives integer cents from decimal EUR for new and changed amounts while V1 writers keep operating." },
      { id: "backfill", number: "03", label: "Batch backfill", detail: "Restartable batches populate missing cents on older rows. Committed work remains in place if a worker stops." },
      { id: "parity", number: "04", label: "Parity check", detail: "Before routing reads to V2, validate that every row has cents and that its value exactly matches the decimal EUR amount." },
      { id: "reads", number: "05", label: "Read routing", detail: "Switch reads to V2 only after parity. Keep the decimal column and trigger so reads can return to V1 without reversing the schema." },
    ]}
    initialNodeId="parity"
    flowLabel="Expand → backfill → validate → switch"
    scenarioLabel="Migration scenarios"
    scenarioLabels={{ success: "Read cutover", failure: "Read rollback", timeout: "Interrupted backfill" }}
    traceLabel="MIGRATION TRACE"
    description="Follow the two representations of the same payment amount."
    note="These traces describe the disposable local lab with synthetic traffic. They do not establish production availability or zero downtime."
    scenarios={{
      success: {
        eyebrow: "01 / VERIFIED CUTOVER",
        heading: "Change reads only after parity.",
        steps: ["Add the cents column and derive cents on new writes.", "Backfill older rows and check exact equivalence.", "Route reads to V2 while retaining the decimal source."],
        outcome: "V2 reads integer cents",
        trace: ["PostgreSQL → add cents column", "backfill → commit missing cents", "validation → exact parity", "routing → V2"],
      },
      failure: {
        eyebrow: "02 / REHEARSED ROLLBACK",
        heading: "Return to the old read path.",
        steps: ["After cutover, the decimal column remains authoritative.", "Switch read traffic back to V1 while keeping the trigger.", "The lab verifies rollback without schema reversal or write replay."],
        outcome: "V1 reads decimal EUR again",
        trace: ["V2 → reads cents", "routing → switch to V1", "schema → unchanged"],
      },
      timeout: {
        eyebrow: "03 / WORKER INTERRUPTION",
        heading: "Keep committed progress.",
        steps: ["The first 200-row backfill batch commits.", "Stop the separate worker and restart the backfill.", "Recheck full parity before routing reads to V2."],
        outcome: "Backfill resumes from committed progress",
        trace: ["batch → 200 rows committed", "worker → stopped", "worker → restarted", "validation → exact parity"],
      },
    }}
  />;
}
