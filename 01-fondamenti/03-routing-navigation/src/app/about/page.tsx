/**
 * About Page
 *
 * Pagina "Chi Siamo" per dimostrare il routing base.
 * Questo è un Server Component.
 */

import type { Metadata } from "next";

/**
 * Metadata specifici per questa pagina
 *
 * Questi metadata sovrascrivono quelli del layout principale
 * solo per questa pagina.
 */
export const metadata: Metadata = {
  title: "Chi Siamo - NextShop",
  description: "Informazioni sul progetto NextShop e gli obiettivi didattici",
};

/**
 * About - Pagina Chi Siamo
 *
 * Concetti dimostrati:
 * - Route statica semplice (/about)
 * - Metadata specifici per pagina
 * - Server Component con contenuto statico
 */
export default function About() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Chi Siamo</h1>
        <p className="text-xl text-gray-600">
          Un progetto didattico per imparare Next.js
        </p>
      </div>

      {/* Content */}
      <div className="bg-white p-8 rounded-lg shadow-md space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-3">Il Progetto</h2>
          <p className="text-gray-700 leading-relaxed">
            NextShop è un progetto dimostrativo creato per insegnare i concetti
            fondamentali del routing e della navigazione in Next.js. Attraverso
            un esempio pratico di catalogo prodotti, imparerai come strutturare
            un'applicazione Next.js moderna.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Obiettivi Didattici</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="font-semibold text-lg mb-1">File-based Routing</h3>
              <p className="text-gray-700">
                Comprendere come Next.js usa la struttura delle cartelle per
                creare automaticamente le route dell'applicazione.
              </p>
            </div>

            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="font-semibold text-lg mb-1">Dynamic Routes</h3>
              <p className="text-gray-700">
                Imparare a creare pagine dinamiche che si adattano ai parametri
                URL, come le pagine di dettaglio prodotto.
              </p>
            </div>

            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="font-semibold text-lg mb-1">Nested Layouts</h3>
              <p className="text-gray-700">
                Scoprire come creare layout specifici per sezioni
                dell'applicazione, mantenendo un layout globale condiviso.
              </p>
            </div>

            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="font-semibold text-lg mb-1">
                Navigation Optimization
              </h3>
              <p className="text-gray-700">
                Sfruttare il Link component e il prefetching automatico per
                creare un'esperienza di navigazione ultra-veloce.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Tecnologie Utilizzate</h2>
          <ul className="grid md:grid-cols-2 gap-3">
            <li className="flex items-center space-x-2">
              <span className="text-blue-600">▸</span>
              <span>Next.js 15 (App Router)</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-blue-600">▸</span>
              <span>React 19</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-blue-600">▸</span>
              <span>TypeScript</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-blue-600">▸</span>
              <span>Tailwind CSS</span>
            </li>
          </ul>
        </section>
      </div>

      {/* Call to Action */}
      <div className="bg-blue-50 p-6 rounded-lg text-center">
        <p className="text-gray-700 mb-4">
          Pronto per esplorare il catalogo prodotti e vedere il routing dinamico
          in azione?
        </p>
        <a
          href="/products"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Vai ai Prodotti
        </a>
      </div>
    </div>
  );
}
