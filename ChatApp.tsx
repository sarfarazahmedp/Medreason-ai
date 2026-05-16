import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MedReason AI — Clinical Reasoning Assistant",
  description:
    "AI-powered clinical reasoning assistant. Get probability-based differential diagnosis and next steps.",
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
