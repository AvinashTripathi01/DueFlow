"use client";
import { useState } from "react";
import {
  applyImport,
  header,
  mappingLabel,
  preview,
  sampleCsvForBook,
} from "../lib/import";
import type { Kind } from "../lib/import";
import { contract, paise, rupees, dateLabel } from "../lib/model";
import type { Key } from "../lib/model";
import { allocate, linkedTerm, unused } from "../lib/reconcile";
import type { BookProps } from "./book-ui";
import { field } from "./book-ui";
export default function Records({ book, change }: BookProps) {
  const [kind, setKind] = useState<Kind>("receipt"),
    [text, setText] = useState(""),
    [show, setShow] = useState(false),
    [fileError, error] = useState("");
  const sample = sampleCsvForBook(book,kind);
  const p = show ? preview(book, kind, text) : null;
  const setCsv = (s: string) => {
    setText(s);
    setShow(false);
    error("");
  };
  return (
    <>
      <section className="panel paper">
        <p className="kicker">Local CSV import</p>
        <h2>Preview accounting records</h2>
        <p>
          Use synthetic INR records only. Confirmed invoice imports link exact
          obligation IDs. Receipts always need a separate allocation.
        </p>
        <div className="form-row">
          <label>
            Record type
            <select
              value={kind}
              onChange={(e) => {
                setKind(e.target.value as Kind);
                setCsv("");
              }}
            >
              <option value="receipt">Receipts</option>
              <option value="invoice">Invoices</option>
            </select>
          </label>
          <label>
            Choose synthetic CSV
            <input
              type="file"
              accept=".csv,text/csv"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                if (f.size > 1048576) {
                  setCsv("");
                  error("File exceeds 1 MiB.");
                  return;
                }
                try {
                  setCsv(await f.text());
                } catch {
                  setCsv("");
                  error("Could not read the file.");
                }
              }}
            />
          </label>
        </div>
        <label>
          CSV contents
          <textarea
            aria-label="CSV contents"
            className="mono"
            rows={4}
            value={text}
            placeholder={header(kind).join(",")}
            onChange={(e) => setCsv(e.target.value)}
          />
        </label>
        <div className="actions">
          <button disabled={!sample} onClick={() => {if(sample)setCsv(sample);}}>
            Load sample {kind} CSV
          </button>
          {sample && <a
            download={kind + "-sample.csv"}
            href={
              "data:text/csv;charset=utf-8," +
              encodeURIComponent(sample)
            }
          >
            Download sample
          </a>}
          <button
            className="primary"
            disabled={!text.trim()}
            onClick={() => setShow(true)}
          >
            Preview import
          </button>
        </div>
        {!sample && <p className="quiet">No predefined accounting records for this source. Paste or upload your own synthetic CSV using the displayed header.</p>}
        {fileError && <p role="alert">{fileError}</p>}
        {p && (
          <div className="inset">
            <h3>Import preview</h3>
            <p>
              {p.records.length} new · {p.skipped.length} identical ·{" "}
              {p.errors.length} errors
            </p>
            {p.errors.map((s, i) => (
              <p role="alert" key={i}>
                {s}
              </p>
            ))}
            {p.records.map((r) => (
              <p key={r.id}>
                <b>{r.id}</b> · {rupees(r.amount)} · {r.date ? dateLabel(r.date) : "Missing date"}{" "}
                · {mappingLabel(book, kind, r)}
              </p>
            ))}
            {p.skipped.length > 0 && (
              <p>Already present: {p.skipped.join(", ")}</p>
            )}
            <button
              disabled={!!p.errors.length || !p.records.length}
              onClick={() => {
                if (
                  change((b) => applyImport(b, kind, text), "Import applied.")
                )
                  setShow(false);
              }}
            >
              Confirm import
            </button>
          </div>
        )}
      </section>
      <section className="panel paper">
        <h2>Receipt allocation</h2>
        <p>
          Only confirmed allocations count toward the approved contractual
          balance.
        </p>
        {book.receipts.map((r) => {
          const available = unused(book, r);
          return (
            <div className="record" key={r.id}>
              <div>
                <b>{r.id}</b> · {dateLabel(r.date)} · {rupees(r.amount)}
                <p>
                  {available
                    ? rupees(available) + " unallocated"
                    : "Fully allocated"}
                  {r.date > book.asOf ? " · Future receipt" : ""} · {r.contract}
                </p>
                {book.allocations
                  .filter((a) => a.receipt === r.id)
                  .map((a, i) => (
                    <small key={i}>
                      {a.term} · {rupees(a.amount)} confirmed{" "}
                    </small>
                  ))}
              </div>
              {available > 0 &&
                (r.contract !== book.order.id ? (
                  <p>
                    Contract identity unresolved. Review the source before
                    linking.
                  </p>
                ) : (
                  <form
                    className="form-row"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const d = new FormData(e.currentTarget);
                      change(
                        (b) =>
                          allocate(
                            b,
                            r.id,
                            field(d, "term") as Key,
                            paise(field(d, "amount")),
                          ),
                        "Receipt allocation confirmed.",
                      );
                    }}
                  >
                    <label>
                      Obligation
                      <select
                        aria-label="Obligation"
                        required
                        name="term"
                        defaultValue={
                          book.terms.some((t) => t.id === r.target)
                            ? r.target
                            : ""
                        }
                      >
                        <option value="">Select obligation</option>
                        {book.terms.map((t) => (
                          <option key={t.id}>{t.id}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Allocate INR
                      <input
                        key={available}
                        name="amount"
                        required
                        defaultValue={available / 100}
                      />
                    </label>
                    <button disabled={!book.approved || r.date > book.asOf}>
                      Confirm allocation
                    </button>
                  </form>
                ))}
            </div>
          );
        })}
      </section>
      <section className="panel paper">
        <h2>Invoice register</h2>
        {book.invoices.map((r) => (
          <div className="record" key={r.id}>
            <b>{r.id}</b> · {rupees(r.amount)} · original accounting date{" "}
            {r.date ? dateLabel(r.date) : "missing"} · {r.contract}
            {book.terms.some((t) => t.id === linkedTerm(book, r)) ? (
              <p>Linked to {linkedTerm(book, r)}</p>
            ) : r.contract === book.order.id ? (
              <form
                className="form-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  const target = field(
                    new FormData(e.currentTarget),
                    "term",
                  ) as Key;
                  change(
                    (b) => ({
                      ...b,
                      invoiceLinks: { ...b.invoiceLinks, [r.id]: target },
                    }),
                    "Invoice mapping confirmed.",
                  );
                }}
              >
                <label>
                  Unmatched invoice
                  <select required name="term" defaultValue="">
                    <option value="">Select obligation</option>
                    {book.terms.map((t) => (
                      <option key={t.id}>{t.id}</option>
                    ))}
                  </select>
                </label>
                <button>Confirm invoice link</button>
              </form>
            ) : (
              <p>Unmatched contract. Review the source identity.</p>
            )}
          </div>
        ))}
      </section>
    </>
  );
}
