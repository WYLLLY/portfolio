import type { Project } from "./projects";

// Editorial plans only. Add evidence after implementation and verification.
export const plannedProjects: Project[] = [
  {
    "slug": "api-testing-framework",
    "title": "API Testing Framework — Python",
    "summary": "A Python REST API testing framework in development, with a reusable HTTP test core and OpenAPI contract validation.",
    "focus": "API quality & test automation",
    "status": "in-development",
    "progressNote": "The implementation branch passed CI for HTTP helpers, a PostgreSQL-backed reference API and OpenAPI contract checks. The final framework release and reporting are not yet verified.",
    "overview": "The framework separates reusable HTTP helpers and contract checks from service-specific assertions. A controlled reference API supports integration checks. Generated edge cases and reporting remain part of the planned full workflow.",
    "challenge": "Example-based tests can miss boundary values and contract drift. The design must distinguish a service defect from an invalid test assumption, an unavailable dependency or a malformed API specification.",
    "scope": [
      "Configurable HTTPX clients, authentication fixtures, timeouts and isolated test data.",
      "OpenAPI request and response validation, including documented error responses.",
      "Hypothesis strategies for boundary cases and property-based checks derived from explicit API assumptions.",
      "Automated Allure reports with request context, reproducible inputs and redacted credentials."
    ],
    "validation": [
      "Use HTTPX MockTransport for deterministic transport, timeout and redaction unit tests.",
      "Use deliberately valid and invalid OpenAPI fixtures to test the validator independently.",
      "Run integration checks against a controlled API, retaining failing Hypothesis examples and checking report contents for secret exposure."
    ],
    "sectionLabels": {
      "scope": "Current and Planned Scope",
      "validation": "Testing Strategy"
    },
    "plan": {
      "projectNumber": 8,
      "goals": [
        "Business goal: make API regressions easier to reproduce and review before a release.",
        "Technical goal: provide reusable HTTP and assertion components without coupling the framework to one API."
      ],
      "stack": [
        "Python",
        "pytest",
        "HTTPX",
        "Hypothesis",
        "Allure",
        "OpenAPI"
      ],
      "architecture": [
        {
          "label": "Test suites & fixtures",
          "detail": "Service-specific scenarios would define expected behavior and independent test data."
        },
        {
          "label": "HTTP transport",
          "detail": "HTTPX would issue bounded requests to an explicitly configured target API."
        },
        {
          "label": "Contract & property checks",
          "detail": "OpenAPI validation and Hypothesis would evaluate responses and generated cases."
        },
        {
          "label": "Reports & CI artifacts",
          "detail": "pytest outcomes would feed Allure reports with sanitized diagnostic evidence."
        }
      ],
      "architectureNote": "Proposed test flow. The target API would remain external to the framework; generated tests would run only against authorized test environments.",
      "challenges": [
        "Separate transport, specification parsing, strategies and assertions to keep failures explainable.",
        "Design reproducible generated cases, cleanup and safe secret redaction.",
        "Develop skills in reusable Python libraries, API contracts and property-based testing."
      ],
      "development": [
        "Define supported OpenAPI versions, failure categories and extension points before implementation.",
        "Build a small HTTP core test first, then add contract checks and property strategies incrementally.",
        "Exercise a controlled reference API before adding reporting and CI integration."
      ]
    },
    "evidence": [{ "kind": "Result", "title": "Implementation branch checks", "description": "GitHub Actions passed on the implementation branch after the HTTP test core, PostgreSQL reference API and OpenAPI checks were added. This is branch-level evidence, not a released framework." }],
    "repositoryVisibility": "private"
  },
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
