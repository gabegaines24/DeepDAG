import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HDRP DAG Visualization Dashboard",
  description: "Real-time DAG visualization for HDRP research engine",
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
