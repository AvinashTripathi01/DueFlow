# DueFlow — Living project memory

Last initialized: 2026-12-01 | Current checkpoint: R1 verified; R2A patch pending local regression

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


### 2026-12-02 · R1 accepted; R2A source-integrity patch prepared
User terminal evidence: 13 reconciliation + 5 extraction unit tests passed; typecheck and production build passed. First browser attempt targeted occupied ports and timed out; after identifying/stopping six DueFlow server listeners and their dev parent, fresh production tests passed public lead capture, responsive baseline, date/receipt/dispute/draft/CSV/reset/keyboard/zero-external-request checks; real alternate Qwen3:4B extraction (72,465 ms, three unstated model amounts withheld), approval and isolated schedule; and configured Clerk signup/onboarding/profile/returning login/cross-identity isolation/revoked-session denial/logout. No new no-auth run or natural-expiry result was supplied.

R2A prepared against the supplied R0 source snapshot: shared supported-source grammar and deterministic amount parser, enforce source consistency at AI import, edit and approval, explicit reviewer-triggered source-header correction. Simulated editable fixture remains unchanged. New `tests/source-integrity.test.ts`: 4/4 passed in isolated review environment via `node --experimental-strip-types tests/source-integrity.test.ts`; pure model/source/reconciliation modules passed standalone strict TypeScript compilation. Full dependency-backed tests, build, UI and live inference were not rerun in the review environment; pending user-side regression. Existing recorded model benchmark retained. Actual total assignment time remains unconfirmed; do not invent it. Next: apply patch with preflight, rerun tests/build/browser, prioritize outstanding commercial deliverables before expanding the contract grammar.

### 2026-12-02 · R2A automated acceptance; R2B structured review prepared
R2A user-side first run passed 13 reconciliation tests but extraction stopped on missing named export `families` in `lib/ai/source.ts`. User applied the one-line export hotfix; subsequent terminal evidence confirms 13 reconciliation + 5 extraction + 4 source-integrity tests, standalone typecheck and production build passed. Post-patch browser regression remains pending; R1 browser results predate R2A.

R2B replaces the editable JSON textarea with labelled clause/header inputs, explicit per-clause deterministic correction/restoration, visible unverified flags, and a read-only original grounded model proposal. Changes invalidate reviewer consent and attachment choice. Source correction requires the complete supported grammar and does not silently discard unrelated clauses. Strict review/import/approval remains unchanged. No new dependency, model or wider contract grammar. Added four dependency-free correction tests and a mocked imperfect-extraction browser journey (separate from live inference). In the reconstructed snapshot, `node --experimental-strip-types --test tests/source-integrity.test.ts tests/review-corrections.test.ts` passed 8/8; `node --check validation/review-corrections-journey.mjs` passed. Full dependency-backed tests/typecheck/build and browser runs not executed here. Actual total assignment time remains unknown; prioritize submission work before further optional development.


### 2026-12-02 · R2A/R2B accepted; R2C measured hardware optimization
User-reported R2B verification: 26/26 automated tests, typecheck and production build passed. On a fresh production server on port 3160, `test:review-browser`, `test:browser` and `test:ai-browser` passed; the latter recorded 68,833 ms on CPU, three unstated clause amounts withheld, and an independently approved alternate schedule. The configured Clerk browser journey passed at R1, not yet rerun after R2A/B.

Controlled two-contract benchmark: original prompt 45/52 field checks, mean wall time 65,401 ms; candidate prompt 15/52, mean 67,561 ms. Both ran at approximately 8.2 tokens/s on CPU. Reject candidate and keep original prompt; raw report not supplied for audit, so the reason for the widespread candidate clause failures is unresolved. Original nine-case model results remain preserved.

System diagnostics found matching `ollama-cuda` 0.40.18-1 absent from a working NVIDIA/CUDA system. User installed that package and restarted Ollama; logs confirmed CUDA backend and 18/37 layers offloaded with the CLI's 8192 context. DueFlow at 4096 context subsequently reported 23%/77% CPU/GPU. Same alternate-contract browser test passed cold (35,907 ms) and warm (28,561 ms); three unsupported monetary values were still withheld in both runs. Warm latency was 58.5% lower than the R2B CPU observation, approximately 2.41x speedup. Individual observations only; no claim of improved raw extraction accuracy. No app source change or new model.

Actual total assignment work time and receipt deadline remain unconfirmed. Recommend freeze optional feature expansion and prioritize recommendation, acquisition assets, authentic desktop-AI excerpts, final verification, sanitized folder and recording. R3 counterparty verification and expanded contract intake remain future work unless available time is established.

### 2026-12-02 · R2 Git checkpoint; R3/R4 prepared
User reported local commits 9a34ff2 (technical) and f84e71d (documentation). Commercial and evidence files remain outside those commits. Reconstructed R2 from the uploaded archive and patches including the named-export hotfix. Prepared bounded R3/R4: reviewer-attested counterparties with review date and withdrawal, exact alternate synthetic CSV/evidence references, and mocked alternate browser journey. Four dependency-free counterparty/alternate journey tests and four source-integrity tests passed in the review environment; strict standalone domain TypeScript and browser script syntax passed. Additional CSV regression, full dependency-backed suite, UI build and browser runs still require local execution; do not claim acceptance. No dependency or model change. Actual assignment time and deadline remain unconfirmed. Stop optional development after this scope and prioritize mandatory commercial materials and recording.
