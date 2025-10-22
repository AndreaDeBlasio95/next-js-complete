/**
 * ClientComponent
 *
 * Questo è un Client Component (indicato dalla direttiva 'use client').
 * Viene eseguito nel browser e può usare interattività e hooks React.
 *
 * Vantaggi dei Client Components:
 * - Possono usare hooks React (useState, useEffect, etc.)
 * - Possono gestire eventi utente (onClick, onChange, etc.)
 * - Possono usare browser APIs (localStorage, window, etc.)
 * - Possono avere interattività e stato locale
 */

"use client";

import { useState, useEffect } from "react";

export default function ClientComponent() {
  // State - possibile SOLO nei Client Components
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");
  const [isClient, setIsClient] = useState(false);

  // useEffect - possibile SOLO nei Client Components
  useEffect(() => {
    setIsClient(true);
    console.log("ClientComponent montato nel browser");
  }, []);

  // Event handlers - possibili SOLO nei Client Components
  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setCount((prev) => prev - 1);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(e.target.value);
  };

  return (
    <div className="border border-green-500 rounded-lg p-6 bg-green-50">
      <h2 className="text-2xl font-bold text-green-900 mb-4">
        💻 Client Component
      </h2>

      <div className="space-y-4">
        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold text-gray-700 mb-2">Caratteristiche:</h3>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            <li>Eseguito nel browser</li>
            <li>Può usare hooks React (useState, useEffect, etc.)</li>
            <li>Può gestire eventi utente</li>
            <li>Può accedere a browser APIs</li>
            <li>JavaScript inviato al client</li>
            <li>Richiede la direttiva 'use client'</li>
          </ul>
        </div>

        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold text-gray-700 mb-3">
            Interattività con useState:
          </h3>

          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={handleDecrement}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
            >
              -
            </button>

            <span className="text-3xl font-bold text-gray-800 min-w-[60px] text-center">
              {count}
            </span>

            <button
              onClick={handleIncrement}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
            >
              +
            </button>
          </div>

          <p className="text-sm text-gray-600">
            Clicca i pulsanti per modificare il contatore (gestito con useState)
          </p>
        </div>

        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold text-gray-700 mb-3">
            Input controllato:
          </h3>

          <input
            type="text"
            value={message}
            onChange={handleInputChange}
            placeholder="Scrivi qualcosa..."
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {message && (
            <p className="mt-3 text-sm text-gray-700">
              <strong>Hai scritto:</strong> {message}
            </p>
          )}
        </div>

        <div className="bg-green-100 p-3 rounded text-sm text-green-800">
          💡 <strong>Nota:</strong> Questo componente viene eseguito nel
          browser.
          {isClient && " ✓ Confermato: siamo nel browser!"}
        </div>
      </div>
    </div>
  );
}
