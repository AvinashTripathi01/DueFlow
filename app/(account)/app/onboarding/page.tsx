import {SetupForm,ProfileFields} from "../../../../components/company-profile";
import { redirect } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { verifiedAccount } from "../../../../lib/account";
async function finishOnboarding(form: FormData) {
  "use server";
  const account = await verifiedAccount();
  if (form.get("workspace") !== "sample" || form.get("ack") !== "on")
    throw Error("Select the synthetic workspace and confirm the sample.");
  if (!account.complete)
    await account.client.users.updateUserMetadata(account.userId, {
      privateMetadata: { dueFlowOnboarded: true },
    });
  redirect("/app");
}
export default async function Onboarding() {
  const account = await verifiedAccount();
  if (account.complete) redirect("/app");
  return (
    <main className="auth-wrap">
      <div className="panel paper">
        <div className="panel-head">
          <p className="kicker">First-time setup</p>
          <UserButton />
        </div>
        <h1>Set up your sample workspace</h1>
        <p>
          Explore a fictional engineering supplier’s order in INR. Financial
          edits last for this workspace visit. Only setup completion is saved to
          your account.
        </p>
        <SetupForm session={account.sessionId} action={finishOnboarding}>
          <label>
            Company workspace
            <select name="workspace">
              <option value="sample">
                Apex Precision Components · synthetic
              </option>
            </select>
          </label>
          <p>Review your sample company profile for this visit.</p>
          <ProfileFields/>
          <label className="check">
            <input type="checkbox" name="ack" required />
            Use the synthetic purchase order and records.
          </label>
          <button className="primary">Open sample workspace</button>
        </SetupForm>
      </div>
    </main>
  );
}
