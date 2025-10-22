/**
 * Home Page
 *
 * Questa è la pagina principale dell'applicazione (route: /)
 *
 * Concetti chiave dimostrati:
 * - Server Components (default in Next.js App Router)
 * - JSX syntax e rendering
 * - Componenti funzionali
 * - Inline styles e CSS
 * - Link component per navigazione
 */

import Link from "next/link";

/**
 * Home Component
 *
 * Questo è un Server Component (default in Next.js 13+)
 *
 * Caratteristiche dei Server Components:
 * - Eseguono SOLO sul server
 * - Non vengono inviati al browser (bundle JS più piccolo)
 * - Possono accedere direttamente a database e file system
 * - NON possono usare hooks React (useState, useEffect, etc.)
 * - NON possono gestire eventi (onClick, onChange, etc.)
 *
 * Quando usare Server Components:
 * - Per contenuto statico o dati server-side
 * - Per ridurre il bundle JavaScript
 * - Per migliorare le performance
 */
export default function Home() {
  /**
   * Questo codice viene eseguito sul SERVER durante il build o la richiesta
   * Non viene mai eseguito nel browser
   */
  const currentDate = new Date().toLocaleDateString("it-IT", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div>
      {/* 
        JSX - JavaScript XML
        Permette di scrivere HTML-like syntax in JavaScript
        Viene compilato in chiamate React.createElement()
      */}

      <section style={{ marginBottom: "3rem" }}>
        <h2>👋 Benvenuto nel tuo primo progetto Next.js!</h2>
        <p>
          Questa è la <strong>home page</strong> della tua applicazione. Il file
          si trova in <code>src/app/page.tsx</code>
        </p>
        <p
          style={{
            padding: "1rem",
            backgroundColor: "#f0f9ff",
            borderLeft: "4px solid #0070f3",
            borderRadius: "4px",
          }}
        >
          💡 <strong>Nota:</strong> Questo è un <em>Server Component</em>. Viene
          renderizzato sul server e inviato come HTML al browser.
        </p>
      </section>

      {/* Esempio di rendering dinamico */}
      <section style={{ marginBottom: "3rem" }}>
        <h3>📅 Data Dinamica</h3>
        <p>
          Oggi è: <strong>{currentDate}</strong>
        </p>
        <p style={{ fontSize: "0.9rem", color: "#666" }}>
          Questa data viene generata sul server al momento della richiesta.
        </p>
      </section>

      {/* Esempio di lista con map */}
      <section style={{ marginBottom: "3rem" }}>
        <h3>📚 Cosa imparerai in questo progetto</h3>
        <ul>
          {[
            "Struttura di un progetto Next.js con App Router",
            "Differenza tra Server Components e Client Components",
            "File-based routing (routing basato su file)",
            "Layout condivisi tra pagine",
            "Metadata API per SEO",
            "JSX syntax e rendering di componenti",
          ].map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      {/* Esempio di conditional rendering */}
      <section style={{ marginBottom: "3rem" }}>
        <h3>🎯 Caratteristiche di Next.js</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
          }}
        >
          {[
            {
              emoji: "⚡",
              title: "Veloce",
              desc: "Ottimizzazioni automatiche",
            },
            {
              emoji: "🔍",
              title: "SEO-friendly",
              desc: "Server-side rendering",
            },
            {
              emoji: "📦",
              title: "Zero Config",
              desc: "Funziona out-of-the-box",
            },
            {
              emoji: "🎨",
              title: "Flessibile",
              desc: "CSS, Tailwind, CSS-in-JS",
            },
          ].map((feature, index) => (
            <div
              key={index}
              style={{
                padding: "1.5rem",
                border: "1px solid #eaeaea",
                borderRadius: "8px",
                textAlign: "center",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
                {feature.emoji}
              </div>
              <h4 style={{ marginBottom: "0.5rem" }}>{feature.title}</h4>
              <p style={{ fontSize: "0.9rem", color: "#666", margin: 0 }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Navigazione */}
      <section style={{ marginBottom: "3rem" }}>
        <h3>🧭 Navigazione</h3>
        <p>
          Next.js usa il <strong>file-based routing</strong>. Ogni file{" "}
          <code>page.tsx</code> in una cartella diventa automaticamente una
          route.
        </p>
        <div
          style={{
            padding: "1.5rem",
            backgroundColor: "#f9fafb",
            borderRadius: "8px",
            marginTop: "1rem",
          }}
        >
          <p style={{ marginBottom: "1rem" }}>
            Prova a navigare alla pagina About:
          </p>
          <Link
            href="/about"
            style={{
              display: "inline-block",
              padding: "0.75rem 1.5rem",
              backgroundColor: "#0070f3",
              color: "white",
              borderRadius: "6px",
              fontWeight: "500",
              transition: "background-color 0.2s ease",
            }}
          >
            Vai alla pagina About →
          </Link>
          <p
            style={{
              marginTop: "1rem",
              fontSize: "0.9rem",
              color: "#666",
            }}
          >
            💡 Il <code>Link</code> component di Next.js ottimizza la
            navigazione con prefetching automatico delle pagine.
          </p>
        </div>
      </section>

      {/* Esempio di codice */}
      <section>
        <h3>💻 Esempio di JSX</h3>
        <p>Ecco come appare il codice di un semplice componente:</p>
        <pre>
          <code>{`export default function Home() {
  return (
    <div>
      <h1>Hello Next.js!</h1>
      <p>Questo è JSX</p>
    </div>
  )
}`}</code>
        </pre>
        <p style={{ fontSize: "0.9rem", color: "#666" }}>
          JSX permette di scrivere markup HTML direttamente in JavaScript. Viene
          compilato in chiamate React durante il build.
        </p>
      </section>
    </div>
  );
}
