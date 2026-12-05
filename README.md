## Local production check

```bash
npm run build
npm run start
```

- runs Next.js in **production mode**
- matches real production behavior
- required to test ISR, caching, and rendering
- **no hot reload** (rebuild required after changes)

## Docker

### 1. Build the Docker Image

```bash
docker build \
  --build-arg COMMIT_SHA=$(git rev-parse --short=8 HEAD) \
  -t image-nextjs-sandbox .
```

- `--build-arg COMMIT_SHA=...` — build-time value; the `Dockerfile` turns it into
  `NEXT_PUBLIC_COMMIT_SHA`, which `next build` inlines into the browser JS
- `-t image-nextjs-sandbox` — sets the image name
- `.` — points to the current directory containing the `Dockerfile`

**Environment variables at build time**

- `NEXT_PUBLIC_*` values are frozen during `next build` — to change them, rebuild the image
- `.env` and `.env.production` are copied into the image and loaded by `server.js` on startup
- `.env*.local` are excluded by `.dockerignore`, so local secrets never get into the image

### 2. Run the Container

```bash
docker run --rm -d -p 3000:3000 --name container-nextjs-sandbox image-nextjs-sandbox
```

- `--rm` — automatically remove the container when it stops
- `-d` — run in detached mode
- `-p 3000:3000` — map container port to host port
- `--name container-nextjs-sandbox` — container name
- `image-nextjs-sandbox` — image name

**With runtime environment variables**

```bash
docker run --rm -d -p 3000:3000 \
  -e GREETING="Hello from docker run" \
  -e API_SECRET="secret-from-docker" \
  --name container-nextjs-sandbox image-nextjs-sandbox
```

- `-e NAME=value` — sets a server-only variable at runtime, overrides `.env` / `.env.production`
- no rebuild needed, but only **dynamic** routes read the new value
- `-e NEXT_PUBLIC_*` has **no effect** — those values were inlined at build time

### 3. Check the Application

Open in your browser:

```
http://localhost:3000
```

Check environment variables:

| URL                                  | Shows `GREETING` from                        |
| ------------------------------------ | -------------------------------------------- |
| http://localhost:3000/env/runtime    | `docker run -e` (read on every request)      |
| http://localhost:3000/env/api/config | `docker run -e` (read on every request)      |
| http://localhost:3000/env/server     | `.env.production` (static, frozen at build)  |
| http://localhost:3000/env/client     | `NEXT_PUBLIC_*` from the build + runtime API |

See [app/env/env.md](app/env/env.md) for details.

### 4. Stop the Container

```bash
docker stop container-nextjs-sandbox
```

### 5. Remove the Container

Not needed when started with `--rm` — the container is removed on stop.
If it was started without `--rm`:

```bash
docker rm container-nextjs-sandbox
```
