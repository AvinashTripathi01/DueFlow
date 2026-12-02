import {contract,day} from "./model.ts";
import type {Book} from "./model.ts";
import {assertSourceSchedule} from "./ai/source.ts";

function validText(value:string,max:number){
 return typeof value==="string" && value.trim().length>0 && value.trim().length<=max && !/[\x00-\x1f\x7f]/.test(value);
}
export function counterpartiesVerified(book:Book){
 // Original fixture identities are supplied by the immutable synthetic fixture.
 if(book.order.id===contract.id && book.order.version===contract.version)
  return book.order.supplier===contract.supplier && book.order.buyer===contract.buyer;
 const p=book.counterpartyReview;
 return !!p && p.contractId===book.order.id && p.version===book.order.version &&
  p.supplier===book.order.supplier && p.buyer===book.order.buyer &&
  validText(p.supplier,120) && validText(p.buyer,120) && p.supplier.toLowerCase()!==p.buyer.toLowerCase() &&
  validText(p.source,200) && day(p.asOf)<=day(book.asOf);
}
export function confirmCounterparties(book:Book,supplier:string,buyer:string,source:string,confirmed:boolean):Book{
 if(!book.approved || !book.sourceText || book.order.id===contract.id)throw Error("Approve the alternate source-linked schedule first.");
 assertSourceSchedule(book);
 if(book.counterpartyReview)throw Error("Withdraw the existing identity review before replacing it.");
 if(!confirmed || !validText(supplier,120)||!validText(buyer,120)||!validText(source,200)||supplier.trim().toLowerCase()===buyer.trim().toLowerCase())
  throw Error("Confirm distinct synthetic supplier and buyer names and a supporting identity reference.");
 day(book.asOf);
 const proof={contractId:book.order.id,version:book.order.version,supplier:supplier.trim(),buyer:buyer.trim(),source:source.trim(),asOf:book.asOf};
 return {...book,order:{...book.order,supplier:proof.supplier,buyer:proof.buyer},counterpartyReview:proof,reviews:[...book.reviews,{target:"counterparties:"+book.order.id,before:"Unverified",after:proof.supplier+" → "+proof.buyer,note:"Reviewer-attested synthetic identity reference: "+proof.source,asOf:book.asOf}]};
}
export function withdrawCounterparties(book:Book):Book{
 const p=book.counterpartyReview;
 if(!p || book.order.id===contract.id)throw Error("No alternate identity review to withdraw.");
 const {counterpartyReview:_,...rest}=book;
 return {...rest,order:{...book.order,supplier:"",buyer:""},reviews:[...book.reviews,{target:"counterparties:"+book.order.id,before:p.supplier+" → "+p.buyer,after:"Unverified",note:"Reviewer withdrew identity attestation: "+p.source,asOf:book.asOf}]};
}
