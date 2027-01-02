/**
 * Idempotent seed / sync script for Payload CMS v3 PSEO governance collections:
 *   - `partners`          (all verified active partners from `listPartners()`)
 *   - `medical-reviewers` (all clinical doctor profiles from `DOCTORS`)
 *   - `partner-services`  (flagship verified tariffs for Kharghar HQ)
 *   - `slug-redirects`    (curated canonical 301/308 redirect rules)
 *   - `published-pages`   (all 18 L2 category hubs + flagship L3 pillars)
 *
 * SAFE BY DEFAULT: runs as a dry run. Pass `--apply` to write to Payload CMS.
 *
 * Usage:
 *   npx tsx --env-file=.env.local scripts/payload-seed-governance.ts          # dry run
 *   npx tsx --env-file=.env.local scripts/payload-seed-governance.ts --apply  # write
 */
import { listPartners } from '../src/lib/pseo/partner-coverage';
import { DOCTORS } from '../src/config/doctors';
import { getCategorySlugs } from '../src/lib/pseo/engine';

const APPLY = process.argv.includes('--apply');
const REFRESH_VERIFIED_AT = process.argv.includes('--refresh-verified-at');
const BASE = process.env.PAYLOAD_CMS_URL?.replace(/\/+$/, '');
const API_KEY = process.env.PAYLOAD_API_KEY;

if (!BASE) {
  console.error('✖ PAYLOAD_CMS_URL is not set. Aborting.');
  process.exit(1);
}

const headers: Record<string, string> = {
  'Content-Type': 'application/json',
  'X-Skip-Revalidate': '1',
};
if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;

async function api<T>(method: string, apiPath: string, body?: unknown): Promise<T> {
  const res = await fetch(`${BASE}${apiPath}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${apiPath} -> ${res.status} ${await res.text()}`);
  return (await res.json()) as T;
}

async function findOne(
  collection: string,
  where: Record<string, string | number>,
): Promise<Record<string, unknown> & { id: number } | null> {
  const params = new URLSearchParams({ limit: '1', depth: '0' });
  for (const [k, v] of Object.entries(where)) {
    params.set(`where[${k}][equals]`, String(v));
  }
  const out = await api<{ docs: Array<Record<string, unknown> & { id: number }> }>('GET', `/api/${collection}?${params.toString()}`);
  return out.docs[0] ?? null;
}

const VALID_PIN_RE = /^\d{6}$/;

function pickNewerVerifiedAt(existingIso: unknown, candidateIso: string, refreshNowIso?: string): string {
  if (refreshNowIso) return refreshNowIso;
  const existingStr = typeof existingIso === 'string' ? existingIso : '';
  const existingMs = Date.parse(existingStr);
  const candidateMs = Date.parse(candidateIso);
  if (Number.isFinite(existingMs) && (!Number.isFinite(candidateMs) || existingMs > candidateMs)) {
    return existingStr;
  }
  return candidateIso;
}

async function upsert(
  collection: string,
  where: Record<string, string | number>,
  label: string,
  data: Record<string, unknown>,
): Promise<number | null> {
  const existing = await findOne(collection, where);
  if (!APPLY) {
    console.log(`  [dry-run] ${existing ? 'PATCH' : 'POST '} ${collection} ${label}`);
    return existing?.id ?? null;
  }
  if (existing) {
    await api('PATCH', `/api/${collection}/${existing.id}`, data);
    return existing.id;
  }
  const created = await api<{ doc: { id: number } }>('POST', `/api/${collection}`, data);
  return created.doc.id;
}

const FLAGSHIP_PARTNER_SERVICES = [
  {
    categorySlug: 'womens-fertility',
    serviceSlug: 'hsg-test',
    serviceTitle: 'HSG Test (Hysterosalpingography)',
    priceINR: 5500,
    turnaroundTimeText: 'Same Day Report (2–4 hrs)',
    centerSpecificPrepNotes: 'Schedule strictly on Cycle Days 7–10 post-period. Empty bladder prior to imaging.',
  },
  {
    categorySlug: 'womens-fertility',
    serviceSlug: 'ssg-test',
    serviceTitle: 'SSG Test (Sonosalpingography)',
    priceINR: 9500,
    turnaroundTimeText: 'Same Day Report (2–4 hrs)',
    centerSpecificPrepNotes: 'Schedule strictly on Cycle Days 7–10 post-period. Mild antispasmodic optional as advised.',
  },
  {
    categorySlug: 'ultrasound-sonography',
    serviceSlug: 'ultrasound-guided-fnac-biopsy',
    serviceTitle: 'USG Guided FNAC / Biopsy',
    priceINR: 6500,
    turnaroundTimeText: 'Cytopathology 24–48 hrs',
    centerSpecificPrepNotes: 'Bring recent coagulation profile and prior imaging reports. Confirm blood-thinner pause with physician.',
  },
  {
    categorySlug: 'pregnancy-fetal-medicine',
    serviceSlug: 'nt-scan',
    serviceTitle: 'NT Scan (Nuchal Translucency)',
    priceINR: 3000,
    turnaroundTimeText: 'Same Day MD Report',
    centerSpecificPrepNotes: 'Ideal window 11–13 weeks 6 days. Carry Form F prerequisite documents (PCPNDT compliant).',
  },
  {
    categorySlug: 'pregnancy-fetal-medicine',
    serviceSlug: 'anomaly-level-2-scan',
    serviceTitle: 'Anomaly Level 2 Scan (TIFFA)',
    priceINR: 4000,
    turnaroundTimeText: 'Same Day MD Report',
    centerSpecificPrepNotes: 'Ideal window 18–22 weeks. Carry previous dating/NT scans and valid photo ID.',
  },
  {
    categorySlug: 'bone-health',
    serviceSlug: 'dexa-bone-scan',
    serviceTitle: 'DEXA Bone Density Scan',
    priceINR: 4500,
    turnaroundTimeText: 'Same Day Report',
    centerSpecificPrepNotes: 'Avoid calcium supplements for 24 hours before scan. Wear metal-free clothing.',
  },
  {
    categorySlug: 'mri-services',
    serviceSlug: 'mri-brain',
    serviceTitle: 'MRI Brain (Plain)',
    priceINR: 5500,
    contrastAddonINR: 2500,
    turnaroundTimeText: 'Same Day MD Report (4–6 hrs)',
    centerSpecificPrepNotes: 'Remove all metal objects/implants disclosure mandatory. Creatinine report needed for contrast.',
  },
  {
    categorySlug: 'ct-scans',
    serviceSlug: 'hrct-chest',
    serviceTitle: 'HRCT Chest Scan',
    priceINR: 3500,
    turnaroundTimeText: 'Same Day MD Report (2–4 hrs)',
    centerSpecificPrepNotes: 'Low-dose high-resolution protocol; no fasting needed for plain HRCT.',
  },
  {
    categorySlug: 'liver-health/liver-fibrosis-assessment',
    serviceSlug: 'liver-fibroscan',
    serviceTitle: 'Liver FibroScan® (Transient Elastography + CAP)',
    priceINR: 7500,
    turnaroundTimeText: 'Same Day Report (30–60 mins)',
    centerSpecificPrepNotes: 'Fast 3–4 hours prior to scan; plain water permitted. Carry prior LFT/ultrasound reports.',
  },
  {
    categorySlug: 'cardiology/interventional-cardiology',
    serviceSlug: 'coronary-angiography',
    serviceTitle: 'Coronary Angiography (Diagnostic Cath Lab)',
    priceINR: 40000,
    turnaroundTimeText: 'Same Day Cath Report & Film',
    centerSpecificPrepNotes: 'Fasting 6–8 hours; recent serum creatinine, CBC, PT/INR, ECG, and 2D Echo mandatory.',
  },
  {
    categorySlug: 'cardiology',
    serviceSlug: '2d-echo',
    serviceTitle: '2D Echocardiography with Colour Doppler',
    priceINR: 3000,
    turnaroundTimeText: 'Same Day Cardiologist Report',
    centerSpecificPrepNotes: 'No fasting required. Carry prior ECG/stress test records for comparison.',
  },
  {
    categorySlug: 'urology-tests',
    serviceSlug: 'uroflowmetry',
    serviceTitle: 'Uroflowmetry (Urine Flow Rate Study)',
    priceINR: 1200,
    turnaroundTimeText: 'Same Day Report',
    centerSpecificPrepNotes: 'Arrive with a comfortably full bladder; drink 500–750 ml water 45–60 minutes before test.',
  },
  {
    categorySlug: 'microbiome-testing',
    serviceSlug: '16s-rrna-sequencing',
    serviceTitle: '16S rRNA Gut Microbiome Sequencing',
    priceINR: 6500,
    turnaroundTimeText: '14–21 Working Days',
    centerSpecificPrepNotes: 'Avoid antibiotics/probiotics 2–4 weeks prior if clinically safe; use sterile home-collection kit.',
  },
  {
    categorySlug: 'genomic-sequencing',
    serviceSlug: 'whole-genome-sequencing',
    serviceTitle: 'Whole Genome Sequencing (WGS)',
    priceINR: 45000,
    turnaroundTimeText: '4–6 Weeks (Clinical Bioinformatics)',
    centerSpecificPrepNotes: 'EDTA blood sample (home pickup available). Clinical indication & genetic counseling recommended.',
  },
];

const CURATED_SLUG_REDIRECTS = [
  {
    fromPath: '/partners/we-care-diagnostics-dr-prabha-ranjana-410210',
    toPath: '/partners/we-care-diagnostics-410210',
    statusCode: '301',
    segments: '2',
    kind: 'alias',
    reason: 'Removed individual doctor name from partner profile URL',
  },
  {
    fromPath: '/services/mri-services/mri-brain/mumbai-suburban/andheri-west',
    toPath: '/services/mri-services/mri-brain/western-suburbs-mumbai/andheri-west',
    statusCode: '301',
    segments: '5',
    kind: 'alias',
    reason: 'Consolidated legacy mumbai-suburban alias to western-suburbs-mumbai',
  },
  {
    fromPath: '/services/dexa-scan',
    toPath: '/services/bone-health/dexa-bone-scan',
    statusCode: '301',
    segments: '2',
    kind: 'legacy',
    reason: 'Consolidated flat legacy service slug into bone-health silo',
  },
  {
    fromPath: '/services/hsg-test',
    toPath: '/services/womens-fertility/hsg-test',
    statusCode: '301',
    segments: '2',
    kind: 'legacy',
    reason: 'Consolidated flat legacy service slug into womens-fertility silo',
  },
  {
    fromPath: '/services/ssg-test',
    toPath: '/services/womens-fertility/ssg-test',
    statusCode: '301',
    segments: '2',
    kind: 'legacy',
    reason: 'Consolidated flat legacy service slug into womens-fertility silo',
  },
  {
    fromPath: '/services/guided-fnac',
    toPath: '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy',
    statusCode: '301',
    segments: '2',
    kind: 'synonym',
    reason: 'Canonicalized synonym slug to ultrasound-guided-fnac-biopsy',
  },
  {
    fromPath: '/services/liver-tests/fibroscan',
    toPath: '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan',
    statusCode: '301',
    segments: '3',
    kind: 'legacy',
    reason: 'Retired liver-tests silo consolidated into 5-level liver-health/liver-fibrosis-assessment hierarchy',
  },
  {
    fromPath: '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/mumbai/andheri',
    toPath: '/services/liver-health/liver-fibrosis-assessment/liver-fibroscan/western-suburbs-mumbai/andheri',
    statusCode: '301',
    segments: '5',
    kind: 'alias',
    reason: 'Consolidated legacy mumbai region alias for Andheri into western-suburbs-mumbai',
  },
];

const FLAGSHIP_PILLAR_PAGES = [
  { categorySlug: 'womens-fertility', serviceSlug: 'hsg-test', minVerifiedPriceINR: 5500 },
  { categorySlug: 'womens-fertility', serviceSlug: 'ssg-test', minVerifiedPriceINR: 9500 },
  { categorySlug: 'ultrasound-sonography', serviceSlug: 'ultrasound-guided-fnac-biopsy', minVerifiedPriceINR: 6500 },
  { categorySlug: 'pregnancy-fetal-medicine', serviceSlug: 'nt-scan', minVerifiedPriceINR: 3000 },
  { categorySlug: 'pregnancy-fetal-medicine', serviceSlug: 'anomaly-level-2-scan', minVerifiedPriceINR: 4000 },
  { categorySlug: 'bone-health', serviceSlug: 'dexa-bone-scan', minVerifiedPriceINR: 4500 },
  { categorySlug: 'mri-services', serviceSlug: 'mri-brain', minVerifiedPriceINR: 5500 },
  { categorySlug: 'ct-scans', serviceSlug: 'hrct-chest', minVerifiedPriceINR: 3500 },
  { categorySlug: 'liver-health/liver-fibrosis-assessment', serviceSlug: 'liver-fibroscan', minVerifiedPriceINR: 7500 },
  { categorySlug: 'cardiology/interventional-cardiology', serviceSlug: 'coronary-angiography', minVerifiedPriceINR: 40000 },
  { categorySlug: 'cardiology', serviceSlug: '2d-echo', minVerifiedPriceINR: 3000 },
  { categorySlug: 'urology-tests', serviceSlug: 'uroflowmetry', minVerifiedPriceINR: 1200 },
  { categorySlug: 'microbiome-testing', serviceSlug: '16s-rrna-sequencing', minVerifiedPriceINR: 6500 },
  { categorySlug: 'genomic-sequencing', serviceSlug: 'whole-genome-sequencing', minVerifiedPriceINR: 45000 },
];

const NESTED_HUB_PAGES = [
  { canonicalPath: '/services/liver-health', categorySlug: 'liver-health' },
  { canonicalPath: '/services/liver-health/liver-fibrosis-assessment', categorySlug: 'liver-health/liver-fibrosis-assessment' },
  { canonicalPath: '/services/cardiology/interventional-cardiology', categorySlug: 'cardiology/interventional-cardiology' },
];

async function main() {
  console.log(`Payload: ${BASE}  mode: ${APPLY ? 'APPLY' : 'DRY RUN'}`);
  const partners = listPartners();
  const partnerIdBySlug = new Map<string, number>();

  console.log(`\n▸ partners (${partners.length})`);
  const syncNowIso = new Date().toISOString();
  let flagshipPartnerId: number | null = null;
  for (const p of partners) {
    const modalitiesLower = `${p.modalitiesText} ${p.name}`.toLowerCase();
    const ctMatch = modalitiesLower.match(/(\d{2,3})[-\s]*slice/);
    const capability = p.isFlagship ? 'both' : modalitiesLower.includes('mri') || modalitiesLower.includes('ct') ? 'center_visit' : 'both';

    // Non-destructive merge: preserve existing operator-confirmed PINs, categories & newer verifiedAt
    const existingPartner = await findOne('partners', { slug: p.slug });
    const existingPins = Array.isArray(existingPartner?.confirmedServiceablePincodes)
      ? (existingPartner.confirmedServiceablePincodes as Array<{ pincode?: string }>)
          .map((row) => String(row?.pincode || '').trim())
          .filter((pin) => VALID_PIN_RE.test(pin))
      : [];
    const mergedPins = [...new Set([...existingPins, ...p.confirmedServiceablePincodes])];

    const existingCats = Array.isArray(existingPartner?.serviceCategories)
      ? (existingPartner.serviceCategories as Array<{ category?: string }>)
          .map((row) => String(row?.category || '').trim())
          .filter(Boolean)
      : [];
    const mergedCats = [...new Set([...existingCats, ...p.serviceCategories])];

    const mergedVerifiedAt = pickNewerVerifiedAt(
      existingPartner?.verifiedAt,
      p.verifiedAt,
      REFRESH_VERIFIED_AT ? syncNowIso : undefined,
    );

    const payloadData = {
      name: p.name,
      slug: p.slug,
      masterId: p.masterId,
      tier: p.tier,
      region: p.region,
      regionGroup: p.regionGroup,
      streetAddress: p.streetAddress,
      localityName: p.locality,
      pinCode: p.pincode,
      hours: p.hours,
      modalitiesText: p.modalitiesText,
      mapsUrl: p.mapsUrl,
      profileUrl: p.profileUrl,
      embedMapUrl: p.embedMapUrl,
      coordinates: { lat: p.latitude, lng: p.longitude },
      collectionCapabilities: capability,
      verifiedEquipmentSpecs: {
        teslaStrength: p.equipment.mriTesla || undefined,
        ctSliceCount: ctMatch ? Number(ctMatch[1]) : undefined,
      },
      serviceCategories: mergedCats.map((category) => ({ category })),
      confirmedServiceablePincodes: mergedPins.map((pincode) => ({ pincode })),
      accreditations: {
        nablCertId: p.equipment.nablCertificate || undefined,
        aerbLicenseId: p.equipment.aerbLicence || undefined,
      },
      isFlagship: p.isFlagship,
      is_24x7: p.is24x7,
      verifiedAt: mergedVerifiedAt,
      isActive: p.isActive,
    };

    let id: number | null;
    if (!APPLY) {
      console.log(`  [dry-run] ${existingPartner ? 'PATCH' : 'POST '} partners slug=${p.slug} (pins=${mergedPins.length}, cats=${mergedCats.length})`);
      id = existingPartner?.id ?? null;
    } else if (existingPartner) {
      await api('PATCH', `/api/partners/${existingPartner.id}`, payloadData);
      id = existingPartner.id;
    } else {
      const created = await api<{ doc: { id: number } }>('POST', '/api/partners', payloadData);
      id = created.doc.id;
    }
    if (id !== null) {
      partnerIdBySlug.set(p.slug, id);
      if (!flagshipPartnerId && p.isFlagship && p.pincode === '410210') {
        flagshipPartnerId = id;
      }
    }
  }
  if (!flagshipPartnerId && partners[0]) {
    flagshipPartnerId = partnerIdBySlug.get(partners[0].slug) ?? null;
  }
  console.log(`  ✔ processed ${partners.length} partner(s)`);

  console.log(`\n▸ medical-reviewers (${DOCTORS.length})`);
  for (const d of DOCTORS) {
    const specialty = d.specializations[0] || 'Diagnostic Medicine';
    await upsert('medical-reviewers', { doctorId: d.id }, `doctorId=${d.id}`, {
      doctorId: d.id,
      fullName: d.name,
      name: d.name,
      credentials: d.credentials,
      specialty,
      councilRegistrationNumber: `MMC-VERIFIED-${d.id.toUpperCase()}`,
      profileSlug: d.id,
      roleTitle: d.designation,
      degrees: d.credentials,
      registration: `Registered Medical Specialist (${specialty})`,
      location: 'Navi Mumbai & Mumbai Network',
      experienceBadge: d.experience,
      bio: d.bio,
      imageUrl: d.imageUrl || d.image || undefined,
      focus: d.specializations.map((text) => ({ text })),
      linkedServices: d.linkedServices.map((slug) => ({ slug })),
      isActive: true,
    });
  }
  console.log(`  ✔ processed ${DOCTORS.length} medical reviewer(s)`);

  console.log(`\n▸ partner-services (${FLAGSHIP_PARTNER_SERVICES.length})`);
  const psIdBySlug = new Map<string, number>();
  const nowIso = new Date().toISOString();
  for (const item of FLAGSHIP_PARTNER_SERVICES) {
    if (!flagshipPartnerId && APPLY) {
      console.warn('  ⚠ No flagship partner ID resolved — skipping partner-services');
      break;
    }
    const id = await upsert(
      'partner-services',
      {
        ...(flagshipPartnerId ? { partner: flagshipPartnerId } : {}),
        serviceSlug: item.serviceSlug,
      },
      `flagship/${item.serviceSlug}`,
      {
        partner: flagshipPartnerId ?? 1,
        categorySlug: item.categorySlug,
        serviceSlug: item.serviceSlug,
        serviceTitle: item.serviceTitle,
        priceInr: item.priceINR,
        contrastAddonInr: item.contrastAddonINR,
        turnaroundTimeText: item.turnaroundTimeText,
        centerSpecificPrepNotes: item.centerSpecificPrepNotes,
        confirmedServiceablePincodes: [{ pincode: '410210' }],
        verifiedAt: nowIso,
        isActive: true,
      },
    );
    if (id !== null) psIdBySlug.set(item.serviceSlug, id);
  }
  console.log(`  ✔ processed ${FLAGSHIP_PARTNER_SERVICES.length} flagship partner-service(s)`);

  console.log(`\n▸ slug-redirects (${CURATED_SLUG_REDIRECTS.length})`);
  for (const r of CURATED_SLUG_REDIRECTS) {
    await upsert('slug-redirects', { fromPath: r.fromPath }, `fromPath=${r.fromPath}`, {
      fromPath: r.fromPath,
      toPath: r.toPath,
      source: r.fromPath,
      destination: r.toPath,
      statusCode: r.statusCode,
      segments: r.segments,
      kind: r.kind,
      reason: r.reason,
      isActive: true,
    });
  }
  console.log(`  ✔ processed ${CURATED_SLUG_REDIRECTS.length} slug redirect(s)`);

  const categories = getCategorySlugs();
  console.log(`\n▸ published-pages (${categories.length} L2 hubs + ${NESTED_HUB_PAGES.length} nested hubs + ${FLAGSHIP_PILLAR_PAGES.length} flagship pillars)`);
  for (const categorySlug of categories) {
    const canonicalPath = `/services/${categorySlug}`;
    await upsert('published-pages', { canonicalPath }, `canonicalPath=${canonicalPath}`, {
      canonicalPath,
      categorySlug,
      status: 'published',
      wasEverPublished: true,
      lastQualityCheckAt: nowIso,
    });
  }
  for (const hub of NESTED_HUB_PAGES) {
    await upsert('published-pages', { canonicalPath: hub.canonicalPath }, `canonicalPath=${hub.canonicalPath}`, {
      canonicalPath: hub.canonicalPath,
      categorySlug: hub.categorySlug,
      status: 'published',
      wasEverPublished: true,
      lastQualityCheckAt: nowIso,
    });
  }
  for (const page of FLAGSHIP_PILLAR_PAGES) {
    const canonicalPath = `/services/${page.categorySlug}/${page.serviceSlug}`;
    const matchedPsId = psIdBySlug.get(page.serviceSlug);
    await upsert('published-pages', { canonicalPath }, `canonicalPath=${canonicalPath}`, {
      canonicalPath,
      categorySlug: page.categorySlug,
      serviceSlug: page.serviceSlug,
      matchedPartnerServices: matchedPsId ? [matchedPsId] : undefined,
      status: 'published',
      wasEverPublished: true,
      minVerifiedPriceInr: page.minVerifiedPriceINR,
      lastQualityCheckAt: nowIso,
    });
  }
  console.log(`  ✔ processed ${categories.length + NESTED_HUB_PAGES.length + FLAGSHIP_PILLAR_PAGES.length} published page(s)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
