/**
 * FetchExample Component
 *
 * Descrizione: Componente che dimostra l'uso di useEffect per data fetching
 *
 * Concetti dimostrati:
 * - useEffect per chiamate API asincrone
 * - Gestione di loading states
 * - Gestione degli errori
 * - Cleanup per prevenire aggiornamenti su componenti smontati
 * - Pattern comune per data fetching in React
 */

"use client";

import { useState, useEffect } from "react";

// Interface per i dati degli utenti (JSONPlaceholder API)
interface User {
  id: number;
  name: string;
  email: string;
  username: string;
  phone: string;
  website: string;
}

export default function FetchExample() {
  // State per memorizzare i dati fetchati
  const [users, setUsers] = useState<User[]>([]);

  // State per gestire lo stato di loading
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // State per gestire gli errori
  const [error, setError] = useState<string | null>(null);

  // useEffect per fetchare i dati quando il componente viene montato
  useEffect(() => {
    // Flag per prevenire aggiornamenti di state su componenti smontati
    let isMounted = true;

    // Funzione asincrona per fetchare i dati
    const fetchUsers = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Chiamata API usando JSONPlaceholder (API pubblica per testing)
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        // Verifica se la risposta è ok
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: User[] = await response.json();

        // Aggiorna lo state solo se il componente è ancora montato
        if (isMounted) {
          setUsers(data);
        }
      } catch (err) {
        // Gestione degli errori
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Errore durante il fetch"
          );
        }
      } finally {
        // Imposta loading a false in ogni caso
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    // Esegui il fetch
    fetchUsers();

    // Cleanup function: imposta isMounted a false quando il componente viene smontato
    // Questo previene il warning "Can't perform a React state update on an unmounted component"
    return () => {
      isMounted = false;
    };
  }, []); // Array vuoto: l'effect viene eseguito solo al mount del componente

  // Handler per ricaricare i dati
  const handleRefresh = () => {
    // Forziamo un re-fetch cambiando una key o richiamando la funzione
    setIsLoading(true);
    setError(null);

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  };

  return (
    <div className="border border-gray-300 rounded-lg p-6 bg-white shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Data Fetching</h2>
        <button
          onClick={handleRefresh}
          disabled={isLoading}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? "⏳ Caricamento..." : "🔄 Ricarica"}
        </button>
      </div>

      <div className="mb-6">
        <p className="text-sm text-gray-600 mb-2">
          Questo componente dimostra{" "}
          <code className="bg-gray-100 px-2 py-1 rounded">useEffect</code> per
          data fetching asincrono.
        </p>
      </div>

      {/* Stato di loading */}
      {isLoading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="mt-4 text-gray-600">Caricamento utenti...</p>
        </div>
      )}

      {/* Stato di errore */}
      {error && !isLoading && (
        <div className="bg-red-50 border border-red-200 rounded p-4 mb-4">
          <h3 className="font-semibold text-red-900 mb-2">❌ Errore</h3>
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      {/* Lista degli utenti */}
      {!isLoading && !error && users.length > 0 && (
        <div className="space-y-3 mb-6">
          {users.slice(0, 5).map((user) => (
            <div
              key={user.id}
              className="p-4 bg-gray-50 rounded hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">{user.name}</h3>
                  <p className="text-sm text-gray-600">@{user.username}</p>
                </div>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  ID: {user.id}
                </span>
              </div>
              <div className="mt-2 text-sm text-gray-600">
                <p>📧 {user.email}</p>
                <p>📞 {user.phone}</p>
              </div>
            </div>
          ))}
          <p className="text-sm text-gray-500 text-center">
            Mostrando 5 di {users.length} utenti
          </p>
        </div>
      )}

      {/* Spiegazione tecnica */}
      <div className="mt-6 p-4 bg-blue-50 rounded border border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-2">
          💡 Concetti chiave:
        </h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>
            • <strong>useEffect con [] dependency</strong>: Esegue il fetch solo
            al mount
          </li>
          <li>
            • <strong>async/await</strong>: Gestione pulita delle Promise
          </li>
          <li>
            • <strong>Loading state</strong>: Feedback visivo durante il
            caricamento
          </li>
          <li>
            • <strong>Error handling</strong>: try/catch per gestire errori di
            rete
          </li>
          <li>
            • <strong>isMounted flag</strong>: Previene aggiornamenti su
            componenti smontati
          </li>
        </ul>
      </div>

      {/* Pattern comuni */}
      <div className="mt-4 p-4 bg-green-50 rounded border border-green-200">
        <h3 className="font-semibold text-green-900 mb-2">
          ✅ Pattern Data Fetching:
        </h3>
        <ul className="text-sm text-green-800 space-y-1">
          <li>1. Inizializza stati: data, loading, error</li>
          <li>2. useEffect con dependency array vuoto per fetch al mount</li>
          <li>3. Gestisci loading prima del fetch</li>
          <li>4. try/catch per errori</li>
          <li>5. finally per resettare loading</li>
          <li>6. Cleanup function per prevenire memory leaks</li>
        </ul>
      </div>
    </div>
  );
}
