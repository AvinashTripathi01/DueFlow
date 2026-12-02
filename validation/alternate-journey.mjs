// Mocked extraction isolates the alternate accounting journey from model variability.
import {chromium} from "playwright";
import assert from "node:assert/strict";
const origin=new URL(process.env.DUEFLOW_URL||"http://127.0.0.1:3000");
if(!["localhost","127.0.0.1","[::1]"].includes(origin.hostname))throw Error("Use a local DueFlow server.");
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:768,height:900}});
 const clause=(clause,quote,percent,days,triggers,invoiceSubmission)=>({clause,quote,percent,days,triggers,invoiceSubmission,amountInr:null,conditions:[],ambiguities:[],missing:[],conflicts:[],unsupported:[]});
 const data={contractId:"PO-2026-2048",version:1,totalInr:240000,currency:"INR",reviewNotes:[],clauses:[
  clause("7.1","25% advance payable within 5 days of purchase order acceptance.",25,5,["PO acceptance"],false),
  clause("7.2","60% payable within 21 days of delivery and quality acceptance, subject to submission of invoice.",60,21,["Delivery","Quality acceptance"],true),
  clause("7.3","Remaining 15% payable within 40 days of final acceptance.",15,40,["Final acceptance"],false)]};
 await page.route("**/api/extract",route=>route.fulfill({json:route.request().method()==="GET"?{available:true,model:"qwen3:4b"}:{data,model:"qwen3:4b",latencyMs:1,warnings:[]}}));
 await page.goto(new URL("/demo",origin).href);
 const btn=(name,scope=page)=>scope.getByRole("button",{name,exact:true});
 const label=(name,scope=page)=>scope.getByLabel(name,{exact:true});
 const open=async row=>{if(await row.getAttribute("open")===null)await row.locator(":scope > summary").click();};
 await btn("Local extraction").click();await page.getByText("Local model available · qwen3:4b").waitFor();
 await btn("Load alternate example").click();await btn("Extract with local model").click();await page.getByText(/Source checks passed/).waitFor();
 await label("I verified the source and want to replace this session’s schedule and records.").check();await btn("Use proposal for clause review").click();
 for(const n of ["7.1","7.2","7.3"])await label("Verified clause "+n).check();await btn("Approve payment schedule").click();
 await label("Evaluation date").fill("2026-12-02");
 const party=page.getByRole("region",{name:"Counterparty review"});
 assert.equal(await btn("Confirm counterparties",party).isDisabled(),true);
 await btn("Load alternate identity reference",party).click();assert.equal(await btn("Confirm counterparties",party).isDisabled(),true);
 await label("I reviewed this synthetic identity reference for this PO and version.",party).check();
 await label("Identity evidence reference",party).fill("ALT-PO-PARTIES-01 reviewed");assert.equal(await btn("Confirm counterparties",party).isDisabled(),true);
 await label("I reviewed this synthetic identity reference for this PO and version.",party).check();await btn("Confirm counterparties",party).click();
 await party.getByText("Counterparties reviewer-verified").waitFor();
 const add=async (id,kind,date,source)=>{const row=page.locator("#row-"+id);await open(row);
  // Use the evidence form itself rather than the other detail forms.
  const summary=row.getByText("Add verified evidence",{exact:true});const detail=summary.locator("xpath=..");
  if(await detail.getAttribute("open")===null)await summary.click();
  await detail.getByRole("combobox",{name:"Evidence type",exact:true}).selectOption(kind);await label("Event date",detail).fill(date);await label("Synthetic source reference",detail).fill(source);await btn("Confirm evidence",detail).click();};
 await add("ADV","PO acceptance","2026-11-01","ALT-ACK-01");await add("DEL","Delivery","2026-11-05","ALT-DC-01");await add("DEL","Quality acceptance","2026-11-10","ALT-QA-01");await add("DEL","Invoice submission","2026-11-10","ALT-INV-B acknowledgement");
 await btn("Records & import").click();await page.getByRole("combobox",{name:"Record type",exact:true}).selectOption("invoice");await btn("Load sample invoice CSV").click();
 assert.match(await label("CSV contents").inputValue(),/ALT-INV-B,PO-2026-2048/);await btn("Preview import").click();await btn("Confirm import").click();
 await page.getByRole("combobox",{name:"Record type",exact:true}).selectOption("receipt");await btn("Load sample receipt CSV").click();assert.match(await label("CSV contents").inputValue(),/ALT-RC-B,PO-2026-2048/);await btn("Preview import").click();await btn("Confirm import").click();
 for(const id of ["ALT-RC-A","ALT-RC-B"]){const row=page.locator(".record").filter({has:page.getByText(id,{exact:true})});await btn("Confirm allocation",row).click();}
 await btn("Payment schedule").click();const delivery=page.locator("#row-DEL");await open(delivery);const draft=label("Follow-up draft",delivery);
 await draft.waitFor();assert.match(await draft.inputValue(),/94,000/);assert.match(await draft.inputValue(),/Demo Mobility Systems/);assert.match(await page.locator(".metrics").innerText(),/₹1,30,000/);
 await label("I reviewed this draft and its balance.",delivery).check();await btn("Withdraw identity review",party).click();assert.equal(await draft.count(),0);assert.match(await delivery.innerText(),/Counterparty identity unverified/);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),"Layout overflow");
 console.log("PASS mocked alternate extraction, explicit counterparty review, separate evidence and CSV records, partial balance, and withdrawal blocks follow-up.");
}finally{await browser.close();}
