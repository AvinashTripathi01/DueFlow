import type {Book} from "./model.ts";

export const alternateText=`Purchase order PO-2026-2048 v1. Contract total INR 240000.
7.1: 25% advance payable within 5 days of purchase order acceptance.
7.2: 60% payable within 21 days of delivery and quality acceptance, subject to submission of invoice.
7.3: Remaining 15% payable within 40 days of final acceptance.`;

// Separate synthetic reference, not an assertion that names appear in the PO text.
export const alternateIdentity = Object.freeze({supplier:"Demo Machining Works",buyer:"Demo Mobility Systems",source:"ALT-PO-PARTIES-01"});
export const alternateEvidence = Object.freeze([
 {term:"ADV",kind:"PO acceptance",date:"2026-11-01",source:"ALT-ACK-01"},
 {term:"DEL",kind:"Delivery",date:"2026-11-05",source:"ALT-DC-01"},
 {term:"DEL",kind:"Quality acceptance",date:"2026-11-10",source:"ALT-QA-01"},
 {term:"DEL",kind:"Invoice submission",date:"2026-11-10",source:"ALT-INV-B acknowledgement"},
]);
export function isAlternateExample(book:Book){
 return book.order.id==="PO-2026-2048" && book.order.version===1 && book.order.total===24000000 && book.sourceText?.trim().replace(/\r\n/g,"\n")===alternateText;
}
