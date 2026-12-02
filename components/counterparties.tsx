"use client";
import {useState} from "react";
import {dateLabel} from "../lib/model";
import {alternateIdentity,isAlternateExample,alternateEvidence} from "../lib/alternate";
import {confirmCounterparties,counterpartiesVerified,withdrawCounterparties} from "../lib/counterparties";
import type {BookProps} from "./book-ui";
export default function Counterparties({book,change}:BookProps){
 const [supplier,setSupplier]=useState(""),[buyer,setBuyer]=useState(""),[source,setSource]=useState(""),[confirmed,setConfirmed]=useState(false);
 const p=book.counterpartyReview;
 const example=isAlternateExample(book);
 function clear(){setSupplier("");setBuyer("");setSource("");setConfirmed(false);}
 return <section className="panel paper" aria-label="Counterparty review">
  <p className="kicker">Synthetic identity review · {book.order.id} v{book.order.version}</p>
  <h2>Verify buyer and supplier</h2>
  <p>Names are not extracted from the supported payment-clause text. Review a separate synthetic identity reference and explicitly attest to it. DueFlow does not authenticate a company or verify documents independently.</p>
  {p?<div className="inset"><b>{counterpartiesVerified(book)?"Counterparties reviewer-verified":"Identity review is after the evaluation date"}</b>
    <p>{p.supplier} → {p.buyer}</p><p>Reference: {p.source} · Reviewed {dateLabel(p.asOf)}</p>
    <button onClick={()=>{if(change(withdrawCounterparties,"Identity review withdrawn; follow-ups blocked."))clear();}}>Withdraw identity review</button>
  </div>:<form onSubmit={e=>{e.preventDefault();if(change(b=>confirmCounterparties(b,supplier,buyer,source,confirmed),"Synthetic counterparties reviewer-verified."))clear();}}>
    {example&&<div className="inset"><b>Alternate example · separate fictional identity reference</b><p>{alternateIdentity.source}: {alternateIdentity.supplier} → {alternateIdentity.buyer}</p><button type="button" onClick={()=>{setSupplier(alternateIdentity.supplier);setBuyer(alternateIdentity.buyer);setSource(alternateIdentity.source);setConfirmed(false);}}>Load alternate identity reference</button></div>}
    <div className="form-row"><label>Synthetic supplier<input required maxLength={120} value={supplier} onChange={e=>{setSupplier(e.target.value);setConfirmed(false);}}/></label><label>Synthetic buyer<input required maxLength={120} value={buyer} onChange={e=>{setBuyer(e.target.value);setConfirmed(false);}}/></label></div>
    <label>Identity evidence reference<input required maxLength={200} value={source} onChange={e=>{setSource(e.target.value);setConfirmed(false);}}/></label>
    <label className="check"><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/>I reviewed this synthetic identity reference for this PO and version.</label>
    <button className="primary" disabled={!confirmed||!supplier.trim()||!buyer.trim()||!source.trim()}>Confirm counterparties</button>
  </form>}
  {example&&<details><summary>Alternate example milestone references</summary><p>These are separate fictional evidence examples. Enter each relevant event and reference through the obligation’s evidence form; nothing is automatically verified.</p>{alternateEvidence.map(e=><p key={e.source}><b>{e.term} · {e.kind}</b> · {dateLabel(e.date)} · {e.source}</p>)}</details>}
 </section>;
}
