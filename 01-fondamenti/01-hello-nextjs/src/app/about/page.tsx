/**
 * About Page
 *
 * Questa pagina dimostra il file-based routing di Next.js
 *
 * Route: /about
 * File: src/app/about/page.tsx
 *
 * Concetti chiave:
 * - File-based routing: la struttura delle cartelle determina le URL
 * - Ogni cartella con un file page.tsx diventa una route
 * - Il nome della cartella diventa il path della URL
 */

import Link from "next/link";
import type { Metadata } from "next";

/**
 * Metadata per questa pagina specifica
 *
 * Ogni pagina può avere i propri metadata che sovrascrivono
 * quelli del layout padre
 */
export const metadata: Metadata = {
  title: "About - Hello Next.js",
  description: "Scopri di più su questo progetto Next.js",
};

/**
 * About Component
 *
 * Anche questa è un Server Component (default)
 * Eredita il layout da layout.tsx (header e footer)
 */
export default function About() {
  return (
    <div>
      <h2>📖 About This Project</h2>

      <section style={{ marginBottom: "3rem" }}>
        <h3>🎯 Obiettivo</h3>
        <p>
          Questo progetto è il primo passo nel tuo percorso di apprendimento di
          Next.js. L'obiettivo è familiarizzare con i concetti fondamentali:
        </p>
        <ul>
          <li>
            <strong>App Router:</strong> Il nuovo sistema di routing di Next.js
            13+
          </li>
          <li>
            <strong>Server Components:</strong> Componenti che eseguono solo sul
            server
          </li>
          <li>
            <strong>File-based Routing:</strong> URL generate automaticamente
            dalla struttura file
          </li>
          <li>
            <strong>Layouts:</strong> Componenti condivisi tra più pagine
          </li>
        </ul>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h3>🗂️ Struttura del Progetto</h3>
        <p>Ecco come è organizzato questo progetto:</p>
        <pre style={{ fontSize: "0.9rem" }}>
          <code>{`01-hello-nextjs/
├── src/
│   └── app/
│       ├── layout.tsx      ← Root layout (header, footer)
│       ├── page.tsx        ← Home page (/)
│       ├── globals.css     ← Stili globali
│       └── about/
│           └── page.tsx    ← About page (/about)
├── package.json
├── tsconfig.json
└── next.config.ts`}</code>
        </pre>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h3>🔄 File-Based Routing</h3>
        <p>
          Next.js crea automaticamente le route basandosi sulla struttura delle
          cartelle:
        </p>
        <div
          style={{
            padding: "1.5rem",
            backgroundColor: "#f0f9ff",
            borderRadius: "8px",
            marginTop: "1rem",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #0070f3" }}>
                <th style={{ textAlign: "left", padding: "0.5rem" }}>File</th>
                <th style={{ textAlign: "left", padding: "0.5rem" }}>URL</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid #e5e7eb" }}>
                <td style={{ padding: "0.5rem" }}>
                  <code>app/page.tsx</code>
                </td>
                <td style={{ padding: "0.5rem" }}>
                  <code>/</code>
                </td>
              </tr>
              <tr style={{ borderBottom: "1px solid #e5e7eb" }}>
                <td style={{ padding: "0.5rem" }}>
                  <code>app/about/page.tsx</code>
                </td>
                <td style={{ padding: "0.5rem" }}>
                  <code>/about</code>
                </td>
              </tr>
              <tr>
                <td style={{ padding: "0.5rem" }}>
                  <code>app/contact/page.tsx</code>
                </td>
                <td style={{ padding: "0.5rem" }}>
                  <code>/contact</code>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: "1rem", fontSize: "0.9rem", color: "#666" }}>
          💡 Non serve configurare nulla! Next.js gestisce tutto
          automaticamente.
        </p>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h3>🎨 Layout System</h3>
        <p>
          Hai notato che header e footer sono presenti anche in questa pagina?
          Questo perché sono definiti nel <code>layout.tsx</code> che wrappa
          tutte le pagine.
        </p>
        <div
          style={{
            padding: "1.5rem",
            backgroundColor: "#fef3c7",
            borderRadius: "8px",
            marginTop: "1rem",
          }}
        >
          <p style={{ margin: 0 }}>
            <strong>🔑 Concetto chiave:</strong> I layout permettono di
            condividere UI comune (navbar, footer, sidebar) tra più pagine senza
            doverla ripetere.
          </p>
        </div>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h3>⚡ Server Components vs Client Components</h3>
        <p>
          Entrambe le pagine che hai visto finora sono{" "}
          <strong>Server Components</strong>:
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
            marginTop: "1rem",
          }}
        >
          <div
            style={{
              padding: "1.5rem",
              backgroundColor: "#dcfce7",
              borderRadius: "8px",
            }}
          >
            <h4 style={{ color: "#16a34a", marginBottom: "0.5rem" }}>
              ✅ Server Components
            </h4>
            <ul style={{ fontSize: "0.9rem", marginLeft: "1.5rem" }}>
              <li>Eseguono sul server</li>
              <li>Bundle JS più piccolo</li>
              <li>Accesso diretto a DB</li>
              <li>Migliore SEO</li>
            </ul>
          </div>
          <div
            style={{
              padding: "1.5rem",
              backgroundColor: "#fee2e2",
              borderRadius: "8px",
            }}
          >
            <h4 style={{ color: "#dc2626", marginBottom: "0.5rem" }}>
              ❌ Limitazioni
            </h4>
            <ul style={{ fontSize: "0.9rem", marginLeft: "1.5rem" }}>
              <li>No useState/useEffect</li>
              <li>No event handlers</li>
              <li>No browser APIs</li>
              <li>No interattività</li>
            </ul>
          </div>
        </div>
        <p style={{ marginTop: "1rem", fontSize: "0.9rem", color: "#666" }}>
          Nel prossimo progetto imparerai i <strong>Client Components</strong>{" "}
          per aggiungere interattività con React hooks!
        </p>
      </section>

      <section>
        <h3>🧭 Navigazione</h3>
        <p>Torna alla home page per rivedere i concetti:</p>
        <Link
          href="/"
          style={{
            display: "inline-block",
            padding: "0.75rem 1.5rem",
            backgroundColor: "#0070f3",
            color: "white",
            borderRadius: "6px",
            fontWeight: "500",
            marginTop: "1rem",
          }}
        >
          ← Torna alla Home
        </Link>
      </section>
    </div>
  );
}
