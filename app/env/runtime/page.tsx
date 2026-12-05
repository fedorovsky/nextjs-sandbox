import { connection } from 'next/server';
import { getServerEnv } from '../lib/server-env';

/**
 * Server Component, DYNAMIC (rendered on every request).
 *
 * `await connection()` tells Next.js to wait for a real request,
 * so the page is NOT prerendered at build time.
 * Everything below runs per request -> process.env is read at RUNTIME.
 *
 * This is how one Docker image can be promoted through
 * dev / stage / prod with different values:
 *   docker run -e GREETING="Hello from docker run" ...
 */
export default async function RuntimeEnv() {
  await connection();

  const env = getServerEnv();
  const renderedAt = new Date().toString();

  return (
    <>
      <h2>Server Component (dynamic)</h2>
      <h3>Rendered at: {renderedAt}</h3>
      <ul>
        <li>NODE_ENV: {env.nodeEnv}</li>
        <li>GREETING: {env.greeting}</li>
      </ul>
    </>
  );
}

/**
 * Same effect as `export const dynamic = 'force-dynamic'`,
 * or as using cookies() / headers() — any request-time API
 * makes the route dynamic and env is read on each request.
 */
