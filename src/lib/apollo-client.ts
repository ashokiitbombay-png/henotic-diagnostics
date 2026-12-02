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

/**
 * Legacy WordPress CMS origin is permanently stopped.
 * Short-circuit all accidental GraphQL network calls cleanly without outbound fetches or waits.
 */
const wpDisabledFetch: typeof fetch = async () => {
  throw new Error('WordPress GraphQL CMS is permanently disabled (100% local/Payload mode)');
};

const retryLink = new RetryLink({
  delay: {
    initial: 50,
    max: 50,
    jitter: false,
  },
  attempts: {
    max: 0,
    retryIf: () => false,
  },
});

// ── Singleton Client ─────────────────────────────────────────────────────

let _client: ApolloClient | null = null;

export const getClient = () => {
  if (!_client) {
    const batchLink = new BatchHttpLink({
      uri: 'http://127.0.0.1:0/disabled-cms-graphql',
      fetch: wpDisabledFetch,
      fetchOptions: { cache: 'no-store' },
      batchMax: 5,
      batchInterval: 20,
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
