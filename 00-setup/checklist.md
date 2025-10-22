# ✅ Checklist Completa - Setup Ambiente

Usa questa checklist per verificare di avere tutto pronto prima di iniziare.

## 🎓 Conoscenze

### Obbligatorie

- [ ] Conosco HTML base (tag, attributi, struttura documento)
- [ ] Conosco CSS base (selettori, proprietà comuni, box model)
- [ ] Conosco JavaScript ES6+ (let/const, arrow functions, template literals)
- [ ] So usare async/await e Promises
- [ ] Conosco destructuring e spread operator
- [ ] So usare il terminale/command line

### Consigliate

- [ ] Ho esperienza con React (anche minima)
- [ ] Conosco TypeScript base
- [ ] So usare Git per version control
- [ ] Ho familiarità con npm/yarn

## 💻 Software Installato

### Essenziali

- [ ] Node.js v18+ installato
  ```bash
  node --version  # Dovrebbe mostrare v18.x.x o superiore
  ```
- [ ] npm installato
  ```bash
  npm --version   # Dovrebbe mostrare 9.x.x o superiore
  ```
- [ ] Editor di codice installato (VS Code consigliato)

### Opzionali ma Consigliati

- [ ] Git installato
  ```bash
  git --version
  ```
- [ ] Browser moderno con DevTools (Chrome consigliato)
- [ ] React Developer Tools (estensione browser)

## 🔧 VS Code Extensions

Se usi VS Code, installa queste estensioni:

- [ ] ES7+ React/Redux/React-Native snippets
- [ ] Tailwind CSS IntelliSense
- [ ] Prettier - Code formatter
- [ ] ESLint
- [ ] Auto Rename Tag
- [ ] Path Intellisense
- [ ] GitLens (se usi Git)

## 🧪 Test Ambiente

### Test 1: Crea un progetto Next.js

```bash
npx create-next-app@latest my-test-app
```

- [ ] Il comando si è completato senza errori
- [ ] La cartella `my-test-app` è stata creata

### Test 2: Avvia il server di sviluppo

```bash
cd my-test-app
npm run dev
```

- [ ] Il server si avvia senza errori
- [ ] Vedo il messaggio "Ready in X ms"
- [ ] Posso aprire http://localhost:3000
- [ ] Vedo la pagina di benvenuto Next.js

### Test 3: Hot Reload

Con il server ancora in esecuzione:

1. Apri `src/app/page.tsx`
2. Modifica un testo
3. Salva il file

- [ ] La pagina si aggiorna automaticamente nel browser
- [ ] Vedo le modifiche senza ricaricare manualmente

### Test 4: Build di Produzione

```bash
npm run build
```

- [ ] Il build si completa senza errori
- [ ] Vedo il messaggio di successo con le statistiche

**Puoi eliminare la cartella `my-test-app` dopo questi test.**

## 📁 Organizzazione Workspace

Crea una cartella per la guida:

```bash
mkdir nextjs-zero-to-hero
cd nextjs-zero-to-hero
```

- [ ] Ho creato una cartella dedicata per i progetti della guida
- [ ] Ho clonato/scaricato i progetti della guida in questa cartella

## 🎯 Configurazione Opzionale

### Prettier Configuration

Crea `.prettierrc` nella root dei tuoi progetti:

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": false,
  "printWidth": 80,
  "tabWidth": 2
}
```

- [ ] Ho configurato Prettier (opzionale)

### ESLint Configuration

Next.js include già ESLint, ma puoi personalizzarlo:

- [ ] Ho verificato che ESLint funzioni (opzionale)

### Git Configuration

Se usi Git:

```bash
git config --global user.name "Tuo Nome"
git config --global user.email "tua@email.com"
```

- [ ] Ho configurato Git (opzionale)

## 📚 Risorse Preparate

- [ ] Ho aggiunto ai preferiti la [documentazione Next.js](https://nextjs.org/docs)
- [ ] Ho aggiunto ai preferiti la [documentazione React](https://react.dev/)
- [ ] Ho aggiunto ai preferiti la [documentazione TypeScript](https://www.typescriptlang.org/docs/)
- [ ] Ho un account GitHub (opzionale, per salvare i progetti)

## 🚀 Pronto per Iniziare!

Se hai completato tutti i punti essenziali (✅), sei pronto per iniziare il tuo percorso!

**Prossimo passo:** [Modulo 1 - Fondamenti](../01-fondamenti/README.md)

---

## 🆘 Problemi Comuni

### Node.js non trovato

**Soluzione**: Riavvia il terminale dopo l'installazione, o aggiungi Node.js al PATH

### npx non funziona

**Soluzione**: Aggiorna npm con `npm install -g npm@latest`

### Porta 3000 già in uso

**Soluzione**: Usa una porta diversa con `npm run dev -- -p 3001`

### Errori durante npm install

**Soluzione**:

1. Elimina `node_modules` e `package-lock.json`
2. Esegui `npm cache clean --force`
3. Esegui di nuovo `npm install`

### Hot reload non funziona

**Soluzione**: Verifica che il file watcher funzioni, potrebbe essere un limite del sistema operativo
