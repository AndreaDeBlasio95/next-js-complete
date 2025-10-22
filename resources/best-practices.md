# 📋 Best Practices - Next.js Development

Questa guida raccoglie le best practices più importanti per sviluppare applicazioni Next.js professionali.

## 🗂️ Code Organization

### File Structure

```
src/
├── app/                    # App Router pages
│   ├── (auth)/            # Route group per auth
│   ├── (marketing)/       # Route group per marketing
│   └── api/               # API routes
├── components/            # Componenti riutilizzabili
│   ├── ui/               # Componenti UI base
│   └── features/         # Componenti feature-specific
├── lib/                  # Utilities e helpers
├── hooks/                # Custom hooks
├── types/                # TypeScript types
├── styles/               # Global styles
└── config/               # Configuration files
```

### Naming Conventions

**Componenti:**

- `PascalCase.tsx` per componenti React
- `camelCase.ts` per utilities
- `kebab-case/` per cartelle

**Variabili:**

- `camelCase` per variabili e funzioni
- `PascalCase` per componenti e types
- `UPPER_SNAKE_CASE` per costanti

## ⚡ Performance

### Server Components First

```tsx
// ✅ GOOD - Server Component di default
export default async function Page() {
  const data = await fetchData();
  return <div>{data}</div>;
}

// ❌ BAD - Client Component non necessario
("use client");
export default function Page() {
  const [data, setData] = useState(null);
  // ...
}
```

### Image Optimization

```tsx
// ✅ GOOD
import Image from "next/image";

<Image
  src="/hero.jpg"
  alt="Hero image"
  width={1200}
  height={600}
  priority // Per above-the-fold images
  placeholder="blur"
/>;

// ❌ BAD
<img src="/hero.jpg" alt="Hero" />;
```

### Font Optimization

```tsx
// ✅ GOOD
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  return (
    <html className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
```

## 🔒 Security

### Environment Variables

```bash
# ✅ GOOD - Prefisso NEXT_PUBLIC_ solo per variabili pubbliche
NEXT_PUBLIC_API_URL=https://api.example.com
DATABASE_URL=postgresql://...  # Privata, solo server-side

# ❌ BAD
NEXT_PUBLIC_DATABASE_URL=postgresql://...  # Mai esporre secrets!
```

### Input Validation

```tsx
// ✅ GOOD
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
  age: z.number().min(18),
});

const result = schema.safeParse(input);
```

## 🎨 Styling

### CSS Modules

```tsx
// ✅ GOOD - Scoped styles
import styles from "./Button.module.css";

export default function Button() {
  return <button className={styles.primary}>Click</button>;
}
```

### Tailwind

```tsx
// ✅ GOOD - Utility classes
<button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded">
  Click
</button>

// ✅ GOOD - Extract to component per riutilizzo
<Button variant="primary">Click</Button>
```

## 📊 Data Fetching

### Caching Strategy

```tsx
// ✅ GOOD - Cache con revalidation
fetch("https://api.example.com/data", {
  next: { revalidate: 3600 }, // 1 ora
});

// ✅ GOOD - No cache per dati dinamici
fetch("https://api.example.com/user", {
  cache: "no-store",
});
```

### Error Handling

```tsx
// ✅ GOOD
async function getData() {
  try {
    const res = await fetch("...");
    if (!res.ok) throw new Error("Failed to fetch");
    return res.json();
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}
```

## 🧪 Testing

### Component Tests

```tsx
// ✅ GOOD
import { render, screen } from "@testing-library/react";
import Button from "./Button";

test("renders button with text", () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText("Click me")).toBeInTheDocument();
});
```

## 📱 Accessibility

### Semantic HTML

```tsx
// ✅ GOOD
<nav>
  <ul>
    <li><a href="/">Home</a></li>
  </ul>
</nav>

// ❌ BAD
<div onClick={goHome}>Home</div>
```

### ARIA Labels

```tsx
// ✅ GOOD
<button aria-label="Close modal" onClick={onClose}>
  <X />
</button>
```

## 🚀 Deployment

### Build Check

```bash
# Sempre testare il build prima del deploy
npm run build
npm run start
```

### Environment Variables

```bash
# Vercel
vercel env add VARIABLE_NAME

# .env.local per sviluppo
# .env.production per produzione
```

## 📝 TypeScript

### Type Safety

```tsx
// ✅ GOOD
interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  onClick,
  variant = "primary",
}: ButtonProps) {
  // ...
}
```

## 🔄 Git Workflow

### Commit Messages

```bash
# ✅ GOOD
feat: add user authentication
fix: resolve image loading issue
docs: update README with setup instructions

# ❌ BAD
update
fix bug
changes
```

---

Segui queste best practices per scrivere codice pulito, performante e manutenibile!
