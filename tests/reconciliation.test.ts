import test from "node:test";
import assert from "node:assert/strict";
import { contract, day, paise, rupees, sampleTerms, startBook } from "../lib/model.ts";
import {
  accountingDate,
  allocate,
  approve,
  correctDate,
  correctAmount,
  draft,
  reconcile,
  saveTerm,
  verifyEvidence,
  unused,
} from "../lib/reconcile.ts";
import { applyImport, header, preview, sampleCsv } from "../lib/import.ts";
import type { Book } from "../lib/model.ts";
const reviewed = () =>
  approve({
    ...saveTerm(startBook(), sampleTerms[2]),
    checked: ["ADV", "DEL", "FIN"],
  });
const clean = () => ({
  ...correctDate(
    reviewed(),
    "INV-B",
    "2026-12-10",
    "Checked QA and clause 7.2",
  ),
  asOf: "2026-12-11",
});
const delivery = (b: Book) =>
  reconcile(b).rows.find((r) => r.term.id === "DEL")!;
const receipt = (b: Book, id: string, amount: number) =>
  applyImport(
    b,
    "receipt",
    header("receipt").join(",") +
      "\n" +
      [id, contract.id, "", amount, b.asOf, "INR"].join(","),
  );
test("Omitted source clause, explicit coverage, reapproval and immutable fixture", () => {
  assert.throws(() => approve(startBook()));
  assert.equal(reconcile(startBook()).expected, 0);
  const b = reviewed();
  assert.equal(b.terms.length, 3);
  const edited = saveTerm(b, { ...sampleTerms[1], days: 31 });
  assert.equal(edited.approved, false);
  assert.throws(() => approve(edited));
  assert.throws(() =>
    approve({
      ...saveTerm(b, { ...sampleTerms[1], amount: 32_500_000 }),
      checked: ["ADV", "DEL", "FIN"],
    }),
  );
  assert.equal(startBook().terms.length, 2);
});
test("1 December verified baseline and independent date conflict", () => {
  const r = reconcile(reviewed());
  assert.deepEqual(
    [r.expected, r.received, r.remaining, r.eligible],
    [50000000, 10000000, 40000000, 0],
  );
  assert.deepEqual(
    r.rows.map((o) => [o.match, o.timing, o.due]),
    [
      ["Matched", "Received", "2026-11-08"],
      ["Matched", "Scheduled", "2026-12-10"],
      ["Planned coverage gap", "Trigger pending", ""],
    ],
  );
  assert.deepEqual(r.rows[1].flags, ["Accounting date conflict"]);
  assert.throws(() => draft(reviewed(), "DEL"));
});
test("Correction preserves original and history; due today then one day late", () => {
  const b = clean();
  assert.equal(b.invoices[1].date, "2026-12-01");
  assert.equal(b.reviews.at(-1)?.before, "2026-12-01");
  assert.equal(accountingDate(b, b.invoices[1]), "2026-12-10");
  assert.equal(delivery({ ...b, asOf: "2026-12-10" }).timing, "Due today");
  assert.equal(delivery(b).daysLate, 1);
  assert.match(draft(b, "DEL"), /3,50,000/);
});
test("Missing, conflicting, future and unverified milestones do not produce overdue", () => {
  const b = clean();
  const ev = b.evidence[2];
  for (const events of [
    [],
    [{ ...ev, date: "2026-12-12" }],
    [{ ...ev, verified: false }],
    [ev, { ...ev, date: "2026-11-11" }],
  ]) {
    const next = {
      ...b,
      evidence: [...b.evidence.filter((e) => e.id !== ev.id), ...events],
    };
    assert.equal(delivery(next).due, "");
    assert.throws(() => draft(next, "DEL"));
  }
});
test("Independent submission, dispute and missing invoice block collection", () => {
  const b = clean();
  for (const next of [
    {
      ...b,
      evidence: b.evidence.filter((e) => e.kind !== "Invoice submission"),
    },
    { ...b, disputed: ["DEL"] as Book["disputed"] },
    { ...b, invoices: [] },
  ]) {
    assert.equal(delivery(next).due, "2026-12-10");
    assert.equal(delivery(next).timing, "Review required");
    assert.throws(() => draft(next, "DEL"));
  }
});
test("Preserve actual invoice amounts on either side of the obligation", () => {
  for (const [value, match] of [
    [32500000, "Underbilled"],
    [37500000, "Overbilled"],
  ] as const) {
    const b = clean();
    b.invoices[1].amount = value;
    assert.equal(delivery(b).match, match);
    assert.equal(delivery(b).variance, value - 35000000);
    assert.throws(() => draft(b, "DEL"));
  }
});
test("Only confirmed receipts reduce balance; partial, excess and full settlement", () => {
  const pending = receipt(clean(), "RC-B", 200000);
  assert.equal(delivery(pending).balance, 35000000);
  assert.equal(reconcile(pending).unallocated.length, 1);
  const part = allocate(pending, "RC-B", "DEL", 20000000);
  assert.equal(delivery(part).balance, 15000000);
  assert.equal(reconcile(part).remaining, 20000000);
  assert.match(draft(part, "DEL"), /1,50,000/);
  assert.throws(() => allocate(part, "RC-B", "FIN", 1));
  const excess = receipt(part, "RC-C", 160000);
  assert.throws(() => allocate(excess, "RC-C", "DEL", 16000000));
  const full = allocate(excess, "RC-C", "DEL", 15000000);
  assert.equal(unused(full, full.receipts.at(-1)!), 1000000);
  assert.equal(delivery(full).timing, "Received");
  assert.throws(() => draft(full, "DEL"));
});
test("Evidence and future receipts respect selected evaluation date", () => {
  let b = applyImport(reviewed(), "receipt", sampleCsv("receipt"));
  assert.equal(reconcile(b).unallocated.length, 0);
  assert.throws(() => allocate(b, "RC-B", "DEL", 1));
  const event = {
    id: "EV-05",
    term: "FIN",
    kind: "Final acceptance",
    date: "2026-12-12",
    source: "Signed final sign-off",
    verified: true,
  } as const;
  assert.throws(() => verifyEvidence(b, event));
  b = verifyEvidence({ ...b, asOf: "2026-12-12" }, event);
  assert.equal(reconcile(b).rows[2].due, "2027-01-26");
  assert.equal(reconcile(b).rows[2].match, "Missing record");
});
test("CSV transactional rejection, previews, conflicts, idempotency, unmatched identities", () => {
  const b = reviewed();
  const csv = sampleCsv("receipt");
  const applied = applyImport(b, "receipt", csv);
  assert.equal(applyImport(applied, "receipt", csv), applied);
  for (const bad of [
    csv + "\n" + csv.split("\n")[1],
    csv + "\nNO,PO-2026-1042,,1.123,2026-12-01,INR",
    csv.replace("INR", "USD"),
    csv.replace("2026-12-11", "2026-02-30"),
    csv.replace("RC-B", '"RC-B'),
  ]) {
    assert.throws(() => applyImport(b, "receipt", bad));
    assert.equal(b.receipts.length, 1);
  }
  assert.throws(() =>
    applyImport(applied, "receipt", csv.replace("200000", "200001")),
  );
  assert.equal(
    preview(b, "invoice", "\uFEFF" + sampleCsv("invoice")).skipped.length,
    2,
  );
  const other = applyImport(
    clean(),
    "receipt",
    csv.replace("RC-B", '"RC,B"').replace(contract.id, "OTHER"),
  );
  assert.equal(reconcile(other).unallocated[0].id, "RC,B");
  assert.throws(() => allocate(other, "RC,B", "DEL", 1));
});
test("Invalid amounts, dates and aggregate precision are rejected", () => {
  assert.equal(paise("1.02"), 102);
  for (const v of ["1.005", "-1", "0", "1e5", "9007199254740992"])
    assert.throws(() => paise(v));
  assert.throws(() => day("2026-02-29"));
  assert.doesNotThrow(() => day("2028-02-29"));
  assert.throws(() =>
    applyImport(
      reviewed(),
      "receipt",
      sampleCsv("receipt").replace("200000", "90071992547409.90"),
    ),
  );
});

test("Backdated accounting review, original values and immutable inputs",()=>{
 const original=clean();
 const changed=correctAmount(original,"INV-B",32_500_000,"Buyer correction");
 assert.equal(changed.invoices[1].amount,35_000_000);
 assert.equal(delivery(changed).variance,-2_500_000);
 const earlier=correctAmount({...changed,asOf:"2026-12-05"},"INV-B",37_500_000,"Earlier source");
 assert.equal(delivery(earlier).variance,2_500_000);
 assert.equal(delivery({...earlier,asOf:"2026-12-11"}).variance,-2_500_000);
 assert.equal(rupees(9007199254740991),"₹9,00,71,99,25,47,409.91");
});
test("Stale CSV previews revalidate against the current book",()=>{
 const b=reviewed(),csv=sampleCsv("receipt");
 assert.equal(preview(b,"receipt",csv).records.length,1);
 const after=applyImport(b,"receipt",csv.replace("200000","200001"));
 assert.throws(()=>applyImport(after,"receipt",csv),/Conflicting existing ID/);
 assert.equal(after.receipts.length,2);
});
test("Review counts distinguish issues from unique obligations; unknown terms never approved",()=>{
 const b=reviewed(), r=reconcile(b);assert.equal(r.reviewCount,3);assert.equal(r.affectedCount,2);
 for(const patch of [{days:NaN},{days:-1},{triggers:[]},{amount:0}])assert.throws(()=>saveTerm(b,{...b.terms[0],...patch}));
});
