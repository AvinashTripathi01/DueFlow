# DueFlow — Design system

Version: 0.1 | 2026-12-01 | Status: baseline design specification, not implemented

## Direction
Nordic Yellow is the selected landing-page direction (user preference). Extend the same coherent light theme into the workspace as a proposed default; do not mix the Command Center orange/frosted shell into it without approval. Preserve the source's functional Scandinavian visual language: clear typography, grid structure, strong blue navigation, yellow emphasis, flat surfaces and restrained geometry. Adapt retail-specific imagery, price tags, stock badges and catalog navigation into original contract/receivables UI. Do not copy IKEA logos, layouts or assets; DueFlow has its own wordmark and identity. See `references/nordic-yellow-DESIGN.md` for the unmodified original and `references/command-center-DESIGN.md` for the unselected alternative.

## Tokens
| Token | Value | Use |
|---|---|---|
| primary | #003399 | Navigation, primary app actions, links |
| primary-hover | #002B80 | Hover/pressed |
| accent | #FFDA1A | Hero CTA, selective highlights |
| background | #F5F5F5 | Page and section separators |
| surface | #FFFFFF | Cards and tables |
| text | #111111 | Headlines, financial values |
| text-secondary | #484848 | Body secondary |
| muted | #767676 | Nonessential metadata; darken when contrast insufficient |
| border | #DFDFDF | Dividers, decorative outlines |
| success | #0A8A00 | Positive semantic accent |
| warning | #E87400 | Review accent |
| error | #CC0008 | Error accent |

Use near-black on yellow; never yellow text on white. Semantic colors are accents, not guaranteed accessible text colors: use dark text (e.g. #205C20 for success, #744000 for warning, #A30006 for danger) on pale tints, check WCAG AA contrast and add text/icon labels. Visible control boundaries and focus rings must contrast sufficiently (use darker outline where light border is insufficient). Do not imply a demo is live via a green badge.

Typography: Noto Sans 400/600/700, with system sans fallback. JetBrains Mono for IDs, dates and numeric inspection where helpful; use tabular numerals for amounts. Load locally if available/licensed, otherwise fallback; no runtime font-network dependency for demo. Display 40/700, H1 32/700, H2 24/700, H3 18/700, body 16/400, small 14, caption 12; body line-height 1.5, headings 1.3. Use sentence case. INR amounts in Indian grouping, dates unambiguous (10 Dec 2026).

Spacing: 4px base; 4,8,12,16,20,24,32,40,48,64,80. Container max 1400px, 20px horizontal padding desktop; mobile 16px. Landing section gap 64px, workspace 24px. Standard radius 4px, panels 8px, modals 12px, avatars circular. Flat by default; subtle shadows 0 1px 3px rgba(17,17,17,.06), raised 0 4px 12px rgba(17,17,17,.08), dialog 0 8px 24px rgba(17,17,17,.12). No gradients, frosted glass or decorative patterns. Restrained transitions; respect reduced motion.

## Landing page `/`
- 60px blue top bar: DueFlow wordmark in yellow, How it works, Pricing, Sign in, Get started. Mobile collapses navigation without hiding auth/demo actions.
- Bright white/yellow-accent hero, two columns desktop, stacked mobile: headline "Know what you're owed. Know what needs review." Supporting text: reconcile purchase orders, invoices and receipts without replacing accounting software. Primary yellow CTA "Explore demo"; secondary "Request a health check". Account CTA in nav. Product preview is an accurate sample reconciliation table, not fictitious live metrics.
- Problem section: three real workflow pain points (missing milestones, mismatched dates, unexplained amounts) framed as hypotheses, not guaranteed customer outcomes.
- How it works: upload/read contract → approve payment terms → reconcile invoices/receipts → review exceptions.
- Features: clause-linked payment schedule, exception centre, reviewed follow-ups. Demonstrate example missing final payment and conflicting invoice date.
- Pricing: ₹999/month proposed pilot hypothesis, seven-day assisted trial; no payment checkout or claims of actual customers. Label assignment demo.
- Lead form: company, contact email, accounting software (optional), consent/intent; no external submission, use synthetic values; display "Demo request captured locally; nothing sent." Clear privacy note.
- FAQ: supplements Tally, human approval, no automatic legal advice or sending, sample data. Footer with demo status, privacy note and local navigation. No invented testimonials, awards, logos or statistics.

## Clerk and entry states
Sign-in/sign-up use provider components when configured; align appearance to blue, white, Noto Sans, 4px controls. Explicit provider-unavailable state with public demo link. No custom password capture. Clerk-owned account/profile/sign-out; first login goes to onboarding; returning approved workspace users go to dashboard. Sandbox is public and visibly separate, not an auth bypass. Use demo labels on every sandbox screen. No actual contact or customer records in assignment.

## Workspace
Light canvas, solid blue header, optional 224px sidebar with active white/yellow accent; mobile drawer/tab navigation. Header displays workspace name, evaluation date and sample-data status; user profile only for authenticated mode. Desktop split view contract text and extracted terms; mobile stack. Keep data tables readable with controlled horizontal scrolling on mobile; not full-page overflow.

Navigation priorities: Overview, Contracts, Reconciliation, Exceptions, Collections. Combine invoices, receipts and delivery evidence as tabs on reconciliation for prototype; separate modules later. Settings/onboarding/profile secondary. No dead navigation: disabled/planned states explicitly labelled or omit links.

Overview: contract expected amount, allocated receipts, remaining contractual balance, exception count; no sums of overlapping totals. Secondary buckets: not due, due/overdue, trigger pending, review required (clearly defined in specs). Show evaluation date. Reconciliation table columns obligation/clause, expected amount, matched amount, receipt balance, contractual due, accounting due, match and timing states, action. Detail drawer shows source clause/version, trigger, invoice/receipt links, reason and next action. Exceptions list filter by severity/type and resolved state; count from engine, never hardcode.

Buttons 44px high, 20px horizontal padding, 4px radius, 700 15px. Primary blue/white; outline blue; yellow/black reserved for main acquisition or first-value action. Inputs 44px, 14px padding, associated labels, keyboard-visible focus and inline errors. Cards white border, 16–24px padding. Tables header 14px semibold, rows 44px+; align numeric columns right. Status chips pair text and icon, separate match state from payment state: Matched, Missing record, Review; Received, Scheduled, Due today, Overdue, Trigger pending, Unverified. Do not use warning color as the sole indicator. Dialogs return focus; forms support keyboard, accessible names, error announcements.

## Acceptance
At 360, 768 and 1440px viewport widths, key journey usable; no horizontal page overflow, no clipped CTA. Keyboard navigation and focus visible. Verify readable contrast, semantic headings, table headers, currency/date display, loading/empty/error states, and no missing demo labels. All visible actions either work or are explicitly unavailable; no placeholder buttons posing as integrations.
