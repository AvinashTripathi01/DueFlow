import "server-only";
import {auth,clerkClient} from "@clerk/nextjs/server";
import {redirect} from "next/navigation";
import {authConfigured} from "./auth-config";

export async function activeAccount(){
  if(!authConfigured())return null;
  const {userId,sessionId}=await auth();
  if(!userId||!sessionId)return null;
  const client=await clerkClient();
  const session=await client.sessions.getSession(sessionId);
  if(session.userId!==userId||session.status!=="active"||session.expireAt<=Date.now())return null;
  return {userId,sessionId,expiresAt:session.expireAt,client};
}
export async function verifiedAccount(){
  const account=await activeAccount();
  if(!account)redirect("/sign-in");
  const user=await account.client.users.getUser(account.userId);
  return {...account,complete:user.privateMetadata.dueFlowOnboarded===true};
}
