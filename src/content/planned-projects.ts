import type { Project } from "./projects";

// Editorial plans only. Add evidence after implementation and verification.
export const plannedProjects: Project[] = [
  {
    "slug": "api-testing-framework",
    "title": "API Testing Framework — Python",
    "summary": "A planned REST API testing framework for contracts, generated edge cases, OpenAPI validation and automated reports.",
    "focus": "API quality & test automation",
    "status": "planned",
    "overview": "A reusable Python framework is planned to help teams check REST APIs consistently. It would bring transport helpers, contract checks and generated test data into one workflow, while keeping service-specific assertions separate from the shared core.",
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
      "scope": "Planned Features",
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
    "repository": "https://github.com/WYLLLY/api-qa-framework",
    "repositoryVisibility": "private"
  },
  {
    "slug": "typescript-multi-tenant-saas",
    "title": "Multi-Tenant SaaS Platform — Full Stack",
    "summary": "A planned B2B SaaS platform for organizations, tenant isolation, role-based access, billing and a management dashboard.",
    "focus": "Full stack & tenant isolation",
    "status": "planned",
    "overview": "A TypeScript B2B SaaS application is planned around organizations and their members. The proposed dashboard would let teams manage access and subscriptions through a shared product, with explicit boundaries between tenants.",
    "challenge": "A shared database and application make accidental cross-tenant access a central risk. Membership, roles, queries, background work and billing events would all need a trustworthy organization context.",
    "scope": [
      "Organization creation, membership invitations and organization switching.",
      "Authentication and server-side RBAC for organization-scoped operations.",
      "Tenant-scoped records and a dashboard for membership and account management.",
      "Stripe test-mode subscriptions and verified, idempotent webhook processing."
    ],
    "validation": [
      "Unit test role decisions and subscription transitions, including denied operations.",
      "Use real PostgreSQL integration tests for tenant boundaries, migrations and concurrent requests.",
      "Run browser journeys for authentication, organization switching and denied access; replay signed Stripe test events for duplicate and out-of-order delivery."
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
        "Add billing in Stripe test mode after isolation tests pass, then review end-to-end account journeys."
      ]
    },
    "repository": "https://github.com/WYLLLY/typescript-multi-tenant-saas",
    "repositoryVisibility": "private"
  },
  {
    "slug": "distributed-systems-reliability-testing",
    "title": "Distributed Systems Reliability Testing — Python",
    "summary": "A planned resilience testing platform for fault injection, concurrency, idempotence, data consistency and controlled load.",
    "focus": "Distributed systems & reliability",
    "status": "planned",
    "overview": "A Python testing platform is planned to exercise a controlled distributed reference system. Repeatable experiments would combine injected network faults, concurrent requests and state checks to make recovery behavior observable.",
    "challenge": "A request timeout does not establish whether an operation committed. Reliability experiments must observe durable state and repeated effects, while distinguishing system failures from noise introduced by the test harness.",
    "scope": [
      "Versioned experiment scenarios for latency, connection interruption and dependency unavailability.",
      "Concurrent request and retry campaigns to inspect idempotence and data integrity.",
      "Controlled Locust load profiles with a baseline, bounded duration and cleanup.",
      "Prometheus measurements and Grafana dashboards for experiment observation."
    ],
    "validation": [
      "Unit test scenario configuration, scheduling decisions and state-oracle logic.",
      "Run real PostgreSQL, Redis and Toxiproxy integration experiments with fault removal guaranteed in teardown.",
      "Repeat baseline and fault runs under documented hardware and load conditions; report latency distributions, errors and invariant violations only after measurement."
    ],
    "sectionLabels": {
      "scope": "Planned Features",
      "validation": "Testing Strategy"
    },
    "plan": {
      "projectNumber": 10,
      "goals": [
        "Business goal: turn recovery assumptions into repeatable experiments with reviewable evidence.",
        "Technical goal: compare observed behavior against explicit idempotency and consistency invariants."
      ],
      "stack": [
        "Python",
        "pytest",
        "Locust",
        "Toxiproxy",
        "Redis",
        "PostgreSQL",
        "Prometheus",
        "Grafana"
      ],
      "architecture": [
        {
          "label": "pytest experiment controller",
          "detail": "A scenario would define setup, fault timing, invariants and teardown."
        },
        {
          "label": "Locust / Toxiproxy",
          "detail": "Load generation and network proxies would exercise a disposable reference service."
        },
        {
          "label": "Reference system & stores",
          "detail": "PostgreSQL and Redis would provide observable durable and ephemeral state."
        },
        {
          "label": "Invariant checks & observation",
          "detail": "State probes and Prometheus / Grafana would support a contextual experiment report."
        }
      ],
      "architectureNote": "Proposed experiment loop: establish a baseline, inject a bounded fault, restore the dependency, then check recovery and durable invariants. This diagram does not represent measured behavior.",
      "challenges": [
        "Coordinate faults and requests without relying on fragile fixed sleeps.",
        "Define an independent state oracle and distinguish process recovery from data correctness.",
        "Develop skills in concurrency, failure analysis, load design and observability."
      ],
      "development": [
        "Write experiment hypotheses, safety bounds and cleanup rules before creating a disposable reference system.",
        "Start with one idempotent operation and one network fault; add concurrency only after deterministic checks work.",
        "Add bounded load profiles and dashboards after baseline and recovery assertions are repeatable."
      ]
    }
  },
  {
    "slug": "automated-infrastructure-cicd",
    "title": "Automated Infrastructure & CI/CD — DevOps",
    "summary": "A planned infrastructure project for reproducible provisioning, secure delivery, monitoring and rehearsed rollback.",
    "focus": "Infrastructure & delivery automation",
    "status": "planned",
    "overview": "An automated delivery environment is planned for a small reference application. Infrastructure definitions, host configuration and release workflows would document how an environment is provisioned, updated, observed and recovered.",
    "challenge": "An automated deployment is useful only when changes are reviewable and failure recovery is understood. Configuration drift, exposed secrets and incompatible application or database versions can make a successful pipeline misleading.",
    "scope": [
      "Versioned Terraform or OpenTofu definitions and Ansible host configuration.",
      "Docker packaging and GitHub Actions validation and release workflows.",
      "Nginx routing, TLS configuration and application health checks.",
      "Trivy security scanning, monitoring integration and documented rollback procedures."
    ],
    "validation": [
      "Run formatting, configuration validation, infrastructure plan review and shell or workflow checks where applicable.",
      "Check Ansible repeatability, container health, Nginx configuration and secret redaction in an isolated environment.",
      "Inject a failed release and rehearse rollback; verify application availability and data compatibility, retaining logs and scan findings with their limits."
    ],
    "sectionLabels": {
      "scope": "Planned Features",
      "validation": "Testing Strategy"
    },
    "plan": {
      "projectNumber": 11,
      "goals": [
        "Business goal: make delivery and recovery repeatable, with fewer undocumented manual steps.",
        "Technical goal: connect infrastructure plans, host configuration, security checks and health-gated releases."
      ],
      "stack": [
        "Linux",
        "Terraform / OpenTofu",
        "Ansible",
        "Docker",
        "GitHub Actions",
        "Nginx",
        "Trivy"
      ],
      "architecture": [
        {
          "label": "Reviewed infrastructure plan",
          "detail": "Terraform or OpenTofu would describe the target environment; the tool and provider remain to be selected."
        },
        {
          "label": "Host configuration",
          "detail": "Ansible would configure Linux hosts, Docker and Nginx repeatably."
        },
        {
          "label": "Build & security gates",
          "detail": "GitHub Actions would test, build and scan versioned application images with Trivy."
        },
        {
          "label": "Release, observe & recover",
          "detail": "Health checks and monitoring would inform promotion or a rehearsed rollback."
        }
      ],
      "architectureNote": "Proposed delivery flow. Provisioning and releases would have separate permissions. Hosting provider, monitoring tools and release topology remain design decisions.",
      "challenges": [
        "Handle state, least-privilege credentials and secret delivery without exposing values in logs.",
        "Design rollback around schema compatibility and data preservation rather than assuming an old image is enough.",
        "Develop skills in Linux operations, IaC, configuration management and delivery risk assessment."
      ],
      "development": [
        "Choose a bounded reference environment, cost limits and a state-storage strategy before provisioning.",
        "Validate infrastructure and configuration locally, then exercise a disposable environment.",
        "Add deployment health gates, monitoring and failure drills before documenting release and rollback procedures."
      ]
    }
  }
];
