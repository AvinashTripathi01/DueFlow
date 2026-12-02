"use client";
import { useState } from "react";
import type { Book, EventKind } from "../lib/model";
import { contract, dateLabel, paise, rupees } from "../lib/model";
import {
  accountingDate,
  correctDate,
  correctAmount,
  draft,
  reconcile,
  reviewedAmount,
  verifyEvidence,
} from "../lib/reconcile";
import type { BookProps } from "./book-ui";
import { field } from "./book-ui";
import Counterparties from "./counterparties";
type Row = ReturnType<typeof reconcile>["rows"][number];
function Draft({ book, row }: { book: Book; row: Row }) {
  const [text, setText] = useState(() => draft(book, row.term.id)),
    [checked, setChecked] = useState(false),
    [message, setMessage] = useState("");
  return (
    <div className="inset">
      <label>
        Follow-up draft
        <textarea
          aria-label="Follow-up draft"
          value={text}
          rows={4}
          onChange={(e) => {
            setText(e.target.value);
            setChecked(false);
            setMessage("");
          }}
        />
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        I reviewed this draft and its balance.
      </label>
      <button
        disabled={!checked || !text.trim()}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setMessage("Reviewed draft copied. Nothing sent.");
          } catch {
            setMessage("Select the draft text and copy it manually.");
          }
        }}
      >
        Copy reviewed draft
      </button>
      <p role="status">{message}</p>
    </div>
  );
}
function Detail({ book, change, row }: { row: Row } & BookProps) {
  const t = row.term;
  const kinds: EventKind[] = [
    ...t.triggers,
    ...(t.submission ? ["Invoice submission" as const] : []),
  ];
  return (
    <div className="detail">
      <div>
        <h3>
          Clause {row.clause.section} · {row.clause.title}
        </h3>
        <blockquote>{row.clause.text}</blockquote>
        <p>
          <b>Source</b> · {book.order.id} v{book.order.version}
        </p>
        <p>
          <b>Clock</b> · {t.days} calendar days after{" "}
          {t.triggers.join(" and ").toLowerCase()}
        </p>
        {t.id === "FIN" && (
          <p>
            <b>Synthetic accounting policy AP-01</b> · Expect invoice coverage
            after final acceptance.
          </p>
        )}
        <p>
          <b>Receipts allocated</b> · {rupees(row.received)}
        </p>
        <p>
          <b>Contract balance</b> · {rupees(row.balance)}
        </p>
        <p>
          <b>Invoice variance</b> · {rupees(row.variance)}
          {!row.invoices.length ? " (no linked invoice)" : ""}
        </p>
        {row.flags.length > 0 && (
          <ul className="issues">
            {row.flags.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        )}
        <label className="check">
          <input
            type="checkbox"
            checked={book.disputed.includes(t.id)}
            onChange={(e) => {
              const on = e.target.checked;
              change(
                (b) => ({
                  ...b,
                  disputed: on
                    ? [...b.disputed, t.id]
                    : b.disputed.filter((id) => id !== t.id),
                  reviews: [
                    ...b.reviews,
                    {
                      target: t.id,
                      before: on ? "Clear" : "Disputed",
                      after: on ? "Disputed" : "Clear",
                      asOf: b.asOf,
                      note: "User reviewed dispute status",
                    },
                  ],
                }),
                "Dispute status updated.",
              );
            }}
          />
          Open dispute · blocks follow-up
        </label>
        <h4>Milestone and submission evidence</h4>
        {book.evidence
          .filter((e) => e.term === t.id)
          .map((ev) => (
            <p key={ev.id}>
              <b>{ev.kind}</b> · {dateLabel(ev.date)} · {ev.source}{" "}
              <small>
                (
                {!ev.verified
                  ? "withdrawn"
                  : ev.date > book.asOf
                    ? "future"
                    : "verified"}
                )
              </small>
              {ev.verified && (
                <button
                  className="small"
                  onClick={() =>
                    change(
                      (b) => ({
                        ...b,
                        evidence: b.evidence.map((e) =>
                          e.id === ev.id ? { ...e, verified: false } : e,
                        ),
                        reviews: [
                          ...b.reviews,
                          {
                            target: ev.id,
                            before: "Verified",
                            after: "Withdrawn",
                            note: ev.source,
                            asOf: b.asOf,
                          },
                        ],
                      }),
                      "Evidence withdrawn; schedule recalculated.",
                    )
                  }
                >
                  Withdraw {ev.id}
                </button>
              )}
            </p>
          ))}
        <details>
          <summary>Add verified evidence</summary>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);
              change(
                (b) =>
                  verifyEvidence(b, {
                    id: "review-" + (b.evidence.length + 1),
                    term: t.id,
                    kind: field(d, "kind") as EventKind,
                    date: field(d, "date"),
                    source: field(d, "source"),
                    verified: true,
                  }),
                "Evidence verified.",
              );
            }}
          >
            <label>
              Evidence type
              <select name="kind">
                {kinds.map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
            </label>
            <label>
              Event date
              <input
                name="date"
                required
                type="date"
                max={book.asOf}
                defaultValue={book.asOf}
              />
            </label>
            <label>
              Synthetic source reference
              <input name="source" required maxLength={160} />
            </label>
            <button>Confirm evidence</button>
          </form>
        </details>
      </div>
      <div>
        <h4>Accounting evidence</h4>
        {!row.invoices.length && (
          <p>
            Use Records & import to link a synthetic invoice when available.
          </p>
        )}
        {row.invoices.map((i) => (
          <div key={i.id} className="inset">
            <h3>{i.id}</h3>
            <p>
              Original accounting record · {rupees(i.amount)} ·{" "}
              {i.date ? dateLabel(i.date) : "Date missing"}
            </p>
            <p>
              Reviewed accounting record · {rupees(reviewedAmount(book, i))} ·{" "}
              {accountingDate(book,i) ? dateLabel(accountingDate(book,i)) : "Date missing"}
            </p>
            <details>
              <summary>Correct accounting date</summary>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const d = new FormData(e.currentTarget);
                  change(
                    (b) =>
                      correctDate(b, i.id, field(d, "date"), field(d, "note")),
                    "Accounting date reviewed. Original preserved.",
                  );
                }}
              >
                <label>
                  Reviewed accounting date
                  <input
                    name="date"
                    type="date"
                    required
                    defaultValue={row.due || accountingDate(book, i)}
                  />
                </label>
                <label>
                  Review note
                  <input name="note" required maxLength={200} />
                </label>
                <button>Confirm date correction</button>
              </form>
            </details>
            <details>
              <summary>Review invoiced amount</summary>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const d = new FormData(e.currentTarget);
                  change(
                    (b) =>
                      correctAmount(
                        b,
                        i.id,
                        paise(field(d, "amount")),
                        field(d, "note"),
                      ),
                    "Reviewed amount saved. Original preserved.",
                  );
                }}
              >
                <label>
                  Verified invoice amount in INR
                  <input
                    name="amount"
                    required
                    defaultValue={reviewedAmount(book, i) / 100}
                  />
                </label>
                <label>
                  Correction evidence
                  <input name="note" required maxLength={200} />
                </label>
                <button>Confirm amount correction</button>
              </form>
            </details>
          </div>
        ))}
        {row.eligible ? (
          <Draft key={JSON.stringify(book)} book={book} row={row} />
        ) : (
          <p className="quiet">
            Follow-up unavailable ·{" "}
            {row.flags.length
              ? "resolve review items"
              : row.timing.toLowerCase()}
            .
          </p>
        )}
      </div>
    </div>
  );
}
export default function Schedule({
  book,
  change,
  toReview,
  toRecords,
}: BookProps & { toReview: () => void; toRecords: () => void }) {
  const r = reconcile(book);
  if (!book.approved)
    return (
      <section className="panel paper">
        <h2>Schedule awaiting approval</h2>
        <p>
          Verify each clause before counting obligations or preparing
          follow-ups.
        </p>
        <button onClick={toReview}>Review clauses</button>
      </section>
    );
  const flags = r.rows.flatMap((row) =>
    row.flags.filter(f=>f!=="Review unallocated receipt").map((flag) => ({ id: row.term.id, flag })),
  );
  return (
    <>
      {book.order.id!==contract.id && <Counterparties key={book.order.id+":"+book.order.version} book={book} change={change}/>}
      <section className="paper panel">
        <div className="panel-head">
          <h2>Payment schedule</h2>
          <span className="badge">{r.eligible} eligible overdue drafts</span>
        </div>
        <p>
          Expand an obligation to inspect its clause, evidence and review
          actions.
        </p>
        {r.rows.map((row) => (
          <details
            className="obligation"
            id={"row-" + row.term.id}
            key={row.term.id}
          >
            <summary>
              <div>
                <small>Clause {row.clause.section}</small>
                <b>{row.clause.title}</b>
              </div>
              <div>
                <small>Expected / invoiced</small>
                <b>{rupees(row.term.amount)}</b>
                <small>{rupees(row.billed)} invoiced</small>
              </div>
              <div>
                <small>Contract due</small>
                <b>{row.due ? dateLabel(row.due) : "Pending trigger"}</b>
              </div>
              <div>
                <span
                  className={"badge " + (row.flags.length ? "warn" : "good")}
                >
                  {row.match==="Matched" && row.flags.includes("Accounting date conflict")?"Amount matched":row.match}
                </span>
                {row.flags.includes("Accounting date conflict") && <small className="warn">Accounting date conflict</small>}
                <small>
                  {row.timing}
                  {row.daysLate > 0
                    ? " · " + row.daysLate + "d past contract date"
                    : ""}
                </small>
              </div>
              <i aria-hidden="true">⌄</i>
            </summary>
            <Detail book={book} change={change} row={row} />
          </details>
        ))}
      </section>
      <section className="paper panel">
        <div className="panel-head">
          <h2 id="exceptions" tabIndex={-1}>Exceptions</h2>
          <span className="badge">
            {flags.length + r.unmatched.length + r.unallocated.length} review
            items
          </span>
        </div>
        {r.rows.filter(row=>flags.some(f=>f.id===row.term.id)).map(row=>(
          <div className="exception" key={row.term.id}><div><b>{row.clause.title} · {rupees(row.term.amount)}</b><small>Clause {row.clause.section} · {row.term.id}</small>
            {flags.filter(item=>item.id===row.term.id).map(({flag})=><p key={flag}><small>{flag==="Planned coverage gap"?"Planned · informational":flag.startsWith("Missing evidence") || flag.includes("submission")?"Prerequisite · verify before collection":"Discrepancy · review before collection"}</small>{flag}</p>)}</div>
            <button onClick={()=>{const el=document.getElementById("row-"+row.term.id) as HTMLDetailsElement;
              if(el){el.open=true;el.querySelector("summary")?.focus();}}}>Review evidence</button></div>))}
        {r.unmatched.map((i) => (
          <div className="exception" key={"inv" + i.id}>
            Unmatched invoice · {i.id}
            <button onClick={toRecords}>Inspect invoice</button>
          </div>
        ))}
        {r.unallocated.map((i) => (
          <div className="exception" key={"rc" + i.id}>
            Unallocated receipt · {i.id}
            <button onClick={toRecords}>Inspect receipt</button>
          </div>
        ))}
        {!flags.length && !r.unmatched.length && !r.unallocated.length && (
          <p>No open exceptions for this evaluation.</p>
        )}
      </section>
    </>
  );
}
