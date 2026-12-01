"use client";
import { useState } from "react";
export default function Lead() {
  const [lead, setLead] = useState<{company:string; email:string; software:string} | null>(null);
  return (
    <section id="health" className="paper panel">
      <h2>Request a health check</h2>
      <p>
        Try the form with fictional details. This request stays in this tab.
      </p>
      {lead ? (
        <div role="status">
          <h3>Request captured for {lead.company}</h3>
          <p>{lead.email}{lead.software && " · "+lead.software}. Nothing was sent.</p>
          <button onClick={() => setLead(null)}>Start another request</button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const data=new FormData(e.currentTarget);
            setLead({company:String(data.get("company")).trim(),email:String(data.get("email")).trim(),software:String(data.get("software")||"").trim()});
          }}
        >
          <label>
            Sample company
            <input
              required
              name="company"
              pattern=".*\S.*"
              maxLength={80}
              defaultValue="Apex Precision Components"
            />
          </label>
          <label>
            Sample contact email
            <input
              required
              name="email"
              type="email"
              defaultValue="accounts@example.test"
            />
          </label>
          <label>
            Accounting software (optional)
            <input name="software" maxLength={60} placeholder="e.g. Tally" />
          </label>
          <label className="check">
            <input required type="checkbox" />
            I’m using synthetic details.
          </label>
          <button className="primary">Capture local request</button>
        </form>
      )}
    </section>
  );
}
