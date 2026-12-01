# DueFlow — Product requirements document

Version 0.1 | 2026-12-01 | Baseline for review; no implementation or customer validation claimed.

## 1. Product and purpose
DueFlow is an AI-assisted contract-to-cash reconciliation service for small Indian engineering manufacturers, starting with Faridabad CNC, fabrication and job-work suppliers. The buyer is an owner/finance head; the daily user is an accountant. Proposed qualification: 5–50 employees, recurring B2B orders, customer-specific milestone or acceptance terms, and Tally/Excel-based bookkeeping. These are targeting hypotheses, not surveyed facts.

Problem: invoices alone do not define payment entitlement or timing. Payment terms and amendments, delivery/acceptance records, invoices and allocated receipts can be scattered. Users may miss an expected obligation, chase too early or overlook a short payment. DueFlow identifies every verified contractual obligation, links it to accounting/payment evidence, displays matched items, and flags missing/ambiguous/mismatched records with a next action. It complements accounting tools; it is not an ERP, debt collection agency or legal adviser.

Value proposition: evidence-backed receivables health check and recurring monitoring. AI extracts/assists; human approval and deterministic money/date logic are authoritative for the workflow. No promise of recovering cash or reducing DSO until measured.

## 2. Assignment guardrails
Source: Innovista Labs Founder's Office AI Generalist assignment, pp. 1–2. Actual work 4–5 hours maximum; deadline 72 hours from email receipt (exact receipt time not established); actual spend ₹0. Hypothetical 1 developer for 5 working days, ₹10,000 launch budget, 30-day payment validation. No paid ads/subscriptions or real customer outreach during exercise. Must use Codex, Claude or Antigravity desktop in local folder; preserve genuine original excerpts and one challenged/corrected suggestion. Deliver ≤3-page business recommendation with links and findings vs assumptions, local prototype with mock/simulated labels, 2 contrasting acquisition assets, sanitized working folder, 5-minute screen recording (tool, folder, demo, decision, AI correction, actual time, next day, unfinished scope). Accessible links via submission form, same application email. Full production application not required. This PRD is internal working documentation, not the three-page recommendation.

InsureAI not selected because prior discussion identified possible overlap with Innovista's insurance-related portfolio; verify official portfolio before submission. DueFlow is provisionally unrelated; verify. Reuse patterns, not proprietary code or customer data.

## 3. Research and falsifiable assumptions
Prior conversation identified delayed-payment policy, accounting alternatives and Faridabad directories as research leads. Confirm the actual pages, dates and relevance before citing in recommendation. Do not repeat unverified macro estimates. Research ledger to be created with URL, publisher/date/access date, exact finding, limitation, hypothesis and verification status.
- Ministry of MSME: https://ramp.msme.gov.in/ — policy/program context, not demand proof.
- India Code: https://www.indiacode.nic.in/ — MSMED Act sections 2(b), 15, 16, 24; legal review required.
- Tally: https://help.tallysolutions.com/ and Zoho Books: https://www.zoho.com/in/books/ — existing receivables/payment terms. Validate current features and prices.
- FinFloh: https://finfloh.com/ — direct contract intelligence/AR competitor to investigate, not assume absent.
- Faridabad Industries Association: https://fiafaridabad.com/ — investigate directories and accessibility, not evidence of purchase intent.
- Innovista Labs: https://innovistalabs.io/ — verify unrelated-product restriction.
Unvalidated: problem frequency in chosen segment, incumbent gaps, document accessibility, willingness to pay, time saved, support effort, acquisition conversion. Strongest failure: Tally/accountant/manual process is sufficient or document review costs exceed subscription. First test: qualified owners/accountants describing recent actual reconciliation errors and reviewing a sample; then a paid conversion test. No invented interviews, outreach or traction.

## 4. Customer journey
Discovery (future direct outreach or accountant referral) → landing page → request health check (local demo) → qualification (future) → assisted demo → sign-up/sign-in via Clerk → basic company onboarding → sample workspace or future authorised import → verify extracted payment terms → import/link invoices, acceptance evidence and receipts → run reconciliation → inspect matched and unmatched obligations → resolve exception → review draft follow-up only when eligible → track commitment → recurring monitoring → manual pilot conversion/retention (future). Public sandbox bypasses account creation only for isolated synthetic data.

## 5. Scope levels
| Capability | Assignment prototype | Five-day pilot MVP | Future |
|---|---|---|---|
| Landing/lead capture | working local form, no send | consented pilot lead capture | CRM |
| Clerk auth/profile/logout | required real development integration; fail closed without keys | verified auth + workspace isolation | organisation roles |
| Onboarding | basic mock company | pilot company | richer settings |
| Contract intake/extraction | sample document + clearly simulated extraction | limited supported text PDFs, schema extraction + review | OCR/multiple versions |
| Payment obligations | approval, schedule | persisted workflow | complex schedules |
| CSV invoice/receipt import | validated synthetic CSV | limited CSV adapters | live Tally/bank |
| Reconciliation | deterministic amounts/dates, missing record alerts | approved persisted reconciliations | complex matching |
| Notification centre | in-app derived exceptions | in-app persisted review | scheduled alerts |
| Follow-ups | template, review/copy only | assisted drafts | approved integration |
| Receipt allocation | explicit sample/CSV matching | manual allocations | bank feed |
| Statutory | deferred; no statutory computation | reviewed limited rules or defer | professional legal validation |
| Billing | price display only, simulated offer | manual pilot billing | billing service |
| Security | synthetic data, sandbox isolation | minimal single-owner tenant isolation | enterprise controls |

Must-have demo: coherent landing, accessible no-account sample, basic onboarding, source clause/approval, invoice import with validation, receipt and trigger evidence, schedule, deterministic matching/alerts (both missing AND matched displayed), reviewable follow-up, reset, local run instructions. Real Clerk is required for acceptance. An unavailable state is a safe fallback and leaves authentication acceptance incomplete. Nice-to-have: filtered exception list, simple commitments, CSV report, compact metrics. No live LLM, bank/Tally integration, autonomous messaging, billing, multi-user org roles or production deployment required.

## 6. Commercial hypothesis and future pilot
Offer: assisted contract-to-cash health check plus seven-day trial, proposed ₹999/month, manual pilot payment. No money collected for assignment. Two acquisition assets: personalised direct WhatsApp outreach to owner (CTA book health check; measure qualified replies/demo bookings), accountant referral one-pager (CTA introduce qualified client; measure referrals/demos/paid conversion). No actual messages sent now.

Hypothetical unique funnel: 100 qualified businesses → 30 meaningful conversations → 15 demos → 10 trials → 5 paid (30%, 50%, 66.7%, 50% stage conversion). Deduplicate referrals/direct contacts, measure actual conversion and founder support time. Days 1–5 build and qualify list; days 6–12 conversations; days 13–20 demos; days 21–27 trials; days 28–30 conversion. Launch spending plan: ₹2,000 visits, ₹1,000 partner materials, ₹1,000 hosting/ops, ₹1,000 onboarding, ₹5,000 reserve. First five customers produce ₹4,995 MRR at proposed price; ₹5,000 committed spend / 5 = ₹1,000 cash CAC, excludes labour; no profitability claims. Test time value, support costs and churn. Budget and numbers hypothetical.

Continue at ≥5 paid and ≥4 repeated users with viable support cost; change at 2–4 or repeated pricing/workflow objections; stop/reassess at ≤1 after ≥15 qualified demos with a fair trial offer. If fewer demos, diagnose channel execution rather than claim demand disproven. Test first whether contract complexity is frequent and existing tools inadequate. Repeated use and payment are stronger evidence than compliments.

## 7. Success and acceptance
Demo user sees all three outcomes: matched payment, due-date conflict, missing obligation (even without invoice), resolves discrepancy, sees derived values update and only eligible follow-up. No unsupported claims. All essential actions locally usable, documented simulated features, reproducible tests. Final commercial recommendation remains within 3 pages and explicitly distinguishes findings/assumptions. See specs for precise checks, todo for execution sequence.
