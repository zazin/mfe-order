import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Order Command Center",
  description: "Order microfrontend deployed to Cloudflare Workers with hardcoded order data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
