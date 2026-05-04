import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DunningFlow – Automated Dunning Emails for Failed Payments",
  description: "Recover failed subscription payments automatically with smart email sequences, customizable templates, and retry logic."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="40616819-6413-4d24-935a-31336b6a9db2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
