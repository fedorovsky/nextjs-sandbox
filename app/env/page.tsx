import Link from 'next/link';

/**
 * Environment variables overview.
 * See env.md in this folder for the full explanation.
 */
export default function EnvPage() {
  return (
    <>
      <h1>Environment Variables</h1>
      <ul>
        <li>
          <Link href="/env/server">Server Component (static, values frozen at build)</Link>
        </li>
        <li>
          <Link href="/env/runtime">Server Component (dynamic, values read per request)</Link>
        </li>
        <li>
          <Link href="/env/client">Client Component (NEXT_PUBLIC_ only)</Link>
        </li>
        <li>
          <Link href="/env/api/config">Route handler (runtime config for the browser)</Link>
        </li>
      </ul>

      <h3>Load order (first match wins)</h3>
      <ol>
        <li>
          real <code>process.env</code> (shell, <code>docker run -e</code>, CI)
        </li>
        <li>
          <code>.env.$(NODE_ENV).local</code>
        </li>
        <li>
          <code>.env.local</code> (skipped when NODE_ENV=test)
        </li>
        <li>
          <code>.env.$(NODE_ENV)</code>
        </li>
        <li>
          <code>.env</code>
        </li>
      </ol>
    </>
  );
}
