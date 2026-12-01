import { SignUp } from "@clerk/nextjs";
import { authConfigured } from "../../../../lib/auth-config";
export default function Page() {
  return authConfigured() ? (
    <main className="auth-wrap">
      <SignUp path="/sign-up" routing="path" signInUrl="/sign-in" />
    </main>
  ) : null;
}
