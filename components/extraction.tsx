"use client";

import {useEffect,useState} from "react";
import {alternateText,baseText,modelName,proposal} from "../lib/ai/schema";
import type {Proposal} from "../lib/ai/schema";
import {importProposal,reviewProposal} from "../lib/ai/review";
import {correctSourceClause,sourceClauseProposals} from "../lib/ai/corrections";
import type {ReviewClause} from "../lib/ai/corrections";
import type {BookProps} from "./book-ui";
import {rupees,triggers} from "../lib/model";
import {readSourceHeader} from "../lib/ai/source";

const numberOrNull=(value:string)=>value.trim()!==""&&Number.isFinite(Number(value))?Number(value):null;

function ClauseFields({clause,index,update,remove}: {clause:ReviewClause;index:number;update:(next:ReviewClause)=>void;remove:()=>void}){
 const patch=(values:Partial<ReviewClause>)=>update({...clause,...values});
 const flags=[...clause.conditions,...clause.ambiguities,...clause.missing,...clause.conflicts,...clause.unsupported];
 return <fieldset className="extraction-clause"><legend>Proposed obligation {index+1} · {clause.clause||"unresolved"}</legend>
 <div className="form-row"><label>Clause identifier<input value={clause.clause??""} maxLength={600} onChange={e=>patch({clause:e.target.value||null})}/></label><label>Payment percentage (%)<input type="number" min={0} max={100} step="0.01" value={clause.percent??""} onChange={e=>patch({percent:numberOrNull(e.target.value)})}/></label></div>
 <label>Exact source quotation<textarea rows={3} maxLength={600} value={clause.quote??""} onChange={e=>patch({quote:e.target.value||null})}/></label>
 <div className="form-row"><label>Explicit amount (INR)<input type="number" min="0.01" step="0.01" value={clause.amountInr??""} onChange={e=>patch({amountInr:numberOrNull(e.target.value)})}/></label><label>Calendar days<input type="number" min={0} max={3650} step={1} value={clause.days??""} onChange={e=>patch({days:numberOrNull(e.target.value)})}/></label></div>
 <small>Leave an unstated amount or percentage blank. The engine calculates an explicitly stated remaining balance.</small>
 <fieldset><legend>Payment-triggering events</legend>{triggers.map(trigger=><label className="check" key={trigger}><input type="checkbox" checked={clause.triggers.includes(trigger)} onChange={e=>patch({triggers:e.target.checked?[...clause.triggers,trigger]:clause.triggers.filter(t=>t!==trigger)})}/>{trigger}</label>)}</fieldset>
 <label>Separate invoice submission condition<select value={clause.invoiceSubmission===null?"unknown":clause.invoiceSubmission?"yes":"no"} onChange={e=>patch({invoiceSubmission:e.target.value==="unknown"?null:e.target.value==="yes"})}><option value="unknown">Unresolved</option><option value="yes">Required</option><option value="no">Not stated</option></select></label>
 {flags.length>0&&<div className="inset"><b>Model-supplied conditions / review flags (unverified)</b><ul>{flags.map((flag,i)=><li key={i}>{flag}</li>)}</ul><small>For supported source wording, apply the exact source clause below to resolve these flags. Unsupported wording remains blocked.</small></div>}
 <button onClick={remove}>Remove proposed obligation {index+1}</button>
 </fieldset>;
}

export default function Extraction({change,onReady}:Pick<BookProps,"change"> & {onReady:()=>void}){
 const [source,setSource]=useState(""),[status,setStatus]=useState("Checking installed model…"),[available,setAvailable]=useState(false);
 const [busy,setBusy]=useState(false),[data,setData]=useState<Proposal|null>(null),[observed,setObserved]=useState<Proposal|null>(null),[warnings,setWarnings]=useState<string[]>([]),[ack,setAck]=useState(false),[attach,setAttach]=useState(false),[correction,setCorrection]=useState("");
 async function check(){
  try{const r=await fetch("/api/extract",{cache:"no-store"});const result=await r.json();setAvailable(result.available===true);setStatus(result.available?"Local model available · "+result.model:"Local model unavailable. Clause review still offers the simulated sample.");}
  catch{setAvailable(false);setStatus("Could not reach the local model service.");}
 }
 useEffect(()=>{void check();},[]);
 const clear=(v:string)=>{setSource(v);setData(null);setObserved(null);setWarnings([]);setAck(false);setAttach(false);setCorrection("");};
 function update(next:Proposal,message="Review changed. Confirm the source again."){setData(next);setAck(false);setAttach(false);setCorrection(message);}
 async function run(){
  setBusy(true);setData(null);setObserved(null);setWarnings([]);setAck(false);setAttach(false);setCorrection("");setStatus("Extracting with "+modelName+" on this computer…");
  try{const r=await fetch("/api/extract",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:source})});const result=await r.json();
   if(!r.ok)throw Error(result.error||"Local extraction failed.");
   const extracted=proposal.parse(result.data);setData(extracted);setObserved(extracted);setWarnings(result.warnings);setStatus("Local inference completed · "+(result.latencyMs/1000).toFixed(1)+" seconds. Verify every proposed term.");
  }catch(e){setStatus((e as Error).message);}finally{setBusy(false);}
 }
 let checked:ReturnType<typeof reviewProposal>|null=null,error="";
 if(data){try{checked=reviewProposal(source,data);}catch(e){error=(e as Error).message;}}
 let explicitHeader:ReturnType<typeof readSourceHeader>|null=null,sourceClauses:ReviewClause[]=[];
 try{explicitHeader=readSourceHeader(source);}catch{/* Unsupported source stays in manual review. */}
 try{sourceClauses=sourceClauseProposals(source);}catch{/* Never create corrections for unsupported source. */}
 function useClause(section:string){if(!data)return;try{update(correctSourceClause(source,data,section),"Reviewer applied the explicit source clause "+section+". Verify again before approval.");}catch(e){setCorrection((e as Error).message);setAck(false);}}
 return <section className="paper panel"><p className="kicker">Live local AI · {modelName}</p><h2>Extract payment clauses</h2>
 <p>Paste synthetic contract text. The local model proposes terms; you verify the source before any schedule or accounting record changes.</p>
 <p role="status">{status}</p>{!available&&<button onClick={check}>Check model availability</button>}
 <label>Synthetic contract text<textarea aria-label="Synthetic contract text" rows={7} maxLength={6000} disabled={busy} value={source} onChange={e=>clear(e.target.value)}/></label>
 <div className="actions"><button disabled={busy} onClick={()=>clear(baseText)}>Load original example</button><button disabled={busy} onClick={()=>clear(alternateText)}>Load alternate example</button><button className="primary" disabled={!available||busy||!source.trim()} onClick={run}>{busy?"Extracting…":"Extract with local model"}</button></div>
 <details><summary>Supported financial schedules</summary><p>Use an explicit PO identifier, version and INR total, followed by three numbered milestone clauses. Both examples show supported wording. Other structures can be inspected, but require manual review outside this prototype. An explicit remaining balance is calculated from the approved total and two preceding amounts.</p></details>
 {data&&<><h3>Review extracted terms</h3>{warnings.length>0&&<div className="inset"><b>Original extraction warnings</b><ul>{[...new Set(warnings)].map(w=><li key={w}>{w}</li>)}</ul></div>}
 {data.reviewNotes.map((note,i)=><p key={i}><b>Unverified model review note</b> · {note}</p>)}
 <div className="form-row"><label>Contract identifier<input value={data.contractId??""} maxLength={600} onChange={e=>update({...data,contractId:e.target.value||null})}/></label><label>Verified contract total (INR)<input type="number" min="0.01" step="0.01" value={data.totalInr??""} onChange={e=>update({...data,totalInr:numberOrNull(e.target.value)})}/></label></div>
 <div className="form-row"><label>Source version<input type="number" min={1} step={1} value={data.version??""} onChange={e=>update({...data,version:numberOrNull(e.target.value)})}/></label><label>Currency<input value={data.currency??""} maxLength={600} onChange={e=>update({...data,currency:e.target.value||null})}/></label></div>
 {explicitHeader&&(data.contractId!==explicitHeader.id||data.version!==explicitHeader.version||data.currency!=="INR"||data.totalInr!==explicitHeader.totalInr)&&<div className="inset"><p>Explicit source header · {explicitHeader.id} · v{explicitHeader.version} · {rupees(explicitHeader.total)}. These values are read from the supported source format, not generated by AI.</p><button onClick={()=>{if(explicitHeader)update({...data,contractId:explicitHeader.id,version:explicitHeader.version,currency:"INR",totalInr:explicitHeader.totalInr},"Reviewer applied the explicit source header.");}}>Use explicit source header</button><small>Review the source before applying. Clause checks and human approval are still required.</small></div>}
 {data.clauses.map((clause,i)=><ClauseFields key={i} clause={clause} index={i} update={next=>update({...data,clauses:data.clauses.map((c,j)=>j===i?next:c)})} remove={()=>update({...data,clauses:data.clauses.filter((_,j)=>j!==i)},"Reviewer removed a proposed obligation. Check source coverage.")}/>)}
 <h3>Compare with explicit source clauses</h3>
 <p>These supported clauses are read deterministically from the original text. Apply a correction or restore an omitted clause only after comparing with the source. This is a reviewer action, not a model result.</p>
 {sourceClauses.length===0&&<p className="warn">No automatic source correction available for this structure. Unsupported or conflicting source cannot be approved.</p>}
 {sourceClauses.map(c=>{const section=c.clause!;const count=data.clauses.filter(p=>p.clause===section).length;return <div className="inset source-clause" key={section}><b>Source clause {section} · {count===0?"Omitted from proposal":count>1?"Multiple proposals":"Compare with proposal"}</b><blockquote>{c.quote}</blockquote><p>{c.percent!==null?c.percent+"%":c.amountInr!==null?rupees(Math.round(c.amountInr*100)):"Explicit remaining balance"} · {c.days} calendar days · {c.triggers.join(" and ")} · Invoice submission {c.invoiceSubmission?"required":"not stated"}</p><button onClick={()=>useClause(section)}>Use explicit source clause {section}</button><small>{count>1?"Replaces repeated proposals for this clause with the single supported source clause.":count===0?"Restores this omitted obligation.":"Replaces this clause’s proposed fields and resolves its model review flags."}</small></div>;})}
 <p role="status">{correction}</p>
 {observed&&<details><summary>Original grounded model proposal (read-only)</summary><p>Retained for comparison; these are unapproved model fields after server-side withholding, not verified terms.</p><pre className="mono extraction-observation">{JSON.stringify(observed,null,2)}</pre></details>}
 {error&&<p role="status" className="warn">{error}</p>}
 {checked&&<p>Source checks passed · {checked.terms.length} obligations · {rupees(checked.order.total)} total. Clause approval is still required.</p>}
 {checked?.fixtureCompatible&&<label className="check"><input type="checkbox" checked={attach} onChange={e=>{setAttach(e.target.checked);setAck(false);}}/>Link matching synthetic invoices, receipts and evidence from the original PO.</label>}
 <label className="check"><input type="checkbox" disabled={!checked} checked={ack} onChange={e=>setAck(e.target.checked)}/>I verified the source and want to replace this session’s schedule and records.</label>
 <button className="primary" disabled={!checked||!ack} onClick={()=>{if(change(()=>importProposal(source,data,attach),"Local AI proposal loaded for clause approval."))onReady();}}>Use proposal for clause review</button></>}
 </section>;
}
