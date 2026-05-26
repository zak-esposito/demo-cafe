import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Demo Café — Esposito Digital",
  description:
    "An independent café in South Wales. Coffee, brunch, and a warm welcome.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="bg-cream text-ink font-serif">{children}</body>
    </html>
  );
}
