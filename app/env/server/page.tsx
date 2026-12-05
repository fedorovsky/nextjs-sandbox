import { getServerEnv, mask } from '../lib/server-env';

/**
 * Server Component, STATIC (prerendered at `next build`).
 *
 * Server-only variables (no NEXT_PUBLIC_) are available here,
 * but because the page is static, they are read ONCE during the build.
 * The values end up baked into the HTML.
 *
 * `docker run -e GREETING=...` will NOT change this page —
 * open /env/runtime to see the difference.
 */
export default function ServerEnv() {
  const env = getServerEnv();

  /** Changes only on rebuild — proves the page is static. */
  const builtAt = new Date().toString();

  return (
    <>
      <h2>Server Component (static)</h2>
      <h3>Generated at: {builtAt}</h3>
      <ul>
        <li>NODE_ENV: {env.nodeEnv}</li>
        <li>APP_NAME: {env.appName}</li>
        <li>GREETING: {env.greeting}</li>
        <li>API_URL (expanded from $API_HOST): {env.apiUrl}</li>
        <li>API_SECRET (masked): {mask(env.apiSecret)}</li>
      </ul>
    </>
  );
}

/**
 * Result:
 * - `next dev`   -> GREETING comes from .env.development
 * - `next build` -> GREETING comes from .env.production and is frozen in HTML
 * - secrets never reach the browser JS, only what you render into HTML
 */
