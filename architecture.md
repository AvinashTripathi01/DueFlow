# DueFlow architecture

## Runtime and trust boundaries

A single Next.js App Router application uses React, TypeScript, Tailwind CSS and Clerk. The landing page and public demo have no authentication provider, remote fonts or financial API. The public demo starts a fresh clone of an immutable synthetic purchase order. Its only inputs are local interactions and bounded CSV imports. Bind the local server to loopback.

The protected application uses a dedicated Clerk development instance. Verify the session on the server for every private page and mutation. Missing configuration fails closed. Only a boolean onboarding-completion marker is persisted in Clerk private metadata under the verified user ID. Sample financial data, lead details and company settings are never sent to Clerk. Mount sample state separately per identity and session; discard it on exit or refresh. No SQLite, separate backend, live extraction, payment or messaging integration.

## Domain and data flow

- Source PO v1 and immutable fixture → simulated extraction → review every clause against its source → restore omissions and correct terms → verify coverage → approve the complete schedule. Editing a term clears approval. Approved totals are unavailable until all clauses and the contract total reconcile.
- Explicit invoice mappings preserve the full source amount. The single-order CSV adapter supports one obligation per invoice; many invoices may map to one obligation. Split invoice mapping is deferred. Unmatched records are visible. A blank receipt obligation is valid. Even a suggested receipt mapping needs separate confirmation.
- Validate the complete CSV before applying any row. Revalidate against current state on confirmation. INR only, integer paise, source document ID uniqueness, decimal-string conversion, safe aggregate sums, real calendar dates and a fixed evaluation date.
- Contract clock = latest verified required milestone + explicit calendar days. Submission of the clause 7.2 invoice is separate evidence required for collection. A final invoice is a synthetic bookkeeping policy. A missing invoice before the final milestone is a planned coverage gap.
- Independently derive invoice match, contractual timing, remaining balance and blockers. Check source and obligation capacity on each receipt allocation. Retain original accounting dates and timestamp corrections with the evaluation date and review reason. Drafts are editable, reviewed and copy-only.
- Shared UI uses one reconciliation function; the public and authenticated modes share no mutable stores. Financial information lives only in browser component memory. A changed identity/session receives fresh initial state.
- Defer legal determinations, real uploads and enterprise tenancy. The five-day pilot will require a separate privacy, persistence and security review before using any customer records.


## R2A source integrity (supersedes earlier live-extraction deferral)
Optional live extraction uses local Ollama Qwen3:4B through a bounded loopback endpoint and Zod validation. `lib/ai/source.ts` defines the narrow accepted source grammar and shared deterministic schedule derivation; `lib/ai/review.ts` checks the model proposal against that source. `saveTerm` and `approve` enforce the same source consistency for imported contracts. The simulated fixture remains separately editable for teaching. Explicit source-header correction is labelled deterministic and requires a reviewer action. No broader contract formats or amendments are supported by this change. Local full regression pending.

## R3/R4 proposed alternate journey
The session book holds optional counterparty reviewer attestation bound to PO identifier, version, names, source reference and review date. No company verification service is called. Unconfirmed, withdrawn or not-yet-effective identity evidence blocks draft eligibility. The original immutable fixture keeps its predefined identities. Alternate accounting samples exist only for the exact alternate source text, and do not carry over records from the original PO. Other sources require synthetic user-supplied CSV. Evidence and allocations still require explicit confirmation. No real uploads, persistent data or broader contract grammar.
