import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import { StatusBadge } from "./StatusBadge";

export function CaseStudyFrame({
  project, title, deck, children, action, details = [], index,
}: {
  project: Project;
  title?: ReactNode;
  deck?: string;
  children: ReactNode;
  action?: ReactNode;
  details?: readonly { label: string; value: ReactNode }[];
  index?: string;
}) {
  const dsa = project.category === "dsa";
  const collection = dsa ? "/#dsa" : "/#projects";
  const detailRows = details.length ? details : [{ label: "Focus", value: project.focus }];
  return (
    <main id="main" className="ledger-page">
      <div className="ledger-wrap shell">
        <Link href={collection} className="ledger-back"><span aria-hidden="true">←</span> {dsa ? "DSA collection" : "Selected projects"}</Link>
        <header className={title ? "ledger-hero" : "ledger-hero case-hero"}>
          <div className="ledger-hero-main">
            <p className="ledger-kicker">{index && index + " / "}Personal Engineering Project{project.plan && ` / Project ${project.plan.projectNumber}`}</p>
            <h1>{title ?? project.title}</h1>
            <p className="ledger-deck">{deck ?? project.summary}</p>
            {action}
          </div>
          <aside className="ledger-hero-aside case-meta" aria-label="Project details">
            <div className="ledger-aside-status"><span>PROJECT STATUS</span><StatusBadge status={project.status} /></div>
            {detailRows.map(({ label, value }) => (
              <div className="ledger-aside-field" key={label}><span>{label.toUpperCase()}</span><p>{value}</p></div>
            ))}
          </aside>
        </header>
        {children}
        <Link href={collection} className="ledger-bottom-link"><span aria-hidden="true">←</span> {dsa ? "Back to DSA collection" : "Back to selected projects"}</Link>
      </div>
    </main>
  );
}
