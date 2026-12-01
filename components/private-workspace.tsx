"use client";
import { UserButton, useAuth } from "@clerk/nextjs";
import {ProfileSummary} from "./company-profile";
import Workspace from "./workspace";
export default function PrivateWorkspace({
  owner,
  session,
}: {
  owner: string;
  session: string;
}) {
  const { isLoaded, userId, sessionId } = useAuth();
  if (!isLoaded || userId !== owner || sessionId !== session)
    return (
      <main className="auth-wrap">
        <p>Checking account session…</p>
        <a href="/app">Reload workspace</a>
      </main>
    );
  return (
    <>
      <div className="wrap account-bar">
        <span>Development account · Sample workspace</span>
        <ProfileSummary session={session}/><UserButton />
      </div>
      <Workspace key={session} mode="Authenticated sample" />
    </>
  );
}
