import {z} from "zod";
import {triggers} from "../model.ts";

const shortText=z.string().max(600);
const notes=z.array(shortText).max(12);
export const proposedClause=z.strictObject({
  clause:shortText.nullable(),
  quote:shortText.nullable(),
  percent:z.number().min(0).max(100).nullable(),
  amountInr:z.number().positive().nullable(),
  triggers:z.array(z.enum(triggers)).max(4),
  days:z.number().int().min(0).max(3650).nullable(),
  invoiceSubmission:z.boolean().nullable(),
  conditions:notes,
  ambiguities:notes,
  missing:notes,
  conflicts:notes,
  unsupported:notes,
});
export const proposal=z.strictObject({
  contractId:shortText.nullable(),version:z.number().int().positive().nullable(),
  totalInr:z.number().positive().nullable(),currency:shortText.nullable(),
  clauses:z.array(proposedClause).max(10),reviewNotes:notes,
});
export type Proposal=z.infer<typeof proposal>;
export const modelName="qwen3:4b";
export const baseText=`Purchase order PO-2026-1042 v1. Contract total INR 500000.
7.1: 20% advance payable within seven days of purchase order acceptance.
7.2: 70% payable within 30 days of delivery and quality acceptance, subject to submission of invoice.
7.3: Remaining 10% payable within 45 days of final acceptance.`;
export const alternateText=`Purchase order PO-2026-2048 v1. Contract total INR 240000.
7.1: 25% advance payable within 5 days of purchase order acceptance.
7.2: 60% payable within 21 days of delivery and quality acceptance, subject to submission of invoice.
7.3: Remaining 15% payable within 40 days of final acceptance.`;
