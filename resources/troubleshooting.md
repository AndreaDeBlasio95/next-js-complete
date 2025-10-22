# 🔧 Troubleshooting - Problemi Comuni e Soluzioni

Questa guida ti aiuta a risolvere i problemi più comuni durante lo sviluppo con Next.js.

## 🚨 Errori Comuni

### 1. "Module not found" o "Cannot find module"

**Problema:** Import non trovato

**Soluzioni:**

```bash
# 1. Verifica che il pacchetto sia installato
npm install nome-pacchetto

# 2. Riavvia il dev server
# Ctrl+C per fermare, poi:
npm run dev

# 3. Pulisci cache e reinstalla
rm -rf node_modules package-lock.json
npm install
```

### 2. "You're importing a component that needs useState/useEffect..."

**Problema:** Stai usando hooks in un Server Component

**Soluzione:**

```tsx
// Aggiungi 'use client' all'inizio del file
"use client";

import { useState } from "react";

export default function MyComponent() {
  const [state, setState] = useState(0);
  // ...
}
```

### 3. "Error: Hydration failed"

**Problema:** Mismatch tra server e client rendering

**Cause comuni:**

- HTML non valido (es. `<p>` dentro `<p>`)
- Contenuto diverso tra server e client
- Date/time senza timezone

**Soluzione:**

```tsx
// ✅ GOOD - Usa useEffect per contenuto client-only
"use client";
import { useEffect, useState } from "react";

export default function ClientTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(new Date().toLocaleTimeString());
  }, []);

  return <div>{time || "Loading..."}</div>;
}
```

### 4. "Port 3000 is already in use"

**Problema:** Porta già occupata

**Soluzioni:**

```bash
# Opzione 1: Usa porta diversa
npm run dev -- -p 3001

# Opzione 2: Trova e termina processo
# Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### 5. "Failed to compile" con errori TypeScript

**Problema:** Errori di tipo

**Soluzioni:**

```tsx
// Verifica i types delle props
interface Props {
  name: string;  // Assicurati che corrisponda
}

// Usa type assertion se necessario (con cautela)
const data = response as MyType;

// Controlla tsconfig.json
{
  "compilerOptions": {
    "strict": true,  // Può essere troppo restrittivo all'inizio
  }
}
```

### 6. "Error: ENOSPC: System limit for number of file watchers reached"

**Problema:** Troppi file da monitorare (Linux)

**Soluzione:**

```bash
# Aumenta il limite
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

### 7. Immagini non si caricano

**Problema:** next/image configuration

**Soluzione:**

```ts
// next.config.ts
const nextConfig = {
  images: {
    domains: ["example.com"], // Aggiungi domini esterni
    // oppure
    remotePatterns: [
      {
        protocol: "https",
        hostname: "example.com",
      },
    ],
  },
};
```

### 8. "Cannot read properties of undefined"

**Problema:** Accesso a proprietà di oggetto undefined

**Soluzione:**

```tsx
// ✅ GOOD - Optional chaining
const name = user?.profile?.name;

// ✅ GOOD - Nullish coalescing
const name = user?.name ?? "Guest";

// ✅ GOOD - Type guard
if (user && user.name) {
  console.log(user.name);
}
```

## 🐛 Debug Tips

### 1. Console Logging

```tsx
// Server Component - log nel terminale
export default async function Page() {
  const data = await fetchData();
  console.log("Server:", data); // Appare nel terminale
  return <div>{data}</div>;
}

// Client Component - log nel browser
("use client");
export default function Page() {
  console.log("Client:", data); // Appare nella console browser
  return <div>{data}</div>;
}
```

### 2. React DevTools

1. Installa React Developer Tools (estensione browser)
2. Apri DevTools (F12)
3. Tab "Components" per vedere component tree
4. Tab "Profiler" per performance

### 3. Network Tab

1. Apri DevTools (F12)
2. Tab "Network"
3. Verifica richieste API
4. Controlla status codes e response

### 4. Next.js Debug Mode

```bash
# Abilita debug logging
NODE_OPTIONS='--inspect' npm run dev

# Poi apri chrome://inspect in Chrome
```

## 🔄 Cache Issues

### Clear Next.js Cache

```bash
# Elimina .next folder
rm -rf .next

# Riavvia dev server
npm run dev
```

### Clear npm Cache

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Clear Browser Cache

1. Apri DevTools (F12)
2. Click destro su refresh button
3. Seleziona "Empty Cache and Hard Reload"

## 📦 Dependency Issues

### Version Conflicts

```bash
# Verifica versioni installate
npm list nome-pacchetto

# Installa versione specifica
npm install nome-pacchetto@1.2.3

# Aggiorna a latest
npm install nome-pacchetto@latest
```

### Peer Dependency Warnings

```bash
# Installa peer dependencies
npm install --legacy-peer-deps

# Oppure usa --force (con cautela)
npm install --force
```

## 🚀 Build Issues

### Build Fails in Production

```bash
# Testa build localmente
npm run build
npm run start

# Verifica environment variables
# Assicurati che siano settate in produzione
```

### Out of Memory

```bash
# Aumenta memoria Node.js
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

## 🔐 Environment Variables

### Variables Not Loading

```bash
# Verifica nome file
.env.local  # ✅ Corretto
.env        # ⚠️ Committato in Git

# Riavvia server dopo modifiche
# Ctrl+C poi npm run dev

# Verifica prefisso per variabili pubbliche
NEXT_PUBLIC_API_URL=...  # ✅ Accessibile client-side
API_SECRET=...           # ✅ Solo server-side
```

## 📱 Mobile/Responsive Issues

### Layout Breaks on Mobile

```tsx
// Usa Tailwind responsive classes
<div className="w-full md:w-1/2 lg:w-1/3">{/* Content */}</div>

// Testa con Chrome DevTools device mode
// F12 > Toggle device toolbar (Ctrl+Shift+M)
```

## 🆘 Quando Chiedere Aiuto

Se hai provato tutto e il problema persiste:

1. **Stack Overflow**: Cerca errori specifici
2. **Next.js GitHub Issues**: Verifica se è un bug noto
3. **Next.js Discord**: Community attiva
4. **Reddit r/nextjs**: Discussioni e aiuto

### Come Chiedere Aiuto

Includi sempre:

- Versione Next.js (`npm list next`)
- Versione Node.js (`node --version`)
- Codice minimo che riproduce il problema
- Messaggio di errore completo
- Cosa hai già provato

---

**Ricorda:** La maggior parte dei problemi ha già una soluzione online. Cerca prima di chiedere! 🔍
