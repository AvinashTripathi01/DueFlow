# R2 verification checkpoint — 2 December 2026

Evidence basis: user-supplied terminal logs and prior source snapshot plus R2A/R2B patches. This is a record of reported execution, not an independent rerun or final production acceptance.

| Check | Result |
|---|---|
| npm test | 26/26: reconciliation 13, extraction 5, integrity 4, review corrections 4 |
| npm run typecheck | Passed |
| npm run build | Passed |
| npm run test:review-browser | Passed; deliberately mocked incorrect model response, header/omission correction, stale consent, original proposal, mobile and isolated schedule |
| npm run test:browser | Passed; lead capture, 360/768/1440px, correction/dispute/draft/receipts/import/reset, keyboard, zero external requests/page errors |
| npm run test:ai-browser | Passed on CPU and subsequently cold and warm with CUDA; real alternate extraction, reviewed/approved independent schedule, no original receipts, input and origin checks |
| npm run test:clerk | Passed at R1; final post-R2 run outstanding |
| Missing configuration | Earlier recorded checks passed; final post-R2 run outstanding |

## Performance and prompt decision

Two-contract CPU benchmark (52 checks per prompt): original 45/52 (86.5%), mean 65.401 s; candidate 15/52 (28.8%), mean 67.561 s. Retain original prompt. Raw candidate response report not inspected, so cause of clause-level failures not established. No representative accuracy claim. Original recorded nine-case model evaluation unchanged.

| Alternate-contract browser observation | Latency |
|---|---:|
| R1 CPU | 72.465 s |
| R2B CPU | 68.833 s |
| CUDA cold | 35.907 s |
| CUDA warm | 28.561 s |

Ollama and ollama-cuda 0.40.18-1; Qwen3:4B; GTX 1650 4 GB; context 4096; reported allocation 23% CPU / 77% GPU. Warm observed latency reduced by 58.5% relative to R2B CPU. Single observations, not a repeated statistical benchmark. Three unstated clause amounts withheld in each CUDA run. No change in raw model accuracy established. CPU fallback still supported.

## Limits and next steps

Restricted synthetic text grammar, three milestone types, no OCR/PDF intake, session-only financial data, unverified alternate counterparties, no real outreach, no live accounting integrations. No general legal determination or production security claim. Preserve original benchmark and genuine AI excerpts separately; do not submit credentials. Confirm actual time and deadline, complete recommendation and acquisition assets, repeat final authentication tests, record demo and verify submission links. Optional functionality deferred until mandatory work complete.
