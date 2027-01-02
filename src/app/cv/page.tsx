import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "CV | William Decatoire",
  description: "English and French CVs and cover letters for junior software engineering and Python / Java backend development roles.",
  alternates: { canonical: "/cv" },
};

const repositories = [
  { slug: "python-dsa", title: "Python DSA", detail: "30 Python problems covering core data structures and algorithms, with worked explanations, complexity notes and tests." },
  { slug: "python-code-analyzer", title: "Python Code Analyzer", detail: "Static import graphs, iterative cycle detection and deterministic JSON reports. 685 tests passed in the 17 December 2026 verification; a public source snapshot is linked in the case study." },
  { slug: "fraud-detection-ml-service", title: "Fraud Detection ML Service", detail: "Trained and evaluated logistic regression and a PyTorch MLP using a dataset of 60,000 synthetic transactions. The selected logistic regression model powers the local scoring API. Experimental results do not establish real fraud accuracy." },
];

export default function CvPage() {
  return (
    <main id="main" className={`shell ${styles.page}`}>
      <Link href="/" className="back-link">← Back to portfolio</Link>
      <header className={styles.header}>
        <p className="eyebrow">William Decatoire</p>
        <h1>Curriculum vitae</h1>
        <p>Junior Software Engineer · Backend Python / Java<br />French citizen (EU) · Available immediately<br />Open to international relocation at my own expense · On-site, hybrid or remote</p>
      </header>
      <section className={styles.section} aria-labelledby="cv-downloads">
        <h2 id="cv-downloads">Download my CV</h2>
        <p>One A4 page. Available in English and French.</p>
        <div className={styles.downloads}>
          <a href="/cv/William_Decatoire_CV_Software_Engineer_EN.pdf" download lang="en">Software Engineer CV (English) <span>PDF ↗</span></a>
          <a href="/cv/William_Decatoire_CV_Software_Engineer_FR.pdf" download lang="fr">CV Software Engineer (français) <span>PDF ↗</span></a>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="cover-letters">
        <h2 id="cover-letters">Cover letters</h2>
        <p>English and French versions outlining my background, availability and international mobility.</p>
        <div className={styles.downloads}>
          <a href="/cv/William_Decatoire_Cover_Letter_EN.pdf" download lang="en">Cover letter (English) <span>PDF ↗</span></a>
          <a href="/cv/William_Decatoire_Cover_Letter_FR.pdf" download lang="fr">Lettre de motivation (français) <span>PDF ↗</span></a>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="cv-featured">
        <h2 id="cv-featured">Start with the evidence</h2>
        <ul className={styles.projects}>
          <li><Link href="/projects/payment-ledger-system">Payment &amp; Ledger System ↗</Link><p>Atomic transfers, a double-entry ledger, and recovery after a simulated provider timeout. Related: <Link href="/projects/postgresql-migration-lab">PostgreSQL Migration Lab ↗</Link>.</p></li>
          <li><Link href="/projects/matching-engine-java">Matching Engine ↗</Link><p>Java 21, price-time FIFO, bounded concurrent admission and deterministic PostgreSQL journal replay.</p></li>
          <li><Link href="/projects/trading-simulator-java">Trading Simulator ↗</Link><p>Simulated trading with exact-cent accounting, isolated accounts and a React / TypeScript dashboard.</p></li>
          <li><Link href="/projects/distributed-systems-reliability-testing">Distributed Systems Reliability Testing ↗</Link><p>Real PostgreSQL and Redis checks, controlled dependency failures and a bounded load smoke test.</p></li>
          <li><Link href="/projects/ai-task-execution-platform">AI Task Execution Platform ↗</Link><p>Durable workers, bounded tool execution, and recovery verified with simulated providers. Related: <Link href="/projects/agent-evaluation-lab">Agent Evaluation Lab ↗</Link>.</p></li>
          <li><Link href="/projects/automated-infrastructure-cicd">Automated Infrastructure &amp; CI/CD ↗</Link><p>Reproducible local delivery, immutable artifacts, rollback and a separate PostgreSQL restore drill.</p></li>
          <li><Link href="/workflow">Agentic development with Claude Code and Codex ↗</Link><p>From acceptance criteria to separate review and automated verification.</p></li>
        </ul>
      </section>
      <section className={styles.section} aria-labelledby="cv-certification-goals">
        <h2 id="cv-certification-goals">Certification goals</h2>
        <p>Target certifications; not yet earned.</p>
        <ul className={styles.projects}>{site.certificationGoals.map((goal) => <li key={goal.code}><a href={goal.href}>{goal.code} — {goal.title}</a></li>)}</ul>
      </section>
      <section className={styles.section} aria-labelledby="cv-projects">
        <h2 id="cv-projects">Explore the projects</h2>
        <p>Additional engineering work and algorithm practice. Public repositories are linked where available.</p>
        <ul className={styles.projects}>
          {repositories.map((project) => (
            <li key={project.slug}>
              <a href={project.slug === "python-code-analyzer" ? "/projects/python-code-analyzer" : `https://github.com/WYLLLY/${project.slug}`}>{project.title} <span aria-hidden="true">↗</span></a>
              <p>{project.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
