/**
 * Timer Component
 *
 * Descrizione: Componente che dimostra l'uso di useEffect e useRef per gestire side effects e valori persistenti
 *
 * Concetti dimostrati:
 * - useEffect per side effects (setInterval)
 * - Cleanup function per prevenire memory leaks
 * - useRef per memorizzare valori che non causano re-render
 * - Differenza tra state e ref
 * - Gestione di timer e intervalli
 */

"use client";

import { useState, useEffect, useRef } from "react";

export default function Timer() {
  // State per i secondi trascorsi
  const [seconds, setSeconds] = useState<number>(0);

  // State per controllare se il timer è attivo
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // useRef: Memorizza un valore che persiste tra i render ma non causa re-render quando cambia
  // Perfetto per memorizzare riferimenti a timer, elementi DOM, o valori precedenti
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // useEffect: Esegue side effects dopo il render
  // In questo caso, gestisce l'avvio e lo stop del timer
  useEffect(() => {
    // Questo codice viene eseguito quando isRunning cambia
    if (isRunning) {
      // Avvia il timer: incrementa seconds ogni 1000ms (1 secondo)
      intervalRef.current = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    } else {
      // Se il timer non è attivo, pulisci l'intervallo
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    // Cleanup function: viene eseguita quando il componente viene smontato
    // o prima che l'effect venga rieseguito
    // IMPORTANTE: Previene memory leaks pulendo l'intervallo
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]); // Dependency array: l'effect si riesegue solo quando isRunning cambia

  // Handler per avviare/fermare il timer
  const handleToggle = () => {
    setIsRunning((prev) => !prev);
  };

  // Handler per resettare il timer
  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  // Formatta i secondi in formato MM:SS
  const formatTime = (totalSeconds: number): string => {
    const minutes = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="border border-gray-300 rounded-lg p-6 bg-white shadow-sm">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Timer</h2>

      <div className="mb-6">
        <p className="text-sm text-gray-600 mb-2">
          Questo componente dimostra{" "}
          <code className="bg-gray-100 px-2 py-1 rounded">useEffect</code> e{" "}
          <code className="bg-gray-100 px-2 py-1 rounded">useRef</code> per
          gestire un timer.
        </p>
      </div>

      {/* Display del timer */}
      <div className="text-center mb-6">
        <div className="text-6xl font-mono font-bold text-gray-800 mb-2">
          {formatTime(seconds)}
        </div>
        <div className="flex items-center justify-center gap-2">
          <div
            className={`w-3 h-3 rounded-full ${
              isRunning ? "bg-green-500 animate-pulse" : "bg-gray-300"
            }`}
          />
          <p className="text-sm text-gray-500">
            {isRunning ? "In esecuzione" : "In pausa"}
          </p>
        </div>
      </div>

      {/* Pulsanti di controllo */}
      <div className="flex gap-3 justify-center">
        <button
          onClick={handleToggle}
          className={`px-6 py-2 text-white rounded transition-colors ${
            isRunning
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {isRunning ? "⏸ Pausa" : "▶ Avvia"}
        </button>
        <button
          onClick={handleReset}
          className="px-6 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          🔄 Reset
        </button>
      </div>

      {/* Spiegazione tecnica */}
      <div className="mt-6 p-4 bg-blue-50 rounded border border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-2">
          💡 Concetti chiave:
        </h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>
            • <strong>useEffect</strong>: Esegue side effects (setInterval) dopo
            il render
          </li>
          <li>
            • <strong>Cleanup function</strong>: return () =&gt; clearInterval()
            previene memory leaks
          </li>
          <li>
            • <strong>useRef</strong>: Memorizza il riferimento all'intervallo
            senza causare re-render
          </li>
          <li>
            • <strong>Dependency array [isRunning]</strong>: L'effect si
            riesegue solo quando cambia
          </li>
        </ul>
      </div>

      {/* Nota sulla differenza tra state e ref */}
      <div className="mt-4 p-4 bg-purple-50 rounded border border-purple-200">
        <h3 className="font-semibold text-purple-900 mb-2">🤔 State vs Ref:</h3>
        <ul className="text-sm text-purple-800 space-y-1">
          <li>
            • <strong>useState</strong>: Causa re-render quando cambia (usato
            per seconds e isRunning)
          </li>
          <li>
            • <strong>useRef</strong>: NON causa re-render (usato per
            intervalRef)
          </li>
          <li>• Usa ref per valori che non influenzano la UI direttamente</li>
        </ul>
      </div>
    </div>
  );
}
