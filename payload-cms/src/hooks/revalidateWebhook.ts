import crypto from 'node:crypto';
import type { CollectionAfterChangeHook, GlobalAfterChangeHook } from 'payload';

function shouldSkipWebhook(req?: { headers?: Headers }): boolean {
  if (process.env.PAYLOAD_DISABLE_WEBHOOKS === '1') return true;
  if (req?.headers?.get?.('x-skip-revalidate') === '1') return true;
  return !process.env.PAYLOAD_WEBHOOK_SECRET;
}

async function dispatchWebhook(payload: Record<string, unknown>): Promise<void> {
  const secret = process.env.PAYLOAD_WEBHOOK_SECRET;
  if (!secret) return;
  const target =
    process.env.REVALIDATE_WEBHOOK_URL || 'http://127.0.0.1:3000/api/revalidate/webhook';
  const rawBody = JSON.stringify(payload);
  const signature = crypto.createHmac('sha256', secret).update(rawBody, 'utf8').digest('hex');

  try {
    await fetch(target, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'payload-signature': signature,
      },
      body: rawBody,
      signal: AbortSignal.timeout(2500),
    });
  } catch {
    // Non-blocking: avoid failing CMS saves if storefront webhook is temporarily unreachable.
  }
}

export function createCollectionRevalidateHook(
  collectionSlug: string,
): CollectionAfterChangeHook {
  return ({ doc, operation, req }) => {
    if (shouldSkipWebhook(req)) return doc;
    const record = doc as Record<string, unknown> | undefined;
    void dispatchWebhook({
      collection: collectionSlug,
      operation,
      doc: {
        id: record?.id,
        slug: record?.slug,
        code: record?.code,
      },
    });
    return doc;
  };
}

export function createGlobalRevalidateHook(globalSlug: string): GlobalAfterChangeHook {
  return ({ doc, req }) => {
    if (shouldSkipWebhook(req)) return doc;
    void dispatchWebhook({
      global: globalSlug,
      operation: 'update',
      doc: {
        id: (doc as Record<string, unknown> | undefined)?.id,
      },
    });
    return doc;
  };
}
