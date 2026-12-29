import type { BreastPageContent } from './types';
import { BREAST_IMAGES } from './data';

/** Primary hero SERP / OG / Image-Sitemap asset for the Breast Imaging 4-level silo. */
export const BREAST_HERO_SERP_IMAGE = BREAST_IMAGES.heroMammography;

/** 5 canonical non-cannibalizing pillar links for cross-navigation, guides & sitemaps. */
export const BREAST_CORE_PILLAR_LINKS: Array<{ slug: string; label: string; href: string }> = [
  { slug: 'mammography', label: 'Mammography', href: '/services/breast-imaging/mammography' },
  { slug: '3d-mammography', label: '3D Mammography (DBT)', href: '/services/breast-imaging/3d-mammography' },
  { slug: 'sonomammography', label: 'Sonomammography', href: '/services/breast-imaging/sonomammography' },
  { slug: 'breast-cancer-screening', label: 'Breast Cancer Screening', href: '/services/breast-imaging/breast-cancer-screening' },
  { slug: 'breast-diagnostics', label: 'Breast Diagnostics', href: '/services/breast-imaging/breast-diagnostics' },
];

/**
 * 5 canonical non-cannibalizing Breast Imaging clinical pillars consolidating
 * 9 flat Breast Imaging slugs (+ bare `/services/breast-imaging` Category Hub = 10/10 URLs).
 * Every pillar is strictly in-center (`collectionMode: 'center'`), female-led, with unique
 * metaTitle (<=65), metaDescription (110–175), H1 containing keyword, quickAnswer (30–80 words),
 * >=3 clinical sections, >=6 FAQs, and bespoke `/images/breast/*.jpg` imagery.
 */
export const STATIC_BREAST_PAGES: BreastPageContent[] = [
  // ── 1. PRIMARY PILLAR (L4 Macro-Hubs + 349 Localities) ───────────────────
  {
    slug: 'mammography',
    keyword: 'Mammography',
    secondaryKeywords: [
      'digital mammography',
      'mammography test',
      'mammography near me',
      'mammography cost',
      'ffdm mammography',
      'mammography navi mumbai',
    ],
    metaTitle: 'Digital Mammography & 2D Breast Scan | Female Suite | Henotic',
    metaDescription:
      'Book AERB low-dose Digital Mammography (FFDM) at ₹2,500 inside our 100% female-led private wing in Mumbai, Navi Mumbai, Thane, Pune & Raigad. Same-day BI-RADS.',
    h1: 'Digital Mammography & Low-Dose Breast X-Ray Suite',
    heroSubtitle:
      'Consolidating Mammography & Full-Field Digital Mammography (FFDM) inside a private 100% female-led wing with soft curved paddles, AERB low-dose governance, and same-day ACR BI-RADS reports.',
    eyebrow: 'Primary Pillar · Consolidates 2 Mammography Keywords · In-Center Female Wing',
    intro:
      'Mammography remains the global cornerstone imaging tool for detecting early breast changes 2–3 years before a lump can be felt by hand. At Henotic Diagnostics, every FFDM scan is performed privately by trained female technologists using automated exposure control and read by Dr. Prathibha Patil (MD, DNB — 30+ yrs).',
    quickAnswer:
      'Book AERB low-dose Digital Mammography (FFDM) at Henotic Diagnostics at ₹2,500 in a 100% female-led private suite serving Mumbai, Navi Mumbai, Thane, Pune, and Raigad. Smart curved paddles reduce compression discomfort while solid-state digital detectors deliver ~35% lower radiation, density grading (A–D), and same-day ACR BI-RADS PDF reports.',
    primaryImage: {
      url: BREAST_IMAGES.heroMammography,
      alt: 'Sunlit private Digital Mammography suite staffed by female technologists',
      caption: 'AERB-compliant low-dose Full-Field Digital Mammography inside a calm private women’s suite.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,500',
    defaultPillarId: 'dbt-mammography',
    featuredPackageCodes: ['BRS-PKG-02', 'BRS-PKG-03', 'BRS-PKG-01', 'BRS-PKG-04'],
    highlightedServiceSlugs: ['mammography', 'digital-mammography'],
    collectionMode: 'center',
    whoShouldBook: [
      'Women aged 40 and above completing routine annual preventive screening',
      'Women aged 35+ with first-degree family history of breast or ovarian cancer',
      'Patients tracking previously noted benign calcifications year over year',
      'Baseline comparison imaging before hormone replacement therapy or surgery',
    ],
    sections: [
      {
        heading: 'Full-Field Digital Mammography (FFDM) vs Analog Film',
        body: 'Solid-state digital detectors capture high-contrast breast imagery instantaneously with up to 35% less radiation than legacy film units. Female MD Radiologists dynamically zoom and adjust windowing on diagnostic-grade monitors to identify subtle clustered microcalcifications without repeat exposures.',
      },
      {
        heading: '100% Female-Led Privacy & Curved-Paddle Comfort',
        body: 'From private gown changing inside our serene women’s sanctuary lounge to gentle contoured-paddle positioning, zero male staff enter the imaging room. Auto-release pressure holds only for seconds per view, turning a postponed annual check into a respectful 15-minute visit.',
      },
      {
        heading: 'ACR BI-RADS 0–6 & Breast Density Grading (A–D)',
        body: 'Every mammography report includes official ACR BI-RADS risk scoring, baseline Breast Density category (A–D), lossless PACS DICOM archival for annual comparisons, and automatic guidance for complementary radiation-free Sonomammography when dense tissue (Type C/D) is identified.',
      },
    ],
    preparation: [
      'Skip deodorant, antiperspirant, talcum powder, perfume, and chest lotion on exam morning.',
      'Wear a comfortable two-piece outfit so you only slip the upper garment into a soft cotton gown.',
      'Schedule between Days 7–10 after period start when natural tenderness is lowest.',
      'Bring prior mammogram films, CDs, or ultrasound reports for side-by-side comparison.',
    ],
    faqs: [
      {
        question: 'Does Digital Mammography hurt or squeeze too tightly?',
        answer:
          'Modern curved ergonomic paddles apply brief firm pressure for only a few seconds per view so tissue spreads smoothly at lower radiation. Most women describe it as temporary pressure rather than sharp pain.',
      },
      {
        question: 'Is a female technician and female radiologist guaranteed?',
        answer:
          'Yes — 100% of mammography positioning, imaging, and suite care at Henotic Diagnostics is conducted by female staff and overseen by Dr. Prathibha Patil (MD, DNB Radiodiagnosis).',
      },
      {
        question: 'Why should I avoid deodorant or powder before Mammography?',
        answer:
          'Aluminum and zinc particles in deodorants, powders, and lotions appear as tiny white flecks on X-rays that mimic early microcalcifications. Simply apply them after your scan.',
      },
      {
        question: 'How safe is the radiation dose of Digital Mammography?',
        answer:
          'Exposure is ultra-low (~0.4 mSv per bilateral exam) — comparable to a few weeks of natural background radiation and strictly regulated under AERB ALARA standards.',
      },
      {
        question: 'Is home collection available for Mammography?',
        answer:
          'No — Mammography is strictly an in-center imaging procedure requiring shielded AERB-certified digital X-ray equipment inside our private female-led suites.',
      },
      {
        question: 'How quickly will I receive my Mammography report?',
        answer:
          'Encrypted WhatsApp and email PDF reports with official ACR BI-RADS scores, density grading, high-resolution film packs, and PACS digital links are delivered same day within 2–6 hours.',
      },
    ],
    relatedSlugs: ['3d-mammography', 'sonomammography', 'breast-cancer-screening'],
    lastReviewed: '2026-12-24',
  },

  // ── 2. 3D MAMMOGRAPHY / DBT ──────────────────────────────────────────────
  {
    slug: '3d-mammography',
    keyword: '3D Mammography',
    secondaryKeywords: [
      'digital breast tomosynthesis',
      '3d breast imaging',
      'dbt mammography',
      '3d mammogram dense breasts',
      'tomosynthesis cost',
    ],
    metaTitle: '3D Mammography & DBT Tomosynthesis | Dense Breasts | Henotic',
    metaDescription:
      'Advanced 3D Mammography & Digital Breast Tomosynthesis (DBT) capturing 1mm slices for dense Indian breasts. Fewer callbacks, AERB low-dose & female MD led.',
    h1: '3D Mammography, Digital Breast Tomosynthesis (DBT) & 3D Imaging',
    heroSubtitle:
      'Consolidating 3D Mammography, Digital Breast Tomosynthesis (DBT) & 3D Breast Imaging with 1 mm volumetric slice reconstruction built especially for dense Indian breasts.',
    eyebrow: 'Volumetric DBT Pillar · Consolidates 3 Core 3D Keywords · Dense-Breast Leader',
    intro:
      'Over half of Indian women over 40 have heterogeneously or extremely dense breast tissue (ACR Type C/D), where overlapping glands mask tiny lesions on flat 2D X-rays. 3D Mammography (DBT) captures thin 1-millimeter digital slices in a single smooth arc sweep — detecting up to 40% more early invasive cancers while sharply lowering anxious repeat callbacks.',
    quickAnswer:
      '3D Mammography (Digital Breast Tomosynthesis / DBT) at Henotic Diagnostics reconstructs 1 mm cross-sectional breast slices inside a single low-dose arc sweep, starting from ₹4,999 with paired Sonomammography. Ideal for dense Indian breasts (ACR Type C/D), DBT detects up to 40% more early lesions, reduces false-alarm callbacks, and delivers same-day ACR BI-RADS reports.',
    primaryImage: {
      url: BREAST_IMAGES.femaleRadiologist,
      alt: 'Senior female radiologist evaluating 1mm 3D DBT breast tomosynthesis slices',
      caption: '1 mm layered DBT slice evaluation on diagnostic-grade dual monitors.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹3,500',
    defaultPillarId: 'dbt-mammography',
    featuredPackageCodes: ['BRS-PKG-03', 'BRS-PKG-02', 'BRS-PKG-04', 'BRS-PKG-01'],
    highlightedServiceSlugs: ['3d-mammography', 'digital-breast-tomosynthesis', '3d-breast-imaging'],
    collectionMode: 'center',
    whoShouldBook: [
      'Women previously told they have dense breasts (ACR Type C or Type D)',
      'Women aged 40–65 seeking highest-sensitivity annual early detection',
      'Patients recalled from a 2D screening camp for an uncertain overlapping shadow',
      'High-risk women with family history of breast/ovarian cancer or surgical planning',
    ],
    sections: [
      {
        heading: 'How 1 mm DBT Slice Reconstruction Eliminates Blind Spots',
        body: 'During a gentle wide-angle arc sweep, the detector acquires ultra-low-dose projections reconstructed into crisp 1-millimeter axial layers. Dr. Prathibha Patil scrolls above and below overlapping glands to pinpoint architectural distortions, spiculated margins, and exact microcalcification depth.',
      },
      {
        heading: 'Synthesized 2D Overview: Single Sweep, AERB Low Dose',
        body: 'Modern synthesized 2D reconstruction generates the standard overview image directly from the 3D tomosynthesis acquisition — avoiding double exposures and maintaining total bilateral dose comfortably inside strict AERB ALARA guidelines.',
      },
      {
        heading: 'Volumetric 3D Breast Imaging + Same-Day Ultrasound',
        body: 'For extremely dense tissue, silicone implants, or preoperative multifocal mapping, pairing 3D DBT with high-frequency Sonomammography and Color Doppler in the same private wing delivers comprehensive structural and vascular clarity in one morning.',
      },
    ],
    preparation: [
      'Do NOT wear deodorant, antiperspirants, talcum powder, perfume, or chest lotion on exam day.',
      'Choose Days 7–10 after your period begins for optimal comfort and lower tissue tenderness.',
      'Bring all prior mammogram films, DICOM CDs, or ultrasound reports for longitudinal tracking.',
      'Inform our female technologist about prior breast surgeries, scars, or implants.',
    ],
    faqs: [
      {
        question: 'Is Digital Breast Tomosynthesis (DBT) the same as 3D Mammography?',
        answer:
          'Yes — DBT is the precise clinical name for 3D Mammography technology that reconstructs thin cross-sectional layers instead of a single flat 2D X-ray image.',
      },
      {
        question: 'Does 3D Mammography double the radiation dose compared to 2D?',
        answer:
          'No — synthesized 2D software computes the overview directly from the single low-dose 3D sweep, keeping exposure well within strict AERB safety limits.',
      },
      {
        question: 'Does 3D DBT take much longer than regular Mammography?',
        answer:
          'Only about 4–5 seconds longer per arc sweep. Total private suite visit time remains 15–20 minutes including gown changing and positioning.',
      },
      {
        question: 'Why is 3D Mammography preferred for dense Indian breasts?',
        answer:
          'On flat 2D views, dense glandular tissue appears white just like small tumors. Scrolling through 1 mm layers reveals hidden lesions and eliminates overlapping-tissue false alarms.',
      },
      {
        question: 'Can women with breast implants safely undergo 3D Breast Imaging?',
        answer:
          'Yes — implant-displacement (Eklund) protocols combined with high-resolution ultrasound evaluate both native breast tissue and implant integrity safely.',
      },
      {
        question: 'Is 3D Mammography done strictly in-center?',
        answer:
          'Yes — 3D DBT requires precision calibrated gantry equipment inside our shielded, 100% female-led private imaging suites.',
      },
    ],
    relatedSlugs: ['mammography', 'sonomammography', 'breast-cancer-screening'],
    lastReviewed: '2026-12-24',
  },

  // ── 3. SONOMAMMOGRAPHY ───────────────────────────────────────────────────
  {
    slug: 'sonomammography',
    keyword: 'Sonomammography',
    secondaryKeywords: [
      'breast ultrasound',
      'sonomammography near me',
      'radiation free breast scan',
      'sonomammography cost',
      'breast doppler ultrasound',
    ],
    metaTitle: 'Sonomammography (Breast Ultrasound) | Zero Radiation | Henotic',
    metaDescription:
      '100% radiation-free, zero-compression Sonomammography & Color Doppler at ₹3,500. Safe under 40, pregnancy & breastfeeding. Female MD report in 30–60 mins.',
    h1: 'Sonomammography — Radiation-Free Breast Ultrasound & Doppler',
    heroSubtitle:
      'High-frequency 12–18 MHz sound-wave imaging with warm gel and zero squeeze — gold standard under age 40, during pregnancy or breastfeeding, and for dense breasts.',
    eyebrow: 'Zero-Radiation Pillar · Warm Gel · Female MD Radiologist Bedside Care',
    intro:
      'Sonomammography uses high-frequency ultrasound waves with zero X-ray radiation and zero compression paddles. Inside a tranquil private suite, our female MD Radiologist evaluates lumps, focal pain, simple fluid cysts versus solid fibroadenomas, axillary lymph nodes, and Color Doppler vascularity with real-time reassurance.',
    quickAnswer:
      'Sonomammography at Henotic Diagnostics is ₹3,500 (MRP ₹5,000) and is 100% radiation-free with zero compression. Performed by a female MD Radiologist using warm gel and high-frequency 12–18 MHz Color Doppler ultrasound, it safely evaluates breast lumps, cysts, pain, implants, and dense tissue — ideal under age 40, in pregnancy, and during lactation. Reports arrive in 30–60 minutes.',
    primaryImage: {
      url: BREAST_IMAGES.sonomammographyRoom,
      alt: 'Private serene radiation-free Sonomammography ultrasound suite',
      caption: 'Zero-radiation, warm-gel high-frequency Sonomammography with Color Doppler.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹3,500',
    defaultPillarId: 'sono-3d-imaging',
    featuredPackageCodes: ['BRS-PKG-01', 'BRS-PKG-03', 'BRS-PKG-04', 'BRS-PKG-02'],
    highlightedServiceSlugs: ['sonomammography'],
    collectionMode: 'center',
    whoShouldBook: [
      'Women under age 40 experiencing a lump, focal tenderness, or heaviness',
      'Pregnant or breastfeeding mothers needing safe evaluation of mastitis or galactocele',
      'Women aged 40+ with dense breasts (ACR C/D) pairing ultrasound with Mammography',
      'Patients tracking known benign cysts or fibroadenomas every 6–12 months',
    ],
    sections: [
      {
        heading: 'Cyst vs Solid Nodule Precision with Color Doppler',
        body: 'Unlike X-rays that cannot distinguish clear fluid from solid tissue, high-frequency Sonomammography immediately differentiates harmless fluid-filled cysts from solid fibroadenomas or complex lesions — adding Color Doppler vascular flow and strain Elastography when warranted.',
      },
      {
        heading: 'Safe First-Line Imaging Under 40, Pregnancy & Lactation',
        body: 'With zero ionizing radiation and zero paddle compression, expectant mothers, nursing women, and younger patients with dense stromal tissue receive gentle, clinically decisive evaluation without waiting or worrying about X-ray safety.',
      },
      {
        heading: 'Clock-Face Surgical Mapping & Immediate Verbal Clarity',
        body: 'Every study documents exact clock-face orientation, distance from nipple, lesion margins, and bilateral axillary/supraclavicular lymph node status using ACR BI-RADS Ultrasound criteria — paired with immediate bedside reassurance and digital PDF delivery in 30–60 minutes.',
      },
    ],
    preparation: [
      'No fasting and zero X-ray radiation preparation required.',
      'Avoid thick body oils or heavy creams over the breast so warm acoustic gel glides smoothly.',
      'Wear a comfortable two-piece outfit; soft private gowns are supplied inside the room.',
      'Carry previous breast ultrasound or mammography reports for accurate stability tracking.',
    ],
    faqs: [
      {
        question: 'Is Sonomammography safe during pregnancy and breastfeeding?',
        answer:
          'Yes — Sonomammography uses gentle sound waves only with zero radiation and zero compression, making it the first-line choice for expectant and nursing mothers.',
      },
      {
        question: 'Can Sonomammography completely replace Mammography after age 40?',
        answer:
          'No — ultrasound excels at cysts and dense lumps, while Mammography/3D DBT detects tiny microcalcifications ultrasound can miss. After 40, combining both gives the most thorough protection.',
      },
      {
        question: 'Is Sonomammography painful or uncomfortable?',
        answer:
          'Not at all — warm gel and light handheld transducer gliding involve zero squeezing paddles or X-ray positioning.',
      },
      {
        question: 'How fast do I get my Sonomammography report?',
        answer:
          'Our female MD Radiologist shares calm verbal clarity immediately after the scan and releases your structured ACR BI-RADS PDF within 30–60 minutes.',
      },
      {
        question: 'Do I need to skip deodorant for Sonomammography alone?',
        answer:
          'No — deodorant restrictions apply only to X-ray Mammography/DBT. For ultrasound alone, just avoid oily creams on the chest area.',
      },
      {
        question: 'Does Sonomammography check the underarm lymph nodes too?',
        answer:
          'Yes — bilateral axillary lymph node architecture is evaluated routinely as part of every comprehensive Sonomammography study.',
      },
    ],
    relatedSlugs: ['mammography', '3d-mammography', 'breast-diagnostics'],
    lastReviewed: '2026-12-24',
  },

  // ── 4. BREAST CANCER SCREENING ───────────────────────────────────────────
  {
    slug: 'breast-cancer-screening',
    keyword: 'Breast Cancer Screening',
    secondaryKeywords: [
      'breast screening',
      'annual breast checkup',
      'early breast cancer detection',
      'dense breast screening package',
      'high risk breast screening',
    ],
    metaTitle: 'Breast Cancer Screening & Dual 3D Packages | Henotic',
    metaDescription:
      'Risk-stratified Breast Cancer Screening & annual Breast Screening packages from ₹2,500. 3D DBT + Sonomammography, BI-RADS & BRCA genomics link. Female-led suites.',
    h1: 'Breast Cancer Screening & Annual Preventive Breast Checkup',
    heroSubtitle:
      'Consolidating Breast Cancer Screening & Breast Screening inside ACR/NCCN risk-stratified dual-modality pathways for asymptomatic, dense-breast, and high-risk women.',
    eyebrow: 'Preventive Oncology Pillar · Consolidates 2 Screening Keywords · 95–99% Early Survival',
    intro:
      'Breast cancer is the most common cancer among Indian women — yet Stage 0/I detection transforms outcomes dramatically, with 5-year survival exceeding 95–99%. Our preventive wing turns a postponed task into a calm, empowering 20–35 minute annual ritual pairing age-matched imaging with ACR density grading and hereditary counseling links.',
    quickAnswer:
      'Breast Cancer Screening at Henotic Diagnostics follows ACR/NCCN risk-stratified protocols starting at ₹2,500 (Digital Mammography Only), ₹3,500 (Bilateral Sonomammography), and ₹4,999 (Dual 3D DBT + Sonomammography). Conducted inside 100% female-led private suites with AERB low-dose compliance, it catches Stage 0/I changes years before palpable lumps appear and links seamlessly to BRCA1/2 NGS counseling.',
    primaryImage: {
      url: BREAST_IMAGES.screeningConsult,
      alt: 'Compassionate female physician discussing annual Breast Cancer Screening',
      caption: 'Risk-stratified preventive breast screening led exclusively by female physicians.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,500',
    defaultPillarId: 'screening-diagnostics',
    featuredPackageCodes: ['BRS-PKG-03', 'BRS-PKG-02', 'BRS-PKG-01', 'BRS-PKG-04'],
    highlightedServiceSlugs: ['breast-cancer-screening', 'breast-screening'],
    collectionMode: 'center',
    whoShouldBook: [
      'Healthy asymptomatic women aged 40–74 completing structured annual screening',
      'Women with first-degree family history (mother, sister, daughter) of breast/ovarian cancer',
      'BRCA1/2 mutation carriers or women with prior chest radiation / atypical biopsy',
      'Mothers and daughters scheduling calm preventive wellness baselines together',
    ],
    sections: [
      {
        heading: 'Age- & Risk-Stratified Screening Decades',
        body: 'Under age 40 focuses on radiation-free Sonomammography baselines (or earlier imaging for strong family history). From age 40 onward, annual Digital or 3D DBT Mammography detects microscopic Stage 0 DCIS calcifications years before lumps become palpable.',
      },
      {
        heading: 'Dual-Modality Dense-Breast Protection in One Morning',
        body: 'Roughly half of Indian women carry dense breast tissue (ACR Type C/D). Pairing 3D DBT (calcification clarity) with high-frequency Sonomammography (cyst and hidden-mass detection) yields maximum early-stage sensitivity without fragmented multi-clinic trips.',
      },
      {
        heading: 'Calm Follow-Up & Hereditary BRCA1/2 Genomics Link',
        body: 'Normal BI-RADS 1/2 exams receive annual reminder intervals and permanent PACS archival. High-risk families gain seamless access to Henotic’s CAP/CLIA oncology genomics desk for hereditary BRCA1/2, PALB2, and personalized risk counseling.',
      },
    ],
    preparation: [
      'Book routine preventive screening between Days 7–10 after your period starts.',
      'Skip deodorant, antiperspirants, talcum powder, and body lotion if DBT/FFDM is included.',
      'Share close family cancer history and age at diagnosis for accurate risk stratification.',
      'Bring prior breast imaging PDFs or films for longitudinal interval comparison.',
    ],
    faqs: [
      {
        question: 'At what age should Indian women begin routine Breast Screening?',
        answer:
          'Monthly self-awareness starts around age 20, periodic ultrasound baselines in the 30s (earlier if family history exists), and annual Mammography / 3D DBT from age 40.',
      },
      {
        question: 'I feel completely healthy with zero lumps — why still screen?',
        answer:
          'Early Stage 0/I breast changes rarely cause pain or palpable lumps. Preventive screening finds microscopic shifts years earlier when care is gentlest and most curative.',
      },
      {
        question: 'When should high-risk women start Breast Cancer Screening?',
        answer:
          'With a strong family history, clinicians often begin 10 years earlier than the youngest affected first-degree relative’s diagnosis age, discussing ultrasound, MRI, and BRCA counseling.',
      },
      {
        question: 'What happens if screening returns BI-RADS 0 or BI-RADS 4?',
        answer:
          'BI-RADS 0 simply requests an extra spot view or ultrasound. BI-RADS 4 triggers calm same-week coordination for minimally invasive guided FNAC or core biopsy — many findings remain benign.',
      },
      {
        question: 'Are corporate or family dual-screening slots available?',
        answer:
          'Yes — mothers, daughters, and corporate wellness cohorts can schedule coordinated private morning slots inside our dedicated women’s lounge.',
      },
      {
        question: 'Do you issue invoices eligible for preventive tax deduction?',
        answer:
          'Yes — itemized GST invoices for preventive health screening packages support Section 80D wellness documentation where applicable.',
      },
    ],
    relatedSlugs: ['3d-mammography', 'mammography', 'breast-diagnostics'],
    lastReviewed: '2026-12-24',
  },

  // ── 5. BREAST DIAGNOSTICS ────────────────────────────────────────────────
  {
    slug: 'breast-diagnostics',
    keyword: 'Breast Diagnostics',
    secondaryKeywords: [
      'breast lump evaluation',
      'triple assessment breast clinic',
      'nipple discharge scan',
      'guided breast biopsy fnac',
      'symptomatic breast imaging',
    ],
    metaTitle: 'Breast Diagnostics & Lump Workup | Triple Assessment | Henotic',
    metaDescription:
      'Priority same-day Breast Diagnostics for lumps, pain, dimpling or discharge. Targeted 3D DBT, Ultrasound Elastography & on-site guided FNAC/biopsy MD review.',
    h1: 'Breast Diagnostics — Priority Triple-Assessment Workup',
    heroSubtitle:
      'Fast-track symptomatic evaluation uniting targeted 3D DBT problem-solving views, high-res Sonomammography/Elastography, and on-site MD Pathology guided FNAC/biopsy.',
    eyebrow: 'Triple-Assessment Pillar · Priority Same-Day Slots · Radiology + Pathology Board',
    intro:
      'Discovering a new lump, focal pain, skin puckering, or nipple discharge should never mean waiting weeks across fragmented clinics. Our Breast Diagnostics hub brings senior female radiologist Dr. Prathibha Patil and MD pathologist Dr. Amulya Patil together under one roof for calm, definitive same-day diagnostic clarity.',
    quickAnswer:
      'Breast Diagnostics at Henotic Diagnostics provides priority same-day Triple-Assessment workup from ₹5,499 for palpable lumps, focal pain, nipple discharge, or external screening recalls. Combining targeted 3D DBT, high-resolution Ultrasound with Color Doppler & Elastography, immediate female MD bedside counseling, and on-site guided FNAC/core biopsy eliminates anxious multi-clinic delays.',
    primaryImage: {
      url: BREAST_IMAGES.breastCareBoard,
      alt: 'Multidisciplinary female radiologist and pathologist reviewing diagnostic breast imaging',
      caption: 'Integrated Radiology + Pathology Triple-Assessment board inside one private wing.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹3,500',
    defaultPillarId: 'screening-diagnostics',
    featuredPackageCodes: ['BRS-PKG-04', 'BRS-PKG-03', 'BRS-PKG-01', 'BRS-PKG-02'],
    highlightedServiceSlugs: ['breast-diagnostics'],
    collectionMode: 'center',
    whoShouldBook: [
      'Anyone discovering a new or changing breast lump, thickening, or firm nodule',
      'Nipple inversion, spontaneous single-duct/bloody discharge, or skin dimpling',
      'Patients recalled from an external camp or 2D mammogram for a second opinion',
      'Women needing coordinated imaging + pathology before surgical consultation',
    ],
    sections: [
      {
        heading: 'Problem-Solving Dual Imaging Without Fragmented Delays',
        body: 'Symptomatic evaluations combine targeted spot-magnification 3D DBT views with focused high-frequency ultrasound, Color Doppler, and stiffness Elastography. Clock-face surgical landmarks and margins are mapped accurately during one single-morning appointment.',
      },
      {
        heading: 'Immediate Bedside Clarity (8 in 10 Lumps Are Benign)',
        body: 'Roughly 80% of evaluated breast lumps prove completely harmless — simple fluid cysts, fibroadenomas, or hormonal shifts. Hearing calm, transparent insight directly from our female MD Radiologist before leaving removes days of needless worry.',
      },
      {
        heading: 'Seamless Guided FNAC, Core Biopsy & Oncology Biomarkers',
        body: 'When tissue certainty is advised (BI-RADS 4/5), our team coordinates ultrasound-guided FNAC or core needle biopsy right on-site alongside Dr. Amulya Patil (MD, DNB Pathology), with ISO 15189 histopathology and ER/PR/HER2 biomarker readiness.',
      },
    ],
    preparation: [
      'Do NOT wait for your next period cycle if you feel a definite new lump — book promptly.',
      'Skip deodorant, powder, and lotions if targeted Mammography/DBT views are planned.',
      'Bring your gynecologist/surgeon referral and all prior breast scans or biopsy reports.',
      'Inform our team about any blood thinners (only relevant if biopsy is discussed).',
    ],
    faqs: [
      {
        question: 'Most breast lumps feel frightening — are they usually cancerous?',
        answer:
          'No — approximately 8 out of 10 evaluated breast lumps turn out to be completely benign (fluid cysts, fibroadenomas, or benign hormonal tissue). Prompt diagnostic imaging provides rapid reassurance.',
      },
      {
        question: 'Do you perform Ultrasound-Guided FNAC or Core Biopsy on-site?',
        answer:
          'Yes — whenever imaging warrants tissue confirmation, Dr. Prathibha Patil and Dr. Amulya Patil coordinate minimally invasive ultrasound-guided FNAC or core biopsy right inside Henotic Diagnostics.',
      },
      {
        question: 'Should I wait until my period ends to check a new lump?',
        answer:
          'No — unlike routine screening, any definite new lump, nipple discharge, or skin dimpling should be evaluated promptly without waiting for cycle timing.',
      },
      {
        question: 'Can you evaluate bloody or spontaneous nipple discharge?',
        answer:
          'Yes — targeted high-resolution retroareolar ultrasound, Color Doppler, and diagnostic DBT views evaluate intraductal changes carefully alongside cytology options when needed.',
      },
      {
        question: 'How fast are Breast Diagnostics imaging vs biopsy reports?',
        answer:
          'Imaging (DBT + Ultrasound) returns same day with immediate bedside explanation. Cytology/FNAC typically takes 24–48 hours; core needle histopathology takes 3–5 working days.',
      },
      {
        question: 'Can I bring prior external mammogram films for a second opinion?',
        answer:
          'Yes — carrying prior DICOM CDs, film sheets, and written reports lets our team compare changes precisely and avoid unnecessary repeat radiation or biopsies.',
      },
    ],
    relatedSlugs: ['sonomammography', '3d-mammography', 'breast-cancer-screening'],
    lastReviewed: '2026-12-24',
  },
];
