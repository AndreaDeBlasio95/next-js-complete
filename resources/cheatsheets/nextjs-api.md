# 🚀 Next.js API Cheatsheet

Quick reference per le API più comuni di Next.js.

## File Conventions

```
app/
├── page.tsx              # Page component
├── layout.tsx            # Layout component
├── loading.tsx           # Loading UI
├── error.tsx             # Error boundary
├── not-found.tsx         # 404 page
├── route.ts              # API route
└── template.tsx          # Template (re-renders)
```

## Metadata

```tsx
// Static metadata
export const metadata = {
  title: "My Page",
  description: "Page description",
};

// Dynamic metadata
export async function generateMetadata({ params }) {
  return {
    title: `Post ${params.id}`,
  };
}
```

## Data Fetching

```tsx
// Server Component - fetch with cache
async function getData() {
  const res = await fetch("https://api.example.com/data", {
    next: { revalidate: 3600 }, // Revalidate every hour
  });
  return res.json();
}

// No cache
fetch("...", { cache: "no-store" });

// Force cache
fetch("...", { cache: "force-cache" });
```

## Dynamic Routes

```tsx
// app/posts/[id]/page.tsx
export default function Post({ params }: { params: { id: string } }) {
  return <div>Post {params.id}</div>;
}

// Generate static params
export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }];
}
```

## API Routes

```tsx
// app/api/hello/route.ts
export async function GET(request: Request) {
  return Response.json({ message: "Hello" });
}

export async function POST(request: Request) {
  const body = await request.json();
  return Response.json({ data: body });
}
```

## Middleware

```tsx
// middleware.ts
import { NextResponse } from "next/server";

export function middleware(request: Request) {
  return NextResponse.redirect(new URL("/home", request.url));
}

export const config = {
  matcher: "/about/:path*",
};
```

## Image Optimization

```tsx
import Image from "next/image";

<Image
  src="/photo.jpg"
  alt="Photo"
  width={500}
  height={300}
  priority // For above-the-fold
  placeholder="blur"
/>;
```

## Font Optimization

```tsx
import { Inter, Roboto } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const roboto = Roboto({ weight: "400", subsets: ["latin"] });

<div className={inter.className}>Text</div>;
```

## Link Component

```tsx
import Link from 'next/link';

<Link href="/about">About</Link>
<Link href="/posts/1" prefetch={false}>Post</Link>
```

## useRouter

```tsx
"use client";
import { useRouter } from "next/navigation";

const router = useRouter();
router.push("/dashboard");
router.refresh();
router.back();
```

## usePathname

```tsx
"use client";
import { usePathname } from "next/navigation";

const pathname = usePathname(); // '/dashboard/settings'
```

## useSearchParams

```tsx
"use client";
import { useSearchParams } from "next/navigation";

const searchParams = useSearchParams();
const search = searchParams.get("search");
```

## Redirects

```tsx
// Server Component
import { redirect } from "next/navigation";

if (!user) {
  redirect("/login");
}
```

## notFound

```tsx
import { notFound } from "next/navigation";

if (!post) {
  notFound(); // Shows not-found.tsx
}
```

## Cookies

```tsx
import { cookies } from "next/headers";

// Server Component
const cookieStore = cookies();
const token = cookieStore.get("token");
```

## Headers

```tsx
import { headers } from "next/headers";

// Server Component
const headersList = headers();
const userAgent = headersList.get("user-agent");
```
