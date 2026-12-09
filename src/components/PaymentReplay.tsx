"use client";

import { useState } from "react";
import styles from "./PaymentReplay.module.css";

type Step = 0 | 1 | 2 | 3;

const testSource = "https://github.com/WYLLLY/payment-ledger-system/blob/d7c1a228acb4001e546a6be0bbbce2864761776e/tests/integration/test_transfers.py#L355-L393";
const countsSource = "https://github.com/WYLLLY/payment-ledger-system/blob/d7c1a228acb4001e546a6be0bbbce2864761776e/tests/integration/test_transfers.py#L87-L96";

const headings = ["Ready to replay", "Two calls, same input", "One unique slot", "Same response, one transfer"] as const;
const nextStep: Record<Step, Step> = { 0: 1, 1: 2, 2: 3, 3: 1 };

export function PaymentReplay() {
  const [step, setStep] = useState<Step>(0);
  const controlLabel = step === 0 ? "Start replay" : step === 3 ? "Replay from start" : "Next step";

  return (
    <section id="demo" className={styles.demo} aria-labelledby="payment-demo-title">
      <header className={styles.heading}>
        <p className="ledger-section-index">DEMO / ABOUT 90 SECONDS</p>
        <h2 id="payment-demo-title">Two calls. One transfer.</h2>
        <p>What happens when the same transfer is submitted twice at once? Step through the result of a real PostgreSQL integration test.</p>
      </header>

      <div className={styles.panel}>
        <div className={styles.panelTop}><span>TRANSFER IDEMPOTENCY</span><span>{step === 0 ? "READY" : `STEP ${step} / 3`}</span></div>
        <div className={styles.panelBody} aria-live="polite" aria-atomic="true">
          <h3>{headings[step]}</h3>
          {step === 0 && <p>Two concurrent service calls race to make one transfer. Follow the inputs, the database claim, and the final rows.</p>}
          {step === 1 && <>
            <p>A test barrier lets both threads start the same call. Each passes the same owner, idempotency key and transfer payload.</p>
            <div className={styles.cards} role="list" aria-label="Concurrent calls">
              <div role="listitem"><span>CALL A</span><strong>key: <code>same</code></strong></div>
              <div role="listitem"><span>CALL B</span><strong>key: <code>same</code></strong></div>
            </div>
            <p>Shared amount: <strong>60,000 EUR minor units</strong> (€600).</p>
          </>}
          {step === 2 && <>
            <p>PostgreSQL allows one idempotency record per owner, operation and key. The transaction that claims it commits the transfer, ledger journal, audit event and stored response together.</p>
            <p>The other transaction waits for the claim. With the same request fingerprint, it reads the stored response instead of writing another transfer. Either call can win.</p>
          </>}
          {step === 3 && <>
            <div className={styles.cards} role="list" aria-label="Returned statuses">
              <div role="listitem"><span>CALL A</span><strong>201</strong></div>
              <div role="listitem"><span>CALL B</span><strong>201</strong></div>
            </div>
            <p><strong>Same stored response body</strong> for both calls. The test checks the final PostgreSQL row counts:</p>
            <ul className={`${styles.cards} ${styles.counts}`} aria-label="Database row counts">
              <li><strong>1</strong><span>Transfer</span></li>
              <li><strong>1</strong><span>Transfer journal</span></li>
              <li><strong>1</strong><span>Transfer-created audit event</span></li>
              <li><strong>1</strong><span>Idempotency record</span></li>
            </ul>
          </>}
        </div>
        <div className={styles.controls}>
          <button type="button" onClick={() => setStep(nextStep[step])}>{controlLabel} <span aria-hidden="true">→</span></button>
        </div>
      </div>

      <footer className={styles.evidence}>
        <a className="inline-link" href={testSource}>Open the PostgreSQL integration test</a>
        <a className="inline-link" href={countsSource}>See how the rows are counted</a>
        <p>This browser replay is illustrative. It does not run the test, call the backend, or move real money. The original fixture invokes the Python service directly; it does not test concurrent HTTP traffic, a bank integration, or production performance.</p>
      </footer>
    </section>
  );
}
