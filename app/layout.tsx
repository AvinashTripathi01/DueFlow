import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "DueFlow · Contract reconciliation",
  description:
    "Reconcile contractual payment obligations with invoices, evidence and receipts.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
