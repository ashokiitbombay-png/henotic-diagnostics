'use client';

export const CSRF_COOKIE_NAME = 'henotic_csrf_token';
export const CSRF_HEADER_NAME = 'x-csrf-token';

/** Reads the double-submit `henotic_csrf_token` cookie safely in browser contexts. */
export function getClientCsrfToken(): string {
  if (typeof document === 'undefined' || !document.cookie) return '';
  for (const part of document.cookie.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx <= 0) continue;
    const name = part.slice(0, eqIdx).trim();
    if (name === CSRF_COOKIE_NAME) {
      const raw = part.slice(eqIdx + 1).trim();
      try {
        return decodeURIComponent(raw);
      } catch {
        return raw;
      }
    }
  }
  return '';
}

/** Merges `x-csrf-token` into outgoing fetch headers when the CSRF cookie is present. */
export function withCsrfHeaders(
  existing: Record<string, string> = {},
): Record<string, string> {
  const token = getClientCsrfToken();
  if (!token) return { ...existing };
  return {
    ...existing,
    [CSRF_HEADER_NAME]: token,
  };
}
