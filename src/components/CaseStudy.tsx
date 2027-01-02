import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import { ProjectCaseDiagram } from "./ProjectDiagram";
import { ProjectArchitecture } from "./ProjectArchitecture";
import { CaseStudyFrame } from "./CaseStudyFrame";

export function CaseStudySection({ title, children, wide = false, id }: {
  title: string; children: ReactNode; wide?: boolean; id?: string;
}) {
  const headingId = id ?? `section-${title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`;
  return (
    <section className={wide ? "case-section case-section-wide" : "case-section"} aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
      <div className="case-section-body">{children}</div>
    </section>
  );
}

export function CaseStudy({ project, architecture, architectureTitle = "System Architecture", architectureId, children }: {
  project: Project; architecture?: ReactNode; architectureTitle?: string; architectureId?: string; children?: ReactNode;
}) {
  return (
    <CaseStudyFrame project={project}>
      <ProjectCaseDiagram project={project} />

      <div className="development-note">
        <span className="note-marker" aria-hidden="true" />
        <p>{project.status === "completed"
          ? project.completionNote
          : project.status === "planned"
            ? "This project is planned. Implementation has not started. The sections below describe intended scope and future validation, with no completed work or test results claimed."
            : project.progressNote ?? "This project is in development. The sections below describe its intended scope and validation plan. Implementation evidence will be added as the work progresses."}</p>
      </div>

      <div className="case-content">
        <CaseStudySection title={project.sectionLabels?.overview ?? "Overview"}><p>{project.overview}</p></CaseStudySection>
        <CaseStudySection title={project.sectionLabels?.challenge ?? "Engineering Challenge"}><p>{project.challenge}</p></CaseStudySection>
        <CaseStudySection title={architectureTitle} id={architectureId} wide>{architecture ?? <ProjectArchitecture project={project} />}</CaseStudySection>
        {children}
        {project.plan && <>
          <CaseStudySection title="Technical & Business Goals"><ul>{project.plan.goals.map((goal) => <li key={goal}>{goal}</li>)}</ul></CaseStudySection>
          <CaseStudySection title="Proposed Technology Stack"><ul>{project.plan.stack.map((technology) => <li key={technology}>{technology}</li>)}</ul></CaseStudySection>
          <CaseStudySection title="Proposed Architecture">
            <figure className="planned-architecture">
              <figcaption>PLANNED SYSTEM / CONCEPTUAL FLOW</figcaption>
              <ol aria-label="Proposed architecture flow">{project.plan.architecture.map((node, index) => (
                <li key={node.label}><span className="project-focus">{String(index + 1).padStart(2, "0")}{index > 0 && " / ↓"}</span><h3>{node.label}</h3><p>{node.detail}</p></li>
              ))}</ol>
              <p>{project.plan.architectureNote}</p>
            </figure>
          </CaseStudySection>
          <CaseStudySection title="Technical Challenges & Skills"><ul>{project.plan.challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}</ul></CaseStudySection>
          <CaseStudySection title="Development Strategy"><ol>{project.plan.development.map((step) => <li key={step}>{step}</li>)}</ol></CaseStudySection>
        </>}
        <CaseStudySection title={project.sectionLabels?.scope ?? (project.status === "completed" ? "Implemented Scope" : "Planned Scope")}>
          <ul>{project.scope.map((item) => <li key={item}>{item}</li>)}</ul>
        </CaseStudySection>
        <CaseStudySection title={project.sectionLabels?.validation ?? (project.status === "completed" ? "Verification Results" : "Validation Plan")}>
          <ul>{project.validation.map((item) => <li key={item}>{item}</li>)}</ul>
        </CaseStudySection>
        {project.verifiedSections?.map((section) => (
          <CaseStudySection key={section.title} title={section.title}>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </CaseStudySection>
        ))}
        {project.evidence && project.evidence.length > 0 ? (
          <CaseStudySection title="Project Evidence">{project.evidence.map((item) => (
            <div key={`${item.kind}-${item.title}`}><h3>{item.kind}: {item.title}</h3><p>{item.description}</p>{item.href && <p><a className="inline-link" href={item.href}>View {item.kind.toLowerCase()} ↗</a></p>}</div>
          ))}</CaseStudySection>
        ) : project.plan && (
          <CaseStudySection title="Future Evidence"><p>Results, measured metrics, demonstrations and screenshots will be added after implementation and verification. None are available yet.</p></CaseStudySection>
        )}
        {project.plan && !project.repository && project.repositoryVisibility !== "private" && <CaseStudySection title="Repository"><p>A GitHub repository link will be added when available.</p></CaseStudySection>}
        {(project.repository || project.repositoryVisibility === "private") && (
          <CaseStudySection title="Repository">
            {project.repositoryVisibility === "private"
              ? <p>This repository is private and is not publicly accessible.</p>
              : <p><a className="inline-link" href={project.repository}>View project repository <span aria-hidden="true">↗</span></a></p>}
          </CaseStudySection>
        )}
      </div>
    </CaseStudyFrame>
  );
}
