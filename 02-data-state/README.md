# 📗 Modulo 2 - Data & State Management

Benvenuto nel secondo modulo! Qui imparerai a gestire dati e stato nelle applicazioni Next.js, dalla comprensione di Server vs Client Components al data fetching avanzato e state management patterns.

## 🎯 Obiettivi del Modulo

Al termine di questo modulo sarai in grado di:

- ✅ Distinguere quando usare Server Components vs Client Components
- ✅ Implementare data fetching con diverse strategie di caching
- ✅ Gestire loading states ed error boundaries
- ✅ Usare Context API per state globale
- ✅ Creare custom hooks riutilizzabili
- ✅ Implementare persistenza con localStorage

## 📚 Progetti

### [Progetto 4: Server vs Client Components](./04-server-client-components/)

**Durata stimata:** 2-3 ore

Comprendi la differenza fondamentale. Imparerai:

- Quando usare Server Components
- Quando usare Client Components
- Come comporli insieme
- Benefits di ciascun approccio

**Concetti chiave:**

- 'use client' directive
- Server-side data fetching
- Client-side interactivity
- Composition patterns

---

### [Progetto 5: Data Fetching](./05-data-fetching/)

**Durata stimata:** 4-5 ore

Padroneggia il data fetching in Next.js. Imparerai:

- fetch API con caching
- Revalidation strategies
- Loading UI con Suspense
- Error boundaries
- generateStaticParams per SSG

**Concetti chiave:**

- Time-based revalidation
- On-demand revalidation
- Streaming
- Error handling

---

### [Progetto 6: State Management](./06-state-management/)

**Durata stimata:** 4-5 ore

Gestisci lo stato globale efficacemente. Imparerai:

- Context API pattern
- Custom hooks
- State lifting
- Composition pattern
- localStorage integration

**Concetti chiave:**

- Provider pattern
- useContext hook
- Custom hooks per logica riutilizzabile
- Persistenza dati

---

## 🗺️ Percorso di Apprendimento

```
Progetto 4              Progetto 5          Progetto 6
Server vs Client    →   Data Fetching   →   State Management
(2-3 ore)              (4-5 ore)           (4-5 ore)
```

**Tempo totale stimato:** 10-13 ore

## 📖 Prerequisiti

Prima di iniziare questo modulo, assicurati di:

- ✅ Aver completato il [Modulo 1 - Fondamenti](../01-fondamenti/)
- ✅ Comprendere React hooks base (useState, useEffect)
- ✅ Conoscere async/await e Promises
- ✅ Avere familiarità con fetch API

## 🎓 Cosa Imparerai

### Server Components

- Rendering server-side
- Direct database access
- Zero JavaScript bundle
- Automatic code splitting

### Client Components

- Interactivity e event handlers
- Browser APIs
- State e lifecycle hooks
- Real-time updates

### Data Fetching

- fetch con Next.js caching
- Revalidation strategies
- Parallel data fetching
- Sequential data fetching
- Streaming con Suspense

### State Management

- Local state vs global state
- Context API
- Custom hooks pattern
- State persistence
- Performance optimization

## 💡 Suggerimenti per lo Studio

1. **Sperimenta con il caching** - Modifica i parametri di revalidation e osserva i risultati
2. **Usa React DevTools** - Visualizza il component tree e lo state
3. **Testa gli error states** - Simula errori per vedere come vengono gestiti
4. **Confronta gli approcci** - Server vs Client, Context vs props
5. **Misura le performance** - Usa Chrome DevTools per vedere l'impatto

## 🚀 Come Iniziare

1. Vai al [Progetto 4: Server vs Client Components](./04-server-client-components/)
2. Leggi il README del progetto
3. Segui le istruzioni di setup
4. Esplora il codice e le spiegazioni
5. Completa gli esercizi opzionali

## 📚 Risorse Aggiuntive

- [Server Components Docs](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Data Fetching Docs](https://nextjs.org/docs/app/building-your-application/data-fetching)
- [Caching in Next.js](https://nextjs.org/docs/app/building-your-application/caching)
- [React Context API](https://react.dev/reference/react/useContext)

## ✅ Checklist di Completamento

Hai completato il modulo quando:

- [ ] Comprendi quando usare Server vs Client Components
- [ ] Sai implementare data fetching con caching
- [ ] Sai gestire loading e error states
- [ ] Sai usare Context API per state globale
- [ ] Hai creato almeno 2 custom hooks
- [ ] Hai implementato persistenza con localStorage

## ➡️ Prossimo Modulo

Una volta completato questo modulo, procedi al [Modulo 3 - Styling & UI](../03-styling-ui/)

---

**Continua così! 💪**
