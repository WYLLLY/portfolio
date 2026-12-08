# PRD — Engineering Portfolio
Status: proposed product requirements for the public portfolio.

## Problem and users
A recruiter should be able to identify the engineer's focus, see credible project evidence and download the correct CV without needing an account.

## Scope
English-first home and case studies, project status and architecture notes, GitHub links, accessible navigation, French and English CV PDFs and a contact route. No marketing claims beyond verifiable demonstrations.

## Acceptance criteria
- Home communicates name and focus, then leads to featured projects and the project grid; dimensions and diagrams remain readable on mobile.
- Payment & Ledger and agent development are easy to find. Projects marked completed are traceable to a repo or verified demo, and proposed work is visibly different.
- CV links return PDFs in the indicated language, names and contact details are consistent, and repo links resolve for a signed-out user where public access is promised.
- Public pages load over HTTPS. No credentials, form handlers or data store are introduced without review. If uploads or forms are later introduced, document the applicable limits and privacy behavior before publication.

## Out of scope
Public access to private source, publishing private findings, or implying a production deployment for a local lab.
