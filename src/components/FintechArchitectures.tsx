import { ArchitectureExplorer } from "./ArchitectureExplorer";

export function MatchingEngineArchitecture() {
  return <ArchitectureExplorer
    nodes={[
      { id: "api", number: "01", label: "REST API", detail: "The API accepts limit orders, bounded market orders and cancellations with command identifiers for exact retries." },
      { id: "sequencer", number: "02", label: "Sequencer", detail: "A bounded queue admits commands to a single state worker, which fixes the order of application." },
      { id: "journal", number: "03", label: "Command journal", detail: "The PostgreSQL writer commits each new command before applying it. Restart replays the persisted sequence." },
      { id: "book", number: "04", label: "Order book", detail: "The Java core matches by price and time priority. Partial fills leave eligible residual quantities at their price level." },
      { id: "events", number: "05", label: "Snapshots and events", detail: "Clients read committed books and receive best-effort events. Diagnostic snapshot writes use a separate PostgreSQL session." },
    ]}
    initialNodeId="book"
    flowLabel="Admit → persist → match → publish"
    scenarioLabel="Matching engine scenarios"
    scenarioLabels={{ success: "Partial fill", failure: "Diagnostic fault", timeout: "Restart" }}
    traceLabel="MATCHING TRACE"
    description="Follow an order, a read-side fault, or a recovery from the durable log."
    note="These traces represent a local, single-writer demonstration with fictional instruments."
    scenarios={{
      success: {
        eyebrow: "01 / PRICE–TIME PRIORITY",
        heading: "Keep the resting remainder.",
        steps: ["The first resting order at the best price trades first.", "The execution uses the resting price.", "The unfilled maker quantity stays in the book."],
        outcome: "The residual remains available",
        trace: ["REST → admit the taker order", "journal → commit the command", "core → fill at the resting price", "book → retain the residual"],
      },
      failure: {
        eyebrow: "02 / ISOLATED DIAGNOSTICS",
        heading: "A diagnostic error leaves cancellation available.",
        steps: ["A diagnostic PostgreSQL write fails.", "The engine returns the committed snapshot and logs the error.", "The writer commits the next cancellation."],
        outcome: "The cancellation is stored once",
        trace: ["diagnostics → write fails", "book → return committed snapshot", "writer → persist cancellation"],
      },
      timeout: {
        eyebrow: "03 / JOURNAL REPLAY",
        heading: "Restore the book before taking new work.",
        steps: ["The process restarts.", "The engine replays the ordered command journal.", "A retry with the original identifier returns the original result reconstructed during replay."],
        outcome: "Replay restores the same book",
        trace: ["process → restart", "journal → replay in sequence", "retry → return the original result"],
      },
    }}
  />;
}

export function TradingSimulatorArchitecture() {
  return <ArchitectureExplorer
    nodes={[
      { id: "dashboard", number: "01", label: "React dashboard", detail: "The interface submits authenticated orders and displays cash, positions, holds and P&L." },
      { id: "api", number: "02", label: "Trading API", detail: "The Spring Boot API validates current generation and idempotency before changing the account." },
      { id: "matching", number: "03", label: "Matching core", detail: "The pinned Matching Engine core determines fills in the account’s seeded market." },
      { id: "ledger", number: "04", label: "Settlement and journal", detail: "Under a PostgreSQL row lock, settlement applies exact-cent movements and persists the validated candidate." },
      { id: "stream", number: "05", label: "Portfolio stream", detail: "WebSocket clients receive complete portfolio snapshots only after commit." },
    ]}
    initialNodeId="ledger"
    flowLabel="Submit → match → settle → stream"
    scenarioLabel="Trading simulator scenarios"
    scenarioLabels={{ success: "Settle a fill", failure: "Journal limit", timeout: "Lost response" }}
    traceLabel="PORTFOLIO TRACE"
    description="Follow how fills, cancellations and retries affect an account."
    note="All balances and executions shown by these traces are simulated."
    scenarios={{
      success: {
        eyebrow: "01 / CASH AND LOTS",
        heading: "Settle the fill in integer cents.",
        steps: ["Reserve cash for the buy order.", "Apply the actual execution price and quantity.", "Update cash, position and any hold for the remainder."],
        outcome: "The portfolio reflects the fill",
        trace: ["API → reserve cash", "core → return the fill", "settlement → update cash and lots", "stream → show committed state"],
      },
      failure: {
        eyebrow: "02 / CANCEL AT CAPACITY",
        heading: "Release an open order’s reservation.",
        steps: ["The journal reaches the placement limit.", "New placements stop. Open orders remain cancellable.", "Settlement releases the cash or lot hold and preserves the fill history."],
        outcome: "The reservation is released",
        trace: ["journal → placement limit reached", "API → accept valid cancellation", "settlement → release the remaining hold"],
      },
      timeout: {
        eyebrow: "03 / IDEMPOTENT REPLAY",
        heading: "Retry after losing the response.",
        steps: ["The first order commits before the response is lost.", "The browser reuses the same idempotency key.", "The service returns the current committed portfolio revision without another fill."],
        outcome: "One order outcome is reflected",
        trace: ["API → commit the order", "response → lost", "retry → read the committed snapshot"],
      },
    }}
  />;
}
