import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SnapshotCaseStudy } from "@/components/SnapshotCaseStudy";
import { AnalyzerCaseStudy } from "@/components/AnalyzerCaseStudy";
import { CaseStudy } from "@/components/CaseStudy";
import { PaymentCaseStudy } from "@/components/PaymentCaseStudy";
import { AICaseStudy } from "@/components/AICaseStudy";
import { AgentEvaluationArchitecture, MigrationArchitecture } from "@/components/LabArchitectures";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { getSiteUrl } from "@/content/site-url";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.title} | ${site.name}`;
  const description = `${project.status === "completed" ? "A completed" : project.status === "planned" ? "A planned" : "An in-development"} personal engineering project. ${project.summary}`;
  const siteUrl = getSiteUrl();
  const path = `/projects/${slug}`;

  return {
    title,
    description,
    ...(siteUrl ? { alternates: { canonical: path } } : {}),
    openGraph: {
      title,
      description,
      type: "article",
      ...(siteUrl ? { url: `${siteUrl}${path}` } : {}),
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  if (project.slug === "payment-ledger-system") return <PaymentCaseStudy project={project} />;
  if (project.slug === "ai-task-execution-platform") return <AICaseStudy project={project} />;
  if (project.slug === "python-code-analyzer") return <AnalyzerCaseStudy project={project} />;
  if (project.slug === "snapshot-backup-engine") return <SnapshotCaseStudy project={project} />;
  if (project.slug === "production-platform") return (
    <CaseStudy project={project}>
      <p><Link className="inline-link" href="/projects/automated-infrastructure-cicd">See the completed Automated Infrastructure &amp; CI/CD lab ↗</Link></p>
    </CaseStudy>
  );
  if (project.slug === "automated-infrastructure-cicd") return (
    <CaseStudy project={project}>
      <p><Link className="inline-link" href="/projects/production-platform">See how the Production Platform isolates two services ↗</Link></p>
    </CaseStudy>
  );
  if (project.slug === "agent-evaluation-lab") return (
    <CaseStudy project={project}>
      <AgentEvaluationArchitecture />
      <p><Link className="inline-link" href="/projects/ai-task-execution-platform">See the AI Task Execution Platform behind the replay ↗</Link></p>
    </CaseStudy>
  );
  if (project.slug === "postgresql-migration-lab") return (
    <CaseStudy project={project}>
      <MigrationArchitecture />
      <p>Related case study: <Link className="inline-link" href="/projects/payment-ledger-system">Payment &amp; Ledger System</Link> uses integer minor units directly. This lab explores how a separate system could reach that representation without removing the old amount.</p>
    </CaseStudy>
  );
  return <CaseStudy project={project} />;
}
