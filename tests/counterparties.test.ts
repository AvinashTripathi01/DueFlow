import test from "node:test";
import assert from "node:assert/strict";
import {alternateText,alternateIdentity,isAlternateExample,alternateEvidence} from "../lib/alternate.ts";
import {readSourceSchedule} from "../lib/ai/source.ts";
import {confirmCounterparties,counterpartiesVerified,withdrawCounterparties} from "../lib/counterparties.ts";
import {startBook} from "../lib/model.ts";
import type {Book,Evidence,Key} from "../lib/model.ts";
import {approve,reconcile,verifyEvidence,allocate,draft} from "../lib/reconcile.ts";
function alternate(source=alternateText):Book{
 const {header,terms,clauses}=readSourceSchedule(source);
 return approve({...startBook(),order:{id:header.id,version:header.version,total:header.total,clauses,buyer:"",supplier:""},sourceText:source,terms,checked:["ADV","DEL","FIN"],invoices:[],receipts:[],allocations:[],evidence:[],reviews:[]});
}
const attest=(book:Book)=>confirmCounterparties(book,alternateIdentity.supplier,alternateIdentity.buyer,alternateIdentity.source,true);
test("Counterparty review needs approved source, consent, distinct names and reference; original fixture preserved",()=>{
 const b=alternate();assert.equal(counterpartiesVerified(b),false);assert.equal(counterpartiesVerified(startBook()),true);
 assert.throws(()=>attest({...b,approved:false}));assert.throws(()=>attest(startBook()));
 assert.throws(()=>confirmCounterparties(b,"Demo A","Demo B","",true));
 assert.throws(()=>confirmCounterparties(b,"Demo A","Demo B","R",false));
 assert.throws(()=>confirmCounterparties(b,"Demo A","demo a","R",true));
 assert.throws(()=>confirmCounterparties(b,"Demo A\nOther","Demo B","R",true));
 const reviewed=attest(b);assert.equal(counterpartiesVerified(reviewed),true);assert.equal(b.order.buyer,"");
 assert.equal(reviewed.counterpartyReview?.contractId,b.order.id);assert.equal(reviewed.reviews.at(-1)?.note.includes(alternateIdentity.source),true);
 assert.throws(()=>attest(reviewed));
});
test("Identity proof is order-version bound and cannot apply before its review date",()=>{
 const b=attest(alternate());assert.equal(counterpartiesVerified({...b,asOf:"2026-11-30"}),false);
 assert.equal(counterpartiesVerified({...b,order:{...b.order,version:2}}),false);
 assert.equal(counterpartiesVerified({...b,order:{...b.order,buyer:"Different"}}),false);
 const next=withdrawCounterparties(b);assert.equal(next.order.buyer,"");assert.equal(counterpartiesVerified(next),false);assert.equal(next.reviews.at(-1)?.after,"Unverified");assert.throws(()=>withdrawCounterparties(next));
});
test("Alternate synthetic evidence is restricted to exact example, not arbitrary PO or amended terms",()=>{
 assert.equal(isAlternateExample(alternate()),true);assert.equal(isAlternateExample(alternate(alternateText.replace("2048","2049"))),false);
 assert.equal(isAlternateExample(alternate(alternateText.replace("21 days","22 days"))),false);assert.equal(isAlternateExample(startBook()),false);
});
test("Alternate accounting journey requires identities and milestone evidence, uses actual partial balance, and withdrawal blocks draft",()=>{
 let b={...alternate(),asOf:"2026-12-02"};const id=b.order.id;
 b={...b,invoices:[{id:"ALT-INV-A",contract:id,target:"ADV",amount:6000000,date:"2026-11-06"},{id:"ALT-INV-B",contract:id,target:"DEL",amount:14400000,date:"2026-12-01"}],receipts:[{id:"ALT-RC-A",contract:id,target:"ADV",amount:6000000,date:"2026-11-06"},{id:"ALT-RC-B",contract:id,target:"DEL",amount:5000000,date:"2026-12-02"}]};
 for(const [i,e] of alternateEvidence.entries())b=verifyEvidence(b,{...e,term:e.term as Key,kind:e.kind as Evidence["kind"],id:"ALT-EV-"+i,verified:true});
 b=allocate(b,"ALT-RC-A","ADV",6000000);b=allocate(b,"ALT-RC-B","DEL",5000000);
 const row=()=>reconcile(b).rows.find(r=>r.term.id==="DEL")!;
 assert.equal(row().due,"2026-12-01");assert.equal(row().eligible,false);assert.throws(()=>draft(b,"DEL"));
 b=attest(b);assert.equal(row().eligible,true);assert.equal(row().balance,9400000);assert.equal(reconcile(b).remaining,13000000);
 assert.match(draft(b,"DEL"),/94,000/);assert.match(draft(b,"DEL"),/Demo Mobility Systems/);
 b=withdrawCounterparties(b);assert.equal(row().eligible,false);assert.throws(()=>draft(b,"DEL"));assert.equal(reconcile(b).remaining,13000000);
});
