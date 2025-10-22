# ⚛️ React Hooks Cheatsheet

Quick reference per i React hooks più comuni.

## useState

```tsx
const [state, setState] = useState<Type>(initialValue);

// Esempi
const [count, setCount] = useState(0);
const [user, setUser] = useState<User | null>(null);
const [items, setItems] = useState<string[]>([]);

// Update con funzione
setCount((prev) => prev + 1);
setItems((prev) => [...prev, newItem]);
```

## useEffect

```tsx
useEffect(() => {
  // Side effect

  return () => {
    // Cleanup
  };
}, [dependencies]);

// Esempi
// Run once on mount
useEffect(() => {
  fetchData();
}, []);

// Run when dependency changes
useEffect(() => {
  console.log(count);
}, [count]);

// Cleanup
useEffect(() => {
  const timer = setInterval(() => {}, 1000);
  return () => clearInterval(timer);
}, []);
```

## useRef

```tsx
const ref = useRef<Type>(initialValue);

// Esempi
const inputRef = useRef<HTMLInputElement>(null);
const countRef = useRef(0);

// Access DOM
inputRef.current?.focus();

// Persist value without re-render
countRef.current += 1;
```

## useContext

```tsx
const value = useContext(MyContext);

// Esempio completo
const ThemeContext = createContext<Theme>("light");

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Child />
    </ThemeContext.Provider>
  );
}

function Child() {
  const theme = useContext(ThemeContext);
  return <div>{theme}</div>;
}
```

## useReducer

```tsx
const [state, dispatch] = useReducer(reducer, initialState);

// Esempio
type State = { count: number };
type Action = { type: "increment" } | { type: "decrement" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });
dispatch({ type: "increment" });
```

## useMemo

```tsx
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);

// Esempio
const sortedItems = useMemo(() => {
  return items.sort((a, b) => a.localeCompare(b));
}, [items]);
```

## useCallback

```tsx
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);

// Esempio
const handleClick = useCallback(() => {
  console.log(count);
}, [count]);
```

## Custom Hooks

```tsx
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}

// Usage
const [name, setName] = useLocalStorage("name", "Guest");
```

## Rules of Hooks

1. ✅ Call hooks at the top level
2. ✅ Call hooks from React functions
3. ❌ Don't call hooks in loops
4. ❌ Don't call hooks in conditions
5. ❌ Don't call hooks in nested functions
