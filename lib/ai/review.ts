import {contract,paise,startBook} from "../model.ts";
import type {Book,Contract} from "../model.ts";
import {baseText,proposal} from "./schema.ts";

import {wording,dayWords,families,assertSourceSchedule,readSourceSchedule} from "./source.ts";

export function reviewProposal(source:string,raw:unknown){
 const data=proposal.parse(raw);
 const lines=source.trim().split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
 const {header,terms,clauses}=readSourceSchedule(source);
 if(data.contractId!==header.id || data.version!==header.version || data.currency!=="INR" || data.totalInr===null || paise(String(data.totalInr))!==header.total)
  throw Error("Verify the explicit PO identifier, version, INR currency and total against the header. Use the sample header format for reconciliation.");
 if(data.clauses.length!==clauses.length)throw Error("Restore omitted clauses or resolve extra text before applying.");
 for(const clause of clauses){
  const {section,text:quote}=clause;
  const line=lines.slice(1).find(l=>new RegExp("^"+section.replace(".","\\.")+"\\s*:").test(l))!;
  const found=data.clauses.filter(c=>c.clause===section);
  if(found.length!==1)throw Error("Omitted, repeated or conflicting clause "+section+".");
  const c=found[0];
  if(c.quote!==quote && c.quote!==line)throw Error("Verify the verbatim source quotation for clause "+section+".");
  const match=wording.exec(quote.replace(/^remaining (?=\d)/i,""));
  if(!match)throw Error("Unsupported or unresolved wording in clause "+section+". Only explicit calendar-day milestones can enter this schedule.");
  const [,percent,money,period,event,condition]=match, family=families[event.toLowerCase()];
  const days=/^\d+$/.test(period)?Number(period):dayWords.indexOf(period.toLowerCase());
  if(days>3650 || c.days!==days || [...c.triggers].sort().join("|")!==[...family.triggers].sort().join("|") || c.invoiceSubmission!==Boolean(condition))
   throw Error("Verify the period, required triggers and submission condition for clause "+section+".");
  if(c.ambiguities.length || c.missing.length || c.conflicts.length || c.unsupported.length || c.conditions.some(s=>!([event.toLowerCase(), ...family.triggers.map(t=>t.toLowerCase()), ...(condition?["invoice submission","submission of invoice","subject to submission of invoice"]:[])].includes(s.toLowerCase().replace(/\.$/,"")))))
   throw Error("Resolve the review flags and additional conditions for clause "+section+".");
  if(c.percent!==(percent?Number(percent):null) || c.amountInr!==(money?Number(money):null))throw Error("Verify the explicit percentage or INR amount in clause "+section+".");
 }
 const fixtureCompatible=source.trim().replace(/\r\n/g,"\n")===baseText;
 if(header.id===contract.id && !fixtureCompatible)throw Error("The original PO identifier is reserved for the unchanged sample. Use a distinct synthetic PO for alternative terms.");
 const order:Contract={id:header.id,version:header.version,total:header.total,clauses,buyer:fixtureCompatible?contract.buyer:"",supplier:fixtureCompatible?contract.supplier:""};
 return {order,terms,fixtureCompatible};
}
export function importProposal(source:string,raw:unknown,attachFixture:boolean):Book{
 const {order,terms,fixtureCompatible}=reviewProposal(source,raw);
 if(attachFixture&&!fixtureCompatible)throw Error("Sample accounting records belong only to the exact original PO and version.");
 const book=startBook();
 if(!attachFixture){book.invoices=[];book.receipts=[];book.allocations=[];book.evidence=[];}
 const next:Book={...book,order,terms,sourceText:source,approved:false,checked:[],reviews:[{target:order.id,before:"Local AI proposal",after:"Awaiting clause approval",note:attachFixture?"Reviewer linked exact synthetic fixture":"New isolated schedule; no records carried forward",asOf:book.asOf}]};
 assertSourceSchedule(next);return next;
}

// Uncited model money, periods and identifiers are withheld from the review form.
// The unmodified observation is retained only by the synthetic evaluation runner.
export function groundProposal(text:string,raw:unknown){
 const data=proposal.parse(raw),warnings:string[]=[];
 function hold(label:string){warnings.push(label+" was withheld. Verify it against the source.");return null;}
 const first=text.split(/\r?\n/)[0];
 const header=/^Purchase order (PO-[\w-]+) v(\d+)\. Contract total INR (\d+(?:\.\d{1,2})?)\.$/i.exec(first.trim());
 if(data.contractId && (!header || data.contractId!==header[1]))data.contractId=hold("PO identifier");
 if(data.totalInr!==null && (!header || data.totalInr!==Number(header[3])))data.totalInr=hold("Contract total");
 if(data.version!==null && (!header || data.version!==Number(header[2])))data.version=hold("Version");
 if(data.currency && (!header || data.currency!=="INR"))data.currency=hold("Currency");
 for(const c of data.clauses){
  const label=c.clause;
  const line=text.split(/\r?\n/).find(l=>l.trim().startsWith(label+":"))?.trim();
  if(!line && c.clause)c.clause=hold("Clause citation");
  const quote=c.quote;
  if(quote && (!line || !line.includes(quote)))c.quote=hold("Source quotation");
  const q=c.quote||"";
  if(c.amountInr!==null && ![...q.matchAll(/\bINR\s+([\d,]+(?:\.\d+)?)/gi)].some(m=>Number(m[1].replaceAll(",",""))===c.amountInr))c.amountInr=hold("Unstated clause amount");
  if(c.percent!==null && ![...q.matchAll(/(\d+(?:\.\d+)?)\s*%/g)].some(m=>Number(m[1])===c.percent))c.percent=hold("Unstated percentage");
  if(c.days!==null && ![...q.matchAll(/\b(\w+)(?: calendar)? days?\b/gi)].some(m=>(/^\d+$/.test(m[1])?Number(m[1]):dayWords.indexOf(m[1].toLowerCase()))===c.days))c.days=hold("Unstated payment period");
 }
 return {data,warnings};
}
