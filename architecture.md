# DueFlow — Architecture

Version 0.1 | 2026-12-01 | Proposed, not implemented; specs.md is authoritative for domain behaviour.

## 1. Approach
Single TypeScript app, local-first demo, modular domain core. Proposed stack: Next.js App Router, TypeScript, React, Tailwind CSS, shadcn/ui where useful, Clerk authentication, SQLite for a configured authenticated workspace (optional in prototype if time), simple charts only if useful. Avoid a separate Python service, vector DB, message broker, paid model API and unnecessary dependencies. Pin actual installed versions in lockfile after verifying local environment and current official installation instructions; no version claims made here. Node/npm and accepted desktop AI tool access must be confirmed. Auth service requires network/config; offline public demo must not depend on it.

## 2. Logical structure
```text
Public landing / lead form      Clerk sign-in / sign-up
          |                             |
          |                       server-verified session
          |                             |
 /demo (synthetic only)         /app (authenticated only)
          |                             |
 sandbox state adapter          authorised workspace service
          |                             |
          +---- shared typed domain ----+
               contract approval
               CSV validation + allocation
               obligation reconciliation
               derived exceptions + drafts
                         |
            synthetic fixtures / optional SQLite
```

Public sandbox never reads authenticated records; fixed mock fixtures with local state, reset and optional versioned browser persistence of synthetic records only. Do not store credentials or real documents in browser storage. Auth mode uses server-authorised workspace-scoped operations and SQLite if implemented; otherwise show explicit authenticated sample-only workspace, not a real persisted tenant product. Clerk UI does not by itself secure a backend. No fake identity or dummy Clerk keys. Missing config must not cause app-wide startup failure: gate provider components/SDK initialisation behind a validated config branch; `/demo` works independently. Auth endpoints show unavailable state, `/app` denies access. If implementing Clerk, follow SDK's current documented middleware/proxy convention for installed Next version; enforce identity at every server action/route in addition to route protection. Test signed-out, signed-in, missing config and cross-workspace access when storage exists. Never use email/client workspace ID as authority; derive owner from verified provider user ID and server membership. Do not make public sandbox routes write to authenticated storage.

## 3. Proposed source tree (create only needed files)
```text
DueFlow/
  AGENTS.md  README.md  design.md  prd.md  architecture.md  specs.md
  memory.md  decisions.md  todo.md
  app/
    page.tsx                  # public offer
    demo/page.tsx             # isolated local experience
    sign-in/  sign-up/         # Clerk or explicit unavailable state
    app/                      # protected onboarding and workspace
  components/                 # shared UI, not business decisions
  lib/domain/                 # pure typed money/date, matching, exceptions
  lib/import/                 # CSV parse/validate, preview
  lib/fixtures/               # synthetic contract, invoice, receipt, events
  lib/server/                 # auth/data access if configured; server-only
  tests/                      # domain + journey checks
  research/  acquisition/  ai-evidence/  submission/
  references/                 # original design inputs
  .env.example  .gitignore    # no real secrets
```

## 4. Data contracts
IDs stable strings, currency INR, integer paise with safe-integer validation, calendar dates YYYY-MM-DD. Contracts {id, workspaceId, buyer, reference, version, currency, netAmountPaise, documentText, approvalState}; obligations {id, contractId, version, clauseRef, clauseText, expectedPaise, requiredTriggerTypes[], periodDays, requiresInvoice, approvalState}; evidence {id, obligationId, type, date, verified, source}; invoices {id, workspaceId, reference, amountPaise, accountingDueDate, currency}; invoiceAllocations {invoiceId, obligationId, amountPaise, approved}; receipts {id, workspaceId, reference, amountPaise, receivedDate}; receiptAllocations {receiptId, obligationId, amountPaise, approved}; adjustments {id, obligationId, signedDeltaPaise, reason, source, approved}; exceptions {derived stable key, type, obligationId, state, evidence refs, suggested action}; review/audit events {id, actor, dateTime, target, before/after or summary}. Commitments {obligationId, promisedDate, note} optional; never replace due date. Leads {local id, company, email, optional software, intent, createdAt} mock only in demo. Authenticated owner mapping server-managed. Persisted model optional only where mode actually supported.

Rules: versioned approved terms; edits invalidate approval; no silent overwrite; unique IDs and allocation limits; workspace ownership; allocations cannot exceed source document/receipt or obligation unless explicitly flagged as excess review (do not apply excess automatically). Reject duplicates atomically; do not use unapproved allocations for totals. Amounts in fixtures on one agreed tax-exclusive basis, no automatic tax/TDS handling.

## 5. Data flow
1. Load sample contract text/version and synthetic extracted terms. Show label "Simulated extraction". Future extractor outputs validated schema with exact clause references; treat document text as untrusted data, no tool execution/instructions from documents, no invented defaults.
2. User inspects and approves terms; unapproved obligations shown but not collection-eligible.
3. Import invoice CSV via local parser, preview validation, explicit apply; evidence and receipts from fixture or validated manual entry. Match by explicit stable obligation/contract key or confirmed mapping, not guessed name/amount. Unmatched records shown.
4. Pure function takes approved current terms, validated allocations, trigger evidence, evaluation date; calculates due, amount, match state, payment state, blockers, exception list and aggregates. UI reads result; never duplicates business logic. Recompute after approved changes; stable exception IDs and history for resolution if persisted.
5. User inspects source, resolves missing record/date/amount/evidence or marks dispute. Preserve original records and review action. Draft only based on verified eligibility; editable, copy only, no sending. Log relevant decisions and tests in memory.

## 6. Optional server contract (only if authenticated persistence implemented)
Server actions or route handlers: read workspace, create/update onboarding, approve contract version, preview/apply import, verify evidence/allocate receipt, get reconciliation, resolve exception, draft follow-up. Validate input schema, ownership, currency, safe integers, date bounds and IDs server-side; use transactions and parameterised storage. Return typed errors 400 validation, 401 unauthenticated, 403 forbidden, 409 conflict. No endpoint for actual sending or payment. Public mode never calls these mutations. No need to implement unused REST API layer just to satisfy diagram.

## 7. Security and reproducibility
Synthetic data only; no upload of real agreements, actual contacts or bank data. Local app binds loopback by default. CSV bounded by size/row count and validated, quoted fields parsed correctly; avoid formula injection if exporting; render text safely. Avoid storing secrets in logs, screenshots or original excerpts; `.env.local` excluded, `.env.example` names only; private key server-only. Do not share node_modules, databases, build caches or personal files. No external AI calls for demo. For pilot, get consent and retention/deletion policy, isolation, file safety, server-side authorisation and audit trail before real data; no production claim based on prototype. Check dependency audit and document limitations, not silently suppress errors.

## 8. Verification and future evolution
Test pure domain rules on fixture and edge cases, CSV invalid/duplicate imports, public journey offline after dependencies installed, Clerk mode if actual configuration available, responsive and keyboard checks. Record exact commands, exit status and counts. Five-day pilot plan: D1 extraction + approval; D2 CSV and mapping; D3 reconciliation; D4 exceptions and onboarding/drafts; D5 tests/security/pilot handoff. Cut live extraction or real-data pilot if review/privacy cannot be delivered safely; use assisted manual term entry. Future: OCR, authorised integrations, complex contract amendments/allocations, role management, audit, notifications and reviewed legal rules. Not commitments for this exercise.
