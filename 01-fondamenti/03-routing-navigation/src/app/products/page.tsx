/**
 * Products List Page
 *
 * Pagina che mostra la lista di tutti i prodotti.
 * Route: /products
 *
 * Questo è un Server Component che può accedere direttamente ai dati.
 */

import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import type { Metadata } from "next";

/**
 * Metadata per la pagina prodotti
 */
export const metadata: Metadata = {
  title: "Prodotti - NextShop",
  description: "Esplora il nostro catalogo di prodotti",
};

/**
 * Products - Lista prodotti
 *
 * Concetti dimostrati:
 * - Server Component che accede ai dati
 * - Link verso dynamic routes
 * - Grid responsive con Tailwind
 * - Formattazione prezzi e dati
 */
export default function Products() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="bg-white p-4 rounded-lg shadow-sm">
        <p className="text-gray-600">
          Trovati{" "}
          <span className="font-semibold text-blue-600">{PRODUCTS.length}</span>{" "}
          prodotti
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRODUCTS.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group"
          >
            {/* 
              Product Card
              
              Nota: Usiamo Link per avvolgere l'intera card.
              Questo rende tutta la card cliccabile e permette il prefetching.
              
              Il prefetching significa che quando questa card entra nel viewport,
              Next.js inizia a precaricare la pagina /products/[id] in background.
              Quando l'utente clicca, la pagina è già pronta!
            */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-200 group-hover:shadow-xl group-hover:-translate-y-1">
              {/* Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                <span className="text-6xl">
                  {getCategoryEmoji(product.category)}
                </span>
              </div>

              {/* Product Info */}
              <div className="p-4 space-y-2">
                {/* Category Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                    {product.category}
                  </span>
                  {!product.inStock && (
                    <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-1 rounded">
                      Esaurito
                    </span>
                  )}
                </div>

                {/* Product Name */}
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 line-clamp-2">
                  {product.description}
                </p>

                {/* Price */}
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">
                    €{product.price.toFixed(2)}
                  </span>
                  <span className="text-sm text-blue-600 font-semibold group-hover:underline">
                    Vedi dettagli →
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
        <h3 className="font-semibold text-blue-900 mb-2">💡 Cosa osservare:</h3>
        <ul className="space-y-2 text-sm text-blue-800">
          <li>
            • Clicca su un prodotto per vedere la pagina di dettaglio (dynamic
            route)
          </li>
          <li>• Nota come l'URL cambia in /products/[id]</li>
          <li>• Il layout della sezione prodotti rimane visibile</li>
          <li>• La navigazione è istantanea grazie al prefetching</li>
          <li>• Usa il pulsante "indietro" del browser per tornare qui</li>
        </ul>
      </div>
    </div>
  );
}

/**
 * getCategoryEmoji - Restituisce un emoji per la categoria
 *
 * @param category - La categoria del prodotto
 * @returns Emoji rappresentativa
 */
function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    electronics: "💻",
    clothing: "👕",
    books: "📚",
    home: "🏠",
  };
  return emojis[category] || "📦";
}
