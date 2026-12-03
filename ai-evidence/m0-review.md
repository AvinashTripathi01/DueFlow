# M0 audit and scope decision · 1 Dec 2026

Verbatim excerpts from this local Codex task. These document the M0 discussion. The earlier invoice-first exchange is a separate, still-missing historical source.

**Codex, M0 audit**

> An engine that starts from extracted rows cannot detect a clause the extractor skipped.

> Add a dated, verifiable submission record. Delivery can have a calculated due date of 10 Dec while collection remains blocked.

**User, acceptance and implementation instruction**

> Provide explicit human verification of contractual clause coverage before approval.

> Add separate invoice submission evidence for Clause 7.2.

> Distinguish contractual due-date calculation from collection eligibility.

**Effect on implementation**

The sample extraction omits the final clause. A user must restore it and verify coverage before any amounts enter approved totals. The receipt of the delivery invoice by the buyer has its own evidence record.

## Recovery decision · 2 Dec 2026

**User, recovery instruction**

> The user has identified the absence of genuine AI inference within the application.

> Add one narrowly scoped real AI capability: extracting contractual payment obligations from unstructured synthetic contract text.

**Codex, live recovery update**

> I also found the requested `qwen3:4b` model already installed locally, so I can test genuine extraction without a download or cloud service.

The synthetic model observations are preserved in validation/model-results.json. A wrong contract total and inferred clause amounts triggered explicit source checks. This is evidence from the recovery task. The separate earlier invoice-first exchange still needs its original excerpt if selected for submission.
