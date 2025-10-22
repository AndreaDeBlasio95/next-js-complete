/**
 * Not Found Page
 *
 * Pagina 404 personalizzata che viene mostrata quando:
 * - Una route non esiste
 * - notFound() viene chiamato esplicitamente
 */

import Link from "next/link";

/**
 * NotFound - Pagina 404
 *
 * Questa pagina viene mostrata automaticamente da Next.js
 * quando una route non viene trovata.
 */
export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-6">
        {/* 404 Icon */}
        <div className="text-9xl">🔍</div>

        {/* Error Message */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">
            404 - Pagina Non Trovata
          </h1>
          <p className="text-xl text-gray-600">
            Ops! La pagina che stai cercando non esiste.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <Link
            href="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Torna alla Home
          </Link>
          <Link
            href="/products"
            className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
          >
            Vai ai Prodotti
          </Link>
        </div>

        {/* Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto mt-8">
          <p className="text-sm text-blue-800">
            💡 Questa è la pagina{" "}
            <code className="bg-blue-100 px-2 py-1 rounded">not-found.tsx</code>
            che viene mostrata automaticamente per route non esistenti.
          </p>
        </div>
      </div>
    </div>
  );
}
