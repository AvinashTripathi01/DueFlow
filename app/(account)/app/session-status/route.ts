import {activeAccount} from "../../../../lib/account";
export const dynamic="force-dynamic";
export async function GET(){
 const account=await activeAccount();
 return account?Response.json({session:account.sessionId,expiresAt:account.expiresAt},{headers:{"Cache-Control":"private, no-store"}}):
 Response.json({active:false},{status:401,headers:{"Cache-Control":"no-store"}});
}
