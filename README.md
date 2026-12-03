# DueFlow — Assignment working folder

Contract-to-cash reconciliation for small Indian manufacturers. This is a working **synthetic-data assignment prototype**, not a production application or final submission. User-selected Nordic Yellow visual direction, contract-first reconciliation and Clerk login. Proposed target and price remain hypotheses.

## Start here
Read AGENTS.md first for coding-agent operating rules. PRD defines the customer, business case and scope; specs define the domain and acceptance tests; design is the active visual guide; architecture sets technical boundaries; memory is current state and chronological evidence; decisions records choice rationale; TODO is the timeboxed work queue. `references/` holds the single supplied Nordic Yellow design reference. `design.md` adapts it for DueFlow. Review whether reference files are necessary/licensed for external submission before sharing; remove unused material if not required.

## Local workflow
Use Node.js >=22.18 and the locked npm dependencies. In the existing local checkout:

```bash
npm ci
npm test
npm run typecheck
npm run build
npm run start -- --port 3160
```

Open `http://127.0.0.1:3160/demo` for the independent simulated workflow. The optional Local extraction tab calls Ollama on loopback with the installed `qwen3:4b` model. It supports only the documented explicit PO header and three numbered milestones. All model proposals require source verification and clause approval. No scanned PDF/OCR, live integrations or real customer data. Financial edits are session-only. Alternate contract counterparties are unverified by default; R3/R4 adds explicit reviewer-attested synthetic identity references and isolated accounting examples. Local R3/R4 acceptance passed.

For configured Clerk development accounts use the local, ignored `.env.local` containing `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`. Never share the values. Missing configuration must not block the public demo. With the production server running, set `DUEFLOW_URL=http://127.0.0.1:3160` and run `npm run test:browser`, `npm run test:ai-browser` and, with a configured development instance, `npm run test:clerk`. The AI browser test uses real local inference; the unit tests validate logic, not model accuracy. The missing-auth check requires a separate server without Clerk credentials. Preserve `validation/model-results.json` before any new model evaluation, which overwrites it.

Current user-reported R2 baseline: 26 automated tests (13 reconciliation, 5 extraction validation, 4 source integrity, 4 structured correction), typecheck and production build passed. Post-R2B public, mocked review and real AI browser suites passed. Configured Clerk passed at R1; repeat on the final build and separately check missing credentials before final acceptance. On the Legion, installing the matching `ollama-cuda` package enabled CUDA offloading (77% GPU reported at 4096 context). The same alternate-contract journey took 68.833 s on CPU, 35.907 s cold with CUDA and 28.561 s warm with CUDA in individual observations. The original prompt was retained; the proposed replacement regressed field-check accuracy. CUDA is optional; CPU inference remains supported. See `validation/r2-checkpoint.md` for scope and remaining checks. Record actual assignment time, including planning and research, rather than only coding time.

## Submission
Create research/, acquisition/, ai-evidence/, validation/ and submission/ as work proceeds. Preserve actual original AI conversation excerpts; this planning pack is not sufficient evidence on its own. Final recommendation ≤3 pages, local demo, two acquisition assets, sanitized working folder, five-minute recording and accessible submission links. No real outreach, spend or fake outcomes. Exact email-receipt deadline must be confirmed by candidate. The original assignment PDF is not duplicated here.

### Structured AI review (R2B)
After live local extraction, compare the labelled proposed fields with the explicit source clauses. The source-header and per-clause correction controls are deterministic reviewer actions, not model inference. They are available only for supported source wording; unsupported contracts remain blocked. Original grounded model observations remain read-only. Reconfirm before importing, then verify and approve each clause. `npm run test:review-browser` uses a deliberately mocked imperfect extraction response and tests the correction UI; `npm run test:ai-browser` separately exercises genuine local inference.

### Alternate contract accounting journey (R3/R4, verified)
After approving the exact alternate example PO-2026-2048, open Payment schedule, review the separate fictional identity reference and confirm the parties. Set the evaluation date to 2 December 2026 and enter the four displayed milestone/submission references using the evidence forms. Records & import offers separate alternate invoices and receipts; preview, import and allocate them explicitly. Expected delivery balance is ₹94,000 (due 1 December), total remaining ₹1,30,000. Withdrawal blocks routine drafts without changing balances. Other contract sources get no fabricated sample accounting rows. This is reviewer attestation, not company authentication or independently verified documents. `npm run test:alternate-browser` mocks extraction to isolate this workflow; live AI regression is separate.


## Final technical acceptance

- 31/31 automated tests passed.
- All five browser regression suites passed.
- TypeScript and production build passed.
- Genuine local Qwen3:4B extraction verified.
- Missing-authentication route checks passed on an archived revision.
- Alternate accounting browser tests use mocked extraction.

See validation/final-acceptance-draft.md for detailed evidence.

DueFlow remains a synthetic assignment prototype,
not a production-ready financial service.
