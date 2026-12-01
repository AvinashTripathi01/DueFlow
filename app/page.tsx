import { Header, Brand } from "../components/header";
import Lead from "../components/lead";
import { contract, rupees, sampleTerms, startBook } from "../lib/model";
import { approve, reconcile, saveTerm } from "../lib/reconcile";
function Preview() {
  const r = reconcile(
    approve({
      ...saveTerm(startBook(), sampleTerms[2]),
      checked: ["ADV", "DEL", "FIN"],
    }),
  );
  return (
    <figure className="folio">
      <div className="folio-back" aria-hidden="true" />
      <div className="sheet">
        <div className="sheet-cap">
          <span>Purchase order</span>
          <span className="mono">{contract.id}</span>
        </div>
        <div className="sheet-title">
          <h2>Payment schedule</h2>
          <p>
            Contract value <b>{rupees(contract.total)}</b>
          </p>
        </div>
        <div className="segments" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        {r.rows.map((row) => (
          <div className="mini-row" key={row.term.id}>
            <span className="section-no">{row.clause.section}</span>
            <div>
              <b>{row.clause.title}</b>
              <small>
                {row.flags.includes("Accounting date conflict")
                  ? "Accounting date conflict"
                  : row.timing}
              </small>
            </div>
            <strong>{rupees(row.term.amount)}</strong>
          </div>
        ))}
        <div className="sheet-foot">
          <span>Synthetic example</span>
          <span>01 Dec 2026</span>
        </div>
      </div>
    </figure>
  );
}
export default function Landing() {
  return (
    <>
      <Header />
      <main>
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="kicker">
              <span className="tick" />
              Contract-to-cash reconciliation
            </p>
            <h1>
              Know what you’re owed.
              <br />
              <em>Know what needs review.</em>
            </h1>
            <p className="intro">
              Help small manufacturers and job-work suppliers reconcile purchase order payment terms with invoices, delivery records and receipts — without replacing Tally or Excel.
            </p>
            <div className="actions">
              <a href="/demo" className="btn yellow">
                Explore demo <span aria-hidden="true">→</span>
              </a>
              <a href="#health" className="text-link">
                Request a health check ↗
              </a>
            </div>
          </div>
          <Preview />
        </section>
        <section className="method" id="how">
          <div className="wrap">
            <div className="section-heading">
              <p className="kicker">How it works</p>
              <h2>From clause to collection.</h2>
            </div>
            <div className="steps">
              {[
                [
                  "Review the contract",
                  "Check every payment clause against the proposed schedule, including terms the extraction missed.",
                ],
                [
                  "Reconcile the records",
                  "Link invoices, delivery evidence and receipts to see what matches and what needs a closer look.",
                ],
                [
                  "Act on verified balances",
                  "Resolve discrepancies, allocate receipts and review a follow-up when the evidence supports it.",
                ],
              ].map(([title, body], i) => (
                <article key={title}>
                  <span className="step">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <div className="wrap offer-grid">
          <section id="pricing">
            <p className="kicker">Proposed pilot pricing</p>
            <h2>
              Assisted receivables
              <br />
              health check.
            </h2>
            <p className="price">
              ₹999 <small>/ month</small>
            </p>
            <p>
              Start with a seven-day assisted trial. This assignment illustrates
              the offer using a fictional supplier. No payment is collected.
            </p>
            <details>
              <summary>How does this fit with Tally?</summary>
              <p>
                Keep the ledger in Tally. Use the contract schedule to check
                whether each expected milestone has supporting records.
              </p>
            </details>
            <details>
              <summary>What does the demo send?</summary>
              <p>
                Lead capture, simulated extraction and reviewed drafts run
                locally. You can copy a draft yourself.
              </p>
            </details>
          </section>
          <Lead />
        </div>
      </main>
      <footer>
        <div className="wrap">
          <Brand />
          <span>Synthetic data · Local assignment prototype</span>
        </div>
      </footer>
    </>
  );
}
