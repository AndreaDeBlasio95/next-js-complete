/**
 * HybridExample
 *
 * Questo è un Server Component che compone insieme Server e Client Components.
 * Dimostra il pattern più comune e potente in Next.js: usare Server Components
 * come "wrapper" e includere Client Components solo dove serve interattività.
 *
 * Pattern Hybrid:
 * - Server Component come contenitore (fetch dati, logica server-side)
 * - Client Components come children (interattività, UI dinamica)
 * - Passaggio di dati da server a client tramite props
 */

import InteractiveCard from "./InteractiveCard";

// Simuliamo un fetch di dati dal server
async function fetchProducts() {
  await new Promise((resolve) => setTimeout(resolve, 800));

  return [
    { id: 1, name: "Laptop Pro", price: 1299, stock: 5 },
    { id: 2, name: "Mouse Wireless", price: 29, stock: 15 },
    { id: 3, name: "Tastiera Meccanica", price: 89, stock: 8 },
  ];
}

/**
 * HybridExample è un Server Component async che fetcha dati
 * e li passa a Client Components per la visualizzazione interattiva
 */
export default async function HybridExample() {
  // Fetch sul server - zero JavaScript al client per questo
  const products = await fetchProducts();

  return (
    <div className="border border-purple-500 rounded-lg p-6 bg-purple-50">
      <h2 className="text-2xl font-bold text-purple-900 mb-4">
        🔄 Hybrid Pattern (Server + Client)
      </h2>

      <div className="space-y-4">
        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold text-gray-700 mb-2">Come funziona:</h3>
          <ol className="list-decimal list-inside text-sm text-gray-600 space-y-1">
            <li>Questo componente (HybridExample) è un Server Component</li>
            <li>Fetcha i dati sul server (nessun loading nel browser)</li>
            <li>Passa i dati come props ai Client Components</li>
            <li>I Client Components gestiscono l'interattività</li>
            <li>Best of both worlds: performance + interattività</li>
          </ol>
        </div>

        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold text-gray-700 mb-3">
            Prodotti (dati dal server):
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            I dati sono stati fetchati sul server. Ogni card è un Client
            Component che può gestire interazioni (hover, click, etc.)
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {products.map((product) => (
              <InteractiveCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        <div className="bg-purple-100 p-3 rounded text-sm text-purple-800">
          💡 <strong>Best Practice:</strong> Usa Server Components come default.
          Aggiungi 'use client' solo ai componenti che necessitano di
          interattività. Questo pattern mantiene il bundle JavaScript piccolo e
          le performance alte.
        </div>

        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold text-gray-700 mb-2">
            Vantaggi del Pattern Hybrid:
          </h3>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            <li>✅ Data fetching veloce sul server</li>
            <li>✅ SEO ottimale (contenuto renderizzato server-side)</li>
            <li>✅ Bundle JavaScript ridotto (solo componenti interattivi)</li>
            <li>✅ Interattività dove serve</li>
            <li>✅ Migliori performance complessive</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
