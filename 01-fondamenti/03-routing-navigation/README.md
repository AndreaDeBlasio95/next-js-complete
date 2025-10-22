# 03 - Routing e Navigation

## 🎯 Obiettivi di Apprendimento

Dopo aver completato questo progetto, saprai:

- Come funziona il **file-based routing** in Next.js
- Come creare **dynamic routes** con parametri URL
- Come usare **nested layouts** per strutturare l'applicazione
- Come implementare navigazione ottimizzata con il **Link component**
- Come gestire **active states** nella navigazione
- Come usare **generateStaticParams** per SSG (Static Site Generation)
- Come gestire pagine non trovate con **notFound()**

## 📚 Concetti Trattati

### 1. File-Based Routing

Next.js usa la struttura delle cartelle in `app/` per definire automaticamente le route dell'applicazione:

```
app/
├── page.tsx              → /
├── about/
│   └── page.tsx         → /about
└── products/
    ├── page.tsx         → /products
    └── [id]/
        └── page.tsx     → /products/:id (dynamic)
```

**Regole chiave:**

- `page.tsx` definisce una route accessibile
- Le cartelle definiscono i segmenti URL
- `[nome]` crea un segmento dinamico
- `layout.tsx` definisce UI condivisa per una sezione

### 2. Dynamic Routes (Route Dinamiche)

Le route dinamiche permettono di creare pagine che si adattano ai parametri URL:

```typescript
// app/products/[id]/page.tsx
export default function ProductDetail({ params }: { params: { id: string } }) {
  // params.id contiene il valore dall'URL
  // es. /products/1 → params.id = "1"
}
```

**Quando usarle:**

- Pagine di dettaglio (prodotti, articoli, utenti)
- Contenuti generati dinamicamente
- Qualsiasi route che dipende da un parametro

### 3. generateStaticParams

Questa funzione dice a Next.js quali pagine dinamiche generare al build time:

```typescript
export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}
```

**Vantaggi:**

- ⚡ Pagine pre-renderizzate (caricamento istantaneo)
- 🎯 Ottimo per SEO
- 💰 Riduce il carico sul server
- 📦 Perfetto per contenuti che non cambiano spesso

### 4. Nested Layouts

I layout possono essere annidati per creare strutture complesse:

```
app/
├── layout.tsx              # Root layout (Navigation + Footer)
└── products/
    ├── layout.tsx          # Products layout (Header sezione)
    ├── page.tsx           # Lista prodotti
    └── [id]/
        └── page.tsx       # Dettaglio prodotto
```

**Comportamento:**

- Il root layout avvolge tutto
- Il products layout aggiunge elementi specifici
- Solo il contenuto della pagina cambia durante la navigazione
- I layout rimangono montati (migliori performance)

### 5. Link Component e Prefetching

Il Link component di Next.js ottimizza la navigazione:

```typescript
import Link from "next/link";

<Link href="/products">Prodotti</Link>;
```

**Vantaggi:**

- 🚀 Navigazione client-side (no page reload)
- ⚡ Prefetching automatico delle pagine linkate
- 🎨 Supporto per active states
- 📱 Accessibilità integrata

**Prefetching:**

- In produzione, Next.js precarica i link visibili nel viewport
- Quando l'utente clicca, la pagina è già pronta
- Rende la navigazione quasi istantanea

### 6. Active States

Evidenziare la pagina corrente nella navigazione:

```typescript
"use client";
import { usePathname } from "next/navigation";

const pathname = usePathname();
const isActive = pathname === "/products";
```

**Note:**

- `usePathname` richiede `'use client'`
- Può essere usato in un Client Component dentro un Server Component
- Utile per navbar, sidebar, breadcrumb

## 🚀 Come Eseguire

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev
```

Apri [http://localhost:3002](http://localhost:3002) nel browser.

## 📖 Struttura del Progetto

```
03-routing-navigation/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout con Navigation
│   │   ├── page.tsx               # Home page
│   │   ├── about/
│   │   │   └── page.tsx          # Pagina Chi Siamo
│   │   ├── products/
│   │   │   ├── layout.tsx        # Layout sezione prodotti
│   │   │   ├── page.tsx         # Lista prodotti
│   │   │   └── [id]/
│   │   │       └── page.tsx     # Dettaglio prodotto (dynamic)
│   │   ├── not-found.tsx         # Pagina 404
│   │   └── globals.css
│   ├── components/
│   │   └── Navigation.tsx        # Navbar con Link e active states
│   ├── data/
│   │   └── products.ts          # Mock data prodotti
│   └── types/
│       └── product.ts           # TypeScript interfaces
├── package.json
├── tsconfig.json
└── README.md
```

## 💡 Cosa Osservare

### 1. File-Based Routing

- Naviga tra le pagine e osserva come l'URL cambia
- Nota come la struttura delle cartelle corrisponde agli URL
- Prova a creare una nuova pagina aggiungendo un file `page.tsx`

### 2. Dynamic Routes

- Clicca su un prodotto nella lista
- Osserva l'URL: `/products/1`, `/products/2`, ecc.
- L'ID nell'URL determina quale prodotto viene mostrato
- Prova a cambiare l'ID manualmente nell'URL

### 3. Nested Layouts

- Naviga tra Home, Prodotti e dettaglio prodotto
- Nota come:
  - La Navigation (navbar) rimane sempre visibile
  - L'header blu appare solo nelle pagine prodotti
  - Solo il contenuto centrale cambia

### 4. Prefetching

- Apri DevTools → Network tab
- Passa il mouse sui link nella navbar
- Vedrai che Next.js precarica le pagine in background
- Quando clicchi, la navigazione è istantanea

### 5. Active States

- Osserva la navbar mentre navighi
- Il link della pagina corrente è evidenziato in blu
- Questo aiuta l'utente a capire dove si trova

### 6. 404 Handling

- Prova a visitare `/products/999` (prodotto inesistente)
- Vedrai la pagina 404 personalizzata
- Questo è gestito automaticamente da `notFound()`

## 🔍 Approfondimenti

### generateStaticParams vs Dynamic Rendering

**Static (con generateStaticParams):**

```typescript
export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }];
}
```

- Pagine generate al build time
- Caricamento istantaneo
- Perfetto per contenuti stabili

**Dynamic (senza generateStaticParams):**

- Pagine generate on-demand
- Più flessibile per contenuti che cambiano spesso
- Leggermente più lento al primo caricamento

### Link vs <a>

**❌ Non usare `<a>`:**

```typescript
<a href="/products">Prodotti</a> // Page reload completo!
```

**✅ Usa `Link`:**

```typescript
<Link href="/products">Prodotti</Link> // Navigazione client-side!
```

### usePathname vs useRouter

**usePathname:**

- Restituisce solo il path corrente
- Più leggero e semplice
- Perfetto per active states

**useRouter:**

- Fornisce metodi per navigazione programmatica
- `router.push()`, `router.back()`, ecc.
- Usa quando devi navigare da codice

## 🎓 Esercizi Opzionali

### Esercizio 1: Aggiungi Filtri per Categoria

Crea una pagina `/products/category/[category]` che mostra solo i prodotti di una categoria specifica.

**Suggerimenti:**

- Crea `app/products/category/[category]/page.tsx`
- Usa `getProductsByCategory()` da `products.ts`
- Implementa `generateStaticParams` per le categorie

### Esercizio 2: Breadcrumb Navigation

Aggiungi un breadcrumb che mostra il percorso corrente.

**Esempio:**

```
Home > Prodotti > Laptop Pro 15"
```

**Suggerimenti:**

- Crea un componente `Breadcrumb.tsx`
- Usa `usePathname()` per ottenere il path
- Aggiungi al products layout

### Esercizio 3: Search Functionality

Implementa una ricerca prodotti con query parameters.

**Esempio URL:**

```
/products?search=laptop&category=electronics
```

**Suggerimenti:**

- Usa `useSearchParams()` hook
- Filtra i prodotti in base alla query
- Mantieni lo stato nella URL

### Esercizio 4: Pagination

Aggiungi paginazione alla lista prodotti.

**Suggerimenti:**

- Usa query params: `/products?page=2`
- Mostra 6 prodotti per pagina
- Aggiungi controlli prev/next

## 📚 Concetti Chiave da Ricordare

### 1. File-Based Routing

- La struttura delle cartelle definisce le route
- `page.tsx` rende una route accessibile
- `[nome]` crea segmenti dinamici

### 2. Layouts

- `layout.tsx` definisce UI condivisa
- I layout possono essere annidati
- Rimangono montati durante la navigazione

### 3. Link Component

- Usa sempre `Link` invece di `<a>`
- Prefetching automatico in produzione
- Navigazione client-side senza reload

### 4. generateStaticParams

- Pre-genera pagine dinamiche al build time
- Ottimo per performance e SEO
- Usa per contenuti relativamente stabili

### 5. Active States

- Usa `usePathname()` per determinare la pagina corrente
- Richiede `'use client'`
- Migliora l'UX mostrando dove si trova l'utente

## 🐛 Troubleshooting

### Problema: Link non funziona

**Soluzione:** Assicurati di importare `Link` da `next/link`, non da altre librerie.

### Problema: usePathname non funziona

**Soluzione:** Aggiungi `'use client'` all'inizio del file.

### Problema: 404 per route dinamica

**Soluzione:** Verifica che la cartella si chiami `[id]` (con parentesi quadre).

### Problema: Prefetching non funziona

**Soluzione:** Il prefetching funziona solo in produzione. Prova con `npm run build && npm start`.

### Problema: Layout non si applica

**Soluzione:** Assicurati che `layout.tsx` sia nella cartella corretta e che ritorni `{children}`.

## 📚 Prossimi Passi

Ottimo lavoro! Ora hai una solida comprensione del routing in Next.js.

**Prossimo progetto:** Continua con i prossimi moduli per approfondire data fetching e state management.

Nel prossimo modulo imparerai:

- La differenza tra Server e Client Components
- Quando usare ciascuno
- Come comporli insieme
- Pattern di data fetching

## 🔗 Risorse Utili

- [Next.js Routing Documentation](https://nextjs.org/docs/app/building-your-application/routing)
- [Dynamic Routes](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes)
- [Linking and Navigating](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating)
- [generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)

---

**Nota:** Questo è un progetto didattico. In un'applicazione reale, i dati verrebbero da un database o API, e avresti bisogno di gestire loading states, errori, e molto altro.
