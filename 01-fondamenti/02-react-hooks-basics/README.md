# 02 - React Hooks Basics

## 🎯 Obiettivi di Apprendimento

Questo progetto ti insegnerà i fondamenti dei React Hooks, le funzioni speciali che permettono di utilizzare stato e altre funzionalità di React nei componenti funzionali.

Al termine di questo progetto, saprai:

- Come usare **useState** per gestire lo stato locale
- Come usare **useEffect** per gestire side effects
- Come usare **useRef** per valori persistenti che non causano re-render
- Quando usare ciascun hook e perché
- Best practices per la gestione dello stato e degli effetti collaterali
- Pattern comuni per data fetching e gestione di timer

## 📚 Concetti Trattati

### 1. useState - Gestione dello Stato

**useState** è il hook fondamentale per aggiungere stato reattivo ai componenti funzionali.

```typescript
const [state, setState] = useState(initialValue);
```

**Caratteristiche:**

- Ritorna un array con due elementi: il valore corrente e una funzione per aggiornarlo
- Quando lo stato cambia, il componente viene ri-renderizzato
- Può gestire qualsiasi tipo di dato: primitivi, oggetti, array

**Quando usarlo:**

- Per dati che influenzano la UI e devono causare re-render
- Per form inputs, toggle states, contatori, liste, ecc.

**Best Practices:**

- Usa la forma callback `setState(prev => ...)` quando il nuovo stato dipende dal precedente
- Mantieni l'immutabilità quando aggiorni oggetti o array (usa spread operator)
- Separa stati non correlati in multiple chiamate useState

### 2. useEffect - Side Effects

**useEffect** permette di eseguire codice dopo il render del componente, ideale per side effects.

```typescript
useEffect(() => {
  // Codice da eseguire dopo il render

  return () => {
    // Cleanup function (opzionale)
  };
}, [dependencies]);
```

**Caratteristiche:**

- Viene eseguito dopo ogni render (di default)
- Il dependency array controlla quando l'effect si riesegue
- La cleanup function viene chiamata prima del prossimo effect o quando il componente viene smontato

**Quando usarlo:**

- Data fetching da API
- Subscriptions (WebSocket, eventi)
- Timer e intervalli
- Manipolazione diretta del DOM
- Logging e analytics

**Best Practices:**

- Specifica sempre il dependency array
- Includi tutte le dipendenze usate nell'effect
- Usa cleanup function per prevenire memory leaks
- Gestisci loading e error states per operazioni asincrone

### 3. useRef - Riferimenti Persistenti

**useRef** crea un oggetto mutabile che persiste per l'intera vita del componente senza causare re-render.

```typescript
const ref = useRef(initialValue);
// Accedi al valore con ref.current
```

**Caratteristiche:**

- Il valore persiste tra i render
- Modificare `ref.current` NON causa re-render
- Perfetto per valori che non influenzano la UI

**Quando usarlo:**

- Riferimenti a elementi DOM
- Memorizzare timer IDs o subscription IDs
- Memorizzare valori precedenti
- Qualsiasi valore mutabile che non deve causare re-render

**Best Practices:**

- Non usare per dati che devono essere visualizzati nella UI (usa useState)
- Ideale per valori "dietro le quinte"
- Usa per ottimizzazioni e per evitare re-render non necessari

## 🚀 Come Eseguire

### Prerequisiti

- Node.js 18+ installato
- npm o yarn

### Installazione e Avvio

```bash
# Naviga nella cartella del progetto
cd 01-fondamenti/02-react-hooks-basics

# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev
```

Apri [http://localhost:3002](http://localhost:3002) nel browser per vedere il risultato.

## 📖 Spiegazione Dettagliata

### Componente 1: Counter (useState base)

Il componente `Counter` dimostra l'uso più semplice di useState con un valore numerico.

**Concetti chiave:**

- Inizializzazione dello stato con `useState(0)`
- Aggiornamento dello stato con la forma callback per garantire il valore più recente
- Rendering condizionale basato sul valore dello stato

**Codice esempio:**

```typescript
const [count, setCount] = useState<number>(0);

const handleIncrement = () => {
  setCount((prevCount) => prevCount + 1);
};
```

**Perché la forma callback?**
Quando il nuovo stato dipende dal precedente, la forma callback garantisce che lavoriamo sempre con il valore più aggiornato, anche se ci sono multiple chiamate a setState in rapida successione.

### Componente 2: TodoList (useState con array)

Il componente `TodoList` mostra come gestire strutture dati complesse con useState.

**Concetti chiave:**

- State con array di oggetti
- Operazioni CRUD immutabili:
  - **Create**: `[...prevTodos, newTodo]`
  - **Read**: `todos.map()`
  - **Update**: `todos.map(todo => todo.id === id ? {...todo, completed: !todo.completed} : todo)`
  - **Delete**: `todos.filter(todo => todo.id !== id)`
- Form controllati con input sincronizzato allo state

**Immutabilità:**
È fondamentale NON mutare direttamente lo stato. Usa sempre metodi che ritornano nuovi array:

- ✅ `[...array, newItem]` (spread operator)
- ✅ `array.filter()`, `array.map()` (ritornano nuovi array)
- ❌ `array.push()`, `array.splice()` (mutano l'array originale)

### Componente 3: Timer (useEffect + useRef)

Il componente `Timer` dimostra come gestire side effects e valori persistenti.

**Concetti chiave:**

- useEffect per avviare/fermare un intervallo
- useRef per memorizzare l'ID dell'intervallo senza causare re-render
- Cleanup function per prevenire memory leaks
- Dependency array `[isRunning]` per controllare quando l'effect si riesegue

**Pattern del Timer:**

```typescript
const intervalRef = useRef<NodeJS.Timeout | null>(null);

useEffect(() => {
  if (isRunning) {
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  }

  return () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };
}, [isRunning]);
```

**Perché useRef per l'intervallo?**
L'ID dell'intervallo non influenza la UI, quindi non deve causare re-render. useRef è perfetto per questo caso.

### Componente 4: FetchExample (useEffect per data fetching)

Il componente `FetchExample` mostra il pattern standard per data fetching in React.

**Concetti chiave:**

- useEffect con dependency array vuoto `[]` per fetch al mount
- Gestione di tre stati: data, loading, error
- Pattern async/await con try/catch/finally
- Flag `isMounted` per prevenire aggiornamenti su componenti smontati

**Pattern Data Fetching:**

```typescript
useEffect(() => {
  let isMounted = true;

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(url);
      const data = await response.json();
      if (isMounted) {
        setData(data);
      }
    } catch (error) {
      if (isMounted) {
        setError(error.message);
      }
    } finally {
      if (isMounted) {
        setIsLoading(false);
      }
    }
  };

  fetchData();

  return () => {
    isMounted = false;
  };
}, []);
```

**Perché il flag isMounted?**
Se il componente viene smontato prima che il fetch sia completato, tentare di aggiornare lo stato causerebbe un warning. Il flag previene questo problema.

## 💡 Cosa Osservare

Quando esegui il progetto, osserva:

1. **Counter:**

   - Come il valore cambia immediatamente quando clicchi i pulsanti
   - Come il colore cambia in base al valore (rendering condizionale)
   - Prova a cliccare rapidamente: la forma callback garantisce aggiornamenti corretti

2. **TodoList:**

   - Come l'input è sincronizzato con lo state (controlled input)
   - Come i todos vengono aggiunti, completati e rimossi
   - Le statistiche si aggiornano automaticamente
   - L'immutabilità garantisce che React rilevi i cambiamenti

3. **Timer:**

   - Il timer si aggiorna ogni secondo quando è attivo
   - L'indicatore visivo mostra lo stato (in esecuzione/pausa)
   - Prova a cambiare tab: il timer continua (useEffect non viene pulito)
   - Quando fermi il timer, l'intervallo viene pulito (cleanup function)

4. **FetchExample:**
   - Lo stato di loading appare immediatamente
   - I dati vengono caricati dall'API JSONPlaceholder
   - Prova a ricaricare: vedi di nuovo lo stato di loading
   - Apri DevTools Network per vedere la chiamata API

## 🎓 Esercizi Opzionali

Per consolidare la tua comprensione, prova questi esercizi:

### Esercizio 1: Counter Avanzato

Modifica il Counter per:

- Aggiungere un input per incrementare/decrementare di un valore custom
- Aggiungere un limite massimo e minimo
- Mostrare la storia degli ultimi 5 valori

### Esercizio 2: TodoList con Filtri

Estendi il TodoList per:

- Aggiungere filtri: Tutti, Attivi, Completati
- Aggiungere la possibilità di modificare il testo di un todo
- Salvare i todos in localStorage per persistenza

### Esercizio 3: Countdown Timer

Crea un nuovo componente che:

- Permette di impostare un countdown (minuti e secondi)
- Mostra un alert quando il countdown raggiunge zero
- Ha pulsanti per pausa, reset e restart

### Esercizio 4: Search con Debouncing

Modifica FetchExample per:

- Aggiungere un input di ricerca
- Implementare debouncing (aspetta 500ms dopo l'ultimo carattere digitato)
- Filtrare gli utenti in base alla ricerca
- Mostrare "Nessun risultato" se non ci sono match

## 🔍 Debugging Tips

### useState non si aggiorna immediatamente

```typescript
// ❌ Questo non funziona come ti aspetti
setCount(count + 1);
console.log(count); // Mostra ancora il valore vecchio!

// ✅ Usa useEffect per vedere il valore aggiornato
useEffect(() => {
  console.log(count); // Mostra il valore aggiornato
}, [count]);
```

### useEffect si esegue troppe volte

```typescript
// ❌ Senza dependency array, si esegue ad ogni render
useEffect(() => {
  fetchData();
});

// ✅ Con array vuoto, si esegue solo al mount
useEffect(() => {
  fetchData();
}, []);

// ✅ Con dipendenze, si esegue quando cambiano
useEffect(() => {
  fetchData(userId);
}, [userId]);
```

### Memory Leak Warning

```typescript
// ❌ Senza cleanup, causa memory leak
useEffect(() => {
  const interval = setInterval(() => {
    console.log("tick");
  }, 1000);
}, []);

// ✅ Con cleanup function
useEffect(() => {
  const interval = setInterval(() => {
    console.log("tick");
  }, 1000);

  return () => clearInterval(interval);
}, []);
```

## 📚 Risorse Aggiuntive

### Documentazione Ufficiale

- [React Hooks Documentation](https://react.dev/reference/react)
- [useState](https://react.dev/reference/react/useState)
- [useEffect](https://react.dev/reference/react/useEffect)
- [useRef](https://react.dev/reference/react/useRef)

### Guide e Tutorial

- [A Complete Guide to useEffect](https://overreacted.io/a-complete-guide-to-useeffect/)
- [React Hooks Cheat Sheet](https://react-hooks-cheatsheet.com/)

### Best Practices

- [Rules of Hooks](https://react.dev/warnings/invalid-hook-call-warning)
- [React Hooks FAQ](https://react.dev/reference/react)

## 🚀 Prossimi Passi

Ora che hai compreso i React Hooks fondamentali, sei pronto per:

**Progetto 3: Routing e Navigation**

- Dynamic routes con parametri
- Layout condivisi e nested
- Link component e prefetching
- generateStaticParams per SSG

Gli hooks che hai imparato qui saranno la base per tutti i progetti futuri. Assicurati di aver compreso bene questi concetti prima di procedere!

## 🤔 Domande Frequenti

### Quando devo usare useState vs useRef?

- **useState**: Quando il valore influenza la UI e deve causare re-render
- **useRef**: Quando il valore non influenza la UI (timer IDs, riferimenti DOM, valori precedenti)

### Perché il mio useEffect si esegue due volte in sviluppo?

In React 18+ con Strict Mode, gli effects vengono eseguiti due volte in sviluppo per aiutarti a trovare bug. In produzione si eseguono una sola volta.

### Posso usare async direttamente in useEffect?

No, la funzione passata a useEffect non può essere async. Crea una funzione async interna:

```typescript
useEffect(() => {
  const fetchData = async () => {
    // ...
  };
  fetchData();
}, []);
```

### Come posso aggiornare un oggetto nello state?

Usa lo spread operator per mantenere l'immutabilità:

```typescript
setUser((prevUser) => ({
  ...prevUser,
  name: "Nuovo Nome",
}));
```

---

**Buon apprendimento! 🎉**

Se hai domande o trovi problemi, consulta la sezione Troubleshooting o la documentazione ufficiale di React.
