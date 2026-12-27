import crypto from 'node:crypto';
import type { AuthStrategyResult, CollectionConfig } from 'payload';

function timingSafeMatch(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length);
  const bufA = Buffer.alloc(len, 0);
  const bufB = Buffer.alloc(len, 0);
  bufA.write(a);
  bufB.write(b);
  return a.length === b.length && crypto.timingSafeEqual(bufA, bufB);
}

function extractApiToken(headers: Headers): string {
  const auth = headers.get('authorization')?.trim() || '';
  if (!auth) return '';
  const bearer = auth.match(/^Bearer\s+(.+)$/i);
  if (bearer?.[1]) return bearer[1].trim();
  const apiKey = auth.match(/^users\s+API-Key\s+(.+)$/i);
  if (apiKey?.[1]) return apiKey[1].trim();
  return '';
}

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    group: 'System & Access',
  },
  auth: {
    useAPIKey: true,
    strategies: [
      {
        name: 'env-api-key',
        authenticate: async ({ headers, payload }) => {
          const expected = process.env.PAYLOAD_API_KEY?.trim() || '';
          const provided = extractApiToken(headers);
          if (!expected || !provided || !timingSafeMatch(provided, expected)) {
            return { user: null };
          }
          try {
            const existing = await payload.find({
              collection: 'users',
              where: { role: { equals: 'admin' } },
              limit: 1,
              depth: 0,
            });
            const adminDoc = existing.docs[0];
            if (adminDoc) {
              return {
                user: {
                  ...adminDoc,
                  collection: 'users',
                  _strategy: 'env-api-key',
                },
              };
            }
          } catch {
            // Fall through to virtual admin user before first DB bootstrap.
          }
          return {
            user: {
              id: 1,
              email: 'admin@henoticdiagnostics.com',
              role: 'admin',
              createdAt: new Date(0).toISOString(),
              updatedAt: new Date(0).toISOString(),
              collection: 'users',
              _strategy: 'env-api-key',
            } as unknown as AuthStrategyResult['user'],
          };
        },
      },
    ],
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Front-Desk Coordinator', value: 'front_desk_coordinator' },
        { label: 'Phlebotomy Dispatch', value: 'phlebotomy_dispatch' },
      ],
    },
    { name: 'fullName', type: 'text' },
  ],
};
