import "server-only";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { authConfigured } from "./auth-config";
export async function verifiedAccount() {
  if (!authConfigured()) redirect("/sign-in?unavailable=1");
  const { userId, sessionId } = await auth();
  if (!userId || !sessionId) redirect("/sign-in");
  const client = await clerkClient();
  const [user, session]=await Promise.all([client.users.getUser(userId),client.sessions.getSession(sessionId)]);
  if(session.userId!==userId || session.status!=="active" || session.expireAt<=Date.now())redirect("/sign-in");
  return {
    userId,
    sessionId,
    client,
    complete: user.privateMetadata.dueFlowOnboarded === true,
  };
}
