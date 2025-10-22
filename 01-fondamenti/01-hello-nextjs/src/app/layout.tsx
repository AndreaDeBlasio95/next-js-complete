/**
 * Root Layout
 *
 * Questo è il layout principale dell'applicazione Next.js.
 * Viene applicato a tutte le pagine e definisce la struttura HTML di base.
 *
 * Concetti chiave:
 * - Metadata API per SEO
 * - Struttura HTML (<html>, <body>)
 * - Layout condivisi tra tutte le pagine
 * - Server Component di default (no 'use client')
 */

import type { Metadata } from "next";
import "./globals.css";

/**
 * Metadata
 *
 * Next.js usa l'oggetto Metadata per generare automaticamente i tag <head>
 * Questo migliora la SEO e l'esperienza utente quando si condivide il link
 */
export const metadata: Metadata = {
  title: "Hello Next.js - Progetto 1",
  description: "Il mio primo progetto Next.js con App Router",
  keywords: ["Next.js", "React", "Tutorial", "App Router"],
};

/**
 * RootLayout Component
 *
 * Questo componente wrappa tutte le pagine dell'applicazione.
 *
 * Props:
 * - children: Le pagine che verranno renderizzate all'interno del layout
 *
 * Note importanti:
 * - DEVE includere i tag <html> e <body>
 * - È un Server Component (esegue solo sul server)
 * - Non può usare hooks React o event handlers
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body>
        {/* 
          Header condiviso per tutte le pagine 
          Questo apparirà su ogni pagina dell'applicazione
        */}
        <header
          style={{
            padding: "1rem 2rem",
            backgroundColor: "#0070f3",
            color: "white",
            marginBottom: "2rem",
          }}
        >
          <h1 style={{ margin: 0, fontSize: "1.5rem" }}>🚀 Hello Next.js</h1>
          <p
            style={{ margin: "0.5rem 0 0 0", fontSize: "0.9rem", opacity: 0.9 }}
          >
            Progetto 1 - Fondamenti
          </p>
        </header>

        {/* 
          Main content area
          {children} verrà sostituito con il contenuto della pagina corrente
        */}
        <main
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            padding: "0 2rem 2rem",
          }}
        >
          {children}
        </main>

        {/* 
          Footer condiviso per tutte le pagine 
        */}
        <footer
          style={{
            marginTop: "4rem",
            padding: "2rem",
            textAlign: "center",
            borderTop: "1px solid #eaeaea",
            color: "#666",
          }}
        >
          <p>Creato con ❤️ usando Next.js {new Date().getFullYear()}</p>
        </footer>
      </body>
    </html>
  );
}
