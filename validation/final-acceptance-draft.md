# DueFlow — technical acceptance evidence (draft)

Observed user terminal results, not independently rerun here. Source commit 896be89; documentation commit 5992626.

- `npm test`: 31/31 (13 reconciliation, 6 extraction, 4 source integrity, 4 corrections, 4 counterparty).
- `npm run typecheck`, `npm run build`: pass.
- Browser: `test:alternate-browser`, `test:review-browser`, `test:browser`, `test:ai-browser`, `test:clerk`: all pass using isolated fresh server. Alternate/correction tests mock extraction; live AI separately verified.
- `test:no-auth`: five route checks pass from archived HEAD without keys; exact archived commit not printed.
- Original AI field-check evaluation: 125/144 on nine synthetic cases; benchmark original 45/52 vs candidate 15/52 on two cases; candidate rejected. Not general accuracy.
- CPU alternate 68.833 s; CUDA cold 35.907 s; warm 28.561 s; latest 33.330 s. Individual runs, not a statistically repeated benchmark.
- Known limitations: restricted three milestone source structure, synthetic text and CSV only, session-only financial edits, human-attested counterparty, no automatic sending, no statutory calculations, no independent company verification.
- Original AI conversations and final recording must be supplied by candidate. Actual total assignment time unknown; report it honestly, including any overrun.
