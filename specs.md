# DueFlow — Functional and technical specifications

Version 0.1 | 2026-12-01 | Proposed acceptance criteria. No test has been run yet.

## 1. Requirements and acceptance
| ID | Requirement | Acceptance |
|---|---|---|
| F01 | Public landing | Offer, pricing hypothesis, demo, sign-in/up, health-check form; all visible actions work or explicitly unavailable |
| F02 | Lead capture | Required company/email validated; local confirmation; no external transmission; no real contacts |
| F03 | Clerk | Configured real sign-up/in/out/profile, first-time onboarding; protected app denies unauthenticated access; missing config gives honest unavailable state, public demo still works |
| F04 | Onboarding | Company, role, software, invoice volume, term types, registration status optional/unknown; sample workspace selectable |
| F05 | Contract | View synthetic source document, clause citations, version, extracted obligations clearly marked simulated; review/edit/approve; changed terms invalidate prior approval |
| F06 | Import | Downloadable synthetic CSV, preview, row-level validation and confirmed atomic apply; duplicate reimport not duplicated; unmatched records surfaced |
| F07 | Schedule | All approved contractual obligations appear even if not invoiced; trigger-dependent due date or unknown; actual vs expected accounting coverage shown |
| F08 | Reconcile | Matched obligations visible; missing records, amount/date differences, missing triggers and unallocated receipts visible with evidence and suggested action |
| F09 | Exceptions | Derived list and counts, severity, source, affected amount, next action; recalc when verified correction; retain source date and dated corrections with reasons; unresolved dispute blocks routine draft |
| F10 | Follow-up | Deterministic template uses verified balance/due date; editable, reviewed/copy only; no real send; scheduled payments never called overdue |
| F11 | Receipt allocation | Explicit confirmed link, partial/full receipt changes balance; unallocated/excess flagged; no double counting |
| F12 | Demo controls | Reset reproducibly restores fixture; fixed as-of date default 2026-12-01 editable; demo status visible throughout |
| F13 | Statutory warning | Illustrative only; eligible MSE written agreement and verified statutory acceptance inputs; potential deadline conflict flagged, no legal determination |
| F14 | Delivery quality | README local commands, dependency lock, test evidence, responsive key journey, no real data or keys |

P0 = F01/F02/F05–F12/F14 and basic onboarding, F03 is required and blocked if real authentication cannot be exercised. F13 and T11 are deferred from assignment acceptance. No full production modules or live integrations. Do not sacrifice core demonstration or assignment deliverables for authentication. Add commitments only after P0.

## 2. Deterministic semantics
- Contract payment schedule is source of expected obligations only after human approval. Missing/ambiguous term means unverified; do not invent amount, trigger or period. Approved adjusted obligation = original expected + approved signed adjustments (cannot be negative); reject conflicting versions and review instead. For percentage schedules use documented rounding in integer paise and explicit residual; ensure sum equals contract total on consistent amount basis, flag mismatch rather than silently balance. All fixture amounts tax-exclusive, no automatic tax, withholding, credit-note or split-billing assumptions.
- Required trigger(s) must all have verified evidence. For this prototype multi-trigger rules use latest required verified event date; only support explicit calendar-day offset. Contract says otherwise → manual review. An invoice may be a required trigger only when explicitly stated; otherwise invoice presence can be a separate prerequisite for collection. In fixture clause 7.2 invoice is a condition, clock starts after delivery and quality acceptance. No unverified future event should be treated as completed as of evaluation date. Calendar arithmetic without DST/timezone drift. Reject invalid dates/negative/noninteger period. No weekend/holiday adjustment unless explicit supported rule.
- Contractual due date = latest verified required trigger date + period. Unknown if missing, ambiguous, future-as-of, unapproved or invalid. Accounting due date is independently recorded, never overwrites contractual date. Dates in India display DD MMM YYYY. Use selected as-of date consistently. Due today is not overdue; days late = max(0, as-of minus due calendar days) for unpaid balance when timing known. No written terms → review, not default 30 days.
- Match approved invoice allocations against obligation (explicit obligation ID or human-confirmed mapping). Allow multiple allocations up to source invoice total. Net allocated invoice total compares to adjusted expected amount on same basis; legitimate adjustments require reviewed evidence. Show fully matched, partial/amount mismatch (preserve actual overbill or underbill without capping the invoice), missing record (no approved allocation), or review (ambiguous/conflicting). If invoice not required, show not required rather than missing. If milestone pending, missing accounting coverage is tracked as planned / not yet billable, not a late debt. Unmatched invoice/receipt records are visible independently.
- Receipts count only approved allocations with receipt date <= as-of, valid currency/IDs, not duplicated. Balance = adjusted expected − approved allocated receipts; never negative; reject over-allocation and flag unapplied excess. Partial receipt not itself a discrepancy. Blank receipt obligation IDs are valid. A mapped import only suggests an allocation until confirmed. Full receipt does not erase missing document/date exceptions. Do not count the same receipt toward two obligations beyond available receipt amount.
- Keep independent dimensions: match status, timing/settlement status, review flags. Timing: unverified, received (zero verified balance), trigger pending (no valid due), scheduled (as-of before due), due today, overdue. Dispute or discrepancy may coexist with timing, but cannot auto-authorise follow-up. Show calculated contractual late days as such; if blockers exist display review prominent. Collection-ready iff approved terms, known due date, balance >0, as-of > due (routine overdue draft), necessary invoice/evidence satisfied, no unresolved date/amount/identity/dispute/statutory review, no excess allocations or ambiguous terms. Courtesy reminder separate optional, never mislabeled overdue.
- Statutory example only: if user explicitly confirms assumed eligible MSE written-agreement transaction and provides independently verified statutory acceptance date, calculate illustrative maximum acceptance +45 calendar days, flag if contract due exceeds it. Unknown eligibility/date means not evaluated/manual review; do not equate commercial QA with statutory acceptance. No written agreement, objections, registration timing, interest, holidays or disputes in this simplified rule. Legal verification needed before pilot; never use this warning as authoritative deadline or send legal notices.
- Dashboard: sum adjusted approved expected, sum allocated receipts, remaining balance, unmatched obligations count, exceptions count; label scope and as-of. Nonexclusive categories not summed. If providing outstanding buckets, each balance appears once: review required (blocking exception) first, then trigger pending, overdue, due today, scheduled. Show received separately; use contractual timing independently in details. Do not confuse expected balance with legally collectible debt.

## 3. Synthetic baseline scenario
All names are fictional; PO-2026-1042 v1, supplier Apex Precision Components, buyer Vertex Automotive, ₹5,00,000 net, 1,000 units. Fixture clause text:
- 7.1: 20% advance payable within seven days of purchase order acceptance.
- 7.2: 70% payable within 30 days of delivery and quality acceptance, subject to submission of invoice.
- 7.3: remaining 10% payable within 45 days of final acceptance.

As-of 2026-12-01. Verified PO acceptance 2026-11-01; delivery 2026-11-05; QA 2026-11-10; final acceptance missing. Advance invoice INV-A ₹100,000 (due Nov 8); receipt RC-A ₹100,000 Nov 8 allocated to advance. Delivery invoice INV-B ₹350,000 (accounting due Dec 1). Dated submission acknowledgement EV-04 verifies INV-B submission on Nov 10. No final invoice or receipt. Final invoice coverage is synthetic accounting policy AP-01, independent of clause 7.3. The simulated extraction initially omits 7.3. Restore it by reviewing the source; explicit per-clause coverage confirmation and approval are required. All baseline figures below are post-approval. For simplified baseline no statutory eligibility determination (unknown); show not evaluated, allow explicit illustrative review toggled in test. If eligible statutory date 2026-11-05, maximum Dec 20 for illustrative delivery obligation; final trigger date absent. Do not apply one statutory acceptance date automatically to all milestones.

| Obligation | Expected | Allocated receipt | Contract due | Match | Timing / exception |
|---|---:|---:|---|---|---|
| ADV | ₹100,000 | ₹100,000 | 2026-11-08 | Matched | Received |
| DEL | ₹350,000 | ₹0 | 2026-12-10 | Matched | Scheduled; date discrepancy |
| FIN | ₹50,000 | ₹0 | Unknown | Missing record | Trigger pending; planned coverage gap |

Total ₹500,000 expected; ₹100,000 received; ₹400,000 remaining; ₹50,000 unmatched expected (subset, not extra). At baseline no routine overdue draft. Demonstrate correction of accounting due date to Dec 10 with audit note; evaluate Dec 11, then DEL overdue 1 day and eligible after review (illustrative eligibility not asserted; statutory review required if flagged). Allocate ₹200,000 valid receipt dated Dec 11 → DEL balance ₹150,000, total remaining ₹200,000 including FIN. Confirm final acceptance Dec 12 → contractual FIN due Jan 26 2027, no invoice coverage, review when billing required. No actual sending.

## 4. CSV contract
UTF-8 comma-separated with header. Example invoice columns: invoice_id,contract_id,obligation_id,amount_inr,accounting_due_date,currency. Receipt columns: receipt_id,contract_id,obligation_id,amount_inr,received_date,currency. Required IDs/currency/amount, valid calendar dates (missing invoice due date flagged), positive decimal INR with at most two fractional digits, convert via decimal string to safe integer paise. INR only. Limit file to 1 MiB and 1,000 rows for demo. Handle quoted commas and BOM, reject malformed rows with row numbers, unknown contract/obligation displayed as unmatched (do not allocate), duplicate IDs within file rejected; reimport identical IDs/fields idempotent, conflicting duplicate requires review; no partial mutation on rejected batch. Explicit preview before apply; no Excel formula execution. Sample CSVs generated from fixture; existing receipt allocations may be loaded via fixture. Export optional, sanitize spreadsheet formula-leading text if offered.

## 5. Test matrix (implement and record actual outcomes)
| Test | Expected result |
|---|---|
| T01 baseline fixture | Totals and three obligations exactly as section 3; no draft |
| T02 date correction | DEL accounting discrepancy resolves, audit note, due Dec 10 unchanged |
| T03 missing final invoice | FIN visible even when not yet billable; not overdue |
| T04 trigger missing/unverified/future | Unknown due; no overdue draft |
| T05 amount ₹325k vs ₹350k | ₹25k gap, manual review, no routine draft |
| T06 as-of Dec 10 / Dec 11 | Due today / overdue one day with confirmed matching terms |
| T07 partial/full receipts | ₹150k DEL remaining after ₹200k; full allocated payment zero; no draft when settled |
| T08 unallocated/excess/duplicate | No double counting; review or reject; balances unchanged on invalid apply |
| T09 wrong currency, invalid dates, precision, empty term | Validation/review; no guessed dates or amounts |
| T10 amendments/term edit | Approval invalidated until reviewed; old approved data retained for audit if implemented |
| T11 statutory 60-day vs illustrative 45 | Flag potential conflict with assumed eligible written agreement and known statutory date; block routine draft |
| T12 disputed obligation | Remains visible; draft blocked |
| T13 CSV valid/invalid/reimport | Preview, row error, atomic failure, idempotency |
| T14 UI journey/reset | Lead demo → contract review → import → reconciliation → draft → reset; no external calls in public demo |
| T15 auth | Missing keys no fake login; signed-out app denied; real sign-in/out/onboarding if configured; cross-tenant rejection if persistence |
| T16 responsive/a11y | Keyboard, focus, 360/768/1440 widths, readable labels and no dead buttons |
| T17 security | No credentials in tracked files, logs, fixtures, exports; no real contacts; local loopback |

Tests are targets, not completed work. Record commands/results in memory.md and validation evidence. If a test cannot run, record blocker and scope affected. Do not market unverified functionality.


## R2A acceptance supplement
For the restricted live-AI path, exact source identity, version, amount basis, complete clause coverage, payment amount, calendar-day offset, required triggers and invoice submission must agree at import and approval. A divergent term edit is rejected without mutating the book. A source amendment must be reviewed as a new source rather than silently changing the approved contract. Reordered equivalent trigger lists are accepted; edits still invalidate coverage. Source-header correction is explicitly reviewer-triggered and does not alter raw inference evidence. The simulated fixture keeps its existing review/edit semantics. Regression: `tests/source-integrity.test.ts` (4 new cases); local full verification pending.

### R2B structured extraction review (local verification pending)
Expose identifier, version, currency, explicit total, clause citation, exact quotation, percentage, explicit amount, calendar period, trigger selection and invoice-submission condition in normal labelled controls. Preserve the grounded model observation read-only. Show source-linked corrections only after the complete supported source passes deterministic parsing. Restore omissions explicitly, leave unrelated extras visible until the reviewer removes them, and reset consent on all proposal changes. Source validation and subsequent clause approval remain mandatory. Verify invalid edits block import and clear consent; test omitted clause restoration, incorrect header and term corrections, observation immutability and responsive layout with mocked extraction, separately from live-model evaluation.

## R3/R4 acceptance supplement
After clause approval, alternate counterparty review requires distinct names, nonblank synthetic evidence reference and explicit consent. Verify the PO/version binding and review date; withdrawal clears identities and draft eligibility while retaining financial balances and history. Exact alternate source CSVs are isolated; altered/unknown source has no predefined accounting rows. With 2 Dec evaluation, four explicit milestone/submission references, ₹60,000 advance receipt and ₹50,000 delivery receipt, expect ₹94,000 delivery balance due 1 Dec and ₹1,30,000 total remaining. Follow-up is copy-only and blocked after withdrawal. No independently authenticated identity claim. Verify the original fixture and live inference again.
