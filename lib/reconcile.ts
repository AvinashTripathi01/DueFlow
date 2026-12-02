import { contract, dateLabel, day, rupees, total, triggers } from "./model.ts";
import {counterpartiesVerified} from "./counterparties.ts";
import {assertSourceSchedule} from "./ai/source.ts";
import type { Book, Evidence, Invoice, Key, Receipt, Term } from "./model.ts";

export function saveTerm(book: Book, term: Term): Book {
  if (
    !book.order.clauses.some((c) => c.id === term.id) ||
    !Number.isSafeInteger(term.amount) ||
    term.amount <= 0 ||
    !Number.isSafeInteger(term.days) ||
    term.days < 0 ||
    term.days > 3650 ||
    !term.triggers.length ||
    term.triggers.some((t) => !triggers.includes(t))
  )
    throw Error(
      "Review the amount, calendar period (0–3650 days) and required triggers.",
    );
  const committed = total(
    book.allocations.filter((a) => a.term === term.id).map((a) => a.amount),
  );
  if (committed > term.amount)
    throw Error("Existing confirmed receipts exceed the proposed obligation.");
  const prior = book.terms.find((t) => t.id === term.id);
  const next:Book = {
    ...book,
    approved: false,
    checked: book.checked.filter((id) => id !== term.id),
    terms: [
      ...book.terms.filter((t) => t.id !== term.id),
      structuredClone(term),
    ],
    reviews: [
      ...book.reviews,
      {
        target: term.id,
        before: prior ? JSON.stringify(prior) : "Omitted",
        after: JSON.stringify(term),
        note: "Terms reviewed; coverage requires confirmation",
        asOf: book.asOf,
      },
    ],
  };
  assertSourceSchedule(next);
  return next;
}
export function approve(book: Book): Book {
  assertSourceSchedule(book);
  for (const c of book.order.clauses) {
    if (
      !book.checked.includes(c.id) ||
      book.terms.filter((t) => t.id === c.id).length !== 1
    )
      throw Error("Verify coverage of each source clause first.");
  }
  if (total(book.terms.map((t) => t.amount)) !== book.order.total)
    throw Error("Reviewed obligations must reconcile to the order total.");
  return {
    ...book,
    approved: true,
    reviews: [
      ...book.reviews,
      {
        target: book.order.id,
        before: "In review",
        after: "Approved",
        note: "All payment clauses verified against v"+book.order.version,
        asOf: book.asOf,
      },
    ],
  };
}
export function linkedTerm(book: Book, invoice: Invoice) {
  return invoice.contract === book.order.id
    ? Object.hasOwn(book.invoiceLinks, invoice.id)
      ? book.invoiceLinks[invoice.id]
      : invoice.target
    : "";
}
function effectiveCorrection(book:Book, target:string) {
  return book.reviews
    .filter(r=>r.target===target && r.asOf<=book.asOf)
    .sort((a,b)=>a.asOf.localeCompare(b.asOf)).at(-1)?.after;
}
export function accountingDate(book:Book, inv:Invoice) {
  return effectiveCorrection(book, "invoice:"+inv.id) ?? inv.date;
}
export function reviewedAmount(book:Book, inv:Invoice) {
  return Number(effectiveCorrection(book,"amount:"+inv.id) ?? inv.amount);
}
export function correctAmount(
  book: Book,
  id: string,
  amount: number,
  note: string,
): Book {
  const inv = book.invoices.find((i) => i.id === id);
  if (!inv || !Number.isSafeInteger(amount) || amount <= 0 || !note.trim())
    throw Error("Enter a verified amount and source note.");
  const before = reviewedAmount(book, inv);
  if (amount === before)
    throw Error("The reviewed invoice already has this amount.");
  total(
    book.invoices.map((i) => (i.id === id ? amount : reviewedAmount(book, i))),
  );
  return {
    ...book,
    reviews: [
      ...book.reviews,
      {
        target: "amount:" + id,
        before: String(before),
        after: String(amount),
        note: note.trim(),
        asOf: book.asOf,
      },
    ],
  };
}
export function correctDate(
  book: Book,
  id: string,
  date: string,
  note: string,
): Book {
  day(date);
  const inv = book.invoices.find((i) => i.id === id);
  if (!inv || !note.trim())
    throw Error("A source invoice and review note are required.");
  const before = accountingDate(book, inv);
  if (before === date)
    throw Error("The accounting date is already set to this date.");
  return {
    ...book,
    reviews: [
      ...book.reviews,
      {
        target: "invoice:" + id,
        before,
        after: date,
        note: note.trim(),
        asOf: book.asOf,
      },
    ],
  };
}
export function unused(book: Book, r: Receipt) {
  return (
    r.amount -
    total(
      book.allocations.filter((a) => a.receipt === r.id).map((a) => a.amount),
    )
  );
}
export function allocate(
  book: Book,
  id: string,
  key: Key,
  amount: number,
): Book {
  const receipt = book.receipts.find((r) => r.id === id);
  const term = book.terms.find((t) => t.id === key);
  if (
    !book.approved ||
    !term ||
    !receipt ||
    receipt.contract !== book.order.id ||
    day(receipt.date) > day(book.asOf)
  )
    throw Error(
      "Confirm approved terms, contract identity and receipt date before allocating.",
    );
  const balance =
    term.amount -
    total(book.allocations.filter((a) => a.term === key).map((a) => a.amount));
  if (
    !Number.isSafeInteger(amount) ||
    amount <= 0 ||
    amount > Math.min(unused(book, receipt), balance)
  )
    throw Error("Allocation exceeds available receipt or obligation balance.");
  return {
    ...book,
    allocations: [...book.allocations, { receipt: id, term: key, amount }],
  };
}
export function verifyEvidence(book: Book, item: Evidence): Book {
  if (day(item.date) > day(book.asOf) || !item.source.trim())
    throw Error("Enter a source and a date on or before evaluation.");
  if (
    !book.terms.some((t) => t.id === item.term) ||
    book.evidence.some((e) => e.id === item.id)
  )
    throw Error("Invalid evidence identity.");
  return { ...book, evidence: [...book.evidence, { ...item, verified: true }] };
}
export function reconcile(book: Book) {
  day(book.asOf);
  const unallocated = book.receipts.filter(
    (r) => r.date <= book.asOf && unused(book, r) > 0,
  );
  const unmatched = book.invoices.filter(
    (i) => !book.terms.some((t) => t.id === linkedTerm(book, i)),
  );
  const rows = book.order.clauses.flatMap((clause) => {
    const term = book.terms.find((t) => t.id === clause.id);
    if (!term) return [];
    const events = book.evidence.filter(
      (e) => e.term === term.id && e.verified && e.date <= book.asOf,
    );
    const flags: string[] = [];
    if(!counterpartiesVerified(book))flags.push("Counterparty identity unverified");
    const dates: string[] = [];
    for (const trigger of term.triggers) {
      const valid = [
        ...new Set(events.filter((e) => e.kind === trigger).map((e) => e.date)),
      ];
      if (valid.length === 1) dates.push(valid[0]);
      else
        flags.push(
          valid.length
            ? "Conflicting evidence: " + trigger
            : "Missing evidence: " + trigger,
        );
    }
    const due =
      book.approved && dates.length === term.triggers.length
        ? new Date((Math.max(...dates.map(day)) + term.days) * 86400000)
            .toISOString()
            .slice(0, 10)
        : "";
    const invoices = book.invoices.filter(
      (i) => linkedTerm(book, i) === term.id,
    );
    const billed = total(invoices.map((i) => reviewedAmount(book, i)));
    const variance = billed - term.amount;
    const match = !invoices.length
      ? due
        ? "Missing record"
        : "Planned coverage gap"
      : variance > 0
        ? "Overbilled"
        : variance < 0
          ? "Underbilled"
          : "Matched";
    if (match !== "Matched") flags.push(match);
    if (invoices.some((i) => !accountingDate(book, i)))
      flags.push("Missing accounting date");
    if (
      due &&
      invoices.some(
        (i) => accountingDate(book, i) && accountingDate(book, i) !== due,
      )
    )
      flags.push("Accounting date conflict");
    if (term.submission && !events.some((e) => e.kind === "Invoice submission"))
      flags.push("Missing invoice submission evidence");
    if (book.disputed.includes(term.id)) flags.push("Open dispute");
    if (
      unallocated.some(
        (r) =>
          r.contract === book.order.id &&
          (!book.terms.some((t) => t.id === r.target) || r.target === term.id),
      )
    )
      flags.push("Review unallocated receipt");
    const received = total(
      book.allocations
        .filter(
          (a) =>
            a.term === term.id &&
            book.receipts.some(
              (r) => r.id === a.receipt && r.date <= book.asOf,
            ),
        )
        .map((a) => a.amount),
    );
    const balance = term.amount - received;
    const daysLate =
      due && balance > 0 ? Math.max(0, day(book.asOf) - day(due)) : 0;
    const timing = !book.approved
      ? "Unverified"
      : balance === 0
        ? "Received"
        : !due
          ? "Trigger pending"
          : due > book.asOf
            ? "Scheduled"
            : due === book.asOf
              ? "Due today"
              : flags.length
                ? "Review required"
                : "Overdue";
    return [
      {
        clause,
        term,
        due,
        invoices,
        billed,
        variance,
        match,
        flags,
        received,
        balance,
        daysLate,
        timing,
        eligible: timing === "Overdue" && flags.length === 0,
      },
    ];
  });
  const approvedRows = book.approved ? rows : [];
  return {
    rows,
    unallocated,
    unmatched,
    expected: total(approvedRows.map((r) => r.term.amount)),
    received: total(approvedRows.map((r) => r.received)),
    remaining: total(approvedRows.map((r) => r.balance)),
    reviewCount: approvedRows.reduce((n,row)=>n+row.flags.filter(f=>f!=="Review unallocated receipt").length,0) + unmatched.length + unallocated.length,
    affectedCount: approvedRows.filter(row=>row.flags.length).length,
    eligible: rows.filter((r) => r.eligible).length,
  };
}
export function draft(book: Book, key: Key) {
  const row = reconcile(book).rows.find((r) => r.term.id === key);
  if (!row?.eligible)
    throw Error(
      "Resolve review items and verify a past due balance before drafting.",
    );
  return `Hello ${book.order.buyer}, our records show ${rupees(row.balance)} outstanding under ${book.order.id}, clause ${row.clause.section}, due ${dateLabel(row.due)}. Could you confirm payment status? Thank you, ${book.order.supplier}.`;
}
