/**
 * Home Page - Server vs Client Components Demo
 *
 * Questa pagina dimostra le differenze tra Server Components e Client Components
 * in Next.js App Router, e come comporli insieme per ottenere il meglio di entrambi.
 */

import ServerComponent from "./components/ServerComponent";
import ClientComponent from "./components/ClientComponent";
import HybridExample from "./components/HybridExample";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Server vs Client Components
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Next.js App Router introduce un nuovo paradigma: Server Components
            di default. Scopri quando usare Server Components, Client
            Components, e come comporli insieme.
          </p>
        </div>

        {/* Decision Tree */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            🤔 Quale tipo di componente usare?
          </h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🖥️</span>
              <div>
                <strong className="text-blue-600">
                  Usa Server Component se:
                </strong>
                <ul className="list-disc list-inside text-gray-600 mt-1 space-y-1">
                  <li>Devi fetchare dati da database o API</li>
                  <li>
                    Vuoi accedere a risorse server-side (file system, variabili
                    d'ambiente)
                  </li>
                  <li>Vuoi ridurre il bundle JavaScript</li>
                  <li>Non hai bisogno di interattività o hooks</li>
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl">💻</span>
              <div>
                <strong className="text-green-600">
                  Usa Client Component se:
                </strong>
                <ul className="list-disc list-inside text-gray-600 mt-1 space-y-1">
                  <li>Devi usare hooks React (useState, useEffect, etc.)</li>
                  <li>Devi gestire eventi utente (onClick, onChange, etc.)</li>
                  <li>
                    Devi accedere a browser APIs (localStorage, window, etc.)
                  </li>
                  <li>Hai bisogno di interattività o stato locale</li>
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl">🔄</span>
              <div>
                <strong className="text-purple-600">
                  Usa Pattern Hybrid se:
                </strong>
                <ul className="list-disc list-inside text-gray-600 mt-1 space-y-1">
                  <li>Vuoi fetchare dati sul server E avere interattività</li>
                  <li>Vuoi ottimizzare performance e SEO</li>
                  <li>Vuoi il meglio di entrambi i mondi</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Examples Grid */}
        <div className="space-y-8">
          {/* Server Component Example */}
          <section>
            <Suspense
              fallback={
                <div className="border border-blue-500 rounded-lg p-6 bg-blue-50 animate-pulse">
                  <div className="h-8 bg-blue-200 rounded w-1/3 mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-blue-200 rounded"></div>
                    <div className="h-4 bg-blue-200 rounded w-5/6"></div>
                  </div>
                </div>
              }
            >
              <ServerComponent />
            </Suspense>
          </section>

          {/* Client Component Example */}
          <section>
            <ClientComponent />
          </section>

          {/* Hybrid Example */}
          <section>
            <Suspense
              fallback={
                <div className="border border-purple-500 rounded-lg p-6 bg-purple-50 animate-pulse">
                  <div className="h-8 bg-purple-200 rounded w-1/3 mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-purple-200 rounded"></div>
                    <div className="h-4 bg-purple-200 rounded w-5/6"></div>
                  </div>
                </div>
              }
            >
              <HybridExample />
            </Suspense>
          </section>
        </div>

        {/* Summary */}
        <div className="mt-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">📚 Riepilogo</h2>
          <div className="space-y-3 text-sm">
            <p>
              <strong>Server Components (default):</strong> Renderizzati sul
              server, zero JavaScript al client, perfetti per fetch di dati e
              contenuto statico. Migliori per performance e SEO.
            </p>
            <p>
              <strong>Client Components ('use client'):</strong> Eseguiti nel
              browser, possono usare hooks e gestire interattività. Necessari
              per UI dinamica e interazioni utente.
            </p>
            <p>
              <strong>Pattern Hybrid:</strong> Server Components come
              contenitori che fetchano dati, Client Components come children per
              interattività. Il pattern più potente e comune.
            </p>
            <p className="pt-3 border-t border-white/30">
              💡 <strong>Best Practice:</strong> Inizia sempre con Server
              Components. Aggiungi 'use client' solo quando necessario. Questo
              mantiene il bundle piccolo e le performance alte.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
