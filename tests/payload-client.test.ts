import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { payloadFind, payloadFindBySlug } from '@/lib/payload/client';

describe('Payload CMS REST client bracket where serialization', () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env.PAYLOAD_CMS_URL = 'http://127.0.0.1:3001/cms';
    process.env.PAYLOAD_API_KEY = 'test_payload_api_key_xyz';
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    process.env = { ...originalEnv };
  });

  it('encodes nested where filters in Payload v3 bracket notation with Bearer auth', async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ docs: [], totalDocs: 0, limit: 10, page: 1 }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }),
    );
    vi.stubGlobal('fetch', mockFetch);

    await payloadFind(
      'health-checkup-pages',
      {
        where: {
          slug: { equals: 'full-body-checkup' },
          isActive: { equals: true },
        },
        limit: 5,
        depth: 1,
      },
      0,
    );

    expect(mockFetch).toHaveBeenCalledTimes(1);
    const calledUrl = new URL(String(mockFetch.mock.calls[0][0]));
    expect(calledUrl.pathname).toBe('/cms/api/health-checkup-pages');
    expect(calledUrl.searchParams.get('where[slug][equals]')).toBe('full-body-checkup');
    expect(calledUrl.searchParams.get('where[isActive][equals]')).toBe('true');
    expect(calledUrl.searchParams.get('where')).toBeNull();
    expect(calledUrl.searchParams.get('limit')).toBe('5');
    expect(calledUrl.searchParams.get('depth')).toBe('1');

    const reqInit = mockFetch.mock.calls[0][1] as RequestInit;
    const headers = reqInit.headers as Record<string, string>;
    expect(headers.Authorization).toBe('Bearer test_payload_api_key_xyz');
  });

  it('payloadFindBySlug queries where[slug][equals] and returns the first doc', async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          docs: [{ id: '42', slug: 'whole-exome-sequencing', keyword: 'Whole Exome Sequencing' }],
          totalDocs: 1,
        }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      ),
    );
    vi.stubGlobal('fetch', mockFetch);

    const doc = await payloadFindBySlug('wes-pages', 'whole-exome-sequencing', 2, 0);
    expect(doc).toMatchObject({ id: '42', slug: 'whole-exome-sequencing' });

    const calledUrl = new URL(String(mockFetch.mock.calls[0][0]));
    expect(calledUrl.pathname).toBe('/cms/api/wes-pages');
    expect(calledUrl.searchParams.get('where[slug][equals]')).toBe('whole-exome-sequencing');
    expect(calledUrl.searchParams.get('where')).toBeNull();
  });
});
