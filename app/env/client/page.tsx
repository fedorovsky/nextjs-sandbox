'use client';

import * as React from 'react';

const noopSubscribe = () => () => {};

type RuntimeConfig = {
  greeting?: string;
  appName?: string;
  readAt: string;
};

/**
 * Client Component.
 *
 * Only NEXT_PUBLIC_ variables work here. At `next build` Next.js
 * literally replaces `process.env.NEXT_PUBLIC_X` with its value
 * in the JS bundle — so they are FROZEN at build time.
 *
 * Changing them via `docker run -e` has no effect —
 * pass them as build args instead (see NEXT_PUBLIC_COMMIT_SHA in Dockerfile).
 */
export default function ClientEnv() {
  /**
   * `true` only in the browser, `false` during SSR.
   * During SSR the real process.env exists, so reading server-only
   * variables while rendering on the server would cause a hydration mismatch.
   */
  const isBrowser = React.useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [runtime, setRuntime] = React.useState<RuntimeConfig | null>(null);
  const [varName, setVarName] = React.useState('NEXT_PUBLIC_GREETING');

  React.useEffect(() => {
    // ✅ Runtime values come from the server via API
    fetch('/env/api/config')
      .then((res) => res.json())
      .then(setRuntime);
  }, []);

  return (
    <>
      <h2>Client Component</h2>

      <h4>✅ Inlined at build time (NEXT_PUBLIC_)</h4>
      <ul>
        <li>NEXT_PUBLIC_APP_NAME: {process.env.NEXT_PUBLIC_APP_NAME}</li>
        <li>NEXT_PUBLIC_GREETING: {process.env.NEXT_PUBLIC_GREETING}</li>
        <li>NEXT_PUBLIC_ENV_LABEL: {process.env.NEXT_PUBLIC_ENV_LABEL}</li>
        <li>NEXT_PUBLIC_COMMIT_SHA: {process.env.NEXT_PUBLIC_COMMIT_SHA ?? 'not set'}</li>
      </ul>

      <h4>❌ Not available in the browser</h4>
      {isBrowser && (
        <ul>
          {/* No NEXT_PUBLIC_ prefix -> not inlined -> undefined */}
          <li>process.env.GREETING: {String(process.env.GREETING)}</li>
          {/*
            Inlining is a build-time text replacement of `process.env.NEXT_PUBLIC_X`.
            A key known only at runtime can't be replaced, and in the browser
            process.env is empty -> undefined even for NEXT_PUBLIC_ names.
          */}
          <li>
            process.env[
            <input value={varName} onChange={(e) => setVarName(e.target.value)} />
            ]: {String(process.env[varName])}
          </li>
        </ul>
      )}

      <h4>✅ Runtime values via API (/env/api/config)</h4>
      {!runtime && <p>Loading...</p>}
      {runtime && (
        <ul>
          <li>greeting: {runtime.greeting}</li>
          <li>appName: {runtime.appName}</li>
          <li>read at: {runtime.readAt}</li>
        </ul>
      )}
    </>
  );
}
