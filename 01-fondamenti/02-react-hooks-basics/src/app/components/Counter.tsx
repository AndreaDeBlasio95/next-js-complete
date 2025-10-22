/**
 * Counter Component
 *
 * Descrizione: Componente che dimostra l'uso di useState per gestire uno stato numerico semplice
 *
 * Concetti dimostrati:
 * - useState hook per gestire lo stato locale
 * - Event handlers per aggiornare lo stato
 * - Rendering condizionale basato sullo stato
 * - Funzioni di aggiornamento dello stato (callback form)
 */

"use client";

import { useState } from "react";

export default function Counter() {
  // useState: Hook fondamentale per aggiungere stato a un componente funzionale
  // Ritorna un array con [valore corrente, funzione per aggiornarlo]
  const [count, setCount] = useState<number>(0);

  // Handler per incrementare il contatore
  // Usiamo la forma callback di setState per garantire che lavoriamo sempre con il valore più recente
  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };

  // Handler per decrementare il contatore
  const handleDecrement = () => {
    setCount((prevCount) => prevCount - 1);
  };

  // Handler per resettare il contatore
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="border border-gray-300 rounded-lg p-6 bg-white shadow-sm">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Counter</h2>

      <div className="mb-6">
        <p className="text-sm text-gray-600 mb-2">
          Questo componente dimostra{" "}
          <code className="bg-gray-100 px-2 py-1 rounded">useState</code> per
          gestire un valore numerico.
        </p>
      </div>

      {/* Display del contatore con styling condizionale */}
      <div className="text-center mb-6">
        <div
          className={`text-6xl font-bold mb-2 ${
            count > 0
              ? "text-green-600"
              : count < 0
              ? "text-red-600"
              : "text-gray-800"
          }`}
        >
          {count}
        </div>
        <p className="text-sm text-gray-500">
          {count === 0 && "Valore neutro"}
          {count > 0 && "Valore positivo"}
          {count < 0 && "Valore negativo"}
        </p>
      </div>

      {/* Pulsanti per modificare lo stato */}
      <div className="flex gap-3 justify-center">
        <button
          onClick={handleDecrement}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          - Decrementa
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
        >
          Reset
        </button>
        <button
          onClick={handleIncrement}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
        >
          + Incrementa
        </button>
      </div>

      {/* Spiegazione tecnica */}
      <div className="mt-6 p-4 bg-blue-50 rounded border border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-2">
          💡 Concetti chiave:
        </h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>
            • <strong>useState(0)</strong>: Inizializza lo stato con valore 0
          </li>
          <li>
            • <strong>setCount(prevCount =&gt; prevCount + 1)</strong>: Forma
            callback per aggiornamenti sicuri
          </li>
          <li>
            • <strong>Rendering condizionale</strong>: Il colore cambia in base
            al valore
          </li>
        </ul>
      </div>
    </div>
  );
}
