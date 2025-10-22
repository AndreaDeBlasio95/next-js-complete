# 🚀 Setup e Prerequisiti

Benvenuto nella guida **Next.js Zero to Hero**! Prima di iniziare il tuo percorso di apprendimento, assicurati di avere tutti i prerequisiti necessari.

## 📋 Checklist Prerequisiti

### Conoscenze Richieste

- [ ] **HTML/CSS Base** - Comprensione di tag HTML, selettori CSS, box model
- [ ] **JavaScript ES6+** - Arrow functions, destructuring, spread operator, async/await
- [ ] **Concetti di programmazione** - Variabili, funzioni, cicli, condizioni
- [ ] **Familiarità con il terminale** - Esecuzione di comandi base

### Conoscenze Consigliate (ma non obbligatorie)

- [ ] **React Base** - Componenti, props, state (verrà comunque spiegato)
- [ ] **TypeScript** - Tipi base (verrà insegnato durante la guida)
- [ ] **Git** - Per versionare il tuo codice

## 🛠️ Software da Installare

### 1. Node.js (v18 o superiore)

**Verifica installazione:**

```bash
node --version
npm --version
```

**Download:** [nodejs.org](https://nodejs.org/)

Consigliato: Installa la versione LTS (Long Term Support)

### 2. Editor di Codice

**Consigliato: Visual Studio Code**

- Download: [code.visualstudio.com](https://code.visualstudio.com/)

**Estensioni VS Code consigliate:**

- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Prettier - Code formatter
- ESLint
- TypeScript and JavaScript Language Features

### 3. Git (opzionale ma consigliato)

**Verifica installazione:**

```bash
git --version
```

**Download:** [git-scm.com](https://git-scm.com/)

### 4. Browser Moderno

- Chrome, Firefox, Edge o Safari (versione recente)
- Consigliato: Chrome con React Developer Tools

## 🎯 Setup Iniziale

### 1. Verifica che tutto funzioni

Crea un progetto Next.js di test:

```bash
npx create-next-app@latest test-nextjs
cd test-nextjs
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000) nel browser. Se vedi la pagina di benvenuto Next.js, sei pronto!

Puoi eliminare la cartella `test-nextjs` dopo il test.

### 2. Configura il tuo ambiente

**VS Code Settings (opzionale):**

Crea `.vscode/settings.json` nei tuoi progetti:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

## 📚 Come Usare Questa Guida

### Struttura dei Moduli

La guida è organizzata in 5 moduli progressivi:

1. **Fondamenti** - Basi di Next.js e React
2. **Data & State** - Gestione dati e stato
3. **Styling & UI** - Interfacce moderne e responsive
4. **Advanced** - Funzionalità avanzate
5. **Real-World** - Progetti completi

### Come Procedere

1. **Segui l'ordine** - Ogni progetto costruisce sui precedenti
2. **Leggi il README** - Ogni progetto ha spiegazioni teoriche
3. **Esegui il codice** - Vedi i risultati nel browser
4. **Sperimenta** - Modifica il codice e osserva i cambiamenti
5. **Fai gli esercizi** - Consolida le conoscenze

### Tempo Stimato

- **Fondamenti**: 1-2 settimane
- **Data & State**: 1-2 settimane
- **Styling & UI**: 1 settimana
- **Advanced**: 2-3 settimane
- **Real-World**: 3-4 settimane

**Totale**: 8-12 settimane (dedicando 5-10 ore a settimana)

## 🆘 Risorse di Supporto

### Documentazione Ufficiale

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev/)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

### Community

- [Next.js Discord](https://nextjs.org/discord)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/next.js)
- [Reddit r/nextjs](https://www.reddit.com/r/nextjs/)

### Video Tutorial (complementari)

- [Next.js Official YouTube](https://www.youtube.com/@nextjs)
- [Vercel YouTube](https://www.youtube.com/@VercelHQ)

## ✅ Sei Pronto?

Se hai completato tutti i prerequisiti, sei pronto per iniziare!

**Prossimo passo:** Vai al [Modulo 1 - Fondamenti](../01-fondamenti/README.md)

---

💡 **Suggerimento**: Tieni aperta la documentazione ufficiale di Next.js mentre lavori sui progetti. È una risorsa preziosa!
