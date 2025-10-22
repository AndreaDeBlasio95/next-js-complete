# 🚀 Progetto 1: Hello Next.js

Benvenuto nel tuo primo progetto Next.js! Questo è il punto di partenza del tuo percorso da zero a hero.

## 🎯 Obiettivi di Apprendimento

Al termine di questo progetto sarai in grado di:

- ✅ Comprendere la struttura di un progetto Next.js con App Router
- ✅ Distinguere tra Server Components e Client Components
- ✅ Creare pagine usando il file-based routing
- ✅ Implementare layout condivisi tra pagine
- ✅ Usare la Metadata API per SEO
- ✅ Scrivere JSX e renderizzare componenti React

## 📚 Concetti Trattati

### 1. App Router

Next.js 13+ introduce l'**App Router**, un nuovo sistema di routing basato sulla cartella `app/`:

- Ogni file `page.tsx` diventa una route
- I layout sono condivisi automaticamente
- Server Components di default
- Migliori performance e SEO

**Differenza con Pages Router (vecchio):**

```
Pages Router (vecchio)     →     App Router (nuovo)
pages/index.tsx            →     app/page.tsx
pages/about.tsx            →     app/about/page.tsx
pages/_app.tsx             →     app/layout.tsx
```

### 2. Server Components

I **Server Components** sono la novità più importante di React 18 e Next.js 13+:

**Caratteristiche:**

- Eseguono **solo sul server** (durante build o richiesta)
- Non vengono inviati al browser → **bundle JS più piccolo**
- Possono accedere direttamente a database, file system, API interne
- Perfetti per contenuto statico e data fetching

**Limitazioni:**

- ❌ Non possono usare React hooks (`useState`, `useEffect`, ecc.)
- ❌ Non possono gestire eventi (`onClick`, `onChange`, ecc.)
- ❌ Non possono usare browser APIs (`window`, `localStorage`, ecc.)

**Quando usarli:**

- ✅ Contenuto statico o semi-statico
- ✅ Data fetching server-side
- ✅ Quando vuoi ridurre il bundle JavaScript
- ✅ Per migliorare SEO e performance

### 3. File-Based Routing

Next.js crea automaticamente le route basandosi sulla struttura delle cartelle:

```
app/
├── page.tsx              → /
├── about/
│   └── page.tsx         → /about
├── blog/
│   ├── page.tsx         → /blog
│   └── [slug]/
│       └── page.tsx     → /blog/:slug
└── dashboard/
    ├── page.tsx         → /dashboard
    └── settings/
        └── page.tsx     → /dashboard/settings
```

**File speciali:**

- `page.tsx` - Definisce una route
- `layout.tsx` - Layout condiviso
- `loading.tsx` - UI di caricamento
- `error.tsx` - Error boundary
- `not-found.tsx` - Pagina 404

### 4. Layout System

I **layout** permettono di condividere UI tra più pagine:

```tsx
// app/layout.tsx (Root Layout)
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <header>Navbar</header>
        {children} {/* Le pagine vengono inserite qui */}
        <footer>Footer</footer>
      </body>
    </html>
  );
}
```

**Vantaggi:**

- Evita duplicazione di codice (navbar, footer, sidebar)
- I layout non si ri-renderizzano durante la navigazione
- Possono essere annidati (nested layouts)

### 5. Metadata API

Next.js fornisce un'API per gestire i metadata SEO:

```tsx
export const metadata: Metadata = {
  title: "My Page",
  description: "Page description",
  keywords: ["next.js", "react"],
  openGraph: {
    title: "My Page",
    description: "Page description",
    images: ["/og-image.jpg"],
  },
};
```

**Benefici:**

- SEO ottimizzato automaticamente
- Social media cards (Open Graph, Twitter)
- Type-safe con TypeScript

### 6. JSX (JavaScript XML)

JSX permette di scrivere markup HTML-like in JavaScript:

```tsx
// JSX
const element = <h1>Hello, world!</h1>;

// Viene compilato in:
const element = React.createElement("h1", null, "Hello, world!");
```

**Regole JSX:**

- Usa `className` invece di `class`
- Usa `htmlFor` invece di `for`
- Gli attributi sono camelCase (`onClick`, `onChange`)
- Devi chiudere tutti i tag (`<img />`, `<br />`)
- Puoi inserire espressioni JavaScript con `{}`

## 🚀 Come Eseguire

### Prerequisiti

- Node.js 18+ installato
- npm o yarn
- Editor di codice (VS Code consigliato)

### Installazione

```bash
# Entra nella cartella del progetto
cd 01-fondamenti/01-hello-nextjs

# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev
```

### Comandi Disponibili

```bash
npm run dev      # Avvia development server (http://localhost:3000)
npm run build    # Crea build di produzione
npm run start    # Avvia server di produzione
npm run lint     # Esegue ESLint
```

## 📖 Spiegazione Dettagliata

### Struttura del Progetto

```
01-hello-nextjs/
├── src/
│   └── app/                    # App Router directory
│       ├── layout.tsx          # Root layout (header, footer)
│       ├── page.tsx            # Home page (/)
│       ├── globals.css         # Stili globali
│       └── about/
│           └── page.tsx        # About page (/about)
├── public/                     # File statici (immagini, etc.)
├── package.json                # Dipendenze e scripts
├── tsconfig.json               # Configurazione TypeScript
├── next.config.ts              # Configurazione Next.js
└── .gitignore                  # File da ignorare in Git
```

### File Principali

#### 1. `layout.tsx` - Root Layout

Il layout principale che wrappa tutte le pagine:

```tsx
export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>
        <header>...</header>
        <main>{children}</main>
        <footer>...</footer>
      </body>
    </html>
  );
}
```

**Punti chiave:**

- DEVE includere `<html>` e `<body>`
- `{children}` viene sostituito con il contenuto della pagina
- È un Server Component
- Viene applicato a tutte le pagine

#### 2. `page.tsx` - Home Page

La pagina principale dell'applicazione:

```tsx
export default function Home() {
  return (
    <div>
      <h1>Hello Next.js!</h1>
      <p>Benvenuto!</p>
    </div>
  );
}
```

**Punti chiave:**

- Definisce la route `/`
- È un Server Component
- Può fare data fetching direttamente
- Eredita il layout da `layout.tsx`

#### 3. `about/page.tsx` - About Page

Dimostra il file-based routing:

```tsx
export default function About() {
  return <div>About page</div>;
}
```

**Punti chiave:**

- Definisce la route `/about`
- La cartella `about/` determina il path
- Eredita lo stesso layout della home

## 💡 Cosa Osservare

Quando esegui il progetto, osserva:

### 1. Navigazione Istantanea

Clicca sul link "Vai alla pagina About":

- La navigazione è **istantanea** (no page reload)
- Next.js usa il **prefetching** automatico
- Solo il contenuto cambia, header e footer rimangono

### 2. View Source

Fai "View Page Source" nel browser:

- Vedrai **HTML completo** già renderizzato
- Questo è il Server-Side Rendering (SSR)
- Ottimo per SEO e performance

### 3. Network Tab

Apri DevTools → Network:

- Il JavaScript bundle è **piccolo**
- I Server Components non aggiungono JS al bundle
- Solo il codice necessario viene caricato

### 4. Hot Reload

Modifica un file e salva:

- La pagina si aggiorna **automaticamente**
- Non perdi lo stato dell'applicazione
- Questo è il Fast Refresh di Next.js

## 🎓 Esercizi Opzionali

Metti in pratica ciò che hai imparato:

### Esercizio 1: Aggiungi una Nuova Pagina

Crea una pagina "Contact" accessibile su `/contact`:

1. Crea la cartella `app/contact/`
2. Crea il file `app/contact/page.tsx`
3. Implementa il componente con un form di contatto (solo UI, no funzionalità)
4. Aggiungi metadata specifici per la pagina
5. Aggiungi un link alla pagina nel layout o nella home

**Suggerimento:**

```tsx
// app/contact/page.tsx
export const metadata = {
  title: "Contact - Hello Next.js",
};

export default function Contact() {
  return (
    <div>
      <h2>Contattaci</h2>
      {/* Aggiungi il tuo form qui */}
    </div>
  );
}
```

### Esercizio 2: Personalizza il Layout

Modifica il `layout.tsx` per aggiungere:

1. Una navbar con link a tutte le pagine
2. Un tema colore diverso
3. Un'icona o logo personalizzato
4. Informazioni aggiuntive nel footer

### Esercizio 3: Esplora i Metadata

Aggiungi metadata avanzati alla home page:

```tsx
export const metadata: Metadata = {
  title: "Home - My Next.js App",
  description: "La mia prima app Next.js",
  keywords: ["next.js", "react", "tutorial"],
  authors: [{ name: "Il tuo nome" }],
  openGraph: {
    title: "My Next.js App",
    description: "La mia prima app Next.js",
    type: "website",
  },
};
```

Poi ispeziona il `<head>` della pagina con DevTools.

### Esercizio 4: Sperimenta con JSX

Nella home page, aggiungi:

1. Una lista di tecnologie che stai imparando (usa `.map()`)
2. Un componente card con immagine, titolo e descrizione
3. Conditional rendering (mostra contenuto solo se una condizione è vera)
4. Inline styles dinamici basati su variabili

**Esempio:**

```tsx
const technologies = ["Next.js", "React", "TypeScript"];
const showAdvanced = false;

return (
  <div>
    <ul>
      {technologies.map((tech, index) => (
        <li key={index}>{tech}</li>
      ))}
    </ul>

    {showAdvanced && <p>Contenuto avanzato</p>}
  </div>
);
```

### Esercizio 5: Crea un Nested Layout

Crea una sezione "Blog" con il suo layout specifico:

1. Crea `app/blog/layout.tsx` con una sidebar
2. Crea `app/blog/page.tsx` per la lista articoli
3. Crea `app/blog/article-1/page.tsx` per un articolo
4. Osserva come i layout si annidano

## 🐛 Troubleshooting

### Errore: "Cannot find module 'next'"

```bash
# Assicurati di aver installato le dipendenze
npm install
```

### Errore: "Port 3000 is already in use"

```bash
# Usa una porta diversa
npm run dev -- -p 3001
```

### La pagina non si aggiorna

```bash
# Riavvia il server
# Ctrl+C per fermare, poi npm run dev
```

### Errori TypeScript

```bash
# Verifica la configurazione TypeScript
npm run lint
```

## 📚 Prossimi Passi

Ottimo lavoro! Hai completato il primo progetto. 🎉

Ora che comprendi i fondamenti di Next.js, sei pronto per:

### [Progetto 2: React Hooks Basics →](../02-react-hooks-basics/)

Nel prossimo progetto imparerai:

- **Client Components** con `'use client'`
- React hooks: `useState`, `useEffect`, `useRef`
- Gestione dello stato e interattività
- Side effects e lifecycle

## 🔗 Risorse Utili

### Documentazione Ufficiale

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Guide e Tutorial

- [Next.js Learn Course](https://nextjs.org/learn)
- [React Beta Docs](https://react.dev/learn)
- [Server Components Explained](https://nextjs.org/docs/app/building-your-application/rendering/server-components)

### Video

- [Next.js 13 Crash Course](https://www.youtube.com/results?search_query=nextjs+13+crash+course)
- [React Server Components](https://www.youtube.com/results?search_query=react+server+components)

## 💬 Domande Frequenti

### Q: Quando devo usare Server Components vs Client Components?

**A:** Usa Server Components di default. Passa a Client Components solo quando hai bisogno di:

- React hooks (`useState`, `useEffect`)
- Event handlers (`onClick`, `onChange`)
- Browser APIs (`window`, `localStorage`)
- Librerie che usano hooks

### Q: Posso usare CSS Modules o Tailwind?

**A:** Sì! Next.js supporta:

- CSS Modules (`.module.css`)
- Tailwind CSS
- CSS-in-JS (styled-components, emotion)
- Sass/SCSS

Li esplorerai nel Modulo 3.

### Q: Come faccio il deploy?

**A:** Il modo più semplice è Vercel (creatori di Next.js):

```bash
npm install -g vercel
vercel
```

Oppure puoi usare Netlify, AWS, Docker, ecc.

### Q: Devo usare TypeScript?

**A:** Non è obbligatorio, ma **fortemente consigliato**:

- Type safety riduce i bug
- Migliore autocomplete nell'editor
- Documentazione automatica del codice
- Standard nell'industria

## ✅ Checklist di Completamento

Prima di passare al progetto successivo, assicurati di:

- [ ] Aver eseguito il progetto con `npm run dev`
- [ ] Aver navigato tra home e about page
- [ ] Aver letto tutti i commenti nel codice
- [ ] Aver compreso la differenza tra Server e Client Components
- [ ] Aver capito come funziona il file-based routing
- [ ] Aver ispezionato il codice HTML generato (View Source)
- [ ] Aver completato almeno 2 esercizi opzionali
- [ ] Aver sperimentato modificando il codice

---

**Congratulazioni! 🎉** Hai completato il primo progetto. Continua così!

[← Torna al Modulo 1](../) | [Progetto 2: React Hooks →](../02-react-hooks-basics/)
