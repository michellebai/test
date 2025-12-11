import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Figma Dashboard",
  description: "A Next.js dashboard for viewing Figma files",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
