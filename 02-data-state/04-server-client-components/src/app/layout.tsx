import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Server vs Client Components - Next.js Guide",
  description:
    "Impara le differenze tra Server Components e Client Components in Next.js App Router",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className="antialiased">{children}</body>
    </html>
  );
}
