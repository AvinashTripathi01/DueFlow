"use client";
import { useState } from "react";
import { contract, dateLabel, day, rupees, startBook } from "../lib/model";
import { reconcile } from "../lib/reconcile";
import type { Book } from "../lib/model";
import Extraction from "./extraction";
import Terms from "./terms";
import Records from "./records";
import Schedule from "./schedule";
const sections = [
  "Clause review",
  "Payment schedule",
  "Records & import",
  "Local extraction",
] as const;
type Section = (typeof sections)[number];
export default function Workspace({
  mode,
}: {
  mode: "Public demo" | "Authenticated sample";
}) {
  const [book, setBook] = useState(startBook),
    [section, select] = useState<Section>("Clause review"),
    [message, notice] = useState(""),
    [resetKey, reset] = useState(0);
  const r = reconcile(book);
  function change(update: (b: Book) => Book, message: string) {
    try {
      const next = update(book);
      reconcile(next);
      setBook(next);
      notice(message);
      return true;
    } catch (e) {
      notice((e as Error).message);
      return false;
    }
  }
  return (
    <main className="work-bg">
      <div className="wrap work">
        <div className="workspace-head">
          <div>
            <p className="kicker">
              <span className="tick" />
              {mode} · Synthetic data
            </p>
            <h1>Order reconciliation</h1>
            <p>
              {book.order.supplier || "Supplier unspecified"} <span aria-hidden="true">→</span>{" "}
              {book.order.buyer || "Buyer unspecified"}
            </p>
            <span className="mono">{book.order.id} · v{book.order.version}</span>
          </div>
          <div>
            <label>
              Evaluation date
              <input
                aria-label="Evaluation date"
                type="date"
                value={book.asOf}
                onChange={(e) => {
                  const date = e.target.value;
                  change((b) => {
                    day(date);
                    return { ...b, asOf: date };
                  }, "Evaluation date updated.");
                }}
              />
            </label>
            <details>
              <summary>Reset sample</summary>
              <p>
                Discard this session’s edits and restore the initial sample?
              </p>
              <button
                onClick={() => {
                  setBook(startBook());
                  select("Clause review");
                  reset((k) => k + 1);
                  notice("Sample reset.");
                }}
              >
                Confirm reset
              </button>
            </details>
          </div>
        </div>
        <div className="metrics">
          {[
            ["Contract value", rupees(book.order.total)],
            [
              "Allocated receipts",
              book.approved ? rupees(r.received) : "Awaiting approval",
            ],
            [
              "Remaining contractual balance",
              book.approved ? rupees(r.remaining) : "Awaiting approval",
            ],
            ["Review items", book.approved ? String(r.reviewCount) : "Awaiting approval"],
          ].map(([label, value]) => (
            <div key={label}>
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        {book.approved && <p className="actions"><button onClick={()=>{select("Payment schedule");requestAnimationFrame(()=>document.getElementById("exceptions")?.focus());}}>Review exceptions ({r.reviewCount})</button><span>{r.affectedCount} affected obligations · Contractual balance includes future milestones.</span></p>}
        <nav className="tabs" aria-label="Workspace sections">
          {sections.map((s) => (
            <button
              aria-current={section === s ? "page" : undefined}
              key={s}
              onClick={() => {
                select(s);
                notice("");
              }}
            >
              {s}
            </button>
          ))}
        </nav>
        <p role="status" aria-live="polite" className="notice">
          {message}
        </p>
        <div key={resetKey}>
          {section === "Clause review" ? (
            <Terms
              book={book}
              change={change}
              onApproved={() => select("Payment schedule")}
            />
          ) : section === "Payment schedule" ? (
            <Schedule
              book={book}
              change={change}
              toReview={() => select("Clause review")}
              toRecords={() => select("Records & import")}
            />
          ) : section==="Local extraction" ? <Extraction change={change} onReady={()=>select("Clause review")}/> : (
            <Records book={book} change={change} />
          )}
        </div>
        <details className="paper panel">
          <summary>Review history · {book.reviews.length}</summary>
          {!book.reviews.length ? (
            <p>No reviews recorded this session.</p>
          ) : (
            <ol className="history">
              {book.reviews.map((v, i) => (
                <li key={i}>
                  <b>
                    {dateLabel(v.asOf)} · {v.target}
                  </b>
                  <p>{v.note}</p>
                  <small>
                    {v.target.startsWith("invoice:") && v.before ? dateLabel(v.before) : v.target.startsWith("amount:") ? rupees(Number(v.before)) : v.before} → {v.target.startsWith("invoice:") ? dateLabel(v.after) : v.target.startsWith("amount:") ? rupees(Number(v.after)) : v.after}
                  </small>
                </li>
              ))}
            </ol>
          )}
        </details>
        <p className="quiet">
          Session-only sample. Leaving or refreshing this workspace discards
          financial edits.
        </p>
      </div>
    </main>
  );
}
