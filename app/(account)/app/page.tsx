import { redirect } from "next/navigation";
import { verifiedAccount } from "../../../lib/account";
import PrivateWorkspace from "../../../components/private-workspace";
export default async function Page() {
  const account = await verifiedAccount();
  if (!account.complete) redirect("/app/onboarding");
  return (
    <PrivateWorkspace
      key={account.sessionId}
      owner={account.userId}
      session={account.sessionId}
      expiresAt={account.expiresAt}
    />
  );
}
