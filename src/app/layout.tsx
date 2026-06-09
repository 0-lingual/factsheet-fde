import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "팩트시트 FDE | 투자자 공간",
  description: "Factsheet MCP 기반 Forward Deployment Engineering 솔루션",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
