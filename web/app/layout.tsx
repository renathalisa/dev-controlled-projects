import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arc Builder — Circle W3S Demo",
  description: "Simple web UI for Arc testnet wallet, contract deployment, and USDC transfer using Circle Developer-Controlled Wallets.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body style={{ margin: 0, fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif", background: "#0b0f1a", color: "#e5e7eb" }}>
        {children}
      </body>
    </html>
  );
}
