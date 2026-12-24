import config from '@payload-config';
import '@payloadcms/next/css';
import {
  REST_DELETE,
  REST_GET,
  REST_OPTIONS,
  REST_PATCH,
  REST_POST,
  REST_PUT,
} from '@payloadcms/next/routes';

const rawGet = REST_GET(config);

function appendWhereParams(params: URLSearchParams, prefix: string, value: unknown): void {
  if (value === undefined || value === null) return;
  if (Array.isArray(value)) {
    value.forEach((item, idx) => appendWhereParams(params, `${prefix}[${idx}]`, item));
    return;
  }
  if (typeof value === 'object') {
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      appendWhereParams(params, `${prefix}[${k}]`, v);
    }
    return;
  }
  params.set(prefix, String(value));
}

/**
 * Backwards-compatible wrapper for legacy JSON-encoded `?where={...}` queries
 * so live storefront callers never break during rollout.
 */
export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string[] }> },
) {
  const url = new URL(request.url);
  const rawWhere = url.searchParams.get('where');
  if (rawWhere && rawWhere.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(rawWhere);
      if (parsed && typeof parsed === 'object') {
        url.searchParams.delete('where');
        appendWhereParams(url.searchParams, 'where', parsed);
        const normalizedReq = new Request(url.toString(), {
          method: request.method,
          headers: request.headers,
        });
        return rawGet(normalizedReq, context);
      }
    } catch {
      // Fall through to standard Payload handler if JSON is malformed.
    }
  }
  return rawGet(request, context);
}

export const POST = REST_POST(config);
export const DELETE = REST_DELETE(config);
export const PATCH = REST_PATCH(config);
export const PUT = REST_PUT(config);
export const OPTIONS = REST_OPTIONS(config);
