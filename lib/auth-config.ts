// Development instances only. This module is imported exclusively on the server.
export function authConfigured() {
  return (
    /^pk_test_[A-Za-z0-9+/=_-]+$/.test(
      process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || "",
    ) && /^sk_test_[A-Za-z0-9_-]+$/.test(process.env.CLERK_SECRET_KEY || "")
  );
}
