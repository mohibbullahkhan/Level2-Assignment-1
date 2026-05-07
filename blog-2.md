# How Generics Keep Your TypeScript Code Reusable and Strictly Typed

When I started writing utility functions in TypeScript, I kept copy-pasting the same logic for different types. Generics solved that problem completely.

## The Problem Without Generics

Without generics, you either duplicate code or use `any` — both are bad.

```ts
function identityString(value: string): string {
  return value;
}
function identityNumber(value: number): number {
  return value;
}
```

## The Generic Solution

```ts
function identity<T>(value: T): T {
  return value;
}

identity<string>("hello");
identity<number>(42);
```

One function, any type, full type safety.

## Real Use Case — API Responses

```ts
type ApiResponse<T> = {
  data: T;
  status: number;
};

function parseResponse<T>(response: ApiResponse<T>): T {
  return response.data;
}

const user = parseResponse({ data: { id: 1, name: "Alice" }, status: 200 });
// TypeScript knows user has id and name
```

## Generic Constraints

```ts
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const book = { title: "1984", author: "Orwell" };
getProperty(book, "author"); // valid key only
```

Only valid keys are accepted — no guessing.

## Conclusion

Generics let you write once and use everywhere without losing type safety. Once you get comfortable with them, you'll wonder how you ever wrote TypeScript without them.
