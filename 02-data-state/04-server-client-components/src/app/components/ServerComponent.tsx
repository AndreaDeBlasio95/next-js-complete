/**
 * ServerComponent
 *
 * Questo è un Server Component (default in Next.js App Router).
 * NON ha la direttiva 'use client', quindi viene eseguito solo sul server.
 *
 * Vantaggi dei Server Components:
 * - Accesso diretto a risorse server-side (database, file system, API keys)
 * - Zero JavaScript inviato al client (migliori performance)
 * - Possono essere async per fetch di dati
 * - Migliore SEO (contenuto renderizzato sul server)
 */

// Simuliamo un fetch di dati dal server
async function fetchServerData() {
  // Simuliamo un delay come se stessimo chiamando un database
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    timestamp: new Date().toISOString(),
    serverInfo: "Questi dati provengono dal server",
    users: [
      { id: 1, name: "Mario Rossi", role: "Admin" },
      { id: 2, name: "Laura Bianchi", role: "User" },
      { id: 3, name: "Giuseppe Verdi", role: "Editor" },
    ],
  };
}

/**
 * ServerComponent è async - questo è possibile SOLO nei Server Components!
 * I Client Components non possono essere async.
 */
export default async function ServerComponent() {
  // Fetch dei dati direttamente nel componente
  const data = await fetchServerData();

  return (
    <div className="border border-blue-500 rounded-lg p-6 bg-blue-50">
      <h2 className="text-2xl font-bold text-blue-900 mb-4">
        🖥️ Server Component
      </h2>

      <div className="space-y-4">
        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold text-gray-700 mb-2">Caratteristiche:</h3>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            <li>Eseguito solo sul server</li>
            <li>Può essere async per fetch di dati</li>
            <li>Zero JavaScript inviato al client</li>
            <li>Accesso diretto a risorse server-side</li>
            <li>NON può usare hooks (useState, useEffect, etc.)</li>
            <li>NON può gestire eventi (onClick, onChange, etc.)</li>
          </ul>
        </div>

        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold text-gray-700 mb-2">Dati dal Server:</h3>
          <p className="text-sm text-gray-600 mb-2">
            <strong>Timestamp:</strong> {data.timestamp}
          </p>
          <p className="text-sm text-gray-600 mb-3">
            <strong>Info:</strong> {data.serverInfo}
          </p>

          <h4 className="font-semibold text-gray-700 mb-2">Utenti:</h4>
          <ul className="space-y-2">
            {data.users.map((user) => (
              <li key={user.id} className="text-sm bg-gray-50 p-2 rounded">
                <span className="font-medium">{user.name}</span>
                <span className="text-gray-500 ml-2">({user.role})</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-blue-100 p-3 rounded text-sm text-blue-800">
          💡 <strong>Nota:</strong> Questo componente viene renderizzato sul
          server. Il fetch dei dati avviene sul server, non nel browser.
        </div>
      </div>
    </div>
  );
}
