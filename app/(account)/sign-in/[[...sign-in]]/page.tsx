import { SignIn } from "@clerk/nextjs";
import { authConfigured } from "../../../../lib/auth-config";
export default function Page() {
  return authConfigured() ? (
    <main className="auth-wrap">
      <SignIn path="/sign-in" routing="path" signUpUrl="/sign-up" />
    </main>
  ) : null;
}
