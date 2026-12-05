import type { Project } from "./projects";

// Editorial plans only. Add evidence after implementation and verification.
export const plannedProjects: Project[] = [
  {
    "slug": "typescript-multi-tenant-saas",
    "title": "Multi-Tenant SaaS Platform — Full Stack",
    "summary": "A B2B SaaS project in development for organizations, tenant isolation, role-based access, billing and a management dashboard.",
    "focus": "Full stack & tenant isolation",
    "status": "in-development",
    "progressNote": "The first six implementation milestones are merged. Final release validation is still in progress. This is a private, local project using simulated billing.",
    "overview": "A TypeScript B2B workspace with organizations, scoped permissions, shared projects, tasks and simulated billing. The sections below show the architectural plan; the final local release is still being verified.",
    "challenge": "A shared database and application make accidental cross-tenant access a central risk. Membership, roles, queries, background work and billing events would all need a trustworthy organization context.",
    "scope": [
      "Organization creation, membership invitations and organization switching.",
      "Authentication and server-side RBAC for organization-scoped operations.",
      "Tenant-scoped records and a dashboard for membership and account management.",
      "Simulated subscriptions and verified, idempotent webhook processing."
    ],
    "validation": [
      "Unit test role decisions and subscription transitions, including denied operations.",
      "Use real PostgreSQL integration tests for tenant boundaries, migrations and concurrent requests.",
      "Run browser journeys for authentication, organization switching and denied access; replay signed simulated events for duplicate and out-of-order delivery."
    ],
    "sectionLabels": {
      "scope": "Planned Features",
      "validation": "Testing Strategy"
    },
    "plan": {
      "projectNumber": 9,
      "goals": [
        "Business goal: give an organization one place to manage members, permissions and subscription state.",
        "Technical goal: enforce tenant boundaries through the API and database, with a coherent typed frontend."
      ],
      "stack": [
        "TypeScript",
        "React",
        "Next.js",
        "NestJS",
        "PostgreSQL",
        "Prisma",
        "Stripe"
      ],
      "architecture": [
        {
          "label": "React / Next.js dashboard",
          "detail": "The browser would display organization-scoped views and send authenticated requests."
        },
        {
          "label": "NestJS API & authorization",
          "detail": "The API would resolve membership, check roles and establish tenant context."
        },
        {
          "label": "Prisma / PostgreSQL",
          "detail": "Tenant-scoped persistence would use database isolation policies as an additional boundary."
        },
        {
          "label": "Stripe billing boundary",
          "detail": "Test-mode checkout and signed webhooks would update stored subscription state."
        }
      ],
      "architectureNote": "Proposed component map. Stripe would communicate with the backend, not access tenant data directly; database isolation and connection-pool behavior would need dedicated validation.",
      "challenges": [
        "Prevent cross-tenant reads and writes, including pooled connections and administrative paths.",
        "Reconcile duplicate or out-of-order webhooks with subscription state.",
        "Develop skills in typed full stack delivery, authorization, database isolation and billing integration."
      ],
      "development": [
        "Specify tenant invariants, the RBAC matrix and subscription transitions.",
        "Implement one organization-scoped vertical slice before expanding dashboard features.",
        "Add billing in simulation after isolation tests pass, then review end-to-end account journeys."
      ]
    },
    "evidence": [{ "kind": "Result", "title": "Milestones one through six", "description": "Merged scope includes authentication, tenancy, projects and tasks, simulated billing, dashboards and audit logs. The final release is not yet presented as complete." }],
    "repositoryVisibility": "private"
  },
];
