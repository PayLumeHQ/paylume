import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paylume",
  description:
    "Non-custodial Stellar payment links, checkout, subscriptions, and webhooks.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
