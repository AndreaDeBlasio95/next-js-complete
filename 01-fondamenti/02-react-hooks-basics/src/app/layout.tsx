import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "React Hooks Basics | Next.js Zero to Hero",
  description:
    "Impara i fondamenti dei React Hooks con esempi pratici e interattivi",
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
