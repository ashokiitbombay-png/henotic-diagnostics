/**
 * Dual-tier Zero-Trust Content Security Policy (CSP) builder.
 *
 * Pure module with ZERO Next.js runtime / server-only imports so it can be shared safely by:
 *   - `next.config.ts` (static/ISR public pages, `/booking-system`, `/seo-image-optimizer`)
 *   - `src/proxy.ts` (strict per-request nonce CSP on `/admin` and `/admin/*`)
 *   - Unit tests
 */

export const CSP_REPORT_URI = '/api/security/csp-report';

export interface CspBuildOptions {
  isDev?: boolean;
  reportUri?: string;
}

const GOOGLE_REGIONAL_AD_ORIGINS = [
  'https://google.com',
  'https://google.co.in',
  'https://*.google.co.uk',
  'https://*.google.ae',
  'https://*.google.com.sg',
  'https://*.google.co.jp',
  'https://*.google.co.nz',
  'https://*.google.com.au',
  'https://*.google.ca',
  'https://*.google.de',
  'https://*.google.fr',
  'https://*.google.com.sa',
  'https://*.google.com.qa',
  'https://*.google.com.om',
  'https://*.google.com.kw',
  'https://*.google.com.bh',
  'https://*.google.com.my',
  'https://*.google.com.hk',
  'https://*.google.nl',
  'https://*.google.ie',
  'https://*.google.it',
  'https://*.google.es',
  'https://*.google.ch',
  'https://*.google.se',
  'https://*.google.co.za',
  'https://*.google.com.br',
  'https://*.google.com.ph',
  'https://*.google.co.id',
  'https://*.google.co.th',
  'https://*.google.com.vn',
];

const PUBLIC_SCRIPT_ORIGINS = [
  'https://www.googletagmanager.com',
  'https://*.googletagmanager.com',
  'https://www.google-analytics.com',
  'https://www.googleadservices.com',
  'https://*.googleadservices.com',
  'https://googleads.g.doubleclick.net',
  'https://*.doubleclick.net',
  'https://www.google.com',
  'https://*.google.com',
  'https://*.google.co.in',
  'https://checkout.razorpay.com',
  'https://connect.facebook.net',
  'https://embed.tawk.to',
  'https://apis.google.com',
  'https://www.gstatic.com',
  'https://*.gstatic.com',
  'https://www.clarity.ms',
  'https://scripts.clarity.ms',
  'https://pagead2.googlesyndication.com',
  'https://*.googlesyndication.com',
  'https://ep1.adtrafficquality.google',
  'https://ep2.adtrafficquality.google',
  'https://*.adtrafficquality.google',
  'https://static.cloudflareinsights.com',
];

const PUBLIC_STYLE_ORIGINS = ['https://fonts.googleapis.com'];
const PUBLIC_FONT_ORIGINS = ['https://fonts.gstatic.com'];

const PUBLIC_IMG_ORIGINS = [
  'data:',
  'blob:',
  'https://cdn.henoticdiagnostics.com',
  'https://secure.gravatar.com',
  'https://www.facebook.com',
  'https://www.googletagmanager.com',
  'https://*.googletagmanager.com',
  'https://www.google.com',
  'https://*.google.com',
  'https://*.google.co.in',
  'https://*.google',
  ...GOOGLE_REGIONAL_AD_ORIGINS,
  'https://*.gstatic.com',
  'https://*.googleapis.com',
  'https://www.google-analytics.com',
  'https://*.google-analytics.com',
  'https://analytics.google.com',
  'https://*.analytics.google.com',
  'https://www.googleadservices.com',
  'https://*.googleadservices.com',
  'https://googleads.g.doubleclick.net',
  'https://*.doubleclick.net',
  'https://pagead2.googlesyndication.com',
  'https://*.googlesyndication.com',
  'https://ep1.adtrafficquality.google',
  'https://ep2.adtrafficquality.google',
  'https://*.adtrafficquality.google',
  'https://*.clarity.ms',
  'https://c.bing.com',
  'https://*.bing.com',
];

const PUBLIC_CONNECT_ORIGINS = [
  'https://cdn.henoticdiagnostics.com',
  'https://api.razorpay.com',
  'https://www.google.com',
  'https://*.google.com',
  'https://*.google.co.in',
  'https://*.google',
  'https://*.goog',
  'https://cct.google',
  ...GOOGLE_REGIONAL_AD_ORIGINS,
  'https://google-analytics.com',
  'https://www.google-analytics.com',
  'https://*.google-analytics.com',
  'https://analytics.google.com',
  'https://*.analytics.google.com',
  'https://googleadservices.com',
  'https://www.googleadservices.com',
  'https://*.googleadservices.com',
  'https://doubleclick.net',
  'https://googleads.g.doubleclick.net',
  'https://stats.g.doubleclick.net',
  'https://*.doubleclick.net',
  'https://googlesyndication.com',
  'https://pagead2.googlesyndication.com',
  'https://*.googlesyndication.com',
  'https://ep1.adtrafficquality.google',
  'https://ep2.adtrafficquality.google',
  'https://*.adtrafficquality.google',
  'https://*.clarity.ms',
  'https://www.clarity.ms',
  'https://scripts.clarity.ms',
  'https://googletagmanager.com',
  'https://www.googletagmanager.com',
  'https://*.googletagmanager.com',
  'https://*.facebook.com',
  'https://connect.facebook.net',
  'wss://*.tawk.to',
  'https://*.tawk.to',
  'https://cloudflareinsights.com',
  'https://c.bing.com',
  'https://*.bing.com',
];

const PUBLIC_FRAME_ORIGINS = [
  'https://api.razorpay.com',
  'https://embed.tawk.to',
  'https://www.google.com',
  'https://maps.google.com',
  'https://*.google.com',
  'https://*.gstatic.com',
  'https://www.googletagmanager.com',
  'https://googleads.g.doubleclick.net',
  'https://*.doubleclick.net',
  'https://tpc.googlesyndication.com',
  'https://*.googlesyndication.com',
  'https://ep1.adtrafficquality.google',
  'https://ep2.adtrafficquality.google',
  'https://cdn.henoticdiagnostics.com',
];

function serializeDirectives(directives: string[]): string {
  return directives.join('; ');
}

function buildPublicCspInternal(
  opts: CspBuildOptions,
  extensions?: {
    extraScript?: string[];
    extraStyle?: string[];
    extraFont?: string[];
    extraConnect?: string[];
    workerSrc?: string;
  },
): string {
  const isDev = opts.isDev === true;
  const reportUri = opts.reportUri || CSP_REPORT_URI;

  const scriptSrc = [
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    ...(extensions?.extraScript ?? []),
    ...PUBLIC_SCRIPT_ORIGINS,
  ];
  const styleSrc = [
    "'self'",
    "'unsafe-inline'",
    ...(extensions?.extraStyle ?? []),
    ...PUBLIC_STYLE_ORIGINS,
  ];
  const fontSrc = [
    "'self'",
    ...(extensions?.extraFont ?? []),
    ...PUBLIC_FONT_ORIGINS,
  ];
  const connectSrc = [
    "'self'",
    ...(extensions?.extraConnect ?? []),
    ...PUBLIC_CONNECT_ORIGINS,
  ];

  return serializeDirectives([
    "default-src 'self'",
    `script-src ${scriptSrc.join(' ')}`,
    `style-src ${styleSrc.join(' ')}`,
    `font-src ${fontSrc.join(' ')}`,
    `img-src 'self' ${PUBLIC_IMG_ORIGINS.join(' ')}`,
    "media-src 'self' data: https://cdn.henoticdiagnostics.com",
    `connect-src ${connectSrc.join(' ')}`,
    `frame-src 'self' ${PUBLIC_FRAME_ORIGINS.join(' ')}`,
    `worker-src ${extensions?.workerSrc || "'self'"}`,
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    `report-uri ${reportUri}`,
    'upgrade-insecure-requests',
  ]);
}

/**
 * Generates a cryptographically random 128-bit base64 CSP nonce using Web Crypto
 * (supported in Node 19+, Edge, and browsers).
 */
export function generateCspNonce(): string {
  const bytes = new Uint8Array(16);
  if (typeof globalThis.crypto?.getRandomValues === 'function') {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    // Minimal deterministic fallback should never happen on Node 19+/Edge
    throw new Error('Web Crypto getRandomValues is unavailable for CSP nonce generation.');
  }

  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  if (typeof btoa === 'function') {
    return btoa(binary);
  }
  return Buffer.from(bytes).toString('base64');
}

/**
 * Public SSG/ISR CSP applied sitewide via `next.config.ts`.
 * Removes `'unsafe-eval'` in production and removes dead CDN hosts (`cdn.tailwindcss.com`,
 * `cdnjs.cloudflare.com`, `cdn.jsdelivr.net`) from main marketing/clinical pages.
 */
export function buildPublicStaticCsp(opts: CspBuildOptions = {}): string {
  return buildPublicCspInternal(opts);
}

/**
 * Scoped CSP for the static `/booking-system/:path*` portal which uses FontAwesome,
 * QRCodeJS (`cdnjs.cloudflare.com`), and canvas-confetti (`cdn.jsdelivr.net`).
 */
export function buildBookingPortalCsp(opts: CspBuildOptions = {}): string {
  return buildPublicCspInternal(opts, {
    extraScript: ['https://cdnjs.cloudflare.com', 'https://cdn.jsdelivr.net'],
    extraStyle: ['https://cdnjs.cloudflare.com'],
    extraFont: ['https://cdnjs.cloudflare.com'],
    workerSrc: "'self' blob:",
  });
}

/**
 * Scoped CSP for `/seo-image-optimizer/:path*` (noindex internal tool) allowing
 * in-browser ONNX/WASM background removal and JSZip batch export.
 */
export function buildImageOptimizerCsp(opts: CspBuildOptions = {}): string {
  return buildPublicCspInternal(opts, {
    extraScript: ["'wasm-unsafe-eval'", 'blob:', 'https://cdnjs.cloudflare.com', 'https://staticimgly.com'],
    extraConnect: [
      'blob:',
      'data:',
      'https://cdn.jsdelivr.net',
      'https://staticimgly.com',
      'https://huggingface.co',
      'https://*.hf.co',
      'https://*.huggingface.co',
    ],
    workerSrc: "'self' blob:",
  });
}

/**
 * Zero-trust strict per-request nonce CSP for `/admin` and `/admin/*`.
 * Zero `'unsafe-inline'` in `script-src`, zero `'unsafe-eval'` in production,
 * and zero third-party analytics/ad/chat origins.
 */
export function buildStrictAdminNonceCsp(nonce: string, opts: CspBuildOptions = {}): string {
  const isDev = opts.isDev === true;
  const reportUri = opts.reportUri || CSP_REPORT_URI;
  const safeNonce = (nonce || '').replace(/[^A-Za-z0-9+/=_-]/g, '');

  const scriptSrc = [
    "'self'",
    `'nonce-${safeNonce}'`,
    "'strict-dynamic'",
    ...(isDev ? ["'unsafe-eval'"] : []),
  ];

  return serializeDirectives([
    "default-src 'self'",
    `script-src ${scriptSrc.join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://cdn.henoticdiagnostics.com",
    "font-src 'self'",
    "connect-src 'self'",
    "frame-src 'self' blob:",
    "worker-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    `report-uri ${reportUri}`,
    'upgrade-insecure-requests',
  ]);
}

/**
 * Returns true for dynamic sensitive staff routes that receive strict per-request CSP nonces.
 */
export function isStrictNonceRoute(pathname: string): boolean {
  return pathname === '/admin' || pathname.startsWith('/admin/');
}
