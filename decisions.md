# DueFlow — Decision log

Version 0.1 | Initialized 2026-12-01. Status: USER-REQUESTED = explicit user instruction; PROPOSED = assistant design choice awaiting review; CONSTRAINT = assignment requirement. Supersede with new dated entries, never silently rewrite.

| ID | Status | Decision | Rationale / alternative |
|---|---|---|---|
| D001 | CONSTRAINT | Local mock-data demo, zero actual spend, 4–5h | Assignment prioritizes commercial reasoning over production build |
| D002 | PROPOSED | DueFlow instead of InsureAI | Potential Innovista portfolio overlap; verify official sources, not confirmed disqualification |
| D003 | USER-REQUESTED | Contract terms determine expected flow; show matched and notify missing | Invoice-only reminder misses obligations and can chase prematurely |
| D004 | USER-REQUESTED | Clerk login from landing | Complete customer entry journey; do not fake authentication |
| D005 | USER-REQUESTED | Nordic Yellow landing design | User prefers bright/distinctive palette over Command Center |
| D006 | PROPOSED | Use Nordic Yellow throughout app, adapting catalog components | Coherent design; Command Center preserved as reference only |
| D007 | PROPOSED | Next.js/TS single-app architecture; no separate Python backend or vector DB | Time budget, deterministic core and simple local setup |
| D008 | PROPOSED | Simulated extraction, explicit approval and pure reconciliation | Honest demonstration, auditable numbers; live LLM not needed |
| D009 | PROPOSED | Isolated public sandbox and optional configured Clerk mode | Evaluator need not create account; missing config does not block demo; no auth bypass |
| D010 | PROPOSED | ₹999/month assisted offer; seven-day trial, 5 paid in 30 days | Commercial hypothesis, not verified demand |
| D011 | PROPOSED | Focus on Faridabad engineering job-work | Narrow and identifiable segment; problem prevalence not established |
| D012 | PROPOSED | Illustrative statutory warning, no legal automation | Legal eligibility/evidence nuances; professional review needed |
| D013 | PROPOSED | No actual outreach/sending/payment integrations | Assignment rules; controlled demo |
| D014 | PROPOSED | Prefer explicit mapping and reviewed allocations over fuzzy auto-match | Avoid wrong payment attribution; future automation only after validation |
| D015 | PROPOSED | Defer persistence if no secure tenant boundary/time | Do not imply production security; sample-only workspace acceptable with disclosure |

For each new decision record date, ID, status, context, alternatives, choice, consequences, acceptance check, and original evidence reference if available. Genuine AI disagreement: user corrected invoice-first design to contract-first. The ledger is retrospective context; original excerpts must be saved separately as required by the assignment.

## 2026-12-01 · P1, approved scope (supersedes proposed D006–D009, D012, D015)

The accepted M0 review confirms Nordic Yellow throughout, real Clerk acceptance, source-clause coverage approval, session-only financial state and a single Next.js application without SQLite. The only persistent account field is onboarding completion. Omitted clause 7.3 is deliberate simulated extraction error; accounting policy AP-01 explains final-invoice coverage. Full invoice values, independently verified submission and confirmed receipt allocations govern collection. Statutory computation is deferred. See ai-evidence/m0-review.md and tests/reconciliation.test.ts.

### 2026-12-01 · P2 implementation choice

Use one workspace with clause review, schedule/evidence and records views. Display the post-approval example on the landing page, then start each interactive session with the omitted final clause. Keep source invoice dates and amounts immutable; show confirmed, reasoned corrections separately. Public mode uses browser memory and system fonts.

### 2026-12-02 · Accepted recovery and local inference scope

Keep the single financial workspace and the simulated demo. Require server authorization at each private operation and a live Clerk development identity. Group issues by affected obligation. Introduce one opt-in, loopback-only model workflow for synthetic contractual text after Stage A verification. The model proposes source-cited fields, the reviewer approves them and software alone calculates money, dates and eligibility. Supersedes the earlier assignment exclusion of live extraction. Cloud inference, OCR, legal automation and model-written communications remain outside the build.


### 2026-12-02 · R2A proposed implementation decision (local regression pending)
For AI-linked schedules, the supported source text must match the PO identity/version, total, clauses, amounts, periods, triggers and invoice submission condition at import, edit and approval. Reject divergence; a new source requires renewed extraction/review. Do not treat arbitrary edits as signed amendments. Keep the deliberately editable simulated fixture separate. Show an explicit source-header correction option, never silently substitute deterministic values for model observations. Preserve recorded model results. No new model or dependency.

### 2026-12-02 · R2B structured review decision (prepared; local acceptance pending)
Use normal form controls rather than editable JSON. Preserve the original grounded proposal and original warnings separately; label model notes unverified. An explicit reviewer-triggered source correction uses the existing supported deterministic grammar, can restore an omitted clause or replace repeated proposals for that clause, and never silently removes unrelated proposed obligations. Any edit resets reviewer consent. Existing financial approval gates and unsupported-source rejection remain. The new correction browser test deliberately mocks extraction and is not evidence of model accuracy.


### 2026-12-02 · R2C measured decision
Retain the original extraction prompt: candidate 15/52 vs baseline 45/52 field checks, without latency benefit. CUDA backend installation is a local runtime optimization, not a product dependency or improvement in model accuracy. Preserve original and candidate benchmark evidence. Human review and source validation stay mandatory. Recommended assignment freeze: avoid optional R3+ expansion until mandatory commercial deliverables and remaining actual time are accounted for.

### 2026-12-02 · R3/R4 proposed bounded alternate journey (local acceptance pending)
Preserve R2 inference configuration. Instead of removing the identity blocker, require explicit reviewer attestation to a separate synthetic reference with buyer/supplier names. Provide distinct accounting CSV and milestone reference examples only for the exact alternate source. No automatic verification, receipt allocation or company authentication. Keep the commercial-deliverable priority and defer broad contract/PDF features.
