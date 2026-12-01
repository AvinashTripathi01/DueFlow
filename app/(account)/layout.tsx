import {CompanyProfileProvider} from "../../components/company-profile";
import { ClerkProvider } from "@clerk/nextjs";
import { Header } from "../../components/header";
import { authConfigured } from "../../lib/auth-config";
export const dynamic = "force-dynamic";
export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const header = (
    <Header>
      <nav aria-label="Public navigation">
        <a href="/demo">Explore public demo ↗</a>
      </nav>
    </Header>
  );
  if (!authConfigured())
    return (
      <>
        {header}
        <main className="auth-wrap">
          <section className="panel paper">
            <p className="kicker">Account access</p>
            <h1>Sign-in is unavailable</h1>
            <p>
              The local Clerk development instance needs configuration. The
              public demo is available with synthetic records.
            </p>
            <a className="btn yellow" href="/demo">
              Explore public demo →
            </a>
          </section>
        </main>
      </>
    );
  return (
    <ClerkProvider
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      signInForceRedirectUrl="/app"
      signUpForceRedirectUrl="/app"
      afterSignOutUrl="/"
      appearance={{
        variables: {
          colorPrimary: "#003399",
          borderRadius: "4px",
          fontFamily: "Arial, sans-serif",
        },
      }}
    >
      {header}
      <CompanyProfileProvider>{children}</CompanyProfileProvider>
    </ClerkProvider>
  );
}
