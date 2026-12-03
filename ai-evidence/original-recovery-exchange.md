# DueFlow — selected original Codex exchanges

Source: candidate-supplied local Codex message export, session `rollout-2026-12-01T18-03-41-01a23198-b71b-74f1-b401-ce4e2754df9f.jsonl`. The export was produced from the local JSONL session. Message numbers refer to the candidate’s extracted review document, and timestamps are UTC as recorded. The text in quote blocks is verbatim selection, not a continuous transcript. Unrelated messages and tool/permission logs are omitted. The source JSONL itself has not been independently inspected here.

The previously recovered `m0-original-audit.md` matches message 4 of the supplied export exactly after trimming outer whitespace. The earlier invoice-first exchange is not included in this selection.

## 1. Contractual correctness before implementation

**Message 4 · assistant · 2026-12-01T12:35:52.930Z**

> An engine that starts from extracted rows cannot detect a clause the extractor skipped.

**Message 4 · assistant · 2026-12-01T12:35:52.930Z**

> Add a dated, verifiable submission record. Delivery can have a calculated due date of 10 Dec while collection remains blocked.

**Message 6 · user · 2026-12-01T12:44:10.709Z**

> - Distinguish omitted contractual clauses from missing accounting records.
> - Provide explicit human verification of contractual clause coverage before approval.
> - Add separate invoice submission evidence for Clause 7.2.
> - Distinguish contractual due-date calculation from collection eligibility.

**Message 9 · assistant · 2026-12-01T12:49:25.628Z**

> P1 is committed. Ten focused tests passed, including the ₹4,00,000 baseline balance, clause reapproval, date correction, overbilling and unallocated receipts. The public workspace will now expose those same rules through clause review, CSV preview and evidence-backed actions.

**Message 10 · assistant · 2026-12-01T12:55:40.427Z**

> The public demo passed its first production-browser walkthrough. I restored clause 7.3, verified all three clauses, approved the schedule and saw the ₹4,00,000 remaining balance. I’m moving to Clerk now, with the public demo kept outside the authentication provider.

**Retrospective explanation (not original dialogue):** The approved design distinguishes contractual entitlement from accounting coverage and collection eligibility. It makes omissions and unverified prerequisites visible rather than treating them as overdue debt. The initial deterministic public workflow was reported working in the session.

## 2. Challenge to the simulation-only scope

**Message 4 · assistant · 2026-12-01T12:35:52.930Z**

> **May be simulated:** extraction from the clearly labelled synthetic PO, commercial offer and sample records. **Defer:** live extraction, statutory calculations, financial persistence, multi-user roles, charts, exports, commitments, bank/Tally integrations, billing and outbound messaging. One reconciliation screen with expandable evidence is sufficient.

**Message 6 · user · 2026-12-01T12:44:10.709Z**

> Do not implement live LLM extraction, bank integrations, live Tally integration, billing, automated messaging or a production legal compliance engine.

**Message 13 · user · 2026-12-01T18:54:22.128Z**

> The previous implementation session was interrupted by the Codex usage limit during authentication and browser verification.

**Message 13 · user · 2026-12-01T18:54:22.128Z**

> The existing product simulates contract extraction, while reconciliation is deterministic.
>
> The user has identified the absence of genuine AI inference within the application.
>
> Add one narrowly scoped real AI capability: extracting contractual payment obligations from unstructured synthetic contract text.
>
> Do not build a general-purpose chatbot, RAG platform, autonomous agent or unnecessary vector database.
>
> Complete Stage A first. Introduce this integration only if remaining assignment time permits.

**Message 15 · assistant · 2026-12-01T19:00:54.670Z**

> The production browser checks now pass for the public journey and two real synthetic Clerk identities. They cover profile access, first and returning onboarding, sign-out, session revocation, partial payments and draft invalidation. I also found the requested `qwen3:4b` model already installed locally, so I can test genuine extraction without a download or cloud service.

**Retrospective explanation (not original dialogue):** The initial recommendation to defer live extraction was explicitly accepted and later reconsidered. The recovery instruction narrowed the new scope to local contract extraction while keeping deterministic reconciliation and human review. This is a genuine scope revision, not a claim that the initial recommendation was unreasonable. The last quoted update establishes local model discovery, not completed AI extraction. Later candidate terminal evidence documents the completed live extraction and browser regressions in `validation/final-acceptance-draft.md`.

## Evidence boundaries

The supplied conversation export verifies the wording of these selections against the exported messages, not the authorship of every historical statement. The permission-review session is excluded. The original invoice-first exchange is not claimed to have been recovered. Actual working time cannot be derived from message timestamps alone. The usage-limit interruption is explicitly recorded in the recovery instruction.
