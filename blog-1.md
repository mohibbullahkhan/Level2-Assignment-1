# Why `any` is a Type Safety Hole — and Why You Should Use `unknown` Instead

When I first started learning TypeScript, I used `any` everywhere just to silence the compiler. It worked — but it defeated the entire purpose of using TypeScript.

## The Problem with `any`

`any` tells TypeScript: _"Don't check this."_ The compiler stops verifying how the value is used.

```ts
let data: any = "Hello";
data.toFixed(2); // No error — but crashes at runtime
```

Errors don't show up during development — they show up when your app is already running.

## `unknown` — Safer Alternative

`unknown` accepts any value, but won't let you use it until you prove its type.

```ts
let data: unknown = "Hello";

if (typeof data === "string") {
  data.toUpperCase(); //  Safe
}
```

That process of proving the type is called **type narrowing**.

## Type Narrowing in Practice

```ts
function process(input: unknown) {
  if (typeof input === "string") return input.length;
  if (typeof input === "number") return input * 2;
  return null;
}
```

TypeScript tracks your checks and adjusts the type inside each block automatically.

## Conclusion

`any` removes safety. `unknown` keeps TypeScript honest by forcing you to validate before use. Always prefer `unknown` when the type is unpredictable.
