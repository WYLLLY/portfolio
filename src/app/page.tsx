import Link from "next/link";
import { ProjectCardDiagram } from "@/components/ProjectDiagram";
import { ProjectRow } from "@/components/ProjectRow";
import { StatusBadge } from "@/components/StatusBadge";
import { getProject, projects, type Project } from "@/content/projects";
import { site } from "@/content/site";

const engineeringProjects = projects.filter((project) => project.category !== "dsa");
const dsaProjects = projects.filter((project) => project.category === "dsa");
function getFeaturedProject(slug: string) {
  const project = getProject(slug);
  if (!project || project.category === "dsa") {
    throw new Error(`Invalid featured engineering project: ${slug}`);
  }
  return project;
}

const payment = getFeaturedProject("payment-ledger-system");
const ai = getFeaturedProject("ai-task-execution-platform");
const reliability = getFeaturedProject("distributed-systems-reliability-testing");
const infrastructure = getFeaturedProject("automated-infrastructure-cicd");
const featuredSlugs = new Set([payment.slug, reliability.slug, ai.slug, infrastructure.slug]);
const statuses = ["completed", "in-development", "planned"] as const;
const additionalProjects = statuses.flatMap((status) => engineeringProjects.filter((project) => project.status === status && !featuredSlugs.has(project.slug)));
const completedCount = engineeringProjects.filter((project) => project.status === "completed").length;
const developingCount = engineeringProjects.filter((project) => project.status === "in-development").length;
const plannedCount = engineeringProjects.filter((project) => project.status === "planned").length;
const agenticWorkflow = [
  { title: "Specify", detail: "Write down the invariants, failure cases and acceptance tests before delegating." },
  { title: "Implement", detail: "Give Claude Code or Codex a bounded task and use failing tests to guide the change." },
  { title: "Review", detail: "Use a separate review session to check the diff, assumptions and missing tests." },
  { title: "Verify", detail: "Run the suite against real dependencies and inspect the results before merging." },
];

function AdditionalProjectCard({ project, index, full }: { project: Project; index: number; full: boolean }) {
  const number = String(index + 5).padStart(2, "0");
  const wide = index % 4 === 0 || index % 4 === 3;
  const variant = full ? "home-production-project" : wide ? "home-order-project" : "home-ai-project";
  const arrow = <span className="home-link-arrow" aria-hidden="true">↗</span>;
  const copy = <div><h3>{project.title}</h3><p>{project.summary}</p></div>;

  return (
    <Link className={variant + " home-project-link home-additional-project"} href={"/projects/" + project.slug}>
      <div className={full ? "home-production-heading" : "home-card-overline"}>
        <span>{number} / {project.focus}</span>
        <StatusBadge status={project.status} />
      </div>
      {full ? (
        <div className="home-production-body">{copy}<ProjectCardDiagram project={project} />{arrow}</div>
      ) : (
        <>
          <ProjectCardDiagram project={project} />
          <div className="home-card-bottom">{copy}{arrow}</div>
        </>
      )}
    </Link>
  );
}

export default function Home() {
  return (
    <main id="main" className="home-page">
      <section className="home-hero shell" aria-labelledby="home-title">
        <div className="home-hero-topline">
          <span>Independent engineering portfolio</span>
          <span>Selected work · 2026</span>
        </div>
        <div className="home-hero-grid">
          <div className="home-hero-identity">
            <p className="home-hero-kicker"><span className="home-kicker-mark" aria-hidden="true" /><span>{site.name} <span className="home-kicker-separator" aria-hidden="true">/</span> {site.role}</span></p>
            <h1 id="home-title">Systems that<br /><em>hold.</em></h1>
          </div>
          <div className="home-hero-position">
            <span className="home-rail-label">AVAILABLE NOW · SELF-FUNDED RELOCATION</span>
            <p className="home-hero-deck">{site.headline}</p>
            <div className="home-hero-proof">
              <span className="home-rail-label">PAYMENT / FAILURE RECOVERY</span>
              <p>When the simulated provider times out, funds stay reserved. The worker reconciles the result or flags the payment for review.</p>
            </div>
            <div className="home-hero-actions">
              <Link href={"/projects/" + payment.slug} className="home-hero-primary">Explore Payment &amp; Ledger <span aria-hidden="true">↗</span></Link>
              <Link href="/cv" className="home-hero-secondary">View CV <span aria-hidden="true">↗</span></Link>
            </div>
            <a href="#agentic-development" className="home-hero-workflow">How I use Claude Code &amp; Codex <span aria-hidden="true">↘</span></a>
          </div>
        </div>
        <div className="home-hero-baseline" aria-label="Engineering focus">
          <span>Correctness</span><span>Failure recovery</span><span>Operational clarity</span>
        </div>
      </section>

      <section className="home-projects shell" id="projects" aria-labelledby="projects-title">
        <div className="home-section-header">
          <div>
            <p className="home-section-index">01 / SELECTED WORK</p>
            <h2 id="projects-title">Systems, examined closely.</h2>
          </div>
          <p>{completedCount} completed projects. {developingCount} in development. {plannedCount} planned.<br />All are personal engineering work.<br /><Link href="/maintenance" className="inline-link">November maintenance reports</Link></p>
        </div>

        <div className="home-project-grid">
          <Link className="home-featured-project home-project-link" href={"/projects/" + payment.slug}>
            <div className="home-featured-copy">
              <div className="home-project-overline"><span>01 / FEATURED CASE STUDY</span><StatusBadge status={payment.status} /></div>
              <h3>{payment.title}</h3>
              <p>{payment.summary}</p>
              <div className="home-project-foot"><span>Financial correctness · FastAPI · PostgreSQL</span><span className="home-link-arrow" aria-hidden="true">↗</span></div>
            </div>
            <ProjectCardDiagram project={payment} />
          </Link>

          <Link className="home-order-project home-project-link" href={"/projects/" + reliability.slug}>
            <div className="home-card-overline"><span>02 / RELIABILITY ENGINEERING</span><StatusBadge status={reliability.status} /></div>
            <ProjectCardDiagram project={reliability} />
            <div className="home-card-bottom"><div><h3>{reliability.title}</h3><p>{reliability.summary}</p></div><span className="home-link-arrow" aria-hidden="true">↗</span></div>
            <span className="home-project-disclaimer">Controlled failures / measured recovery</span>
          </Link>

          <Link className="home-ai-project home-project-link" href={"/projects/" + ai.slug}>
            <div className="home-card-overline"><span>03 / AI BACKEND</span><StatusBadge status={ai.status} /></div>
            <ProjectCardDiagram project={ai} />
            <div className="home-card-bottom"><div><h3>{ai.title}</h3><p>{ai.summary}</p></div><span className="home-link-arrow" aria-hidden="true">↗</span></div>
            <span className="home-project-disclaimer">Bounded tool calling / durable execution</span>
          </Link>

          <Link className="home-production-project home-project-link" href={"/projects/" + infrastructure.slug}>
            <div className="home-production-heading"><span>04 / PRODUCTION ENGINEERING</span><StatusBadge status={infrastructure.status} /></div>
            <div className="home-production-body"><div><h3>{infrastructure.title}</h3><p>{infrastructure.summary}</p></div><ProjectCardDiagram project={infrastructure} /><span className="home-link-arrow" aria-hidden="true">↗</span></div>
            <span className="home-project-disclaimer">Local release gates / rollback and restore</span>
          </Link>
          {additionalProjects.map((project, index) => (
            <AdditionalProjectCard key={project.slug} project={project} index={index} full={index === additionalProjects.length - 1} />
          ))}
        </div>
      </section>

      <section className="home-dsa shell" id="dsa" aria-labelledby="dsa-title">
        <div className="home-section-header">
          <div><p className="home-section-index">02 / ALGORITHM PRACTICE</p><h2 id="dsa-title">Data Structures &amp; Algorithms</h2></div>
          <p>Python exercises, worked explanations and tests. A separate collection for practising problem-solving fundamentals.</p>
        </div>
        <div className="project-list">{dsaProjects.map((project, index) => <ProjectRow key={project.slug} project={project} index={index} />)}</div>
      </section>

      <section className="home-engineering shell" id="engineering" aria-labelledby="engineering-title">
        <div className="home-section-header">
          <div><p className="home-section-index">03 / ENGINEERING</p><h2 id="engineering-title">How I work.</h2></div>
          <p>Systems are shaped by the decisions that remain sound when conditions change.</p>
        </div>
        <div className="home-agentic" id="agentic-development" aria-labelledby="agentic-title">
          <div className="home-agentic-heading">
            <div><p className="home-section-index">WORKFLOW / CLAUDE CODE + CODEX</p><h3 id="agentic-title">Agentic development.</h3></div>
            <p>I delegate implementation, not engineering judgment. I define what must hold, review the work separately, and check the result against tests.</p>
          </div>
          <ol className="home-agentic-steps">
            {agenticWorkflow.map(({ title, detail }, index) => (
              <li key={title}><span className="home-rail-label" aria-hidden="true">0{index + 1}</span><h4>{title}</h4><p>{detail}</p></li>
            ))}
          </ol>
          <Link className="home-inline-link" href={"/projects/" + payment.slug}>See the decisions in Payment <span aria-hidden="true">↗</span></Link> <Link className="home-hero-secondary home-workflow-detail" href="/workflow">Read the full workflow <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="home-engineering-grid">
          <p className="home-engineering-intro">I focus on backend engineering with Python, building reliable APIs and data-intensive systems.</p>
          <div className="home-capabilities" aria-label="Engineering skills">
            <div><h3>Backend focus</h3><p>FastAPI, PostgreSQL, SQLAlchemy, Redis, and asynchronous processing. My work spans API design, data modeling, transactions, concurrency, idempotency, authentication, testing, and durable AI workflows with validated tool calling.</p></div>
            <div><h3>Testing &amp; delivery</h3><p>Linux, Git, Docker, pytest, Ruff, mypy, and GitHub Actions. I use real PostgreSQL and Redis in integration tests where the project requires them.</p></div>
            <div><h3>Certification goals</h3><p>Targeting {site.certificationGoals.map((goal, index) => <span key={goal.code}>{index > 0 ? " and " : ""}<a className="inline-link" href={goal.href}>{goal.code} — {goal.title}</a></span>)}. These are goals, not certifications already earned.</p></div>
            <div><h3>Currently developing</h3><p>I am building practical experience with message queues, observability, cloud infrastructure, Terraform, Kubernetes, and production operations.</p></div>
          </div>
        </div>
      </section>

      <section className="home-contact shell" id="contact" aria-labelledby="contact-title">
        <p className="home-section-index">04 / CONTACT</p>
        <div className="home-contact-grid"><h2 id="contact-title">Let&apos;s talk<br /><em>engineering.</em></h2><div><p>Interested in discussing a Software or Backend Engineering opportunity?</p><a className="home-contact-email" href={"mailto:" + site.email}>{site.email} <span aria-hidden="true">↗</span></a><a className="home-inline-link" href={site.github}>View GitHub profile <span aria-hidden="true">↗</span></a></div></div>
      </section>
    </main>
  );
}
