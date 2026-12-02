import {available,boundedText,infer} from "../../../lib/ai/runtime";
import {groundProposal} from "../../../lib/ai/review";
import {modelName} from "../../../lib/ai/schema";
export const dynamic="force-dynamic";
const local=(r:Request)=>["localhost","127.0.0.1","[::1]"].includes(new URL(r.url).hostname);
export async function GET(r:Request){
 if(!local(r))return Response.json({error:"Local use only."},{status:403});
 return Response.json({available:await available(),model:modelName},{headers:{"Cache-Control":"no-store"}});
}
let active=false;
export async function POST(r:Request){
 if(!local(r)||r.headers.get("origin")!==new URL(r.url).origin)return Response.json({error:"Use the local workspace."},{status:403});
 if(!r.headers.get("content-type")?.startsWith("application/json"))return Response.json({error:"Expected JSON."},{status:415});
 if(active)return Response.json({error:"An extraction is running. Try again when it finishes."},{status:429});
 let text:string;
 try{const input=JSON.parse(await boundedText(r.body,24576));text=input.text;
 if(typeof text!=="string"||!text.trim()||text.length>6000)throw Error();
 }catch{return Response.json({error:"Supply 1–6,000 characters of synthetic contract text."},{status:400});}
 if(active)return Response.json({error:"An extraction is running."},{status:429});
 active=true;const start=Date.now();
 try{return Response.json({model:modelName,...groundProposal(text,await infer(text)),latencyMs:Date.now()-start},{headers:{"Cache-Control":"no-store"}});}
 catch(e){return Response.json({error:(e as Error).message},{status:503});}finally{active=false;}
}
