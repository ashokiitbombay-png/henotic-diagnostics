import { ApolloClient, InMemoryCache, from } from '@apollo/client';
import { BatchHttpLink } from '@apollo/client/link/batch-http';
import { RetryLink } from '@apollo/client/link/retry';
import { ErrorLink } from '@apollo/client/link/error';
import { CombinedGraphQLErrors } from '@apollo/client/errors';

// ── Structured Error Logging ─────────────────────────────────────────────

const errorLink = new ErrorLink(({ error, operation }) => {
  if (CombinedGraphQLErrors.is(error)) {
    error.errors.forEach(({ message, locations, path }) => {
      console.warn(
        `[GraphQL Warning] Operation: ${operation.operationName} | Message: ${message}`,
        { locations, path }
      );
    });
  } else {
    console.warn(`[Network Warning] Operation: ${operation.operationName}`, error);
  }
});

// ── Retry Link (Exponential Backoff + Circuit Breaker) ───────────────────

const WP_CIRCUIT_COOLDOWN_MS = 60_000;
let wpCircuitOpenUntil = 0;

function isProductionBuildPhase(): boolean {
  return process.env.NEXT_PHASE === 'phase-production-build';
}

const wpTimeoutFetch: typeof fetch = async (input, init) => {
  if (Date.now() < wpCircuitOpenUntil) {
    throw new Error('WordPress CMS circuit open (origin unreachable)');
  }

  const timeoutMs = isProductionBuildPhase() ? 3500 : 5000;
  const timeoutSignal = AbortSignal.timeout(timeoutMs);
  const signal = init?.signal
    ? AbortSignal.any([init.signal, timeoutSignal])
    : timeoutSignal;

  try {
    const res = await fetch(input, { ...init, signal });
    if (res.status >= 502 && res.status <= 526) {
      wpCircuitOpenUntil = Date.now() + WP_CIRCUIT_COOLDOWN_MS;
    }
    return res;
  } catch (err) {
    wpCircuitOpenUntil = Date.now() + WP_CIRCUIT_COOLDOWN_MS;
    throw err;
  }
};

const retryLink = new RetryLink({
  delay: {
    initial: 300,
    max: 3000,
    jitter: true,
  },
  attempts: {
    max: isProductionBuildPhase() ? 1 : 2,
    retryIf: (error) => {
      if (!error) return false;
      if (Date.now() < wpCircuitOpenUntil) return false;
      const errObj = error as unknown as { statusCode?: number; name?: string };
      if (errObj.name === 'AbortError' || errObj.name === 'TimeoutError') return false;
      const code = errObj.statusCode;
      if (code === 400 || code === 404 || (typeof code === 'number' && code >= 520)) {
        return false;
      }
      return true;
    },
  },
});

// ── Singleton Client ─────────────────────────────────────────────────────

let _client: ApolloClient | null = null;

export const getClient = () => {
  if (!_client) {
    const rawUrl = (process.env.WORDPRESS_API_URL || process.env.NEXT_PUBLIC_WORDPRESS_API_URL || '').trim();
    const isValidUrl = rawUrl.startsWith('http://') || rawUrl.startsWith('https://');
    const uri = isValidUrl ? rawUrl : 'https://cms.henoticdiagnostics.com/graphql';

    const batchLink = new BatchHttpLink({
      uri,
      fetch: wpTimeoutFetch,
      // Use Next.js native fetch caching for fast page loads
      fetchOptions: { next: { revalidate: 3600 } },
      batchMax: 5,         // Batch up to 5 queries together
      batchInterval: 20,   // Delay up to 20ms to bundle requests
    });

    _client = new ApolloClient({
      link: from([errorLink, retryLink, batchLink]),
      cache: new InMemoryCache({
        typePolicies: {
          Query: {
            fields: {
              // Merge paginated blog post results
              posts: {
                keyArgs: ['where'],
                merge(existing, incoming) {
                  if (!existing) return incoming;
                  return {
                    ...incoming,
                    nodes: [...(existing.nodes || []), ...(incoming.nodes || [])],
                  };
                },
              },
              // Merge paginated service results
              services: {
                keyArgs: ['where'],
                merge(existing, incoming) {
                  if (!existing) return incoming;
                  return {
                    ...incoming,
                    nodes: [...(existing.nodes || []), ...(incoming.nodes || [])],
                  };
                },
              },
            },
          },
          // Normalize service entities by slug for dedup
          Service: {
            keyFields: ['slug'],
          },
          // Normalize post entities by slug for dedup
          Post: {
            keyFields: ['slug'],
          },
        },
      }),
      ssrMode: typeof window === 'undefined',
    });
  }
  return _client;
};
