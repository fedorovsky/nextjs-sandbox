/**
 * Typings for process.env.
 * Without this every variable is `string | undefined` with no autocomplete.
 * This only describes types — it does NOT load or validate anything.
 */
declare namespace NodeJS {
  interface ProcessEnv {
    readonly APP_NAME?: string;
    readonly GREETING?: string;
    readonly API_HOST?: string;
    readonly API_URL?: string;
    readonly API_SECRET?: string;

    readonly NEXT_PUBLIC_APP_NAME?: string;
    readonly NEXT_PUBLIC_GREETING?: string;
    readonly NEXT_PUBLIC_ENV_LABEL?: string;
    readonly NEXT_PUBLIC_COMMIT_SHA?: string;
  }
}
