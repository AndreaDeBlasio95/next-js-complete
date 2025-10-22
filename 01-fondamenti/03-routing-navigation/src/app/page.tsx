/**
 * Home Page
 *
 * Pagina principale dell'applicazione.
 * Questo è un Server Component di default.
 */

import Link from "next/link";

/**
 * Home - Pagina principale
 *
 * Concetti dimostrati:
 * - Server Component (nessun 'use client')
 * - Link component per navigazione
 * - Struttura base di una pagina Next.js
 */
export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Benvenuto in NextShop
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Progetto dimostrativo per imparare il routing dinamico e la
          navigazione in Next.js
        </p>

        {/* CTA Button */}
        <Link
          href="/products"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Esplora i Prodotti
        </Link>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-8 py-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl mb-4">🚀</div>
          <h3 className="text-xl font-semibold mb-2">Routing File-Based</h3>
          <p className="text-gray-600">
            Impara come Next.js usa la struttura delle cartelle per creare
            automaticamente le route dell'applicazione.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl mb-4">🔗</div>
          <h3 className="text-xl font-semibold mb-2">Dynamic Routes</h3>
          <p className="text-gray-600">
            Scopri come creare pagine dinamiche usando parametri URL e
            generateStaticParams.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-3xl mb-4">⚡</div>
          <h3 className="text-xl font-semibold mb-2">Prefetching</h3>
          <p className="text-gray-600">
            Sperimenta la navigazione ultra-veloce grazie al prefetching
            automatico di Next.js.
          </p>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">
          Cosa imparerai in questo progetto
        </h2>
        <ul className="space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-blue-600 mr-2">✓</span>
            <span>
              <strong>File-based Routing:</strong> Come la struttura delle
              cartelle in{" "}
              <code className="bg-gray-100 px-2 py-1 rounded">app/</code>{" "}
              definisce le route
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 mr-2">✓</span>
            <span>
              <strong>Dynamic Segments:</strong> Creare route dinamiche con{" "}
              <code className="bg-gray-100 px-2 py-1 rounded">[id]</code>
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 mr-2">✓</span>
            <span>
              <strong>Nested Layouts:</strong> Layout specifici per sezioni
              dell'app
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 mr-2">✓</span>
            <span>
              <strong>Link Component:</strong> Navigazione ottimizzata con
              prefetching
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 mr-2">✓</span>
            <span>
              <strong>Active States:</strong> Evidenziare la pagina corrente
              nella navigazione
            </span>
          </li>
        </ul>
      </section>
    </div>
  );
}
