import {paise,total} from "../model.ts";
import type {Book,Clause,Term,Trigger} from "../model.ts";

// Only these human-readable sentence forms can enter the financial engine.
// Other text can still be inspected as a model proposal.
export const wording=/^(?:(\d+(?:\.\d{1,2})?)%|INR (\d+(?:\.\d{1,2})?)|remaining balance)(?: advance)? payable within (\d+|one|two|three|four|five|six|seven|eight|nine|ten) (?:calendar )?days? (?:of|after) (purchase order acceptance|delivery and quality acceptance|final acceptance)(, subject to submission of invoice)?\.?$/i;
export const dayWords=["zero","one","two","three","four","five","six","seven","eight","nine","ten"];
export const families:Record<string,{id:Term["id"];title:string;triggers:Trigger[]}>={
 "purchase order acceptance":{id:"ADV",title:"Advance",triggers:["PO acceptance"]},
 "delivery and quality acceptance":{id:"DEL",title:"Delivery",triggers:["Delivery","Quality acceptance"]},
 "final acceptance":{id:"FIN",title:"Final acceptance",triggers:["Final acceptance"]},
};
export function readSourceHeader(source:string){
 const first=source.trim().split(/\r?\n/).map(l=>l.trim()).filter(Boolean)[0]||"";
 const head=/^Purchase order (PO-[\w-]+) v(\d+)\. Contract total INR (\d+(?:\.\d{1,2})?)\.$/i.exec(first);
 if(!head)throw Error("Use the supported explicit PO header format.");
 const version=Number(head[2]);
 if(!Number.isSafeInteger(version)||version<=0)throw Error("Invalid source version.");
 return {id:head[1],version,total:paise(head[3]),totalInr:Number(head[3])};
}

// The accepted grammar is intentionally narrow. Never infer new contract structures.
export function readSourceSchedule(source:string){
 const header=readSourceHeader(source);
 const lines=source.trim().split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
 if(lines.length!==4)throw Error("The supported schedule has three numbered payment clauses on separate lines.");
 const terms:Term[]=[],clauses:Clause[]=[];
 for(const line of lines.slice(1)){
  const label=/^(\d+\.\d+)\s*:\s*(.+)$/.exec(line);
  if(!label)throw Error("Each source clause needs its own exact numeric citation and complete payment sentence.");
  const [,section,quote]=label;
  const match=wording.exec(quote.replace(/^remaining (?=\d)/i,""));
  if(!match)throw Error("Unsupported or unresolved wording in clause "+section+".");
  const [,percent,money,period,event,condition]=match, family=families[event.toLowerCase()];
  const days=/^\d+$/.test(period)?Number(period):dayWords.indexOf(period.toLowerCase());
  if(!Number.isSafeInteger(days)||days<0||days>3650)throw Error("Invalid source period at "+section+".");
  if(terms.some(t=>t.id===family.id)||clauses.some(c=>c.section===section))throw Error("Repeated or conflicting source clause "+section+".");
  let amount:number;
  if(percent){const bps=paise(percent);if(bps>10000)throw Error("Invalid source percentage.");amount=Number((BigInt(header.total)*BigInt(bps)+5000n)/10000n);}
  else if(money){amount=paise(money);}
  else{if(terms.length!==2||family.id!=="FIN")throw Error("An explicit residual must follow two known milestones.");amount=header.total-total(terms.map(t=>t.amount));}
  if(!Number.isSafeInteger(amount)||amount<=0)throw Error("Invalid source payment amount at "+section+".");
  terms.push({id:family.id,amount,days,triggers:[...family.triggers],submission:Boolean(condition)});
  clauses.push({id:family.id,section,title:family.title,text:quote});
 }
 if(total(terms.map(t=>t.amount))!==header.total)throw Error("Source obligations do not reconcile to the explicit contract total.");
 return {header,terms,clauses};
}

// Called at approval and before edits to an AI-linked schedule. No model call.
export function assertSourceSchedule(book:Book){
 if(book.sourceText===undefined)return; // Preserve the deliberately editable simulated teaching fixture.
 const {header,terms,clauses}=readSourceSchedule(book.sourceText);
 if(book.order.id!==header.id||book.order.version!==header.version||book.order.total!==header.total||book.order.clauses.length!==clauses.length||book.terms.length!==terms.length)
  throw Error("The schedule no longer matches the original contract. Review the source again in Local extraction.");
 for(const clause of clauses){
  const matches=book.order.clauses.filter(c=>c.id===clause.id);
  const c=matches[0];
  const expected=terms.find(t=>t.id===clause.id)!;
  const candidates=book.terms.filter(t=>t.id===clause.id), actual=candidates[0];
  if(matches.length!==1||c.section!==clause.section||c.text!==clause.text||c.title!==clause.title||candidates.length!==1||actual.amount!==expected.amount||actual.days!==expected.days||actual.submission!==expected.submission||[...actual.triggers].sort().join("|")!==[...expected.triggers].sort().join("|"))
   throw Error("Terms differ from source clause "+clause.section+". Review the original contract in Local extraction; do not edit the contractual terms without a new source.");
 }
}
