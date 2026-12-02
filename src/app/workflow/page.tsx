import Link from "next/link";

export const metadata = {
  title: "Agentic development | William Decatoire",
  alternates: { canonical: "/workflow" },
};
const steps = [
  ["Specify", "State the invariants, the failure cases, and how the change will be tested."],
  ["Delegate", "Give Claude Code or Codex a bounded task. Start with a failing test where it helps specify the behavior."],
  ["Review", "Have a separate review session check the diff for broken assumptions and missing regression tests. I decide which findings to act on."],
  ["Verify", "Run checks against the relevant dependencies and read the results before merging."],
];

export default function WorkflowPage() {
  return (
    <main id="main" className="home-page workflow-page">
      <div className="shell">
        <Link className="back-link" href="/">← Back to portfolio</Link>
        <header className="workflow-hero">
          <p className="home-section-index">ENGINEERING WORKFLOW / CLAUDE CODE + CODEX</p>
          <h1>Agentic<br /><em>development.</em></h1>
          <p>I delegate implementation, not engineering judgment. I define what must hold and check that it still holds when things fail.</p>
        </header>
        <section className="home-agentic workflow-panel" aria-labelledby="process">
          <p className="home-section-index">01 / MY PROCESS</p>
          <h2 id="process">From spec to verified change.</h2>
          <ol className="home-agentic-steps">
            {steps.map(([title, detail], i) => <li key={title}><span className="home-rail-label">0{i + 1}</span><h3>{title}</h3><p>{detail}</p></li>)}
          </ol>
        </section>
        <section className="workflow-proof" aria-labelledby="workflow-proof">
          <div><p className="home-section-index">02 / PAYMENT &amp; LEDGER SYSTEM</p><h2 id="workflow-proof">Prove the edge case.</h2></div>
          <div><p>Two concurrent calls with the same idempotency key should create only one transfer. An integration test races both calls against real PostgreSQL and checks that they return the same result and that only one transfer and journal entry are created.</p><Link className="home-inline-link" href="/projects/payment-ledger-system">Read the Payment case study <span aria-hidden="true">↗</span></Link> <Link className="home-hero-secondary" href="/cv">View CV <span aria-hidden="true">↗</span></Link></div>
        </section>
      </div>
    </main>
  );
}
