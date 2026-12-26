import { describe, it, expect, afterEach } from 'vitest';
import { flushRouteActionCache, lookupRouteAction } from '@/lib/pseo/route-action-cache';
import { serviceLocationPath, isSiloLocationEnabled, resolveService } from '@/lib/pseo/urls';
import { locationPairExists, macroRegionExists } from '@/lib/pseo/engine';
import { getRouteStatus } from '@/lib/queries/published-pages';
import { buildSitemapShardXml } from '@/lib/pseo/sitemaps';

describe('5-Segment Practo/Justdial Regional Hub + Locality/Sector/Landmark Routing', () => {
  afterEach(() => {
    flushRouteActionCache();
  });

  it('resolves canonical 5-segment paths for primary pillars and high-intent sub-services', () => {
    expect(isSiloLocationEnabled('mri-services', 'mri-spine')).toBe(true);
    expect(isSiloLocationEnabled('bone-health', 'osteoporosis-screening')).toBe(true);
    expect(isSiloLocationEnabled('liquid-biopsy', 'comprehensive-liquid-biopsy-cgp')).toBe(true);
    expect(isSiloLocationEnabled('genetic-testing', 'trio-whole-exome-sequencing')).toBe(true);

    expect(resolveService('mri-spine')?.ownsLocations).toBe(true);
    expect(serviceLocationPath('mri-spine', 'navi-mumbai', 'kharghar')).toBe(
      '/services/mri-services/mri-spine/navi-mumbai/kharghar',
    );
    expect(serviceLocationPath('osteoporosis-screening', 'pune', 'ravet')).toBe(
      '/services/bone-health/osteoporosis-screening/pune/ravet',
    );
    expect(serviceLocationPath('comprehensive-liquid-biopsy-cgp', 'pune', 'ravet')).toBe(
      '/services/liquid-biopsy/comprehensive-liquid-biopsy-cgp/pune/ravet',
    );
    expect(serviceLocationPath('pet-ct', 'navi-mumbai')).toBe('/services/pet-ct-scans/pet-ct/navi-mumbai');
    expect(serviceLocationPath('pet-ct', 'navi-mumbai', 'vashi-sector-17')).toBe(
      '/services/pet-ct-scans/pet-ct/navi-mumbai/vashi-sector-17',
    );
    expect(serviceLocationPath('pet-ct', 'navi-mumbai', 'apmc-market-vashi')).toBe(
      '/services/pet-ct-scans/pet-ct/navi-mumbai/apmc-market-vashi',
    );
    expect(serviceLocationPath('ct-brain', 'navi-mumbai', 'kharghar')).toBe(
      '/services/ct-scans/ct-brain/navi-mumbai/kharghar',
    );
  });

  it('serves published 200 status for all target URLs and strictly rejects mismatched region-locality pairs', () => {
    expect(macroRegionExists('pet-ct-scans', 'pet-ct', 'navi-mumbai')).toBe(true);
    expect(locationPairExists('mri-services', 'mri-spine', 'navi-mumbai', 'kharghar')).toBe(true);
    expect(locationPairExists('bone-health', 'osteoporosis-screening', 'pune', 'ravet')).toBe(true);
    expect(locationPairExists('liquid-biopsy', 'comprehensive-liquid-biopsy-cgp', 'pune', 'ravet')).toBe(true);
    expect(locationPairExists('pet-ct-scans', 'pet-ct', 'navi-mumbai', 'vashi-sector-17')).toBe(true);
    expect(locationPairExists('pet-ct-scans', 'pet-ct', 'navi-mumbai', 'apmc-market-vashi')).toBe(true);

    expect(getRouteStatus('mri-services', 'mri-spine', 'navi-mumbai', 'kharghar')).toBe('published');
    expect(getRouteStatus('bone-health', 'osteoporosis-screening', 'pune', 'ravet')).toBe('published');
    expect(getRouteStatus('liquid-biopsy', 'comprehensive-liquid-biopsy-cgp', 'pune', 'ravet')).toBe('published');
    expect(getRouteStatus('pet-ct-scans', 'pet-ct', 'navi-mumbai')).toBe('published');
    expect(getRouteStatus('pet-ct-scans', 'pet-ct', 'navi-mumbai', 'vashi')).toBe('published');
    expect(getRouteStatus('pet-ct-scans', 'pet-ct', 'navi-mumbai', 'vashi-sector-17')).toBe('published');
    expect(getRouteStatus('pet-ct-scans', 'pet-ct', 'navi-mumbai', 'apmc-market-vashi')).toBe('published');
    expect(getRouteStatus('ct-scans', 'ct-brain', 'navi-mumbai', 'kharghar')).toBe('published');

    // Mismatched pairs must return null -> 404
    expect(getRouteStatus('pet-ct-scans', 'pet-ct', 'pune', 'vashi')).toBeNull();
    expect(getRouteStatus('mri-services', 'mri-spine', 'navi-mumbai', 'baner')).toBeNull();
    expect(getRouteStatus('bone-health', 'osteoporosis-screening', 'thane', 'kharghar')).toBeNull();
  });

  it('redirects old 4-segment locality URLs and L5 region aliases to 5-segment URLs in 1 hop', () => {
    expect(lookupRouteAction('/services/mri-services/mri-spine/kharghar')).toEqual({
      action: '301',
      destination: '/services/mri-services/mri-spine/navi-mumbai/kharghar',
    });
    expect(lookupRouteAction('/services/bone-health/osteoporosis-screening/ravet')).toEqual({
      action: '301',
      destination: '/services/bone-health/osteoporosis-screening/pune/ravet',
    });
    expect(lookupRouteAction('/services/mri-services/mri-spine/western-suburbs/andheri-west')).toEqual({
      action: '301',
      destination: '/services/mri-services/mri-spine/western-suburbs-mumbai/andheri-west',
    });
    expect(lookupRouteAction('/services/mri-services/mri-spine/mumbai/dadar')).toEqual({
      action: '301',
      destination: '/services/mri-services/mri-spine/south-mumbai/dadar',
    });
    // Mismatched pair stays pass -> 404 (never redirects to wrong region)
    expect(lookupRouteAction('/services/pet-ct-scans/pet-ct/pune/vashi')).toEqual({ action: 'pass' });
  });

  it('emits 4-segment regional hubs and 5-segment locality/sector URLs in XML sitemap shards', () => {
    const mriXml = buildSitemapShardXml('services-mri-services.xml') || '';
    expect(mriXml).toContain('<loc>https://www.henoticdiagnostics.com/services/mri-services/mri-spine/navi-mumbai</loc>');
    expect(mriXml).toContain('<loc>https://www.henoticdiagnostics.com/services/mri-services/mri-spine/navi-mumbai/kharghar</loc>');
    expect(mriXml).not.toContain('<loc>https://www.henoticdiagnostics.com/services/mri-services/mri-spine/kharghar</loc>');

    const petXml = buildSitemapShardXml('services-pet-ct-scans.xml') || '';
    expect(petXml).toContain('<loc>https://www.henoticdiagnostics.com/services/pet-ct-scans/pet-ct/navi-mumbai</loc>');
    expect(petXml).toContain('<loc>https://www.henoticdiagnostics.com/services/pet-ct-scans/pet-ct/navi-mumbai/vashi</loc>');
  });
});
