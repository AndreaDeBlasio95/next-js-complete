# 04 - Server vs Client Components

## 🎯 Obiettivi di Apprendimento

- Comprendere la differenza tra Server Components e Client Components
- Sapere quando usare ciascun tipo di componente
- Imparare a comporre Server e Client Components insieme
- Capire i vantaggi e le limitazioni di ogni approccio
- Padroneggiare il pattern hybrid per applicazioni ottimali

## 📚 Concetti Trattati

### Server Components (Default)

I **Server Components** sono il tipo di componente di default in Next.js App Router. Vengono eseguiti **solo sul server** e il loro output HTML viene inviato al client.

**Caratteristiche:**

- ✅ Eseguiti solo sul server
- ✅ Possono essere `async` per fetch di dati
- ✅ Zero JavaScript inviato al client
- ✅ Accesso diretto a risorse server-side (database, file system, API keys)
- ✅ Migliore SEO (contenuto renderizzato server-side)
- ❌ NON possono usare hooks React (useState, useEffect, etc.)
- ❌ NON possono gestire eventi (onClick, onChange, etc.)
- ❌ NON possono usare browser APIs (localStorage, window, etc.)

### Client Components

I **Client Components** richiedono la direttiva `'use client'` all'inizio del file. Vengono eseguiti nel browser e possono usare tutte le funzionalità React interattive.

**Caratteristiche:**

- ✅ Eseguiti nel browser
- ✅ Possono usare hooks React (useState, useEffect, useRef, etc.)
- ✅ Possono gestire eventi utente (onClick, onChange, onSubmit, etc.)
- ✅ Possono accedere a browser APIs (localStorage, window, navigator, etc.)
- ✅ Supportano interattività e stato locale
- ❌ JavaScript inviato al client (aumenta bundle size)
- ❌ NON possono essere `async`
- ❌ NON hanno accesso diretto a risorse server-side

### Pattern Hybrid

Il **pattern hybrid** combina il meglio di entrambi i mondi: Server Components come contenitori che fetchano dati, e Client Components come children per gestire l'interattività.

**Vantaggi:**

- ✅ Data fetching veloce sul server
- ✅ SEO ottimale
- ✅ Bundle JavaScript ridotto
- ✅ Interattività dove serve
- ✅ Migliori performance complessive

## 🚀 Come Eseguire

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev
```

Apri [http://localhost:3004](http://localhost:3004) nel browser.

## 📊 Tabella Comparativa

| Caratteristica           | Server Component  | Client Component      |
| ------------------------ | ----------------- | --------------------- |
| **Direttiva**            | Nessuna (default) | `'use client'`        |
| **Esecuzione**           | Solo server       | Browser               |
| **Async/Await**          | ✅ Sì             | ❌ No                 |
| **Hooks React**          | ❌ No             | ✅ Sì                 |
| **Event Handlers**       | ❌ No             | ✅ Sì                 |
| **Browser APIs**         | ❌ No             | ✅ Sì                 |
| **Database Access**      | ✅ Sì             | ❌ No                 |
| **JavaScript al Client** | ❌ No (0 KB)      | ✅ Sì                 |
| **SEO**                  | ✅ Ottimo         | ⚠️ Dipende            |
| **Performance**          | ✅ Eccellente     | ⚠️ Dipende dal bundle |

## 🌳 Decision Tree: Quale Componente Usare?

```
Hai bisogno di interattività?
│
├─ NO ──────────────────────────────────────────────────────┐
│                                                            │
│   Devi fetchare dati?                                     │
│   │                                                        │
│   ├─ SÌ ──> Usa SERVER COMPONENT (async)                 │
│   │         - Fetch diretto nel componente                │
│   │         - Zero JavaScript al client                   │
│   │         - Ottimo per SEO                              │
│   │                                                        │
│   └─ NO ──> Usa SERVER COMPONENT                          │
│             - Contenuto statico                            │
│             - Zero JavaScript al client                    │
│                                                            │
└────────────────────────────────────────────────────────────┘

Hai bisogno di interattività?
│
└─ SÌ ──────────────────────────────────────────────────────┐
                                                             │
    Devi anche fetchare dati?                               │
    │                                                        │
    ├─ SÌ ──> Usa PATTERN HYBRID                            │
    │         - Server Component per fetch                   │
    │         - Client Component per interattività           │
    │         - Passa dati via props                         │
    │         - Best of both worlds                          │
    │                                                        │
    └─ NO ──> Usa CLIENT COMPONENT                           │
              - Aggiungi 'use client'                        │
              - Usa hooks e event handlers                   │
              - Gestisci stato locale                        │
                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 📖 Spiegazione Dettagliata

### 1. Server Components (Default)

In Next.js App Router, **tutti i componenti sono Server Components di default**. Non serve aggiungere nulla, basta creare un componente normale.

```tsx
// Questo è un Server Component (default)
export default async function ServerComponent() {
  // Possiamo usare async/await direttamente
  const data = await fetch("https://api.example.com/data");

  return <div>{/* Renderizza i dati */}</div>;
}
```

**Quando usarli:**

- Fetch di dati da database o API
- Accesso a file system o variabili d'ambiente
- Contenuto statico o semi-statico
- Quando vuoi ridurre il bundle JavaScript
- Per migliorare SEO e performance

**Limitazioni:**

- Non possono usare `useState`, `useEffect`, o altri hooks
- Non possono gestire eventi come `onClick`
- Non possono accedere a `window`, `localStorage`, etc.

### 2. Client Components

Per creare un Client Component, aggiungi `'use client'` all'inizio del file:

```tsx
"use client";

import { useState } from "react";

export default function ClientComponent() {
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
```

**Quando usarli:**

- Hai bisogno di hooks React (`useState`, `useEffect`, etc.)
- Devi gestire eventi utente (`onClick`, `onChange`, etc.)
- Devi accedere a browser APIs (`localStorage`, `window`, etc.)
- Hai bisogno di librerie che usano browser APIs

**Limitazioni:**

- Non possono essere `async`
- Aumentano il bundle JavaScript
- Non hanno accesso diretto a risorse server-side

### 3. Pattern Hybrid (Raccomandato)

Il pattern più potente è usare Server Components come contenitori e Client Components per l'interattività:

```tsx
// ServerWrapper.tsx (Server Component)
import ClientInteractive from "./ClientInteractive";

export default async function ServerWrapper() {
  // Fetch sul server
  const data = await fetchData();

  return (
    <div>
      <h1>Dati dal server</h1>
      {/* Passa i dati al Client Component */}
      <ClientInteractive data={data} />
    </div>
  );
}
```

```tsx
// ClientInteractive.tsx (Client Component)
"use client";

import { useState } from "react";

export default function ClientInteractive({ data }) {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      {data.map((item) => (
        <button onClick={() => setSelected(item)}>{item.name}</button>
      ))}
    </div>
  );
}
```

**Vantaggi:**

- ✅ Fetch veloce sul server (no loading nel browser)
- ✅ SEO ottimale (contenuto renderizzato server-side)
- ✅ Bundle JavaScript ridotto (solo componenti interattivi)
- ✅ Interattività dove serve
- ✅ Migliori performance complessive

## 💡 Cosa Osservare

Quando esegui il progetto, osserva:

1. **Server Component (Blu)**

   - I dati appaiono immediatamente (fetchati sul server)
   - Nessun loading nel browser
   - Non puoi interagire con i pulsanti (non ci sono!)

2. **Client Component (Verde)**

   - Il contatore funziona (useState)
   - L'input è controllato (onChange)
   - Tutto è interattivo

3. **Hybrid Example (Viola)**
   - I dati sono fetchati sul server (veloce)
   - Le card sono interattive (hover, click)
   - Best of both worlds!

## 🎓 Esercizi Opzionali

1. **Converti un Server Component in Client Component**

   - Prova ad aggiungere `'use client'` a `ServerComponent.tsx`
   - Cosa succede? Quali errori ottieni?

2. **Crea un nuovo Client Component**

   - Crea un componente con un form controllato
   - Gestisci submit e validazione
   - Mostra messaggi di errore

3. **Espandi l'Hybrid Example**

   - Aggiungi un filtro per i prodotti (Client Component)
   - Mantieni i dati fetchati sul server
   - Implementa la logica di filtro nel client

4. **Sperimenta con Suspense**

   - Aggiungi più Server Components con fetch lenti
   - Usa `<Suspense>` per mostrare loading states
   - Osserva come vengono streamati i componenti

5. **Misura le Performance**
   - Apri DevTools > Network
   - Confronta il bundle size con/senza 'use client'
   - Osserva quali file JavaScript vengono scaricati

## 📚 Best Practices

### 1. Server Components di Default

```tsx
// ✅ BUONO: Server Component di default
export default async function Page() {
  const data = await fetchData();
  return <div>{data}</div>;
}

// ❌ EVITA: Client Component quando non serve
("use client");
export default function Page() {
  // Non usa hooks o interattività
  return <div>Static content</div>;
}
```

### 2. Client Components Granulari

```tsx
// ✅ BUONO: Solo il componente interattivo è client
export default async function Page() {
  const data = await fetchData();
  return (
    <div>
      <h1>Title</h1>
      <InteractiveButton data={data} /> {/* Solo questo è 'use client' */}
    </div>
  );
}

// ❌ EVITA: Tutta la pagina come client component
("use client");
export default function Page() {
  // Tutto diventa client-side, anche parti statiche
  return <div>...</div>;
}
```

### 3. Passa Dati Serializzabili

```tsx
// ✅ BUONO: Passa dati serializzabili
<ClientComponent data={{ name: 'Mario', age: 30 }} />

// ❌ EVITA: Passa funzioni o oggetti complessi
<ClientComponent
  data={new Date()} // Date non è serializzabile
  onClick={() => {}} // Funzioni non possono essere passate
/>
```

### 4. Composizione Intelligente

```tsx
// ✅ BUONO: Server Component con Client children
export default async function Layout() {
  const data = await fetchData();
  return (
    <div>
      <ServerSidebar data={data} />
      <ClientInteractiveArea />
    </div>
  );
}
```

## 🔍 Debugging Tips

### Come capire se un componente è Server o Client?

1. **Guarda il file**: Ha `'use client'` all'inizio? → Client Component
2. **È async?** → Deve essere Server Component
3. **Usa hooks?** → Deve essere Client Component
4. **Gestisce eventi?** → Deve essere Client Component

### Errori Comuni

**Errore: "You're importing a component that needs useState..."**

- **Causa**: Stai usando un Client Component in un Server Component senza 'use client'
- **Soluzione**: Aggiungi `'use client'` al file del componente

**Errore: "async/await is not yet supported in Client Components"**

- **Causa**: Hai un componente async con 'use client'
- **Soluzione**: Rimuovi 'use client' o usa useEffect per fetch

**Errore: "Event handlers cannot be passed to Client Component props"**

- **Causa**: Stai passando una funzione da Server a Client Component
- **Soluzione**: Definisci l'handler nel Client Component stesso

## 📚 Prossimi Passi

Ora che hai capito Server vs Client Components, sei pronto per:

- **Progetto 5**: Data Fetching avanzato con caching e revalidation
- **Progetto 6**: State Management con Context API e custom hooks

## 🔗 Risorse Utili

- [Next.js Docs - Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Next.js Docs - Client Components](https://nextjs.org/docs/app/building-your-application/rendering/client-components)
- [React Docs - Server Components](https://react.dev/reference/react/use-client)

---

**Nota**: Questo progetto dimostra i concetti fondamentali. Nei progetti reali, userai principalmente il pattern hybrid per ottenere performance ottimali e interattività dove serve.
