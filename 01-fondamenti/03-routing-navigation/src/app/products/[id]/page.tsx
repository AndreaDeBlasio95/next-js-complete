/**
 * Product Detail Page (Dynamic Route)
 *
 * Pagina di dettaglio prodotto con routing dinamico.
 * Route: /products/[id]
 *
 * Concetti dimostrati:
 * - Dynamic Segments: [id] nel nome della cartella
 * - generateStaticParams: pre-rendering di pagine dinamiche
 * - Params: accesso ai parametri URL
 * - notFound: gestione di prodotti non trovati
 */

import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductById } from "@/data/products";
import type { Metadata } from "next";

/**
 * Props per la pagina
 *
 * Next.js passa automaticamente i params alla pagina.
 * params.id contiene il valore del segmento dinamico [id]
 */
interface ProductPageProps {
  params: {
    id: string;
  };
}

/**
 * generateStaticParams - Genera le pagine statiche al build time
 *
 * Questa funzione dice a Next.js quali pagine dinamiche generare
 * durante il build (npm run build).
 *
 * Vantaggi:
 * - Le pagine sono pre-renderizzate (SSG - Static Site Generation)
 * - Caricamento istantaneo (nessuna chiamata al server)
 * - Ottimo per SEO
 * - Perfetto per contenuti che non cambiano spesso
 *
 * @returns Array di oggetti con i params da generare
 */
export async function generateStaticParams() {
  // Restituiamo un array con tutti gli ID dei prodotti
  // Next.js genererà una pagina statica per ciascuno
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

/**
 * generateMetadata - Genera metadata dinamici per SEO
 *
 * Questa funzione genera metadata specifici per ogni prodotto.
 * Migliora il SEO e l'aspetto dei link quando condivisi sui social.
 *
 * @param params - I parametri della route
 * @returns Metadata per la pagina
 */
export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const product = getProductById(params.id);

  if (!product) {
    return {
      title: "Prodotto non trovato",
    };
  }

  return {
    title: `${product.name} - NextShop`,
    description: product.description,
  };
}

/**
 * ProductDetail - Pagina di dettaglio prodotto
 *
 * @param params - Parametri della route (contiene l'id)
 *
 * Concetti dimostrati:
 * - Accesso ai dynamic segments tramite params
 * - Gestione del caso "non trovato" con notFound()
 * - Rendering condizionale basato sui dati
 * - Link per tornare alla lista
 */
export default function ProductDetail({ params }: ProductPageProps) {
  // Recuperiamo il prodotto usando l'ID dai params
  const product = getProductById(params.id);

  // Se il prodotto non esiste, mostriamo la pagina 404
  // notFound() è una funzione di Next.js che renderizza not-found.tsx
  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link
        href="/products"
        className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
      >
        ← Torna ai prodotti
      </Link>

      {/* Product Detail Card */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          {/* Image Section */}
          <div className="md:w-1/2 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center p-12">
            <span className="text-9xl">
              {getCategoryEmoji(product.category)}
            </span>
          </div>

          {/* Info Section */}
          <div className="md:w-1/2 p-8 space-y-6">
            {/* Category Badge */}
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide bg-blue-50 px-3 py-1 rounded-full">
                {product.category}
              </span>
              {product.inStock ? (
                <span className="text-sm font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                  ✓ Disponibile
                </span>
              ) : (
                <span className="text-sm font-semibold text-red-600 bg-red-50 px-3 py-1 rounded-full">
                  ✗ Esaurito
                </span>
              )}
            </div>

            {/* Product Name */}
            <h1 className="text-4xl font-bold text-gray-900">{product.name}</h1>

            {/* Price */}
            <div className="text-4xl font-bold text-blue-600">
              €{product.price.toFixed(2)}
            </div>

            {/* Description */}
            <div className="border-t border-gray-200 pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Descrizione
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Product Details */}
            <div className="border-t border-gray-200 pt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Dettagli Prodotto
              </h2>
              <dl className="space-y-2">
                <div className="flex justify-between">
                  <dt className="text-gray-600">ID Prodotto:</dt>
                  <dd className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                    {product.id}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Categoria:</dt>
                  <dd className="font-semibold">{product.category}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Disponibilità:</dt>
                  <dd
                    className={
                      product.inStock
                        ? "text-green-600 font-semibold"
                        : "text-red-600 font-semibold"
                    }
                  >
                    {product.inStock ? "In Stock" : "Esaurito"}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Action Button */}
            <button
              disabled={!product.inStock}
              className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                product.inStock
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {product.inStock ? "Aggiungi al Carrello" : "Non Disponibile"}
            </button>
          </div>
        </div>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-2">💡 Cosa osservare:</h3>
        <ul className="space-y-2 text-sm text-blue-800">
          <li>
            • L'URL contiene l'ID del prodotto:{" "}
            <code className="bg-blue-100 px-2 py-1 rounded">
              /products/{product.id}
            </code>
          </li>
          <li>
            • Questa pagina è stata generata staticamente con{" "}
            <code className="bg-blue-100 px-2 py-1 rounded">
              generateStaticParams
            </code>
          </li>
          <li>
            • I metadata (titolo della tab) sono specifici per questo prodotto
          </li>
          <li>
            • Il layout della sezione prodotti (header blu) è ancora visibile
          </li>
          <li>
            • Prova a cambiare l'ID nell'URL manualmente (es. /products/999) per
            vedere la pagina 404
          </li>
        </ul>
      </div>

      {/* Related Products Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Altri Prodotti</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {PRODUCTS.filter(
            (p) => p.id !== product.id && p.category === product.category
          )
            .slice(0, 3)
            .map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                href={`/products/${relatedProduct.id}`}
                className="group border border-gray-200 rounded-lg p-4 hover:border-blue-600 hover:shadow-md transition-all"
              >
                <div className="text-4xl mb-2 text-center">
                  {getCategoryEmoji(relatedProduct.category)}
                </div>
                <h3 className="font-semibold text-sm text-center group-hover:text-blue-600">
                  {relatedProduct.name}
                </h3>
                <p className="text-center text-blue-600 font-bold mt-2">
                  €{relatedProduct.price.toFixed(2)}
                </p>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}

/**
 * getCategoryEmoji - Restituisce un emoji per la categoria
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
