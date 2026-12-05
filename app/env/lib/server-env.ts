import 'server-only';

/**
 * Server-only access to environment variables.
 *
 * `import 'server-only'` makes the build FAIL if a Client Component
 * imports this file — so secrets can't leak into the browser bundle by accident.
 */

function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

/**
 * Read and validate variables in one place.
 * Note: `process.env.X` must be written out literally —
 * that's how Next.js finds and inlines NEXT_PUBLIC_ values.
 */
export function getServerEnv() {
  return {
    nodeEnv: process.env.NODE_ENV,
    appName: required('APP_NAME', process.env.APP_NAME),
    greeting: required('GREETING', process.env.GREETING),
    apiUrl: required('API_URL', process.env.API_URL),
    apiSecret: required('API_SECRET', process.env.API_SECRET),
  };
}

/** Never render secrets as-is — show only a hint. */
export function mask(secret: string): string {
  return `${secret.slice(0, 4)}${'*'.repeat(Math.max(secret.length - 4, 0))}`;
}
