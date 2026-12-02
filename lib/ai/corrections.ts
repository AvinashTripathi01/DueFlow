import type {Proposal} from "./schema.ts";
import {readSourceSchedule,wording} from "./source.ts";

export type ReviewClause=Proposal["clauses"][number];

// A correction is available only for the supported, complete, validated source.
// It is a deterministic reviewer action, never presented as a new model output.
export function sourceClauseProposals(source:string):ReviewClause[]{
 const {clauses,terms}=readSourceSchedule(source);
 return clauses.map(clause=>{
  const match=wording.exec(clause.text.replace(/^remaining (?=\d)/i,""));
  if(!match)throw Error("Unsupported source clause.");
  const term=terms.find(t=>t.id===clause.id)!;
  return {clause:clause.section,quote:clause.text,percent:match[1]?Number(match[1]):null,
   amountInr:match[2]?Number(match[2]):null,days:term.days,triggers:[...term.triggers],invoiceSubmission:term.submission,
   conditions:[],ambiguities:[],missing:[],conflicts:[],unsupported:[]};
 });
}

export function correctSourceClause(source:string,current:Proposal,section:string):Proposal{
 const replacement=sourceClauseProposals(source).find(c=>c.clause===section);
 if(!replacement)throw Error("Source clause not found.");
 const clauses:ReviewClause[]=[];
 let replaced=false;
 for(const item of current.clauses){
  if(item.clause===section){if(!replaced){clauses.push(replacement);replaced=true;}}
  else clauses.push(item);
 }
 if(!replaced)clauses.push(replacement);
 if(clauses.length>10)throw Error("Remove an unmatched proposal before restoring another clause.");
 return {...current,clauses};
}
