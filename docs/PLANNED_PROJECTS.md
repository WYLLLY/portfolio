# Updating future projects

The four editorial plans live in `src/content/planned-projects.ts` and are included in the shared project registry. They generate homepage entries, static project pages, metadata and sitemap entries through the existing routes. All four appear in the same project list as the existing work, using the same ProjectRow component and continuous display numbering. Project numbers 8 and 9 on the dedicated pages identify the source projects; list numbers reflect portfolio order. Entries with `category: "dsa"` appear in the separate Data Structures & Algorithms section and are excluded from engineering-project counts. The existing Python DSA route remains unchanged.

- Project 8: API Testing Framework; repository `WYLLLY/api-qa-framework`.
- Project 9: Multi-Tenant SaaS Platform; repository `WYLLLY/typescript-multi-tenant-saas`.
- The reliability and infrastructure plans have no repository link until one is confirmed.

These are plans, not implementation claims. Retain `status: "planned"` while that is accurate. Update the status and the development note together when evidence supports a change. The hosting provider, proposed architecture and technology choices can be revised without changing route slugs.

## Content fields

`overview`, `challenge`, `scope` and `validation` describe the problem, planned features and testing strategy. `plan` contains the project number, business and technical goals, technology stack, conceptual architecture, challenges and development strategy. The shared `CaseStudy` renders these using the existing design system.

Add a confirmed `repository` URL and `repositoryVisibility` when a repository becomes available. Private repository links require GitHub access and may return 404 for anonymous visitors; they are not public-source claims. Do not change repository visibility as part of editorial maintenance.

## Adding evidence

The optional `evidence` array supports `Result`, `Metric`, `Demo` and `Screenshot` entries. Each entry has a `title`, `description` and optional `href`. Links can point to an actual demo, report or screenshot; tracked screenshots belong under `public/projects/<slug>/`. Empty evidence is rendered as an explicit future-evidence note, without placeholder metrics or links.

For each real metric, record the measurement date, revision, environment, workload and limitations in its description. Label synthetic data and simulations. Add only working demo and screenshot links. Replace the future-tense copy as implementation is independently verified; remove or revise the future-evidence note and planning architecture label when they no longer describe the project's state. Completed projects can move to the existing case-study format rather than retaining a plan indefinitely.

## Verification

Run `pnpm typecheck`, `pnpm lint` and `pnpm build`. Review the homepage and all four pages at desktop, tablet and narrow mobile widths. Check card navigation, the shared project-list anchor, back links, repository links, architecture reading order and reduced motion. A merge and production publication require separate user approval.
