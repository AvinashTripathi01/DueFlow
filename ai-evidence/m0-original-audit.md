# DueFlow M0 audit

**Recommendation:** Build one synthetic purchase order from clause review through receipt allocation. Give the evaluator two entrances to that journey: an isolated public demo and a genuinely Clerk-protected sample workspace. The main risk is declaring a payment overdue from an invoice date when the contract or its supporting evidence says otherwise.

I read all ten requested files. The working tree was clean on `develop/prototype` at `b0fe98b`. The repository contains planning documents and one design reference. There is no application, package manifest, lockfile or test suite. No files were changed, dependencies installed, accounts created or application tests run.

## 1. Documentation consistency

The PRD, specifications and architecture agree on the core workflow: a person approves clause-linked obligations, then deterministic rules reconcile them against invoices, milestone evidence and receipts. Three discrepancies need correction after review.

| Finding | Proposed correction |
|---|---|
| The specs and decision D009 allow Clerk to fall back to an unavailable state. Your current brief requires sign-up, sign-in, onboarding and a protected workspace. | Make real Clerk a required acceptance item. Keep the unavailable state for resilience. If Clerk cannot be verified, report authentication as incomplete. [Specifications](/home/avinash/Projects/DueFlow/specs.md:23) |
| Decision D006 calls workspace-wide Nordic Yellow a proposal. Your brief confirms it. README and memory also describe two local design references, but only Nordic Yellow is present. | Record the confirmed direction and correct the inventory. The absent, unselected reference does not block work. [Decisions](/home/avinash/Projects/DueFlow/decisions.md:12) · [README](/home/avinash/Projects/DueFlow/README.md:6) |
| The design expects returning users to skip onboarding, while the architecture permits an entirely transient authenticated sample. | Persist only an onboarding-complete flag scoped to the verified Clerk user. Keep financial sample edits session-only and label their lifetime. [Design](/home/avinash/Projects/DueFlow/design.md:41) · [Architecture](/home/avinash/Projects/DueFlow/architecture.md) |

## 2. Critical issues and proposed corrections

| Issue | Smallest correction |
|---|---|
| **An omitted clause and a missing invoice are different failures.** An engine that starts from extracted rows cannot detect a clause the extractor skipped. | Show clauses 7.1–7.3 beside the proposed schedule. Let the reviewer add a missed obligation and confirm coverage before approval. Generate missing-invoice alerts from the approved schedule. |
| **Invoice submission has no explicit evidence in the fixture.** Clause 7.2 starts the clock at delivery and QA, but separately requires invoice submission. An accounting record alone cannot establish that condition. | Add a dated, verifiable submission record. Delivery can have a calculated due date of 10 Dec while collection remains blocked. Preserve both dates and the review note when correcting the accounting discrepancy. [Fixture and rules](/home/avinash/Projects/DueFlow/specs.md:27) |
| **Final-invoice coverage is ambiguous.** Clause 7.3 specifies final acceptance and a 45-day period. It does not state an invoice requirement, yet the fixture expects a missing accounting record. | Explicitly label expected invoice coverage as a synthetic accounting policy with its own source. Before acceptance, show a planned coverage gap. A missing final acceptance keeps the due date unknown. |
| **An allocation limit can hide an overbill.** Capping a ₹3,75,000 invoice at the ₹3,50,000 obligation could make the row look matched. The receipt CSV also leaves unclear whether an unallocated receipt may have a blank obligation ID. | Preserve the full invoice and surface the ₹25,000 variance. Accept an identifiable receipt with no mapping into an unallocated list. Only a confirmed allocation changes the balance. [Allocation rules](/home/avinash/Projects/DueFlow/architecture.md:53) · [CSV contract](/home/avinash/Projects/DueFlow/specs.md:52) |

## 3. Recommended technology and isolation

Keep the proposed single Next.js App Router application with React, TypeScript, Tailwind and `@clerk/nextjs`. Use one pure reconciliation function, integer paise, calendar dates and an explicit evaluation date. Both workspaces can share that function and immutable fixtures. Give each its own mutable state. SQLite, a separate API service and a component library add little to this demonstration.

**Verified environment:** Codex desktop has access to the project. Node `22.22.2`, npm `10.9.7` and Git `2.56.1` are available. Node meets Next.js’s documented `20.9` minimum. Neither standard Clerk key variable was set in the audit process. Development-instance access and runtime connectivity remain unverified. [Next.js installation requirements](https://nextjs.org/docs/app/getting-started/installation)

**Clerk is technically feasible.** Scope its provider to account routes, explicitly protect `/app`, and verify the session at every private server operation. Clerk middleware leaves routes public by default. Use a synthetic Clerk test address with development Test mode and email-code verification so the real sign-up flow can run without delivering email. Keep the secret server-side and financial records out of Clerk. `/demo` should work on loopback with external networking blocked, including fonts, and its reset must affect only demo state. [Clerk Next.js quickstart](https://clerk.com/docs/nextjs/getting-started/quickstart) · [Clerk test identities](https://clerk.com/docs/guides/development/testing/test-emails-and-phones)

## 4. Prioritized implementation sequence

1. **Establish the time budget.** Recover actual time already spent, the receipt deadline and the original invoice-first correction excerpt. The backlog allocates **285 minutes total**, including **75 minutes for implementation**. The time ledger is empty. The full scope cannot honestly be declared feasible until the remaining time is known. [Time ledger](/home/avinash/Projects/DueFlow/memory.md:39) · [Backlog](/home/avinash/Projects/DueFlow/todo.md:14)
2. **Prove the numbers first.** Build the three-clause fixture, review and approval state, reconciliation rules and focused tests. Derive every displayed balance, exception and draft decision from the same result.
3. **Complete one public journey.** Nordic Yellow landing → local synthetic health-check form → public demo → approve clauses → preview and apply invoice/receipt CSV → inspect matched rows and exceptions → correct or allocate → review/copy an eligible draft → reset.
4. **Verify the account journey.** Check Clerk prerequisites early. Exercise sign-up, onboarding, sign-out, sign-in and direct access to the protected sample. Reuse the workspace interface while keeping each identity’s state isolated.
5. **Protect submission time.** Reserve the recommendation of at most three pages, both acquisition assets, genuine AI evidence, verification and the five-minute recording. The five developer-days and ₹10,000 belong to the hypothetical launch plan. Five paying customers in 30 days is its objective; demand and the ₹999 price remain hypotheses.

## 5. Acceptance criteria and testing strategy

These are proposed checks. None has been executed.

| Check | Required result |
|---|---|
| **Baseline after approval and import, 1 Dec 2026** | ₹5,00,000 expected, ₹1,00,000 received, ₹4,00,000 remaining. Advance is matched and received. Delivery is amount-matched and scheduled for 10 Dec, with the accounting date conflict visible. Final ₹50,000 has missing trigger evidence and a planned coverage gap. Zero overdue drafts. |
| **Correction and settlement** | Correcting the accounting date preserves its original value and leaves the contractual date unchanged. With submission verified and blockers cleared, delivery is due today on 10 Dec and one day overdue on 11 Dec. A confirmed ₹2,00,000 receipt leaves ₹1,50,000 on delivery and ₹2,00,000 overall. Full settlement suppresses the draft. |
| **Evidence and import failures** | Edited terms require reapproval. Missing, conflicting or future trigger evidence prevents an overdue classification. Underbilling, overbilling, disputes and unallocated receipts remain visible. A rejected batch changes nothing; identical reimport counts once. Test invalid dates, excess allocations, currency and fractional paise. |
| **Entry, isolation and usability** | With keys absent, `/app` denies access and `/demo` completes locally. With Clerk configured, verify first and returning sign-in, sign-out, and isolation across two test identities and the public demo. Check keyboard use and 360/768/1440px layouts. Inspect browser requests and submission files for unintended transmissions or secrets. |

Automate the money, date, approval and import cases. Use a production build, type check and two browser walkthroughs for the public and authenticated journeys. Record actual results and blockers against the [existing test matrix](/home/avinash/Projects/DueFlow/specs.md).

## 6. Scope decision and blockers

**Must function:** human review and approval, CSV validation and confirmed apply, evidence-based reconciliation, visible matched rows and actionable in-app exceptions, receipt allocation, draft eligibility, reset, local lead capture, Clerk and onboarding.

**May be simulated:** extraction from the clearly labelled synthetic PO, commercial offer and sample records. **Defer:** live extraction, statutory calculations, financial persistence, multi-user roles, charts, exports, commitments, bank/Tally integrations, billing and outbound messaging. One reconciliation screen with expandable evidence is sufficient.

The immediate blockers to a delivery commitment are the unknown remaining assignment time and unverified Clerk access. The assignment PDF and original correction excerpt are also absent from this checkout, so the PRD’s assignment summary and the historical AI exchange could not be independently checked here. Implementation is paused for your review.