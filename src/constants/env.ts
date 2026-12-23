export type AppEnvironment = 'development' | 'preview' | 'production';

const rawAppEnv = process.env.EXPO_PUBLIC_APP_ENV;
const rawApiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;
const rawTimeoutMs = process.env.EXPO_PUBLIC_API_TIMEOUT_MS;

function parseEnvironment(value: string | undefined): AppEnvironment {
  if (value === 'preview' || value === 'production') {
    return value;
  }
  return 'development';
}

function parseTimeout(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

/**
 * Strongly typed access to public Expo environment variables.
 * Note: Expo statically replaces explicit `process.env.EXPO_PUBLIC_*` reads at bundle time.
 */
export const ENV = {
  APP_ENV: parseEnvironment(rawAppEnv),
  API_BASE_URL: rawApiBaseUrl?.trim() || 'https://api.example.com',
  API_TIMEOUT_MS: parseTimeout(rawTimeoutMs, 15000),
} as const;
