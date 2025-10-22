# 📘 TypeScript Cheatsheet

Quick reference per TypeScript in React/Next.js.

## Basic Types

```tsx
let name: string = "John";
let age: number = 30;
let isActive: boolean = true;
let items: string[] = ["a", "b"];
let tuple: [string, number] = ["hello", 10];
let anything: any = "whatever";
let nothing: void = undefined;
let nullable: string | null = null;
```

## Interfaces

```tsx
interface User {
  id: string;
  name: string;
  email: string;
  age?: number; // Optional
  readonly createdAt: Date; // Readonly
}

// Extending
interface Admin extends User {
  role: "admin";
}
```

## Type Aliases

```tsx
type ID = string | number;
type Status = "pending" | "active" | "inactive";
type Callback = (data: string) => void;

type User = {
  id: ID;
  status: Status;
};
```

## Component Props

```tsx
interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary";
  disabled?: boolean;
}

export default function Button({
  children,
  onClick,
  variant = "primary",
  disabled = false,
}: ButtonProps) {
  return <button onClick={onClick}>{children}</button>;
}
```

## useState

```tsx
const [count, setCount] = useState<number>(0);
const [user, setUser] = useState<User | null>(null);
const [items, setItems] = useState<string[]>([]);
```

## useRef

```tsx
const inputRef = useRef<HTMLInputElement>(null);
const divRef = useRef<HTMLDivElement>(null);
const valueRef = useRef<number>(0);
```

## Event Handlers

```tsx
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  console.log(e.currentTarget);
};

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value);
};

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
};
```

## Async Functions

```tsx
async function fetchUser(id: string): Promise<User> {
  const res = await fetch(`/api/users/${id}`);
  return res.json();
}

// With error handling
async function fetchData(): Promise<Data | null> {
  try {
    const res = await fetch("/api/data");
    return res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}
```

## Generics

```tsx
function identity<T>(arg: T): T {
  return arg;
}

interface ApiResponse<T> {
  data: T;
  error?: string;
}

const response: ApiResponse<User> = {
  data: { id: "1", name: "John" },
};
```

## Utility Types

```tsx
// Partial - all properties optional
type PartialUser = Partial<User>;

// Required - all properties required
type RequiredUser = Required<User>;

// Pick - select properties
type UserPreview = Pick<User, "id" | "name">;

// Omit - exclude properties
type UserWithoutEmail = Omit<User, "email">;

// Record - object with specific keys
type Roles = Record<string, boolean>;
```

## Type Guards

```tsx
function isUser(obj: any): obj is User {
  return "id" in obj && "name" in obj;
}

if (isUser(data)) {
  console.log(data.name); // TypeScript knows it's User
}
```

## Union Types

```tsx
type Result = Success | Error;

type Success = {
  type: "success";
  data: string;
};

type Error = {
  type: "error";
  message: string;
};

function handle(result: Result) {
  if (result.type === "success") {
    console.log(result.data);
  } else {
    console.log(result.message);
  }
}
```

## Next.js Specific

```tsx
// Page props
interface PageProps {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export default function Page({ params, searchParams }: PageProps) {
  return <div>Post {params.id}</div>;
}

// API Route
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  return Response.json({ id: params.id });
}
```
