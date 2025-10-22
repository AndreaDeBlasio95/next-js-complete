/**
 * React Hooks Basics - Pagina Principale
 *
 * Questa pagina integra tutti i componenti che dimostrano i React hooks fondamentali.
 * Ogni sezione mostra un hook diverso con esempi pratici e interattivi.
 */

import Counter from "./components/Counter";
import TodoList from "./components/TodoList";
import Timer from "./components/Timer";
import FetchExample from "./components/FetchExample";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            React Hooks Basics
          </h1>
          <p className="text-xl text-gray-700 mb-2">
            Impara i fondamenti dei React Hooks con esempi interattivi
          </p>
          <p className="text-gray-600">Progetto 2 - Modulo Fondamenti</p>
        </header>

        {/* Introduzione */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            📚 Cosa sono i React Hooks?
          </h2>
          <div className="prose max-w-none text-gray-700">
            <p className="mb-4">
              I <strong>React Hooks</strong> sono funzioni speciali che
              permettono di "agganciare" (hook into) le funzionalità di React
              nei componenti funzionali. Prima dei hooks, molte funzionalità
              erano disponibili solo nei class components.
            </p>
            <p className="mb-4">
              I tre hooks fondamentali che esploreremo in questo progetto sono:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>
                <strong>useState</strong>: Permette di aggiungere stato locale a
                un componente funzionale
              </li>
              <li>
                <strong>useEffect</strong>: Permette di eseguire side effects
                (effetti collaterali) come data fetching, subscriptions, o
                modifiche manuali del DOM
              </li>
              <li>
                <strong>useRef</strong>: Permette di memorizzare valori mutabili
                che persistono tra i render senza causare re-render
              </li>
            </ul>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
              <p className="font-semibold text-blue-900 mb-2">
                💡 Regole dei Hooks:
              </p>
              <ol className="list-decimal list-inside space-y-1 text-blue-800">
                <li>
                  Chiama gli hooks solo al top level (non dentro loop,
                  condizioni o funzioni nested)
                </li>
                <li>
                  Chiama gli hooks solo da componenti funzionali React o custom
                  hooks
                </li>
                <li>I nomi dei custom hooks devono iniziare con "use"</li>
              </ol>
            </div>
          </div>
        </section>

        {/* Sezione 1: useState con Counter */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-t-lg p-4">
            <h2 className="text-2xl font-bold text-white">
              1️⃣ useState - Gestione dello Stato
            </h2>
            <p className="text-green-50 mt-1">
              Il hook più fondamentale per aggiungere stato reattivo ai
              componenti
            </p>
          </div>
          <div className="bg-white rounded-b-lg shadow-lg p-6">
            <Counter />
          </div>
        </section>

        {/* Sezione 2: useState con Array (TodoList) */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-t-lg p-4">
            <h2 className="text-2xl font-bold text-white">
              2️⃣ useState - Strutture Dati Complesse
            </h2>
            <p className="text-purple-50 mt-1">
              Gestione di array e oggetti con operazioni CRUD
            </p>
          </div>
          <div className="bg-white rounded-b-lg shadow-lg p-6">
            <TodoList />
          </div>
        </section>

        {/* Sezione 3: useEffect e useRef con Timer */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-t-lg p-4">
            <h2 className="text-2xl font-bold text-white">
              3️⃣ useEffect & useRef - Side Effects e Riferimenti
            </h2>
            <p className="text-yellow-50 mt-1">
              Gestione di timer, intervalli e valori persistenti
            </p>
          </div>
          <div className="bg-white rounded-b-lg shadow-lg p-6">
            <Timer />
          </div>
        </section>

        {/* Sezione 4: useEffect per Data Fetching */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-t-lg p-4">
            <h2 className="text-2xl font-bold text-white">
              4️⃣ useEffect - Data Fetching Asincrono
            </h2>
            <p className="text-blue-50 mt-1">
              Pattern per chiamate API e gestione di loading/error states
            </p>
          </div>
          <div className="bg-white rounded-b-lg shadow-lg p-6">
            <FetchExample />
          </div>
        </section>

        {/* Riepilogo e Best Practices */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            🎯 Riepilogo e Best Practices
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* useState Best Practices */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">useState</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>
                    Usa la forma callback quando il nuovo stato dipende dal
                    precedente
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>
                    Mantieni l'immutabilità quando aggiorni oggetti o array
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>
                    Separa stati non correlati in multiple chiamate useState
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✗</span>
                  <span>
                    Non mutare direttamente lo stato (usa spread operator o
                    metodi immutabili)
                  </span>
                </li>
              </ul>
            </div>

            {/* useEffect Best Practices */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                useEffect
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>
                    Specifica sempre il dependency array per controllare quando
                    l'effect si esegue
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Usa cleanup function per prevenire memory leaks</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>
                    Gestisci loading e error states per operazioni asincrone
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✗</span>
                  <span>Non omettere dipendenze dal dependency array</span>
                </li>
              </ul>
            </div>

            {/* useRef Best Practices */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">useRef</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Usa per valori che non devono causare re-render</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Perfetto per riferimenti a elementi DOM o timer</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Usa per memorizzare valori precedenti tra render</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✗</span>
                  <span>
                    Non usare per dati che devono essere visualizzati nella UI
                  </span>
                </li>
              </ul>
            </div>

            {/* Quando usare cosa */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Quando usare cosa?
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">→</span>
                  <span>
                    <strong>useState</strong>: Dati che influenzano la UI
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">→</span>
                  <span>
                    <strong>useEffect</strong>: Side effects (API,
                    subscriptions, DOM)
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">→</span>
                  <span>
                    <strong>useRef</strong>: Valori persistenti che non causano
                    re-render
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Prossimi Passi */}
        <section className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-lg p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">🚀 Prossimi Passi</h2>
          <p className="text-lg mb-4">
            Ora che hai compreso i React Hooks fondamentali, sei pronto per il
            prossimo progetto!
          </p>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <p className="font-semibold mb-2">
              Progetto 3: Routing e Navigation
            </p>
            <p className="text-sm text-indigo-100">
              Imparerai come gestire il routing in Next.js con dynamic routes,
              layout condivisi e navigazione tra pagine.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-600">
          <p className="text-sm">
            Next.js Zero to Hero Guide - Progetto 2: React Hooks Basics
          </p>
        </footer>
      </div>
    </main>
  );
}
