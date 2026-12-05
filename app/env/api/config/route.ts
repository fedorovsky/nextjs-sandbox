import { connection } from 'next/server';

/**
 * Runtime config for the browser.
 *
 * NEXT_PUBLIC_ values are frozen at build time.
 * If the client needs a value that differs per environment
 * WITHOUT rebuilding, expose it through an API like this one.
 *
 * Return only an explicit whitelist — never spread process.env.
 */
export async function GET() {
  await connection();

  return Response.json({
    greeting: process.env.GREETING,
    appName: process.env.APP_NAME,
    readAt: new Date().toISOString(),
  });
}
