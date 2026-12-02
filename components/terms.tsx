"use client";
import { contract, paise, rupees, sampleTerms, triggers } from "../lib/model";
import type { Key, Trigger } from "../lib/model";
import { approve, saveTerm } from "../lib/reconcile";
import { field } from "./book-ui";
import type { BookProps } from "./book-ui";
export default function Terms({
  book,
  change,
  onApproved,
}: BookProps & { onApproved: () => void }) {
  return (
    <section className="panel paper">
      <div className="panel-head">
        <div>
          <p className="kicker">{book.sourceText?"Local AI proposal · human review":"Simulated extraction"}</p>
          <h2>Verify clause coverage</h2>
        </div>
        <span className="badge">{book.checked.length} / 3 verified</span>
      </div>
      <p>
        Read each original clause alongside its proposed obligation. Restore any
        omission, then confirm the complete schedule.
      </p>
      {book.sourceText&&<p className="quiet">Source-linked terms must match the reviewed contract. To change contractual wording or a payment condition, return to Local extraction with the updated source. Accounting corrections belong in the records workflow.</p>}
      {book.sourceText&&<details><summary>Original synthetic contract text</summary><pre style={{whiteSpace:"pre-wrap"}}>{book.sourceText}</pre></details>}
      {book.order.clauses.map((c, i) => {
        const term = book.terms.find((t) => t.id === c.id);
        return (
          <div className="clause" key={c.id}>
            <div>
              <span className="micro">Original · Clause {c.section}</span>
              <h3>{c.title}</h3>
              <blockquote>{c.text}</blockquote>
            </div>
            <div>
              {term ? (
                <>
                  <span className="micro">Proposed obligation</span>
                  <p>
                    <strong>{rupees(term.amount)}</strong> · {term.days}{" "}
                    calendar days after{" "}
                    {term.triggers.join(" and ").toLowerCase()}
                    {term.submission
                      ? ". Invoice submission required for collection."
                      : "."}
                  </p>
                  <details>
                    <summary>Edit {c.title.toLowerCase()} terms</summary>
                    <form
                      key={JSON.stringify(term)}
                      onSubmit={(e) => {
                        e.preventDefault();
                        const d = new FormData(e.currentTarget);
                        const ok = change(
                          (b) =>
                            saveTerm(b, {
                              id: c.id,
                              amount: paise(field(d, "amount")),
                              days:
                                field(d, "days") === ""
                                  ? NaN
                                  : Number(field(d, "days")),
                              triggers: d.getAll("triggers") as Trigger[],
                              submission: d.has("submission"),
                            }),
                          "Term saved. Verify the clause again.",
                        );
                        if (ok)
                          e.currentTarget
                            .closest("details")
                            ?.removeAttribute("open");
                      }}
                    >
                      <label>
                        Expected INR
                        <input
                          name="amount"
                          required
                          defaultValue={term.amount / 100}
                        />
                      </label>
                      <label>
                        Calendar days
                        <input
                          type="number"
                          min="0"
                          max="3650"
                          required
                          name="days"
                          defaultValue={term.days}
                        />
                      </label>
                      <fieldset>
                        <legend>Clock starts after all checked events</legend>
                        {triggers.map((t) => (
                          <label className="check" key={t}>
                            <input
                              type="checkbox"
                              name="triggers"
                              value={t}
                              defaultChecked={term.triggers.includes(t)}
                            />
                            {t}
                          </label>
                        ))}
                      </fieldset>
                      <label className="check">
                        <input
                          type="checkbox"
                          name="submission"
                          defaultChecked={term.submission}
                        />
                        Invoice submission required for collection
                      </label>
                      <button>Save reviewed terms</button>
                    </form>
                  </details>
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={book.checked.includes(c.id)}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        change(
                          (b) => ({
                            ...b,
                            approved: false,
                            checked: checked
                              ? [...new Set<Key>([...b.checked, c.id])]
                              : b.checked.filter((id) => id !== c.id),
                          }),
                          "Coverage updated.",
                        );
                      }}
                    />
                    Verified clause {c.section}
                  </label>
                </>
              ) : (
                <>
                  <span className="badge warn">Omitted in extraction</span>
                  <p>
                    The source contains a payment clause without a schedule row.
                  </p>
                  <button
                    onClick={() =>
                      change(
                        (b) => saveTerm(b, sampleTerms[i]),
                        "Obligation restored from clause " +
                          c.section +
                          ". Review the terms.",
                      )
                    }
                  >
                    Restore {c.title.toLowerCase()} obligation
                  </button>
                </>
              )}
            </div>
          </div>
        );
      })}
      <div className="actions">
        <button
          className="primary"
          disabled={
            book.approved || book.checked.length !== book.order.clauses.length
          }
          onClick={() => {
            if (change(approve, "All clauses approved.")) onApproved();
          }}
        >
          {book.approved ? "Schedule approved" : "Approve payment schedule"}
        </button>
      </div>
    </section>
  );
}
