/**
 * Root Layout
 *
 * Il layout principale dell'applicazione che avvolge tutte le pagine.
 * Questo è un Server Component di default.
 */

import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import "./globals.css";

/**
 * Metadata - Informazioni SEO per l'applicazione
 *
 * Next.js usa questa configurazione per generare i meta tag HTML.
 * Ogni pagina può sovrascrivere questi valori con i propri metadata.
 */
export const metadata: Metadata = {
  title: "NextShop - Routing e Navigation",
  description:
    "Progetto dimostrativo per imparare routing dinamico e navigazione in Next.js",
};

/**
 * RootLayout - Layout principale
 *
 * @param children - Le pagine che verranno renderizzate all'interno del layout
 *
 * Concetti dimostrati:
 * - Layout condiviso tra tutte le pagine
 * - Navigation component sempre visibile
 * - Struttura HTML base con lang e metadata
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className="min-h-screen bg-gray-50">
        {/* 
          Navigation è un Client Component che usa usePathname.
          Può essere incluso in un Server Component (questo layout)
          senza problemi - Next.js gestisce automaticamente la composizione.
        */}
        <Navigation />

        {/* 
          Main content area - qui vengono renderizzate le pagine
          Il padding top compensa l'altezza della navbar
        */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <p className="text-center text-gray-400">
              © 2024 NextShop - Progetto didattico Next.js
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
