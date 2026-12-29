import { serviceLocationPath, servicePath } from '@/lib/pseo/urls';

export const routesConfig = {
  home: '/',
  aboutUs: '/about-us',
  contact: '/contact',
  services: '/services',
  pricing: '/pricing',
  payOnline: '/pay-online',
  locations: '/locations',
  city: '/city',
  compare: '/compare',
  conditions: '/conditions',
  doctors: '/doctors',
  privacy: '/privacy',
  terms: '/terms',

  // Helpers resolving directly to unified 4-level canonical URLs (zero 301 hops)
  getServiceUrl: (service: string) => servicePath(service),
  getRegionUrl: (service: string, region: string) => serviceLocationPath(service, region),
  getLocationUrl: (service: string, region: string, location: string) =>
    serviceLocationPath(service, region, location),
  getLpUrl: (service: string) => `/lp/${service}`,
};
