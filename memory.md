# DueFlow — Living project memory

Last initialized: 2026-12-01 | Phase: planning baseline | Implementation: NOT STARTED

This is a project-local continuity log, not automatic ChatGPT memory and not a substitute for original AI conversation evidence. Any agent working in this folder must update it after meaningful changes, failed attempts, completed tests or decisions. Never fabricate history or test output.

## Current state
- Purpose: Innovista Labs Founder's Office AI Generalist assignment, max 4–5 hours of actual work, due 72 hours from receipt (exact receipt not supplied).
- Product: DueFlow, contract-aware receivables reconciliation for Faridabad small engineering manufacturers; user requested contract terms corroboration and notification of missing flow records, with matched records displayed too.
- User explicitly requested Clerk login on landing page and preferred Nordic Yellow design over Command Center (bright/different).
- Planning docs initialized: design, architecture, PRD, specs, memory, decisions, TODO, README and AGENTS. Inventory corrected at M0: only references/nordic-yellow-DESIGN.md is present.
- Proposed stack: Next.js/TypeScript, Tailwind, Clerk, deterministic domain logic; no database for the assignment. Only onboarding completion persists per verified identity.
- Research: prior conversation discussed public sources and competitor hypotheses; exact source findings/date and current product overlap need verification. No real customer conversations, sales, validated willingness to pay, or measured results established.
- Demo fixture: PO-2026-1042 ₹5 lakh, 20/70/10 milestones, as-of 1 Dec 2026; see specs for exact expected values. No actual records.
- First task: confirm local desktop AI tool and environment, record actual elapsed time, preserve original excerpts; then implement smallest end-to-end journey.

## Known decisions and provenance
See decisions.md for stable IDs. User correction: prior assistant's invoice-centric workflow was insufficient because payments follow contractual terms. The revised design begins with approved obligations and reconciles evidence. Preserve the actual original conversation excerpt separately; do not reconstruct a fake transcript. User later requested real Clerk login and selected Nordic Yellow. Earlier InsureAI considered but potential product overlap is a research risk, not a proven disqualification.

## Verification ledger
| Item | State | Evidence |
|---|---|---|
| Assignment brief reviewed | Done | Supplied assignment PDF, pp. 1–2 |
| Supplied design reference | Audited | One Nordic Yellow reference in checkout |
| Documentation baseline | Created | Files in this folder |
| Desktop AI tool access | Confirmed | Local Codex desktop, develop/prototype |
| Research claims verified for final recommendation | Pending | Research ledger needed |
| App scaffold/build/tests | Not started | No claims |
| Clerk integration | Not started | Keys/config and actual verification pending |
| Customer validation | Not performed | Assignment prohibits real customer contact |
| Acquisition assets/recommendation/recording | Not started | TODO |

## Change history (append, do not erase)
| Date | Phase | Change / rationale | Evidence / affected files | Status |
|---|---|---|---|---|
| 2026-12-01 | Planning | Chose contract-aware concept over invoice-only; user requested matched and missing coverage, Clerk and Nordic Yellow | Conversation; PRD/specs/design/decisions | Baseline |
| 2026-12-01 | Planning | Initialized project documents; separated scope, business rules, technical boundaries and TODO | Documentation pack | Created |

## Actual time ledger
No elapsed working time asserted in this generated pack. Candidate must record real time already spent, including research/planning and AI assistance; do not restart the 5-hour clock. Keep remaining budget honest. Log start/end or elapsed minutes and activity, including blocked work.

## Update template (append per meaningful work session)
- Date/time (local), elapsed minutes, milestone, actor/tool:
- Goal and changed files/commit if available:
- Decisions (IDs; why; approval state):
- Actual commands/tests and exit status/counts (or not run):
- Screenshots/evidence paths and original excerpt reference (sanitized):
- Failures, blockers, limitations, unresolved hypotheses:
- Scope deliberately deferred:
- Next smallest action and remaining real time:

Update current state and verification ledger to reflect evidence; keep historical entries intact. Do not store keys, passwords, real customer data, private personal details or unrelated project content here.

### P1 · 1 Dec 2026, 18:14:19–18:19:01 IST (4m 42s)

Approved architecture and fixture corrections applied to README/PRD/specs/design/architecture/decisions/TODO. Added package manifest/lock, TS/Tailwind configuration, .env.example, lib/model.ts, lib/import.ts, lib/reconcile.ts, tests/reconciliation.test.ts and genuine M0 excerpts. npm registry DNS failed inside sandbox, approved registry access succeeded. npm install completed (62 packages). Node 22.22.2, npm 10.9.7, Next 16.4.6, React 19.3.1, Clerk 7.10.11. npm test exit 0; direct node --experimental-strip-types tests/reconciliation.test.ts displayed all 10 named tests passing; tsc --noEmit exit 0. No UI or live Clerk verification yet. Next: public workspace. Earlier assignment time and deadline remain unknown.

### P2 · 18:19:01–18:25:05 IST (6m 04s)

Added landing, health-check form, public demo and shared workspace under app/ and components/. Clause editing/coverage, evidence verification/withdrawal, import preview/apply, receipt allocation, source-linked schedule, dated corrections, disputes, review/copy and reset are wired to domain logic. npm run typecheck exit 0. npm run build initially failed inside sandbox reading TypeScript subprocess output; normal subprocess access produced successful production build. Desktop browser bridge failed before initialization; temporary Playwright driver and headless Chromium exercised landing → demo → restore final clause → verify 3 clauses → approve → ₹4,00,000 balance, exit 0. npm test foundation still green. Auth links route to P3 entry points in next stage; broader browser cases remain for P4.

### Authentication interruption and recovery · P3/P4

The usage-limit interruption was reported by the user. The preceding session was observed from 18:14:19 through at least 18:36:54 IST on Dec 1 (22m35s total including P1/P2); additional historical time is unknown. The overnight gap is excluded. Recovery began 00:24:34 IST Dec 2 on develop/prototype at 4d44387 with the account routes, provider configuration, UI edits and browser scripts still uncommitted.

Recovered the dedicated free Clerk development instance; its ignored local configuration was retained. Verified the server-side credential guard on pages and onboarding, added a server session status/expiry check and session-scoped sample company preferences. The earlier loopback failure occurred when Clerk forwarded a self-rewrite with the normalized localhost origin; preserving the loopback URL in Next config returned the actual form. The draft was present on the correct overdue row but its implicit textarea label included the text value; explicit naming fixed accessibility and the test. A document-wide alert assertion also counted the Next route announcer. It now verifies the exact rejected CSV row within import preview.

Recovery checkpoint: npm test 13/13, npm run typecheck and production build succeeded. Public Chromium journey passed at 360/768/1440, including draft review invalidation and zero external requests. Configured private Chromium journey passed real signup/sign-in, profile, onboarding, account switching through sign-out and revoked session denial. Five missing-configuration HTTP assertions passed. Recheck the final build after AI integration; natural expiry run in progress. Grouped exception display, targeted landing copy, source-date history and browser evidence in validation/.
