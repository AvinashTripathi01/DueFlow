// Deliberately mocked extraction response: tests review controls, not model quality.
import {chromium} from "playwright";
import assert from "node:assert/strict";
const origin=new URL(process.env.DUEFLOW_URL||"http://127.0.0.1:3000");
if(!["localhost","127.0.0.1","[::1]"].includes(origin.hostname))throw Error("Use a local DueFlow server.");
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:360,height:800}});
 const clause=(clause,quote,percent,days,triggers,invoiceSubmission)=>({clause,quote,percent,days,triggers,invoiceSubmission,amountInr:null,conditions:[],ambiguities:[],missing:[],conflicts:[],unsupported:[]});
 const data={contractId:"PO-2026-2048",version:1,totalInr:null,currency:"INR",reviewNotes:[],clauses:[
 clause("7.1","25% advance payable within 5 days of purchase order acceptance.",25,5,["PO acceptance"],false),
 clause("7.2","60% payable within 21 days of delivery and quality acceptance, subject to submission of invoice.",60,1,["Delivery"],null)]};
 await page.route("**/api/extract",route=>route.fulfill({json:route.request().method()==="GET"?{available:true,model:"qwen3:4b"}:{data,model:"qwen3:4b",latencyMs:1,warnings:["Contract total was withheld. Verify it against the source."]}}));
 await page.goto(new URL("/demo",origin).href);
 const button=name=>page.getByRole("button",{name,exact:true});
 await button("Local extraction").click();await page.getByText("Local model available · qwen3:4b").waitFor();
 await button("Load alternate example").click();await button("Extract with local model").click();
 await button("Use explicit source header").click();
 const apply=button("Use proposal for clause review");assert.equal(await apply.isDisabled(),true);
 await button("Use explicit source clause 7.2").click();await button("Use explicit source clause 7.3").click();
 await page.getByText(/Source checks passed/).waitFor();
 const consent=page.getByLabel("I verified the source and want to replace this session’s schedule and records.");
 await consent.check();assert.equal(await apply.isEnabled(),true);
 const days=page.getByRole("group",{name:"Proposed obligation 2 · 7.2",exact:true}).getByLabel("Calendar days");
 await days.fill("10");assert.equal(await consent.isChecked(),false);assert.equal(await apply.isDisabled(),true);
 await button("Use explicit source clause 7.2").click();await page.getByText(/Source checks passed/).waitFor();
 await page.getByText("Original grounded model proposal (read-only)",{exact:true}).click();
 const observed=JSON.parse(await page.locator(".extraction-observation").innerText());assert.deepEqual(observed,data);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),"Mobile layout overflow");
 await consent.check();await apply.click();
 for(const n of ["7.1","7.2","7.3"])await page.getByLabel("Verified clause "+n,{exact:true}).check();
 await button("Approve payment schedule").click();assert.match(await page.locator("#row-DEL").innerText(),/₹1,44,000/);
 console.log("PASS mocked imperfect extraction: header correction, missing clause restoration, structured editing, stale consent, original proposal, mobile layout and independent schedule.");
}finally{await browser.close();}
