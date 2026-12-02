import { parse } from "csv-parse/browser/esm/sync";
import { contract, day, paise, total } from "./model.ts";
import {isAlternateExample} from "./alternate.ts";
import type { Book, Invoice } from "./model.ts";
export type Kind = "invoice" | "receipt";
export function header(kind: Kind) {
  return [
    kind + "_id",
    "contract_id",
    "obligation_id",
    "amount_inr",
    kind === "invoice" ? "accounting_due_date" : "received_date",
    "currency",
  ];
}
export function sampleCsv(kind: Kind) {
  const body =
    kind === "invoice"
      ? [
          "INV-A,PO-2026-1042,ADV,100000,2026-11-08,INR",
          "INV-B,PO-2026-1042,DEL,350000,2026-12-01,INR",
        ]
      : ["RC-B,PO-2026-1042,,200000,2026-12-11,INR"];
  return [header(kind).join(","), ...body].join("\n");
}
// Never synthesize accounting evidence from an arbitrary extracted contract.
export function sampleCsvForBook(book:Book,kind:Kind):string|null{
 if(book.order.id===contract.id && book.order.version===contract.version)return sampleCsv(kind);
 if(!isAlternateExample(book))return null;
 const rows=kind==="invoice"?[
  "ALT-INV-A,PO-2026-2048,ADV,60000,2026-11-06,INR",
  "ALT-INV-B,PO-2026-2048,DEL,144000,2026-12-01,INR",
 ]:[
  "ALT-RC-A,PO-2026-2048,ADV,60000,2026-11-06,INR",
  "ALT-RC-B,PO-2026-2048,DEL,50000,2026-12-02,INR",
 ];
 return [header(kind).join(","),...rows].join("\n");
}
export function preview(book: Book, kind: Kind, text: string) {
  const records: Invoice[] = [],
    errors: string[] = [],
    skipped: string[] = [];
  const existing = kind === "invoice" ? book.invoices : book.receipts;
  try {
    if (new TextEncoder().encode(text).length > 1048576)
      throw Error("Limit is 1 MiB.");
    const rows: string[][] = parse(text, {
      bom: true,
      skip_empty_lines: true,
      relax_column_count: true,
    });
    const labels = rows.shift();
    if (!labels || JSON.stringify(labels) !== JSON.stringify(header(kind)))
      throw Error("Use the exact sample header for this record type.");
    if (!rows.length || rows.length > 1000)
      throw Error("Supply between 1 and 1,000 data rows.");
    const seen = new Set<string>();
    rows.forEach((cols, index) => {
      try {
        if (cols.length !== 6) throw Error("Expected six fields.");
        const [id, contractId, target, value, date, currency] = cols.map((c) =>
          c.trim(),
        );
        if (!id || !contractId || currency !== "INR")
          throw Error("Record ID, contract ID and INR currency are required.");
        if (seen.has(id)) throw Error("Duplicate ID within this file.");
        seen.add(id);
        if (date || kind === "receipt") day(date);
        const item = {
          id,
          contract: contractId,
          target,
          amount: paise(value),
          date,
        };
        const prior = existing.find((r) => r.id === id);
        if (!prior) records.push(item);
        else if (
          prior.contract === item.contract &&
          prior.target === target &&
          prior.amount === item.amount &&
          prior.date === date
        )
          skipped.push(id);
        else
          throw Error("Conflicting existing ID; inspect the original record.");
      } catch (e) {
        errors.push("Row " + (index + 2) + ": " + (e as Error).message);
      }
    });
    total([...existing, ...records].map((r) => r.amount));
  } catch (e) {
    errors.push((e as Error).message);
  }
  return { records, errors, skipped };
}
export function applyImport(book: Book, kind: Kind, text: string): Book {
  const p = preview(book, kind, text);
  if (p.errors.length) throw Error(p.errors.join(" "));
  if (!p.records.length) return book;
  return kind === "invoice"
    ? { ...book, invoices: [...book.invoices, ...p.records] }
    : { ...book, receipts: [...book.receipts, ...p.records] };
}
export function mappingLabel(book: Book, kind: Kind, r: Invoice) {
  if (r.contract !== book.order.id || !book.terms.some((t) => t.id === r.target))
    return kind === "invoice" ? "Unmatched invoice" : "Unallocated receipt";
  return kind === "invoice"
    ? "Link to " + r.target
    : "Suggested " + r.target + " · confirm allocation separately";
}
