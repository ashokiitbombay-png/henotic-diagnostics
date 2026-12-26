/**
 * Zero-import location constants shared by `indexing-policy.ts` and all 14 silo
 * `src/config/*\/regions.ts` modules without creating circular initialization cycles.
 */
export const DUPLICATE_RAIGAD_LOCATIONS = new Set<string>([
  'old-panvel',
  'khandeshwar',
  'karanjade',
]);

export const DEPRECATED_REGIONS = new Set<string>(['mumbai-suburban']);
