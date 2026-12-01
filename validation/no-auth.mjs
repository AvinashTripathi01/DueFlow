import assert from "node:assert/strict";
const origin=new URL(process.env.DUEFLOW_URL||"http://127.0.0.1:3000");
if(!["localhost","127.0.0.1","[::1]"].includes(origin.hostname))throw Error("Use a local server.");
for(const path of ["/app","/app/onboarding","/sign-in","/sign-up","/demo"]){
 const res=await fetch(new URL(path,origin),{redirect:"manual"});
 const body=await res.text();
 if(path.startsWith("/app")){assert.equal(res.status,307);assert.match(res.headers.get("location"),/\/sign-in\?unavailable=1$/);assert.doesNotMatch(body,/Order reconciliation/);}
 else{assert.equal(res.status,200);assert.ok(body.includes(path==="/demo"?"Verify clause coverage":"Sign-in is unavailable"));}
 console.log("PASS missing configuration",path,res.status);
}
