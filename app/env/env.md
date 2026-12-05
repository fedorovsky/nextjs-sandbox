| Where the code runs        | Plain `MY_VAR` | `NEXT_PUBLIC_MY_VAR` | When the value is read | Example           |
| -------------------------- | -------------- | -------------------- | ---------------------- | ----------------- |
| Server Component (static)  | ✅             | ✅                   | `next build` (frozen)  | `/env/server`     |
| Server Component (dynamic) | ✅             | ✅ (frozen at build) | every request          | `/env/runtime`    |
| Route handler              | ✅             | ✅ (frozen at build) | every request          | `/env/api/config` |
| Client Component (browser) | ❌ `undefined` | ✅                   | `next build` (inlined) | `/env/client`     |

[Next.js docs: Environment Variables](https://nextjs.org/docs/app/guides/environment-variables)

## Files

| File                     | Committed | Loaded when                    |
| ------------------------ | --------- | ------------------------------ |
| `.env`                   | ✅        | always (defaults)              |
| `.env.development`       | ✅        | `next dev`                     |
| `.env.production`        | ✅        | `next build`, `next start`     |
| `.env.local`             | ❌        | always, except `NODE_ENV=test` |
| `.env.development.local` | ❌        | `next dev`                     |
| `.env.production.local`  | ❌        | `next build`, `next start`     |

`.env.local.example` shows what to put into your own `.env.local`.

---

## Load order

First match wins:

1. real `process.env` (shell, `docker run -e`, CI)
2. `.env.$(NODE_ENV).local`
3. `.env.local` (skipped when `NODE_ENV=test`)
4. `.env.$(NODE_ENV)`
5. `.env`

```bash
GREETING="from shell" npm run dev   # shell wins over every .env file
```

---

## Server-only variables (no prefix)

Available only in Node.js: Server Components, route handlers, server actions.
Never sent to the browser JS.

Keep reads in a file with `import 'server-only'` (`lib/server-env.ts`):
the build fails if a Client Component imports it.

---

## `NEXT_PUBLIC_` variables

At `next build` Next.js **replaces the text** `process.env.NEXT_PUBLIC_X` with its value.
After the build, changing the variable does nothing until the next build.

The bundler can follow simple aliases (`const env = process.env; env.NEXT_PUBLIC_X` is still inlined),
but a key known only at runtime (`process.env[userInput]`) can't be inlined → `undefined` in the browser.

Never put secrets into `NEXT_PUBLIC_` — they become public JS.

---

## Static vs dynamic: the main gotcha

A server variable read on a **static** page is read once at build and baked into the HTML.

To read it at **runtime**, make the route dynamic:
`await connection()`, `cookies()`, `headers()` or `export const dynamic = 'force-dynamic'`.

---

## Docker (this project)

- `NEXT_PUBLIC_*` must exist at **build** → `ARG` + `ENV` in Dockerfile (see `NEXT_PUBLIC_COMMIT_SHA`).
- Server variables can be passed at **run** → `docker run -e GREETING=...`,
  but only dynamic routes (`/env/runtime`, `/env/api/config`) will see the new value.
- `output: 'standalone'` copies `.env` and `.env.production` into `.next/standalone`,
  `server.js` loads them on startup; `-e` values override them.
- `.env*.local` are excluded by `.dockerignore` → local secrets never get into the image.

```bash
docker build --build-arg COMMIT_SHA=abc123 -t nextjs-sandbox .
docker run -p 3000:3000 -e GREETING="Hello from docker run" nextjs-sandbox
```

---

## Runtime config for the browser

Need a per-environment value in the client without a rebuild?
Expose it from the server (`/env/api/config`) and fetch it.
Return an explicit whitelist, never the whole `process.env`.

---

## Types

`env.d.ts` in the project root describes `process.env` for TypeScript (autocomplete).
It does not load or validate values — `getServerEnv()` throws if a required one is missing.
