// Runs real inference locally; corrections, if any, are reported as human-equivalent review steps.
import {chromium} from "playwright";
import assert from "node:assert/strict";
const origin=new URL(process.env.DUEFLOW_URL||"http://127.0.0.1:3000");
if(!["localhost","127.0.0.1","[::1]"].includes(origin.hostname))throw Error("Use a local DueFlow server.");
const b=await chromium.launch();
try{
 const page=await b.newPage();const remote=[];
 await page.route(/^https?:/,route=>{if(new URL(route.request().url()).origin!==origin.origin){remote.push(new URL(route.request().url()).hostname);return route.abort();}return route.continue();});
 await page.goto(new URL("/demo",origin).href);
 const button=name=>page.getByRole("button",{name,exact:true});
 await button("Local extraction").click();await page.getByText("Local model available · qwen3:4b").waitFor();
 await button("Load alternate example").click();
 const observation=page.waitForResponse(r=>new URL(r.url()).pathname==="/api/extract"&&r.request().method()==="POST",{timeout:135000});
 await button("Extract with local model").click();
 const res=await observation, result=await res.json();
 assert.ok(res.ok(),result.error);assert.equal(result.model,"qwen3:4b");assert.ok(result.latencyMs>0);
 console.log("Actual model latency",result.latencyMs,"ms; withheld fields",result.warnings);
 if(result.data.totalInr===null){await page.getByLabel("Verified contract total (INR)").fill("240000");console.log("Reviewer corrected the explicit total from source.");}
 await page.getByText(/Source checks passed/).waitFor();assert.equal(await button("Use proposal for clause review").isDisabled(),true);
 await page.getByLabel("I verified the source and want to replace this session’s schedule and records.").check();
 await button("Use proposal for clause review").click();await page.getByText("Local AI proposal · human review").waitFor();
 for(const n of ["7.1","7.2","7.3"])await page.getByLabel("Verified clause "+n,{exact:true}).check();
 await button("Approve payment schedule").click();
 const advance=page.locator("#row-ADV");assert.match(await advance.innerText(),/₹60,000/);
 assert.match(await page.locator("#row-DEL").innerText(),/₹1,44,000/);
 assert.match(await page.locator("#row-FIN").innerText(),/₹36,000/);
 assert.match(await page.locator(".metrics").innerText(),/Allocated receipts\s+₹0/);
 assert.deepEqual(remote,[]);
 console.log("PASS real alternate extraction → grounded review → approval → independent deterministic schedule, no original receipts.");
 const endpoint=new URL("/api/extract",origin);
 const invalid=await page.request.post(endpoint.href,{headers:{origin:origin.origin},data:{text:"a".repeat(6001)}});assert.equal(invalid.status(),400);
 const cross=await page.request.post(endpoint.href,{headers:{origin:"https://example.invalid"},data:{text:"Synthetic"}});assert.equal(cross.status(),403);
 console.log("PASS bounded input and same-origin validation");
}finally{await b.close();}
