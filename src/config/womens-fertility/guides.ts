import type { FertilityGuideContent } from './types';
import { FERTILITY_IMAGES } from './data';

/**
 * 14-dimension editorial comparison guide anchored at:
 *   /guides/follicular-study-vs-hsg-test-vs-ssg-test
 */
export const STATIC_FERTILITY_GUIDES: FertilityGuideContent[] = [
  {
    slug: 'follicular-study-vs-hsg-test-vs-ssg-test',
    keyword: 'Follicular Study vs HSG Test vs SSG Test',
    metaTitle: 'Follicular Study vs HSG Test vs SSG Test | Henotic',
    metaDescription:
      'Compare Follicular Study vs HSG Test vs SSG Test across 14 dimensions: cycle window, radiation, contrast dye, pain, tubal accuracy, polyps & pricing.',
    h1: 'Follicular Study vs HSG Test vs SSG Test',
    heroSubtitle:
      'A 14-dimension clinical comparison clarifying whether your cycle needs serial egg tracking, permanent X-ray tubal mapping (HSG), or radiation-free saline tubal patency (SSG).',
    eyebrow: "Women's Fertility Guide · 14 Dimensions · ASRM, ESHRE & AERB",
    quickAnswer:
      'A Follicular Study tracks egg growth (18–22 mm), uterine lining, and ovulation release serially during Days 8–16 with zero radiation. An HSG Test (low-dose X-ray fluoroscopy + iodine dye) and an SSG Test (100% radiation-free ultrasound + warm sterile saline) both verify whether fallopian tubes are open strictly during Days 7–10 post-period.',
    heroImage: FERTILITY_IMAGES.hsgSsgSuite,
    heroImageAlt:
      'Modern spotless tubal patency HSG and SSG diagnostic suite at Henotic Diagnostics',
    comparisonRows: [
      {
        dimension: 'Primary Clinical Purpose',
        follicularStudy: 'Track egg maturation, lining & confirmed ovulation',
        hsgTest: 'Map tubal patency & uterine cavity outline (X-ray)',
        ssgTest: 'Check tubal patency, polyps & ovaries (Ultrasound)',
      },
      {
        dimension: 'Imaging Technology',
        follicularStudy: 'High-resolution 2D/3D TVS Ultrasound + Color Doppler',
        hsgTest: 'Digital pulsed fluoroscopy X-ray suite',
        ssgTest: 'Real-time TVS Ultrasound + Color Doppler',
      },
      {
        dimension: 'Mandatory Cycle Window',
        follicularStudy: 'Day 2–3 or Day 8–9 repeated till rupture (~Day 16)',
        hsgTest: 'STRICTLY Cycle Days 7–10 (post-period, pre-ovulation)',
        ssgTest: 'STRICTLY Cycle Days 7–10 (post-period, pre-ovulation)',
      },
      {
        dimension: 'Radiation Exposure',
        follicularStudy: '100% Radiation-Free',
        hsgTest: 'Ultra-low AERB ALARA digital X-ray (~0.3–0.6 mSv)',
        ssgTest: '100% Radiation-Free (zero ionizing exposure)',
      },
      {
        dimension: 'Contrast Medium Used',
        follicularStudy: 'None required',
        hsgTest: 'Sterile water-soluble iodinated contrast dye',
        ssgTest: 'Warm sterile isotonic saline (zero dye)',
      },
      {
        dimension: 'Iodine Allergy Safety',
        follicularStudy: 'Not applicable (no dye)',
        hsgTest: 'Requires pre-screening / alternative if allergic',
        ssgTest: '100% Safe for dye-allergic patients',
      },
      {
        dimension: 'Number of Visits per Cycle',
        follicularStudy: '3 to 4 quick morning visits per cycle',
        hsgTest: 'Single visit (~15–20 minutes)',
        ssgTest: 'Single visit (~15–25 minutes)',
      },
      {
        dimension: 'Permanent Film Record',
        follicularStudy: 'Cumulative growth chart PDF + labeled stills',
        hsgTest: 'Permanent high-contrast digital X-ray film pack',
        ssgTest: 'Real-time video clip / stills + Doppler PDF',
      },
      {
        dimension: 'Polyp / Fibroid / Ovarian View',
        follicularStudy: 'Sees dominant egg, lining & ovarian cysts clearly',
        hsgTest: 'Shows cavity silhouette/filling defect only',
        ssgTest: 'Superior — visualizes soft tissue, polyps & ovaries',
      },
      {
        dimension: 'Comfort & Cramping Level',
        follicularStudy: 'Painless (~5–8 min gentle TVS probe)',
        hsgTest: 'Brief mild–moderate period-like cramping (~3–5 min)',
        ssgTest: 'Noticeably gentler & shorter warm-saline cramp',
      },
      {
        dimension: 'Abstinence Safety Rule',
        follicularStudy: 'No abstinence needed (supports timed conception)',
        hsgTest: 'Abstain Day 1 of period until scan completes',
        ssgTest: 'Abstain Day 1 of period until scan completes',
      },
      {
        dimension: 'Try to Conceive Same Cycle?',
        follicularStudy: 'Yes — actively guides that exact fertile window',
        hsgTest: 'Confirm with doctor (often OK once spotting settles)',
        ssgTest: 'Yes — zero radiation & sterile saline only',
      },
      {
        dimension: 'Report Turnaround Time',
        follicularStudy: '15–30 minutes via WhatsApp PDF',
        hsgTest: '30–60 minutes (+ digital film pack)',
        ssgTest: '20–40 minutes (same-visit verbal + PDF)',
      },
      {
        dimension: 'Indicative Starting Price',
        follicularStudy: '₹700–₹950/visit or ₹2,499 Full Cycle Pack',
        hsgTest: '₹2,800 – ₹4,200 (Digital Fluoroscopy)',
        ssgTest: '₹2,500 – ₹3,800 (Saline Patency Pack ₹3,199)',
      },
    ],
    decisionCards: [
      {
        id: 'card-follicular',
        title: 'Follicular & Ovulation Study',
        badge: 'Cycle Days 8–16',
        recommended: 'Serial TVS Tracking',
        href: '/services/womens-fertility/follicular-study',
        ctaLabel: 'Explore Follicular Study',
        reason:
          'Best when timing natural conception, Letrozole/Clomid induction, or IUI trigger shots with 3–4 quick zero-radiation morning checks.',
      },
      {
        id: 'card-ssg',
        title: 'Radiation-Free SSG Test',
        badge: 'Day 7–10 Gentler',
        recommended: 'Saline Sonosalpingography',
        href: '/services/womens-fertility/ssg-test',
        ctaLabel: 'Explore SSG Test',
        reason:
          'Best first-choice tubal patency check if you prefer zero X-ray radiation, have iodine dye allergy, or also suspect polyps/fibroids.',
      },
      {
        id: 'card-hsg',
        title: 'Digital HSG Test (X-Ray)',
        badge: 'Day 7–10 Film Map',
        recommended: 'Digital Hysterosalpingography',
        href: '/services/womens-fertility/hsg-test',
        ctaLabel: 'Explore HSG Test',
        reason:
          'Preferred when a fertility surgeon or IVF center specifically requests permanent high-contrast X-ray films of bilateral spill and cavity contour.',
      },
      {
        id: 'card-baseline',
        title: 'Baseline Fertility Scan + AMH',
        badge: 'Day 2–5 Reserve',
        recommended: 'AFC Ultrasound + Hormones',
        href: '/services/womens-fertility/fertility-scan',
        ctaLabel: 'Explore Fertility Scan',
        reason:
          'Start here before choosing tubal testing if you want ovarian reserve clarity (AFC + AMH), PCOS criteria, and uterine anatomy mapped first.',
      },
    ],
    faqs: [
      {
        question: 'Can I do a Follicular Study and SSG Test in the exact same month?',
        answer:
          'Yes — many gynecologists schedule a gentle radiation-free SSG on Days 7–10 right after period ends, and then transition into serial Follicular Study scans starting Day 10–12 in the very same cycle.',
      },
      {
        question: 'Does a Follicular Study show whether my fallopian tubes are blocked?',
        answer:
          'No — a Follicular Study tracks egg growth, lining receptivity, and ovulation release. Confirming open fallopian tubes requires a dedicated SSG Test or HSG Test on Cycle Days 7–10.',
      },
      {
        question: 'Which is more accurate: HSG Test or SSG Test?',
        answer:
          'Both show strong clinical concordance for bilateral tubal patency. HSG excels at producing permanent fluoroscopic film maps requested by IVF surgeons, while SSG matches real-time patency with Doppler and superior soft-tissue polyp detection without radiation.',
      },
      {
        question: 'Why is abstinence required from Day 1 until my HSG or SSG?',
        answer:
          'Abstaining from unprotected intercourse between Day 1 of menstrual bleeding and your Day 7–10 appointment guarantees there is zero risk of interfering with a very early unconfirmed pregnancy.',
      },
      {
        question: 'Is a female radiologist present during all three procedures?',
        answer:
          'Yes — 100% of Follicular Studies, SSG Tests, and HSG Tests at Henotic Diagnostics are performed inside private female-staffed suites led by Dr. Prathibha Patil (MD, DNB Radiodiagnosis).',
      },
      {
        question: 'Can I book these tests at home?',
        answer:
          'No — TVS ultrasound, Digital HSG fluoroscopy, and sterile SSG saline patency require specialized calibrated clinical suites in-center. Optional blood hormone draws (AMH, LH, FSH, Progesterone) can be coordinated together in one visit.',
      },
    ],
    lastReviewed: '2026-12-24',
  },
];

export function getFertilityGuideBySlug(slug: string): FertilityGuideContent | undefined {
  return STATIC_FERTILITY_GUIDES.find((g) => g.slug === slug);
}
