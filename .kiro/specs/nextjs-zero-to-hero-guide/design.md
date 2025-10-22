# Design Document - Guida Next.js Zero to Hero

## Overview

La guida "Zero to Hero" per Next.js è strutturata come una serie di progetti progressivi organizzati in moduli tematici. Ogni progetto è autonomo ma costruisce sulle conoscenze dei progetti precedenti. L'approccio scelto è quello di **progetti incrementali separati** piuttosto che un singolo progetto evolutivo, perché permette allo studente di:

1. Sperimentare con concetti isolati senza rompere progetti precedenti
2. Tornare a progetti specifici per rivedere concetti
3. Confrontare approcci diversi side-by-side
4. Avere checkpoint chiari di progresso

Ogni progetto include:

- README.md con spiegazione teorica e obiettivi
- Codice completamente funzionante e commentato
- Esempi di risultati attesi (screenshot o descrizioni)
- Esercizi opzionali per approfondire

## Architecture

### Struttura delle Cartelle

```
nextjs-zero-to-hero-guide/
├── README.md                          # Indice principale e roadmap
├── 00-setup/                          # Setup iniziale e prerequisiti
│   ├── README.md
│   └── checklist.md
│
├── 01-fondamenti/                     # Modulo 1: Fondamenti
│   ├── README.md
│   ├── 01-hello-nextjs/              # Progetto 1
│   │   ├── README.md
│   │   ├── src/
│   │   │   └── app/
│   │   │       ├── page.tsx
│   │   │       ├── layout.tsx
│   │   │       └── about/
│   │   │           └── page.tsx
│   │   └── package.json
│   │
│   ├── 02-react-hooks-basics/        # Progetto 2
│   │   ├── README.md
│   │   └── src/
│   │       └── app/
│   │           ├── page.tsx
│   │           └── components/
│   │               ├── Counter.tsx
│   │               ├── TodoList.tsx
│   │               └── Timer.tsx
│   │
│   └── 03-routing-navigation/        # Progetto 3
│       ├── README.md
│       └── src/
│           └── app/
│               ├── page.tsx
│               ├── layout.tsx
│               ├── products/
│               │   ├── page.tsx
│               │   └── [id]/
│               │       └── page.tsx
│               └── components/
│                   └── Navigation.tsx
│
├── 02-data-state/                     # Modulo 2: Data & State
│   ├── README.md
│   ├── 04-server-client-components/
│   ├── 05-data-fetching/
│   └── 06-state-management/
│
├── 03-styling-ui/                     # Modulo 3: Styling & UI
│   ├── README.md
│   ├── 07-styling-methods/
│   ├── 08-animations-responsive/
│   └── 09-themes-components/
│
├── 04-advanced/                       # Modulo 4: Funzionalità Avanzate
│   ├── README.md
│   ├── 10-authentication/
│   ├── 11-optimizations/
│   ├── 12-middleware-i18n-seo/
│   └── 13-testing/
│
├── 05-real-world/                     # Modulo 5: Progetti Real-World
│   ├── README.md
│   ├── 14-blog-cms/
│   ├── 15-ecommerce/
│   └── 16-admin-dashboard/
│
└── resources/                         # Risorse aggiuntive
    ├── cheatsheets/
    ├── best-practices.md
    └── troubleshooting.md
```

### Convenzioni di Naming

**Cartelle:**

- Moduli: `01-fondamenti`, `02-data-state` (numero + kebab-case)
- Progetti: `01-hello-nextjs`, `02-react-hooks-basics` (numero + kebab-case descrittivo)

**File:**

- Componenti React: `PascalCase.tsx` (es. `Counter.tsx`, `TodoList.tsx`)
- Pagine Next.js: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`
- Utilities: `camelCase.ts` (es. `formatDate.ts`, `apiHelpers.ts`)
- Types: `PascalCase.types.ts` (es. `User.types.ts`)
- Constants: `UPPER_SNAKE_CASE.ts` (es. `API_ENDPOINTS.ts`)

**Componenti:**

- Props interface: `ComponentNameProps` (es. `CounterProps`)
- Event handlers: `handleEventName` (es. `handleClick`, `handleSubmit`)
- Custom hooks: `useSomething` (es. `useCounter`, `useLocalStorage`)

## Components and Interfaces

### Struttura di un Progetto Tipo

Ogni progetto segue questa struttura standard:

````typescript
// README.md di ogni progetto
/**
 * # [Numero] - [Nome Progetto]
 *
 * ## 🎯 Obiettivi di Apprendimento
 * - Obiettivo 1
 * - Obiettivo 2
 *
 * ## 📚 Concetti Trattati
 * - Concetto 1 con spiegazione
 * - Concetto 2 con spiegazione
 *
 * ## 🚀 Come Eseguire
 * ```bash
 * npm install
 * npm run dev
 * ```
 *
 * ## 📖 Spiegazione Dettagliata
 * [Teoria e spiegazione dei concetti]
 *
 * ## 💡 Cosa Osservare
 * - Comportamento 1
 * - Comportamento 2
 *
 * ## 🎓 Esercizi Opzionali
 * 1. Esercizio 1
 * 2. Esercizio 2
 *
 * ## 📚 Prossimi Passi
 * Link al progetto successivo
 */
````

### Template per Componenti

```typescript
// src/app/components/ExampleComponent.tsx

/**
 * ExampleComponent
 *
 * Descrizione: Breve descrizione della funzionalità del componente
 *
 * Concetti dimostrati:
 * - Concetto 1
 * - Concetto 2
 */

"use client"; // Solo se necessario

import { useState, useEffect } from "react";

// Interface per le props con commenti esplicativi
interface ExampleComponentProps {
  /** Descrizione della prop */
  title: string;
  /** Callback opzionale per eventi */
  onAction?: () => void;
}

export default function ExampleComponent({
  title,
  onAction,
}: ExampleComponentProps) {
  // State con commento che spiega il suo scopo
  const [count, setCount] = useState<number>(0);

  // Effect con spiegazione di quando viene eseguito
  useEffect(() => {
    // Logica con commenti
  }, []);

  // Handler con nome descrittivo
  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  return <div>{/* JSX con commenti per parti complesse */}</div>;
}
```

## Data Models

### Progetti con Dati

Per progetti che gestiscono dati, useremo questa struttura:

```typescript
// types/index.ts - Definizioni TypeScript centrali

/**
 * User - Rappresenta un utente dell'applicazione
 */
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

/**
 * Product - Rappresenta un prodotto
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: ProductCategory;
}

export type ProductCategory = "electronics" | "clothing" | "books";

/**
 * ApiResponse - Wrapper generico per risposte API
 */
export interface ApiResponse<T> {
  data: T;
  error?: string;
  status: number;
}
```

### Pattern per Data Fetching

```typescript
// lib/api.ts - Funzioni per chiamate API

/**
 * Fetch products from API
 *
 * Questo pattern dimostra:
 * - Async/await
 * - Error handling
 * - Type safety con TypeScript
 */
export async function getProducts(): Promise<Product[]> {
  try {
    const response = await fetch("/api/products", {
      // Next.js caching strategy
      next: { revalidate: 3600 }, // Revalidate ogni ora
    });

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}
```

## Dettaglio dei Moduli

### Modulo 1: Fondamenti (Progetti 1-3)

#### Progetto 1: Hello Next.js

**Focus:** Introduzione a Next.js App Router

**File principali:**

- `app/page.tsx` - Home page con spiegazione di Server Components
- `app/layout.tsx` - Root layout con metadata
- `app/about/page.tsx` - Seconda pagina per dimostrare routing

**Concetti:**

- Struttura di un progetto Next.js
- App Router vs Pages Router
- Server Components di default
- File-based routing
- Metadata API

#### Progetto 2: React Hooks Basics

**Focus:** useState, useEffect, useRef

**Componenti:**

- `Counter.tsx` - Dimostra useState
- `TodoList.tsx` - Dimostra useState con array e oggetti
- `Timer.tsx` - Dimostra useEffect e useRef
- `FetchExample.tsx` - Dimostra useEffect per data fetching

**Concetti:**

- Quando usare 'use client'
- State management locale
- Side effects e cleanup
- Refs per valori non-reactive

#### Progetto 3: Routing e Navigation

**Focus:** Dynamic routes, layouts, Link component

**Struttura:**

```
app/
├── page.tsx                    # Home
├── layout.tsx                  # Root layout
├── products/
│   ├── page.tsx               # Lista prodotti
│   ├── layout.tsx             # Layout per sezione prodotti
│   └── [id]/
│       └── page.tsx           # Dettaglio prodotto dinamico
└── components/
    └── Navigation.tsx         # Navbar con Link
```

**Concetti:**

- Dynamic segments [id]
- generateStaticParams per SSG
- Layout nesting
- Link component e prefetching
- usePathname hook

### Modulo 2: Data & State (Progetti 4-6)

#### Progetto 4: Server vs Client Components

**Focus:** Differenze e quando usare ciascuno

**Struttura:**

```
app/
├── page.tsx                           # Server Component
├── components/
│   ├── ServerComponent.tsx           # Fetch dati server-side
│   ├── ClientComponent.tsx           # Interattività client-side
│   └── HybridExample.tsx             # Server component con client children
```

**Concetti:**

- Server Components benefits (no JS bundle, direct DB access)
- Client Components ('use client' directive)
- Composizione Server + Client
- Props passing tra server e client

#### Progetto 5: Data Fetching

**Focus:** Fetch, caching, revalidation, loading/error states

**File:**

- `app/posts/page.tsx` - Lista con fetch e caching
- `app/posts/[id]/page.tsx` - Dettaglio con generateStaticParams
- `app/posts/loading.tsx` - Loading UI
- `app/posts/error.tsx` - Error boundary
- `lib/api.ts` - API helpers

**Concetti:**

- fetch con Next.js caching
- Revalidation strategies (time-based, on-demand)
- Streaming con Suspense
- Error boundaries
- Loading states

#### Progetto 6: State Management

**Focus:** Context API, custom hooks, state patterns

**Struttura:**

```
app/
├── providers/
│   ├── ThemeProvider.tsx             # Context per tema
│   └── CartProvider.tsx              # Context per carrello
├── hooks/
│   ├── useTheme.ts                   # Custom hook per tema
│   ├── useCart.ts                    # Custom hook per carrello
│   └── useLocalStorage.ts           # Hook per persistenza
└── components/
    ├── ThemeToggle.tsx
    └── CartWidget.tsx
```

**Concetti:**

- Context API pattern
- Custom hooks per logica riutilizzabile
- State lifting
- Composition pattern
- Local storage integration

### Modulo 3: Styling & UI (Progetti 7-9)

#### Progetto 7: Metodi di Styling

**Focus:** CSS Modules, Tailwind, CSS-in-JS

**Struttura:**

```
app/
├── css-modules/
│   ├── page.tsx
│   └── styles.module.css
├── tailwind/
│   └── page.tsx
└── styled-components/
    └── page.tsx
```

**Concetti:**

- CSS Modules scoping
- Tailwind utility classes
- styled-components con Next.js
- Quando usare ciascun approccio

#### Progetto 8: Animations & Responsive

**Focus:** Framer Motion, responsive design, transitions

**Componenti:**

- `AnimatedCard.tsx` - Animazioni con Framer Motion
- `ResponsiveGrid.tsx` - Grid responsive
- `PageTransition.tsx` - Transizioni tra pagine

**Concetti:**

- CSS animations vs JS animations
- Responsive design patterns
- Mobile-first approach
- Performance considerations

#### Progetto 9: Themes & Component Library

**Focus:** Design system, componenti riutilizzabili

**Struttura:**

```
components/
├── ui/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   └── Modal.tsx
├── layout/
│   ├── Container.tsx
│   └── Grid.tsx
└── theme/
    ├── colors.ts
    └── typography.ts
```

**Concetti:**

- Component composition
- Prop variants pattern
- Theme tokens
- Dark mode implementation
- Accessibility (ARIA labels, keyboard navigation)

### Modulo 4: Advanced (Progetti 10-13)

#### Progetto 10: Authentication

**Focus:** NextAuth.js o implementazione custom

**Struttura:**

```
app/
├── api/
│   └── auth/
│       └── [...nextauth]/
│           └── route.ts
├── (auth)/
│   ├── login/
│   │   └── page.tsx
│   └── register/
│       └── page.tsx
├── (protected)/
│   ├── dashboard/
│   │   └── page.tsx
│   └── profile/
│       └── page.tsx
└── middleware.ts
```

**Concetti:**

- NextAuth.js setup
- Session management
- Protected routes con middleware
- Route groups (auth) e (protected)
- JWT vs session-based auth

#### Progetto 11: Optimizations

**Focus:** Image, Font, Script optimization

**Esempi:**

- `next/image` con placeholder blur
- `next/font` per font optimization
- `next/script` per third-party scripts
- Dynamic imports e lazy loading
- Bundle analysis

**Concetti:**

- Image optimization automatica
- Font loading strategies
- Code splitting
- Performance monitoring

#### Progetto 12: Middleware, i18n, SEO

**Focus:** Funzionalità avanzate Next.js

**File:**

- `middleware.ts` - Redirect, rewrite, headers
- `app/[lang]/` - Internationalization
- `app/sitemap.ts` - Sitemap dinamica
- `app/robots.ts` - Robots.txt

**Concetti:**

- Middleware use cases
- i18n routing
- SEO best practices
- Metadata API avanzata
- Open Graph e Twitter Cards

#### Progetto 13: Testing

**Focus:** Unit, integration, E2E testing

**Struttura:**

```
__tests__/
├── unit/
│   └── components/
│       └── Button.test.tsx
├── integration/
│   └── api/
│       └── products.test.ts
└── e2e/
    └── checkout.spec.ts
```

**Concetti:**

- Jest + React Testing Library
- Testing Server Components
- API route testing
- E2E con Playwright
- Test coverage

### Modulo 5: Real-World (Progetti 14-16)

#### Progetto 14: Blog con CMS

**Applicazione completa:** Blog con Contentful/Sanity

**Features:**

- Lista articoli con paginazione
- Dettaglio articolo con MDX
- Categorie e tags
- Search functionality
- Comments system
- RSS feed

**Stack:**

- Next.js App Router
- Contentful/Sanity CMS
- MDX per contenuti
- Tailwind per styling

#### Progetto 15: E-commerce

**Applicazione completa:** Shop online

**Features:**

- Catalogo prodotti con filtri
- Carrello con persistenza
- Checkout flow
- Stripe integration
- Order management
- User dashboard

**Stack:**

- Next.js App Router
- Stripe per pagamenti
- Prisma + PostgreSQL
- NextAuth per auth
- Zustand per state

#### Progetto 16: Admin Dashboard

**Applicazione completa:** Dashboard amministrativa

**Features:**

- Analytics e grafici
- User management
- CRUD operations
- Data tables con sorting/filtering
- File upload
- Real-time updates

**Stack:**

- Next.js App Router
- Recharts per grafici
- TanStack Table
- Prisma + PostgreSQL
- WebSockets per real-time

## Error Handling

### Pattern Standard per Error Handling

```typescript
// app/error.tsx - Error boundary
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>Qualcosa è andato storto!</h2>
      <p>{error.message}</p>
      <button onClick={reset}>Riprova</button>
    </div>
  );
}
```

### Try-Catch Pattern

```typescript
// Gestione errori in Server Components
async function getData() {
  try {
    const res = await fetch("...");
    if (!res.ok) throw new Error("Failed to fetch");
    return res.json();
  } catch (error) {
    console.error("Error:", error);
    throw error; // Verrà catturato da error.tsx
  }
}
```

## Testing Strategy

### Unit Tests

- Componenti UI isolati
- Custom hooks
- Utility functions
- Focus su logica e rendering

### Integration Tests

- API routes
- Data fetching flows
- Form submissions
- Focus su interazioni tra componenti

### E2E Tests

- User flows completi
- Critical paths (checkout, login)
- Cross-browser testing
- Focus su esperienza utente

## Best Practices Documentate

Ogni progetto include sezioni che spiegano:

1. **Naming Conventions**

   - Perché usiamo PascalCase per componenti
   - Quando usare kebab-case vs camelCase
   - Naming di file speciali Next.js

2. **File Organization**

   - Colocation di file correlati
   - Quando creare cartelle separate
   - Route groups e private folders

3. **Performance**

   - Server Components di default
   - Client Components solo quando necessario
   - Lazy loading e code splitting
   - Image e font optimization

4. **Type Safety**

   - Definire interfaces per props
   - Type guards per runtime checks
   - Generic types per riutilizzabilità

5. **Accessibility**

   - Semantic HTML
   - ARIA labels
   - Keyboard navigation
   - Screen reader support

6. **Security**
   - Input validation
   - XSS prevention
   - CSRF protection
   - Environment variables

## Deployment Guide

Ogni progetto real-world include:

1. **Preparazione per Production**

   - Environment variables
   - Build optimization
   - Error tracking setup

2. **Deployment su Vercel**

   - Step-by-step guide
   - Custom domain setup
   - Analytics integration

3. **Alternative Platforms**
   - Netlify
   - AWS Amplify
   - Docker + VPS

## Risorse Aggiuntive

### Cheatsheets

- React Hooks reference
- Next.js API reference
- TypeScript types comuni
- Tailwind classes comuni

### Troubleshooting

- Errori comuni e soluzioni
- Debug tips
- Performance issues

### Best Practices

- Code organization
- Git workflow
- Documentation
- Code review checklist
