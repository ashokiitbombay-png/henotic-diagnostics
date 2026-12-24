import type { UltrasoundPageContent } from './types';
import { SONO_CDN_IMAGES, SONOGRAPHY_CORE_FAQS } from './data';

export const ULTRASOUND_HERO_SERP_IMAGE = SONO_CDN_IMAGES.heroUltrasound;

export const ULTRASOUND_CORE_PILLAR_LINKS = [
  { label: 'Ultrasound Scan', href: '/services/ultrasound-sonography/ultrasound-scan' },
  { label: 'Whole Abdomen Ultrasound', href: '/services/ultrasound-sonography/whole-abdomen-ultrasound' },
  { label: 'Pelvic Ultrasound', href: '/services/ultrasound-sonography/pelvic-ultrasound' },
  { label: 'KUB, Kidney & Prostate', href: '/services/ultrasound-sonography/kub-kidney-prostate-ultrasound' },
  { label: 'Scrotal, Groin & Hernia', href: '/services/ultrasound-sonography/scrotal-groin-hernia-ultrasound' },
  { label: 'Thyroid, Neck & Parotid', href: '/services/ultrasound-sonography/thyroid-neck-parotid-ultrasound' },
  { label: 'Breast & Axilla Ultrasound', href: '/services/ultrasound-sonography/breast-axilla-ultrasound' },
  { label: 'MSK, Soft Tissue & Vascular', href: '/services/ultrasound-sonography/msk-soft-tissue-vascular-ultrasound' },
  { label: 'Guided FNAC & Biopsy', href: '/services/ultrasound-sonography/ultrasound-guided-fnac-biopsy' },
];

/**
 * 9 canonical, non-cannibalizing Ultrasound & Sonography clinical pillar pages
 * consolidating all 34 legacy flat `/services/*` keywords into a 4-level silo.
 */
export const STATIC_ULTRASOUND_PAGES: UltrasoundPageContent[] = [
  {
    slug: 'ultrasound-scan',
    keyword: 'Ultrasound Scan',
    secondaryKeywords: [
      'ultrasound',
      'sonography',
      'usg scan',
      'ultrasonography near me',
      'ultrasound scan cost',
      'sonography centre',
    ],
    metaTitle: 'Ultrasound Scan & Sonography (34 USG Scans) | Henotic',
    metaDescription:
      'Book same-day Ultrasound Scan & PCPNDT-compliant Sonography (34 USG scans) from ₹1,200. High-resolution 2–18 MHz Doppler, TI-RADS/BI-RADS & MD reports in 20–45 min.',
    h1: 'Ultrasound Scan & Clinical Sonography (34 USG Scans)',
    heroSubtitle:
      'Radiation-free real-time diagnostic imaging across abdomen, pelvis, KUB, thyroid, breast, MSK, Doppler, and USG-guided FNAC/biopsy — MD Radiologist signed in 20–45 minutes.',
    eyebrow: 'Primary Pillar · 34 Diagnostic & Guided USG Scans',
    intro:
      'An Ultrasound Scan (also called Sonography or USG) uses high-frequency sound waves (2–18 MHz) and spectral Color Doppler to visualize internal organs, soft tissues, and real-time blood flow with zero ionizing radiation. At Henotic Diagnostics, every examination is performed and reported by senior MD Radiologists on calibrated GE Voluson & Philips EPIQ class platforms.',
    quickAnswer:
      'An Ultrasound Scan (Sonography / USG Scan) at Henotic Diagnostics is a painless, radiation-free diagnostic test starting from ₹1,200 covering 34 scans including Whole Abdomen, Pelvis, KUB, Thyroid (TI-RADS), Breast (BI-RADS), MSK, Vascular Doppler, TVS/TRUS, and Guided FNAC/Biopsy. Printed plates and MD Radiologist PDFs are delivered within 20–45 minutes under strict PCPNDT compliance.',
    primaryImage: {
      url: SONO_CDN_IMAGES.heroUltrasound,
      alt: 'High-resolution Ultrasound Scan and clinical sonography suite at Henotic Diagnostics',
      caption: 'PCPNDT-compliant multi-frequency Ultrasound Scan suite (2–18 MHz) with Color Doppler.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,200',
    defaultCategoryId: 'all',
    featuredPackageCodes: ['USG-PKG-ABD', 'USG-PKG-NECK', 'USG-PKG-WOMENS', 'USG-PKG-GUIDED'],
    highlightedServiceIds: ['ultrasound', 'sonography', 'usg-scan'],
    whoShouldBook: [
      'Patients needing first-line radiation-free evaluation of pain, swelling, lumps, or abnormal blood tests',
      'Preventive health checkup seekers booking Whole Abdomen & Pelvis screening from ₹1,800',
      'Women requiring private Breast, Axilla, Pelvic, or TVS sonography with female radiologist option',
      'Patients referred for urgent KUB stone, testicular torsion, DVT clot, or hernia assessment',
      'Clinician referrals for ultrasound-guided FNAC, core needle biopsy, or diagnostic aspiration',
    ],
    sections: [
      {
        heading: 'Why Choose Multi-Frequency Ultrasound & Sonography First?',
        body: 'Unlike X-rays or CT scans, diagnostic ultrasound exposes patients to zero ionizing radiation, making it safe for children, pregnant patients, and serial disease monitoring. Broadband 2–18 MHz curvilinear, linear, and endocavitary transducers let our MD Radiologists pivot seamlessly from deep liver and kidney assessment to sub-millimeter thyroid nodules and dynamic tendon glides.',
      },
      {
        heading: 'Standardized MD Radiology Reporting (TI-RADS, BI-RADS & PVR)',
        body: 'Every Henotic Diagnostics sonography report replaces vague descriptions with structured clinical scoring: fatty liver Grades I–III, exact stone dimensions in millimeters, pre- and post-void residual (PVR) bladder volumes, ACR TI-RADS (TR1–TR5) thyroid stratification, and ACR BI-RADS (0–6) breast classification — enabling physicians to act immediately.',
      },
      {
        heading: 'PCPNDT Governance, Female Radiologists & Same-Day Reports',
        body: 'Our Sector 15 Kharghar flagship center and regional partner network strictly follow MoHFW PCPNDT Act guidelines, sterile probe disinfection protocols, and private suite dignity with a chaperone for intimate scans. Most diagnostic ultrasound reports are signed by an MD Radiologist and delivered via WhatsApp PDF and printed plates in 20–45 minutes.',
      },
    ],
    preparation: [
      'Abdominal scans require 6–8 hours fasting; Pelvic & KUB scans require 1 liter of plain water 1 hour prior.',
      'Thyroid, Breast, Neck, Scrotal, Groin, MSK, Vascular (limb), and Soft Tissue scans require zero fasting.',
      'Carry your doctor prescription, prior scan reports, and valid government photo ID for PCPNDT-regulated scans.',
      'Request a female radiologist during booking for Breast, Axilla, Pelvic, or Transvaginal (TVS) studies.',
    ],
    faqs: SONOGRAPHY_CORE_FAQS,
    relatedSlugs: [
      'whole-abdomen-ultrasound',
      'pelvic-ultrasound',
      'kub-kidney-prostate-ultrasound',
      'thyroid-neck-parotid-ultrasound',
      'breast-axilla-ultrasound',
      'ultrasound-guided-fnac-biopsy',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'whole-abdomen-ultrasound',
    keyword: 'Whole Abdomen Ultrasound',
    secondaryKeywords: [
      'whole abdomen sonography',
      'abdominal ultrasound',
      'abdomen pelvis ultrasound',
      'upper abdomen sonography',
      'lower abdomen sonography',
      'fatty liver ultrasound',
    ],
    metaTitle: 'Whole Abdomen Ultrasound & Pelvis USG (₹1,800) | Henotic',
    metaDescription:
      'Whole Abdomen Ultrasound covering liver, gallbladder, pancreas, spleen, kidneys, bladder PVR & pelvis. Includes upper/lower abdomen sonography with MD reports in 20–45 min.',
    h1: 'Whole Abdomen Ultrasound, Upper & Lower Abdomen Sonography',
    heroSubtitle:
      'Complete multi-organ abdominal & pelvic USG evaluating fatty liver grading, gallstones, CBD, pancreas, spleen, kidneys, appendix, and bladder PVR from ₹1,800.',
    eyebrow: 'Abdomen & Pelvis · 6 Consolidated Clinical Scans',
    intro:
      'Whole Abdomen Ultrasound combines fasting upper-abdominal hepatobiliary imaging with full-bladder lower abdominal and pelvic assessment in one single visit. Whether your doctor ordered an Abdominal Ultrasound, Abdomen Pelvis USG, Upper Abdomen Sonography, or Lower Abdomen Sonography, our dual-probe protocol delivers quantitative organ metrics in 20–30 minutes.',
    quickAnswer:
      'A Whole Abdomen Ultrasound (Whole Abdomen Sonography / Abdomen Pelvis USG) at Henotic Diagnostics costs ₹1,800–₹2,600 and evaluates the liver, gallbladder, bile ducts, pancreas, spleen, kidneys, urinary bladder with PVR, and pelvic organs. Prepare with a 6–8 hour fast plus 1 liter of water 1 hour prior for MD-signed results in 20–45 minutes.',
    primaryImage: {
      url: SONO_CDN_IMAGES.ultrasoundSuite,
      alt: 'Whole Abdomen Ultrasound console evaluating liver, gallbladder, kidneys, and pelvis',
      caption: 'Curvilinear 2–5 MHz Whole Abdomen & Pelvis Ultrasound with Color Doppler.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,400',
    defaultCategoryId: 'abdomen-pelvis',
    featuredPackageCodes: ['USG-PKG-ABD', 'USG-PKG-NECK', 'USG-PKG-WOMENS', 'USG-PKG-GUIDED'],
    highlightedServiceIds: [
      'whole-abdomen-ultrasound',
      'whole-abdomen-sonography',
      'abdominal-ultrasound',
      'abdomen-pelvis-ultrasound',
      'upper-abdomen-sonography',
      'lower-abdomen-sonography',
    ],
    whoShouldBook: [
      'Persistent acidity, bloating, right upper quadrant pain, nausea, or post-meal discomfort',
      'Elevated liver enzymes (SGOT, SGPT, bilirubin, ALP) or metabolic fatty liver screening',
      'Suspected gallstones, biliary sludge, pancreatitis, or kidney/ureteric stones',
      'Annual master health checkups needing non-invasive multi-organ baseline measurements',
      'Shifting lower abdominal pain, suspected appendicitis, free fluid (ascites), or fever workup',
    ],
    sections: [
      {
        heading: 'Upper Abdomen vs Lower Abdomen vs Whole Abdomen Ultrasound',
        body: 'Upper Abdomen Sonography focuses strictly on the liver, gallbladder, common bile duct, pancreas, and spleen (fasting only, no full bladder). Lower Abdomen Sonography assesses the bladder, uterus/ovaries or prostate, and right iliac fossa appendix zone (full bladder, no fasting). Whole Abdomen Ultrasound unifies both protocols seamlessly so multi-quadrant symptoms are evaluated in a single appointment.',
      },
      {
        heading: 'Quantitative Fatty Liver, Gallstone & Portal Vein Metrics',
        body: 'Reports document exact craniocaudal liver span, standardized Grade I–III hepatic steatosis (MASLD/NAFLD), gallbladder wall thickness, stone count and diameter, CBD caliber in millimeters, and Color Doppler portal vein patency. Referring physicians receive crisp annotated plates that pair directly with LFT, KFT, amylase, and lipase blood work.',
      },
      {
        heading: 'Graded-Compression Bowel & Iliac Fossa Sweep',
        body: 'When lower quadrant tenderness is present, our radiologists supplement the standard 2–5 MHz curvilinear sweep with a high-resolution 7–12 MHz linear transducer using gentle graded compression over the right iliac fossa to check for appendiceal inflammation, mesenteric lymph nodes, or localized fluid collections.',
      },
    ],
    preparation: [
      'Fast strictly for 6–8 hours from food, milk, tea, coffee, or juice (plain water sips allowed).',
      'Drink 4–5 glasses (≈1 liter) of plain water 1 hour before scan and hold urine for pelvic/PVR imaging.',
      'Avoid carbonated drinks and heavy fried meals the evening before to minimize bowel gas.',
      'Bring prior ultrasound/CT reports, LFT/KFT labs, prescription, and valid government photo ID.',
    ],
    faqs: [
      {
        question: 'What is the cost of Whole Abdomen Ultrasound vs Upper/Lower Abdomen Sonography?',
        answer:
          'Whole Abdomen & Pelvis Ultrasound starts at ₹1,800 (package tariff, MRP ₹2,600), while targeted Upper Abdomen Sonography and Lower Abdomen Sonography start from ₹1,400 each.',
      },
      {
        question: 'Why do I need both fasting and a full bladder for Whole Abdomen Ultrasound?',
        answer:
          'Fasting keeps the gallbladder distended with bile and reduces bowel gas so stones, polyps, and pancreas are clearly visible. A full urinary bladder acts as a clear acoustic window to inspect pelvic organs and accurately measure post-void residual urine.',
      },
      {
        question: 'Can Whole Abdomen Ultrasound detect fatty liver, gallstones, and kidney stones?',
        answer:
          'Yes. It reliably grades fatty liver (Grades I–III), detects gallstones and gallbladder sludge, measures common bile duct dilation, identifies kidney stones and hydronephrosis, and screens for cysts, splenomegaly, and free fluid.',
      },
      {
        question: 'Should I take my regular BP or thyroid tablets before a fasting abdomen scan?',
        answer:
          'Yes, swallow essential blood-pressure or thyroid tablets with a small sip of plain water. Check with your doctor if you take diabetes medications or insulin during fasting.',
      },
      {
        question: 'Does Whole Abdomen Ultrasound include the appendix and uterus/prostate?',
        answer:
          'Yes. Whole Abdomen & Pelvis scans include pelvic organ assessment (uterus/ovaries in women, prostate and PVR in men) plus targeted iliac fossa evaluation when clinically indicated.',
      },
      {
        question: 'How soon do I get my Whole Abdomen Sonography report?',
        answer:
          'MD Radiologist-verified printed plates and digital WhatsApp/email PDFs are delivered within 20–45 minutes after completion of the scan.',
      },
    ],
    relatedSlugs: [
      'ultrasound-scan',
      'pelvic-ultrasound',
      'kub-kidney-prostate-ultrasound',
      'thyroid-neck-parotid-ultrasound',
      'ultrasound-guided-fnac-biopsy',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'pelvic-ultrasound',
    keyword: 'Pelvic Ultrasound',
    secondaryKeywords: [
      'transvaginal ultrasound',
      'tvs scan',
      'transrectal ultrasound',
      'trus scan',
      'pelvis sonography',
      'endometrial thickness ultrasound',
    ],
    metaTitle: 'Pelvic Ultrasound, TVS & TRUS Endocavitary Scan | Henotic',
    metaDescription:
      'High-resolution Pelvic Ultrasound, Transvaginal (TVS) & Transrectal (TRUS) scans from ₹1,400. Private suites, sterile single-use sheaths & female radiologist availability.',
    h1: 'Pelvic Ultrasound, Transvaginal (TVS) & Transrectal (TRUS)',
    heroSubtitle:
      'Comprehensive transabdominal pelvic mapping plus high-resolution sterile endocavitary TVS (gynecology & fertility) and TRUS (prostate zonal) imaging.',
    eyebrow: 'Pelvis & Endocavitary · 3 Specialized Protocols',
    intro:
      'Pelvic Ultrasound offers two complementary diagnostic windows: comfortable transabdominal scanning through a full urinary bladder, and high-resolution endocavitary probes — Transvaginal Ultrasound (TVS) for female gynecologic/fertility precision and Transrectal Ultrasound (TRUS) for prostate zonal anatomy. Every exam prioritizes patient dignity, single-use sterile probe covers, and MD Radiologist supervision.',
    quickAnswer:
      'A Pelvic Ultrasound at Henotic Diagnostics starts from ₹1,400 (transabdominal full-bladder) and includes specialized Transvaginal Ultrasound (TVS, ₹1,800–₹2,600) and Transrectal Ultrasound (TRUS, ₹2,400–₹3,500) performed with an empty bladder and sterile-sheathed probes. Female radiologists and trained chaperones ensure complete privacy with 20–45 minute MD reports.',
    primaryImage: {
      url: SONO_CDN_IMAGES.anomalyScanSuite,
      alt: 'Private Pelvic Ultrasound and Transvaginal TVS sonography room at Henotic Diagnostics',
      caption: 'Sterile-sheathed endocavitary TVS/TRUS and transabdominal Pelvic Ultrasound suite.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,400',
    defaultCategoryId: 'abdomen-pelvis',
    featuredPackageCodes: ['USG-PKG-WOMENS', 'USG-PKG-ABD', 'USG-PKG-NECK', 'USG-PKG-GUIDED'],
    highlightedServiceIds: ['pelvic-ultrasound', 'transvaginal-ultrasound', 'transrectal-ultrasound'],
    whoShouldBook: [
      'Women with irregular, painful, or heavy menstrual bleeding, PCOS symptoms, or suspected fibroids',
      'Fertility patients needing antral follicle count (AFC), endometrial thickness, or ovulation tracking',
      'Early pregnancy confirmation or pelvic pain/bleeding evaluation (strictly PCPNDT compliant)',
      'Patients with suspected ovarian cysts, endometrial polyps, endometriosis, or hydrosalpinx',
      'Men requiring detailed TRUS prostate peripheral/transitional zone, PSA, or ejaculatory duct mapping',
    ],
    sections: [
      {
        heading: 'Transabdominal Pelvic Ultrasound vs Transvaginal (TVS)',
        body: 'Transabdominal Pelvic Ultrasound uses a 2–5 MHz probe over the lower abdomen with a comfortably full bladder to survey larger pelvic structures and free fluid. Transvaginal Ultrasound (TVS) uses a slender 5–9 MHz endocavitary probe with an empty bladder positioned close to the uterus and ovaries — capturing markedly sharper endometrial, polyp, small fibroid, and follicle detail.',
      },
      {
        heading: 'High-Resolution Transrectal Ultrasound (TRUS) for Prostate Zones',
        body: 'When serum PSA is elevated or male fertility workup indicates low ejaculate volume, standard abdominal prostate views may miss subtle zonal pathology. Bi-plane 5–9 MHz TRUS clearly resolves the prostate peripheral and transitional zones, capsule integrity, seminal vesicles, and ejaculatory ducts to guide urologists accurately.',
      },
      {
        heading: 'Strict Privacy, Infection Control & Female Radiologist Option',
        body: 'Every endocavitary TVS and TRUS probe undergoes high-level disinfection between patients and is covered with a fresh single-use sterile sheath and sterile gel packet. A female chaperone is always present for TVS exams, and female MD Radiologists are available upon advance request at 08879327184.',
      },
    ],
    preparation: [
      'Transabdominal Pelvic Ultrasound: Drink 4–5 glasses (≈1 liter) of plain water 1 hour prior and hold urine.',
      'Transvaginal (TVS) Ultrasound: Empty your bladder completely right before entering the room; no fasting needed.',
      'Transrectal (TRUS) Ultrasound: Empty bladder and pass stools naturally before arrival; follow any urologist enema advice.',
      'Bring doctor prescription, prior scan plates, LMP date (for women), and valid government photo ID.',
    ],
    faqs: [
      {
        question: 'Is Transvaginal Ultrasound (TVS) painful or unsafe?',
        answer:
          'TVS is safe, radiation-free, and generally painless — you may feel mild brief pressure. A slender, lubricated, sterile-sheathed probe is used gently in a private suite with a female chaperone present.',
      },
      {
        question: 'Should my bladder be full or empty for a Pelvic Ultrasound?',
        answer:
          'Transabdominal Pelvic Ultrasound requires a comfortably full bladder (1 liter of water 1 hour before scan). Transvaginal (TVS) and Transrectal (TRUS) exams require a completely empty bladder.',
      },
      {
        question: 'Can I book both Pelvic Ultrasound and Breast Ultrasound in one visit?',
        answer:
          'Yes. Our Women’s Imaging package (₹2,900) pairs bilateral ACR BI-RADS Breast + Axilla Ultrasound with Pelvic or TVS assessment during the same appointment.',
      },
      {
        question: 'How is TRUS different from a regular transabdominal Prostate Ultrasound?',
        answer:
          'Abdominal prostate ultrasound measures overall gland volume and PVR non-invasively through the lower abdomen. TRUS places a high-frequency bi-plane probe internally for sharp peripheral/transitional zone, seminal vesicle, and ejaculatory duct detail.',
      },
      {
        question: 'What conditions can Pelvic & TVS Ultrasound diagnose?',
        answer:
          'Uterine fibroids, adenomyosis, endometrial polyps or hyperplasia, PCOS morphology, simple vs endometriotic ovarian cysts, pelvic inflammatory fluid, and early intrauterine pregnancy viability.',
      },
      {
        question: 'How quickly are Pelvic, TVS, and TRUS reports delivered?',
        answer:
          'Printed plates and MD Radiologist-signed PDF reports are shared via WhatsApp and email within 20–45 minutes.',
      },
    ],
    relatedSlugs: [
      'ultrasound-scan',
      'whole-abdomen-ultrasound',
      'kub-kidney-prostate-ultrasound',
      'breast-axilla-ultrasound',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'kub-kidney-prostate-ultrasound',
    keyword: 'KUB Ultrasound',
    secondaryKeywords: [
      'kidney ultrasound',
      'prostate ultrasound',
      'renal stone scan',
      'pvr ultrasound',
      'kub sonography',
      'bph prostate scan',
    ],
    metaTitle: 'KUB Ultrasound, Kidney & Prostate Scan (PVR) | Henotic',
    metaDescription:
      'KUB Ultrasound, Kidney Stone Scan & Prostate Volume/PVR from ₹1,200. Radiation-free ureteric jet Color Doppler & hydronephrosis grading with 20–45 min MD reports.',
    h1: 'KUB Ultrasound, Kidney Stone & Prostate Volume (PVR) Scan',
    heroSubtitle:
      'Complete renal-tract evaluation tracking bilateral kidney stones, hydronephrosis, ureteric jets, bladder wall thickening, BPH prostate size, and post-void residual urine.',
    eyebrow: 'Urology & Renal Tract · 3 Dedicated Scans',
    intro:
      'KUB Ultrasound (Kidney, Ureter & Bladder) is the preferred radiation-free first-line investigation for flank pain, suspected renal stones, urinary tract infections, elevated creatinine, and prostate enlargement. Our urologic imaging suite combines focused Kidney Ultrasound, full-bladder KUB with Doppler twinkling artifact detection, and quantitative Prostate Volume + PVR assessment.',
    quickAnswer:
      'A KUB Ultrasound at Henotic Diagnostics costs ₹1,500–₹2,200 (isolated Kidney Ultrasound from ₹1,200; Prostate Ultrasound from ₹1,400) and evaluates renal stones, hydronephrosis, ureters, bladder wall, prostate volume (cc), and post-void residual (PVR) urine without radiation or contrast dye. Drink 1 liter of water 1 hour prior for 20–45 minute MD reports.',
    primaryImage: {
      url: SONO_CDN_IMAGES.labImagingWing,
      alt: 'KUB Ultrasound, kidney stone, and prostate volume Doppler scan suite',
      caption: 'Radiation-free KUB, Kidney & Prostate Volume/PVR Ultrasound with Color Doppler.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,200',
    defaultCategoryId: 'kub-urology',
    featuredPackageCodes: ['USG-PKG-ABD', 'USG-PKG-NECK', 'USG-PKG-WOMENS', 'USG-PKG-GUIDED'],
    highlightedServiceIds: ['kub-ultrasound', 'kidney-ultrasound', 'prostate-ultrasound'],
    whoShouldBook: [
      'Acute or recurrent flank-to-groin colicky pain raising suspicion for kidney or ureteric stones',
      'Elevated serum creatinine, blood urea, reduced eGFR, proteinuria, or contrast-allergy patients',
      'Blood in urine (hematuria), painful urination, burning sensation, or recurrent UTIs',
      'Men aged 45+ experiencing weak stream, nocturia, hesitancy, dribbling, or elevated PSA',
      'Serial follow-up of known renal calculi, hydronephrosis, cortical cysts, or BPH treatment',
    ],
    sections: [
      {
        heading: 'Kidney Ultrasound vs Full KUB Ultrasound vs Prostate Scan',
        body: 'An isolated Kidney Ultrasound examines renal size, cortical thickness, cysts, parenchymal disease, and calyceal stones. KUB Ultrasound expands downward along both ureters and vesicoureteric junctions into the distended bladder with pre- and post-void residual (PVR) calculation. Prostate Ultrasound quantifies gland volume (cc), median lobe intravesical protrusion (IPP), and bladder outlet effects.',
      },
      {
        heading: 'Color Doppler Twinkling Artifact & Ureteric Urine Jets',
        body: 'Small non-shadowing renal and VUJ stones are easily overlooked on greyscale alone. Our radiologists activate Color Doppler twinkling artifact detection and observe symmetrical bilateral ureteric urine jets inside the bladder — giving urologists stronger confirmation of obstruction before recommending medical expulsion therapy or CT-KUB.',
      },
      {
        heading: 'Safe Alternative When Serum Creatinine Is High',
        body: 'Unlike contrast-enhanced CT scans, KUB and Kidney Ultrasound require zero iodinated dye and zero radiation — making them completely safe for patients with chronic kidney disease, diabetic nephropathy, pregnancy, or severe contrast allergy.',
      },
    ],
    preparation: [
      'No fasting is required for Kidney, KUB, or Prostate Ultrasound — eat normally.',
      'For KUB & Prostate scans, drink 4–5 glasses (≈1 liter) of plain water 1 hour prior and hold urine.',
      'Mid-examination, our staff will direct you to empty your bladder so we can accurately measure PVR volume.',
      'Carry recent KFT/creatinine, urine routine, PSA results, and any prior stone/CT-KUB reports.',
    ],
    faqs: [
      {
        question: 'How fast can I detect a kidney stone with KUB Ultrasound?',
        answer:
          'You receive same-day appointments, a 15–20 minute painless scan, and an MD-signed report with stone size (mm), location, and hydronephrosis grade in 20–45 minutes.',
      },
      {
        question: 'What is Post-Void Residual (PVR) urine on a KUB / Prostate report?',
        answer:
          'PVR measures how much urine remains inside the bladder immediately after urinating. Elevated PVR helps urologists diagnose prostate enlargement (BPH), urethral stricture, or incomplete bladder emptying.',
      },
      {
        question: 'Do I need to fast for a Kidney or KUB Ultrasound?',
        answer:
          'No fasting is required for standalone Kidney, KUB, or Prostate Ultrasound — simply drink 1 liter of plain water 1 hour prior for KUB and Prostate scans.',
      },
      {
        question: 'Can Ultrasound catch every tiny ureteric stone?',
        answer:
          'Ultrasound excels at kidney stones, hydronephrosis, and upper/lower VUJ stones (enhanced by Color Doppler twinkling artifacts). If a small mid-ureteric stone is obscured by bowel gas, your urologist may correlate with low-dose non-contrast CT-KUB.',
      },
      {
        question: 'How much does KUB Ultrasound cost at Henotic Diagnostics?',
        answer:
          'Kidney Ultrasound starts from ₹1,200, Prostate Ultrasound from ₹1,400, and complete KUB Ultrasound with PVR ranges from ₹1,500 to ₹2,200.',
      },
      {
        question: 'Is KUB Ultrasound safe for patients with high creatinine or kidney failure?',
        answer:
          'Yes. Ultrasound uses no contrast dye and no ionizing radiation, making it completely safe regardless of creatinine or eGFR levels.',
      },
    ],
    relatedSlugs: [
      'ultrasound-scan',
      'whole-abdomen-ultrasound',
      'scrotal-groin-hernia-ultrasound',
      'pelvic-ultrasound',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'scrotal-groin-hernia-ultrasound',
    keyword: 'Scrotal & Groin Ultrasound',
    secondaryKeywords: [
      'scrotal ultrasound',
      'testicular ultrasound',
      'groin ultrasound',
      'inguinal ultrasound',
      'hernia ultrasound',
      'varicocele doppler',
    ],
    metaTitle: 'Scrotal, Testicular, Groin & Hernia Ultrasound | Henotic',
    metaDescription:
      'High-frequency Scrotal, Testicular Color Doppler, Groin & dynamic Valsalva Inguinal Hernia Ultrasound from ₹1,600. Priority emergency torsion triage & 20–45 min MD reports.',
    h1: 'Scrotal & Groin Ultrasound (Testicular Doppler & Hernia)',
    heroSubtitle:
      'High-frequency 7.5–18 MHz Color Doppler evaluation for scrotal pain, varicocele, hydrocele, testicular torsion triage, groin lumps, and dynamic Valsalva inguinal hernias.',
    eyebrow: 'Male Pelvis & Hernia · 4 Dynamic Doppler Scans',
    intro:
      'Evaluating scrotal discomfort, groin lumps, or suspected hernias demands high-resolution linear probes paired with sensitive Spectral Color Doppler and dynamic straining maneuvers. We consolidate Scrotal Ultrasound, Testicular Ultrasound, Groin Ultrasound, and Inguinal Hernia Ultrasound into a single precision pillar with zero preparation required.',
    quickAnswer:
      'Scrotal & Groin Ultrasound at Henotic Diagnostics starts from ₹1,600 (Inguinal/Groin) and ₹1,800–₹2,600 (Scrotal/Testicular Color Doppler). It evaluates varicocele reflux, hydrocele, epididymo-orchitis, acute testicular torsion, groin lymph nodes, and dynamic Valsalva inguinal hernias — zero fasting needed, with urgent priority slots and MD-signed reports in 20–45 minutes.',
    primaryImage: {
      url: SONO_CDN_IMAGES.fetalDopplerSuite,
      alt: 'High-frequency Color Doppler Scrotal, Testicular, and Inguinal Hernia Ultrasound suite',
      caption: 'Dynamic Valsalva & Spectral Color Doppler suite for Scrotal and Groin Ultrasound.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,600',
    defaultCategoryId: 'kub-urology',
    featuredPackageCodes: ['USG-PKG-ABD', 'USG-PKG-NECK', 'USG-PKG-GUIDED', 'USG-PKG-WOMENS'],
    highlightedServiceIds: [
      'scrotal-ultrasound',
      'testicular-ultrasound',
      'groin-ultrasound',
      'inguinal-ultrasound',
    ],
    whoShouldBook: [
      'Sudden acute testicular pain or trauma requiring immediate Color Doppler torsion rule-out',
      'Scrotal heaviness, painless lump, swelling (hydrocele/spermatocele), or male infertility varicocele check',
      'Groin bulge appearing while coughing, lifting, or standing (suspected inguinal or femoral hernia)',
      'Painful or enlarging groin lymph nodes, lipoma, abscess, or post-procedure hematoma',
      'Pre-operative hernia neck mapping or post-hernioplasty mesh recurrence evaluation',
    ],
    sections: [
      {
        heading: 'Urgent Testicular Color Doppler & Varicocele Reflux Grading',
        body: 'Side-by-side arterial and venous Doppler comparison between both testes rapidly distinguishes surgical emergencies (testicular torsion) from inflammatory epididymo-orchitis. For male fertility patients, supine and standing Valsalva views quantify pampiniform plexus vein diameter (>2–3 mm) and continuous venous reflux duration accurately.',
      },
      {
        heading: 'Dynamic Standing & Valsalva Inguinal Hernia Mapping',
        body: 'Occult inguinal hernias often disappear when a patient lies flat. Our radiologists scan both at rest and during active Valsalva straining (supine and standing), identifying the inferior epigastric artery landmark to classify direct vs indirect hernias, measure hernia neck width, and confirm bowel vs omental contents and reducibility.',
      },
      {
        heading: 'Differentiating Groin Lumps Without Radiation',
        body: 'High-frequency 10–15 MHz linear sweeps clearly separate inguinal/femoral hernias from reactive or pathological lymph nodes, lipomas, saphena varix, femoral pseudoaneurysms, and soft-tissue fluid collections — helping general surgeons and urologists plan exact treatment.',
      },
    ],
    preparation: [
      'No fasting or bladder filling required for Scrotal, Testicular, Groin, or Inguinal Ultrasound.',
      'Wear loose, comfortable pants or shorts and supportive undergarments for easy examination.',
      'For sudden severe testicular pain, call 08879327184 immediately for priority emergency slot access.',
      'Bring prior surgical discharge summaries if evaluating pain after previous hernia mesh repair.',
    ],
    faqs: [
      {
        question: 'Can Ultrasound detect an inguinal hernia even if it reduces when I lie down?',
        answer:
          'Yes. Our radiologists examine the inguinal canal both lying down and standing while you gently strain (Valsalva maneuver), reliably spotting reducible and occult hernias.',
      },
      {
        question: 'How urgently should sudden testicular pain be scanned?',
        answer:
          'Sudden severe testicular pain is a medical urgency to rule out testicular torsion. Call 08879327184 immediately — we prioritize acute Testicular Color Doppler cases with 20–30 minute reporting.',
      },
      {
        question: 'Does Scrotal Ultrasound diagnose varicocele for male infertility?',
        answer:
          'Yes. Color Doppler assesses bilateral pampiniform plexus dilation and reflux duration during Valsalva maneuver, providing objective grading used by urologists and fertility specialists.',
      },
      {
        question: 'What is the difference between Groin Ultrasound and Inguinal Ultrasound?',
        answer:
          'Groin Ultrasound broadly surveys lumps, lymph nodes, femoral vessels, and soft tissues across the groin crease. Inguinal Ultrasound specifically maps the inguinal canal rings, inferior epigastric artery, and dynamic hernia neck/contents.',
      },
      {
        question: 'Do I need to fast before Scrotal or Groin Ultrasound?',
        answer:
          'No preparation is needed — eat and drink normally before your appointment.',
      },
      {
        question: 'How much do Scrotal, Testicular, and Hernia Ultrasounds cost?',
        answer:
          'Groin and Inguinal Ultrasounds range ₹1,600–₹2,400; Scrotal and Testicular Color Doppler scans range ₹1,800–₹2,600.',
      },
    ],
    relatedSlugs: [
      'ultrasound-scan',
      'kub-kidney-prostate-ultrasound',
      'msk-soft-tissue-vascular-ultrasound',
      'ultrasound-guided-fnac-biopsy',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'thyroid-neck-parotid-ultrasound',
    keyword: 'Thyroid & Neck Ultrasound',
    secondaryKeywords: [
      'thyroid ultrasound',
      'neck ultrasound',
      'neck sonography',
      'parotid ultrasound',
      'salivary gland ultrasound',
      'ti-rads thyroid scan',
    ],
    metaTitle: 'Thyroid, Neck, Parotid & Salivary Ultrasound | Henotic',
    metaDescription:
      'High-frequency 12–18 MHz Thyroid & Neck Ultrasound with ACR TI-RADS scoring, cervical lymph node Level I–VI mapping & Parotid/Salivary duct scans from ₹1,500.',
    h1: 'Thyroid & Neck Ultrasound (Parotid, Salivary & TI-RADS)',
    heroSubtitle:
      'Ultra-sharp 12–18 MHz linear small-parts sonography featuring ACR TI-RADS nodule scoring, cervical lymph node Level I–VI mapping, and salivary stone/duct detection.',
    eyebrow: 'Head, Neck & Endocrine · 5 High-Freq Scans',
    intro:
      'Evaluating thyroid nodules, swollen neck glands, jaw lumps, or meal-time cheek swelling requires ultra-high-frequency linear transducers (12–18 MHz). This pillar unites Thyroid Ultrasound, Neck Ultrasound, Neck Sonography, Parotid Ultrasound, and Salivary Gland Ultrasound with standardized ACR TI-RADS scoring and seamless referral to Guided FNAC when indicated.',
    quickAnswer:
      'Thyroid & Neck Ultrasound at Henotic Diagnostics costs ₹1,500–₹2,500 (Package ₹1,650) using 12–18 MHz linear Color Doppler probes. It covers thyroid lobes (ACR TI-RADS TR1–TR5 scoring), Level I–VI cervical lymph nodes, parotid lobes, Stensen’s/Wharton’s ducts, and salivary stones — zero fasting required, with MD Radiologist reports in 20–45 minutes.',
    primaryImage: {
      url: SONO_CDN_IMAGES.medicalImagingHero,
      alt: 'High-frequency 18 MHz Thyroid, Neck, and Parotid Ultrasound workstation',
      caption: '12–18 MHz linear Thyroid, Neck & Salivary Gland Ultrasound with ACR TI-RADS.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,500',
    defaultCategoryId: 'small-parts-neck',
    featuredPackageCodes: ['USG-PKG-NECK', 'USG-PKG-GUIDED', 'USG-PKG-ABD', 'USG-PKG-WOMENS'],
    highlightedServiceIds: [
      'thyroid-ultrasound',
      'neck-ultrasound',
      'neck-sonography',
      'parotid-ultrasound',
      'salivary-gland-ultrasound',
    ],
    whoShouldBook: [
      'Abnormal TSH, Free T3, Free T4, anti-TPO antibodies, or suspected Hashimoto’s / Graves’ thyroiditis',
      'Visible thyroid nodule, goiter, difficulty swallowing, or surveillance of known benign nodules',
      'Persistent neck lump, swollen lymph nodes, suspected TB lymphadenitis, or branchial/thyroglossal cyst',
      'Swelling in front of the ear or under the jaw worsening during meals (salivary duct stones)',
      'ENT or endocrinologist workup before planning Ultrasound-Guided FNAC',
    ],
    sections: [
      {
        heading: 'Standardized ACR TI-RADS (TR1–TR5) Thyroid Stratification',
        body: 'Every thyroid nodule is scored across five evidence-based ACR criteria: composition, echogenicity, shape (wider-than-tall vs taller-than-wide), margin, and echogenic foci/microcalcifications. Reports explicitly state TR1–TR5 category and whether routine follow-up or Guided FNAC is recommended — eliminating unnecessary biopsies.',
      },
      {
        heading: 'Complete Cervical Lymph Node (Levels I–VI) Mapping',
        body: 'Our Neck Ultrasound and Neck Sonography protocols document lymph node short-axis diameter, fatty hilum preservation, cortical thickness, cystic necrosis, and hilar vs peripheral Doppler vascularity across all six cervical stations — helping differentiate reactive nodes from TB lymphadenitis or malignancy.',
      },
      {
        heading: 'High-Definition Parotid & Submandibular Duct Imaging',
        body: 'Ultrasound detects both radiopaque and radiolucent salivary stones down to 2 mm with zero radiation. Small-footprint linear probes contour behind the jawline to trace Stensen’s and Wharton’s ducts and map the retromandibular vein landmark separating superficial from deep parotid lobes.',
      },
    ],
    preparation: [
      'No fasting or water intake restriction is required — eat and drink normally.',
      'Wear an open-collar shirt or top and remove necklaces, chains, and heavy earrings before the scan.',
      'Avoid thick creams or beard oils along the jawline for Parotid / Salivary Gland scans.',
      'Bring recent TSH/T3/T4 blood tests, ENT notes, and prior thyroid or neck ultrasound reports.',
    ],
    faqs: [
      {
        question: 'What does an ACR TI-RADS score on a Thyroid Ultrasound mean?',
        answer:
          'TR1 (benign) and TR2 (not suspicious) rarely need biopsy. TR3 (mildly suspicious), TR4 (moderately suspicious), and TR5 (highly suspicious) use specific size thresholds to recommend follow-up scanning or targeted Ultrasound-Guided FNAC.',
      },
      {
        question: 'Can Thyroid Ultrasound detect thyroid cancer or nodules accurately?',
        answer:
          'Yes, 12–18 MHz ultrasound is the gold-standard imaging tool to detect thyroid nodules, calcifications, and suspicious features. Definitive cellular diagnosis is confirmed via Guided FNAC when indicated.',
      },
      {
        question: 'Do Parotid and Salivary Gland Ultrasounds detect stones missed on X-ray?',
        answer:
          'Yes. Ultrasound detects both calcified and radiolucent salivary duct stones as small as 2 mm while visualizing duct dilation and inflammation in real time.',
      },
      {
        question: 'What is included in the Thyroid, Neck & Small Parts package (₹1,650)?',
        answer:
          'It combines high-frequency thyroid evaluation (ACR TI-RADS + Color Doppler), cervical lymph node Level I–VI mapping, and targeted salivary/neck soft-tissue screening with MD Radiologist reporting.',
      },
      {
        question: 'Is fasting required for Neck or Thyroid Sonography?',
        answer:
          'No fasting or special preparation is needed — simply skip necklaces and high collars.',
      },
      {
        question: 'If a nodule needs FNAC, can it be scheduled at Henotic Diagnostics?',
        answer:
          'Yes. Our interventional team performs real-time Ultrasound-Guided FNAC with direct MD Pathology cytology correlation (Dr. Amulya Patil).',
      },
    ],
    relatedSlugs: [
      'ultrasound-scan',
      'ultrasound-guided-fnac-biopsy',
      'breast-axilla-ultrasound',
      'msk-soft-tissue-vascular-ultrasound',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'breast-axilla-ultrasound',
    keyword: 'Breast & Axilla Ultrasound',
    secondaryKeywords: [
      'breast ultrasound',
      'axilla ultrasound',
      'bi-rads breast ultrasound',
      'dense breast sonography',
      'underarm lymph node scan',
      'sonomammography',
    ],
    metaTitle: 'Breast & Axilla Ultrasound (ACR BI-RADS) | Henotic',
    metaDescription:
      'Radiation-free Breast & Axilla Ultrasound with ACR BI-RADS 0–6 scoring from ₹1,500. Ideal for dense breasts & under-40 lumps. Female radiologist & private suites available.',
    h1: 'Breast & Axilla Ultrasound (ACR BI-RADS Scoring)',
    heroSubtitle:
      'Painless, radiation-free high-frequency 12–18 MHz bilateral breast and axillary lymph node sonography with female radiologists, chaperones, and 20–45 minute MD reports.',
    eyebrow: "Women's Imaging · 2 Specialized Scans",
    intro:
      'Breast & Axilla Ultrasound is the preferred first-line radiation-free test for women under 40, pregnant or lactating mothers, and supplemental screening in dense breast tissue. Combining Breast Ultrasound and Axilla Ultrasound under standardized ACR BI-RADS (0–6) scoring clearly distinguishes simple fluid cysts and fibroadenomas from solid lesions needing biopsy.',
    quickAnswer:
      'Breast & Axilla Ultrasound at Henotic Diagnostics starts from ₹1,500 (Axilla) and ₹1,800–₹2,800 (Bilateral Breast, or ₹2,900 combined Women’s Breast + Axilla + Pelvic/TVS package). Using 12–18 MHz linear elastography probes and ACR BI-RADS reporting, scans are radiation-free, require no fasting, and offer female radiologists with 20–45 minute MD reports.',
    primaryImage: {
      url: SONO_CDN_IMAGES.anomalyScanSuite,
      alt: 'Private radiation-free Breast and Axilla Ultrasound imaging room at Henotic Diagnostics',
      caption: 'ACR BI-RADS high-frequency Breast & Axilla Ultrasound suite with female MD option.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,500',
    defaultCategoryId: 'small-parts-neck',
    featuredPackageCodes: ['USG-PKG-WOMENS', 'USG-PKG-GUIDED', 'USG-PKG-NECK', 'USG-PKG-ABD'],
    highlightedServiceIds: ['breast-ultrasound', 'axilla-ultrasound'],
    whoShouldBook: [
      'Women feeling a new breast lump, thickening, localized pain, redness, or nipple discharge',
      'Under-40, pregnant, or breastfeeding patients needing safe radiation-free breast imaging',
      'Patients with dense breasts requiring supplemental screening alongside digital mammography',
      'Painful or firm underarm swelling, accessory axillary breast tissue, or recurrent boils/abscess',
      'Routine BI-RADS follow-up of known fibroadenomas, simple cysts, or post-surgical sites',
    ],
    sections: [
      {
        heading: 'Standardized ACR BI-RADS (Categories 0–6) Classification',
        body: 'Every quadrant, retroareolar duct, and axillary tail is evaluated systematically for orientation, margins, acoustic enhancement/shadowing, and internal Color Doppler vascularity. Reports assign a globally unified BI-RADS category so gynecologists, breast surgeons, and oncologists immediately know whether reassurance, short-interval follow-up, or core biopsy is appropriate.',
      },
      {
        heading: 'Integrated Axillary Vault & Lymph Node Staging',
        body: 'Pairing Axilla Ultrasound with Breast Ultrasound evaluates Level I–III underarm lymph nodes for cortical thickening and fatty hilum integrity, helping distinguish benign reactive nodes (post-infection or post-vaccination) from suspicious nodes eligible for targeted Guided FNAC.',
      },
      {
        heading: 'Dignity, Privacy & No Compression Discomfort',
        body: 'Unlike mammography, Breast Ultrasound involves zero breast compression and zero ionizing radiation. Private suites with trained female chaperones, warmed hypoallergenic gel, and female MD Radiologists (by request at 08879327184) ensure a calm, respectful experience.',
      },
    ],
    preparation: [
      'No fasting is required — eat normally and stay hydrated before your visit.',
      'Do NOT apply deodorant, roll-on, talcum powder, perfume, or lotion on the chest or underarms.',
      'Wear a comfortable two-piece outfit for easy access without full undressing.',
      'Bring prior mammogram, breast ultrasound, biopsy, or surgical reports for interval comparison.',
    ],
    faqs: [
      {
        question: 'Is a female radiologist available for Breast and Axilla Ultrasound?',
        answer:
          'Yes. Please mention your preference for a female radiologist when calling 08879327184 or booking via WhatsApp. A trained female chaperone is always present in our private imaging suites.',
      },
      {
        question: 'When should I choose Breast Ultrasound vs Mammography?',
        answer:
          'Breast Ultrasound is ideal first-line for women under 40, pregnant/lactating patients, localized lumps, and dense breasts (zero radiation, zero compression). For women 40+, combining Digital Mammography with Breast Ultrasound (sonomammography) yields the highest detection accuracy.',
      },
      {
        question: 'What do BI-RADS 2, 3, and 4 mean on my Breast Ultrasound report?',
        answer:
          'BI-RADS 2 indicates a definitively benign finding (e.g., simple cyst). BI-RADS 3 means probably benign with 6-month follow-up advised. BI-RADS 4 flags a finding where ultrasound-guided FNAC or core biopsy is recommended for confirmation.',
      },
      {
        question: 'Why avoid deodorant and talcum powder before a Breast/Axilla scan?',
        answer:
          'Metallic particles and residues in powders or deodorants can create acoustic shadowing or mimic microcalcifications on high-frequency ultrasound and mammograms.',
      },
      {
        question: 'Can Axilla Ultrasound tell if an armpit lump is a lymph node or cyst?',
        answer:
          'Yes. High-frequency Doppler differentiates reactive lymph nodes, accessory breast tissue, sebaceous cysts, hidradenitis abscesses, and lipomas clearly.',
      },
      {
        question: 'What is the cost of Breast & Axilla Ultrasound?',
        answer:
          'Standalone Axilla Ultrasound starts from ₹1,500, Bilateral Breast Ultrasound ranges ₹1,800–₹2,800, and our combined Women’s Imaging package (Breast + Axilla + Pelvic/TVS option) is ₹2,900.',
      },
    ],
    relatedSlugs: [
      'ultrasound-scan',
      'pelvic-ultrasound',
      'ultrasound-guided-fnac-biopsy',
      'thyroid-neck-parotid-ultrasound',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'msk-soft-tissue-vascular-ultrasound',
    keyword: 'MSK & Vascular Ultrasound',
    secondaryKeywords: [
      'musculoskeletal ultrasound',
      'soft tissue ultrasound',
      'vascular ultrasound',
      'small parts ultrasound',
      'dvt doppler scan',
      'rotator cuff ultrasound',
    ],
    metaTitle: 'MSK, Soft Tissue, Vascular & Small Parts USG | Henotic',
    metaDescription:
      'Dynamic Musculoskeletal (MSK), Soft Tissue lump/lipoma, Vascular Color Doppler (DVT/PAD/carotid) & Small Parts Ultrasound from ₹1,500. Same-day MD reports.',
    h1: 'MSK & Vascular Ultrasound (Soft Tissue & Small Parts)',
    heroSubtitle:
      'Real-time dynamic tendon & joint imaging, subcutaneous lump characterization, DVT/arterial spectral Doppler, and 12–18 MHz superficial small-parts evaluation.',
    eyebrow: 'MSK, Vascular & Superficial · 4 High-Res Scans',
    intro:
      'Static X-rays miss soft-tissue tears, surface cysts, and blood clots. This clinical pillar brings together Musculoskeletal Ultrasound (dynamic joint/tendon motion), Soft Tissue Ultrasound (lipoma, abscess, splinter/foreign body), Vascular Ultrasound (Color & Spectral Doppler for DVT, varicose veins, PAD & carotids), and Small Parts Ultrasound using 12–18 MHz linear probes.',
    quickAnswer:
      'MSK & Vascular Ultrasound at Henotic Diagnostics starts from ₹1,500 (Soft Tissue / Small Parts), ₹2,000–₹3,200 (dynamic Musculoskeletal USG), and ₹2,200–₹3,800 (Vascular Color & Spectral Doppler). Zero radiation or contrast dye is required, with side-by-side limb comparison and MD Radiologist reports in 20–60 minutes.',
    primaryImage: {
      url: SONO_CDN_IMAGES.diagnosticTeam,
      alt: 'Radiology specialists reviewing dynamic MSK, Soft Tissue, and Vascular Doppler Ultrasound',
      caption: 'Dynamic MSK, Soft Tissue & Spectral Color Doppler Vascular Ultrasound suite.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,500',
    defaultCategoryId: 'msk-vascular-endo',
    featuredPackageCodes: ['USG-PKG-NECK', 'USG-PKG-ABD', 'USG-PKG-GUIDED', 'USG-PKG-WOMENS'],
    highlightedServiceIds: [
      'musculoskeletal-ultrasound',
      'vascular-ultrasound',
      'soft-tissue-ultrasound',
      'small-parts-ultrasound',
    ],
    whoShouldBook: [
      'Shoulder, elbow, wrist, knee, ankle, or heel pain needing dynamic rotator cuff / Achilles / tendon evaluation',
      'Sudden calf swelling, redness, or pain requiring urgent Deep Vein Thrombosis (DVT) Doppler check',
      'Varicose veins, leg cramps while walking (PAD), dizziness/stroke risk (carotid Doppler)',
      'Any new skin or subcutaneous lump (lipoma, ganglion cyst, hematoma, cellulitis vs abscess)',
      'Suspected retained wood splinter, thorn, or glass foreign body invisible on X-ray',
    ],
    sections: [
      {
        heading: 'Dynamic Musculoskeletal (MSK) Advantage Over Static MRI',
        body: 'Unlike MRI where joints stay motionless, MSK Ultrasound lets our radiologists examine tendons, ligaments, and bursae while you actively move the shoulder, wrist, or ankle — uncovering subtle impingement, tendon subluxation, carpal tunnel compression, and partial tears with instant painless comparison to your opposite side.',
      },
      {
        heading: 'Spectral Color Doppler for DVT, Varicose Veins & Arterial Stenosis',
        body: 'Vascular Ultrasound integrates B-mode vessel wall plaque tracking with pulse-wave spectral velocity waveforms (PSV/EDV ratios) to detect acute venous clots (DVT), venous valve reflux, peripheral arterial narrowing, and carotid stenosis safely without catheters or contrast dye.',
      },
      {
        heading: 'Soft Tissue & Small Parts Precision (Down to Fractions of a mm)',
        body: 'High-frequency 12–18 MHz linear transducers with gel stand-off pads resolve exact lesion plane (dermal, subcutaneous, or intramuscular), internal vascularity, and nearby nerves — while detecting non-radiopaque wood, plastic, or glass foreign bodies missed on standard radiographs.',
      },
    ],
    preparation: [
      'No fasting required for limb, joint, soft-tissue, small-parts, or carotid scans.',
      'For abdominal renal/mesenteric vascular Doppler only, fast 6–8 hours prior.',
      'Avoid smoking or heavy caffeine for 2 hours prior to arterial Doppler studies.',
      'Wear flexible clothing (sleeveless top for shoulder, shorts for knee/ankle/leg Doppler).',
    ],
    faqs: [
      {
        question: 'Can MSK Ultrasound show a rotator cuff tear or Achilles injury?',
        answer:
          'Yes. High-resolution dynamic MSK Ultrasound accurately detects partial and full-thickness rotator cuff, Achilles, and patellar tendon tears, bursitis, synovitis, and joint effusions in real time.',
      },
      {
        question: 'How reliable is Vascular Ultrasound for diagnosing DVT blood clots?',
        answer:
          'Venous compression Color Doppler Ultrasound is the gold-standard first-line non-invasive test for diagnosing Deep Vein Thrombosis (DVT) in arms and legs.',
      },
      {
        question: 'Can Soft Tissue Ultrasound tell if a skin lump is a lipoma or abscess?',
        answer:
          'Yes. It maps lesion depth, compressibility, fluid pockets vs solid fat, and internal Doppler blood flow to differentiate lipomas, cysts, hematomas, cellulitis, and drainable abscesses.',
      },
      {
        question: 'Does Ultrasound detect wood splinters or glass that X-rays miss?',
        answer:
          'Yes. High-frequency linear probes reliably locate non-radiopaque foreign bodies like wood, thorns, plastic, and glass shards in soft tissue.',
      },
      {
        question: 'How long do Vascular Doppler and MSK Ultrasound scans take?',
        answer:
          'Soft Tissue and Small Parts take ~15 minutes, MSK takes 20–30 minutes, and full Vascular Doppler takes 25–35 minutes. MD reports are ready in 20–60 minutes.',
      },
      {
        question: 'What is the cost range for MSK, Soft Tissue & Vascular Ultrasound?',
        answer:
          'Soft Tissue & Small Parts start at ₹1,500; MSK Ultrasound ranges ₹2,000–₹3,200; and Vascular Color/Spectral Doppler ranges ₹2,200–₹3,800.',
      },
    ],
    relatedSlugs: [
      'ultrasound-scan',
      'scrotal-groin-hernia-ultrasound',
      'thyroid-neck-parotid-ultrasound',
      'ultrasound-guided-fnac-biopsy',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'ultrasound-guided-fnac-biopsy',
    keyword: 'Ultrasound Guided FNAC & Biopsy',
    secondaryKeywords: [
      'guided fnac',
      'guided biopsy',
      'guided ultrasound',
      'ultrasound guided procedure',
      'usg guided fnac cost',
      'usg guided core biopsy',
    ],
    metaTitle: 'Ultrasound Guided FNAC & Core Biopsy (₹3,500+) | Henotic',
    metaDescription:
      'Minimally invasive Ultrasound Guided FNAC (₹3,500+), Core Needle Biopsy & Guided Procedures under live Doppler guidance. Integrated MD Radiology & MD Pathology review.',
    h1: 'Ultrasound Guided FNAC & Biopsy (Interventional USG)',
    heroSubtitle:
      'Outpatient minimally invasive sampling, aspiration, and drainage under continuous real-time Doppler ultrasound guidance with MD Pathology correlation (Dr. Amulya Patil).',
    eyebrow: 'Interventional Ultrasound · 4 Guided Procedures',
    intro:
      'When an ultrasound identifies a thyroid nodule, breast lump, lymph node, liver lesion, or fluid collection needing tissue confirmation, blind sampling risks non-diagnostic results. Our interventional wing consolidates Guided Ultrasound, Guided FNAC, Guided Core Biopsy, and Ultrasound Guided Procedures under aseptic live-needle Doppler tracking and local anesthesia.',
    quickAnswer:
      'Ultrasound Guided FNAC & Biopsy at Henotic Diagnostics starts from ₹2,800 (guided aspiration), ₹3,500–₹5,500 (Guided FNAC cytology), and ₹6,500–₹14,500 (Guided Core Needle Biopsy for histopathology & IHC/NGS). Performed under sterile local anesthesia with continuous Doppler vessel protection, procedure notes take 45 minutes; cytology reports arrive in 24–48 hours and biopsy in 3–5 days.',
    primaryImage: {
      url: SONO_CDN_IMAGES.requisitionDesk,
      alt: 'Ultrasound Guided FNAC and Core Biopsy consent and interventional radiology desk',
      caption: 'Aseptic Ultrasound-Guided FNAC & Core Biopsy workflow with MD Pathology correlation.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,800',
    defaultCategoryId: 'guided-procedures',
    featuredPackageCodes: ['USG-PKG-GUIDED', 'USG-PKG-NECK', 'USG-PKG-WOMENS', 'USG-PKG-ABD'],
    highlightedServiceIds: [
      'guided-fnac',
      'guided-biopsy',
      'guided-ultrasound',
      'ultrasound-guided-procedure',
    ],
    whoShouldBook: [
      'ACR TI-RADS TR3–TR5 thyroid nodules or persistent enlarged cervical/axillary lymph nodes',
      'ACR BI-RADS 4/5 solid breast masses needing core biopsy histopathology & ER/PR/HER2 markers',
      'Focal liver, abdominal, parotid, salivary, or soft-tissue lesions needing tissue acquisition',
      'Repeat sampling after a prior inconclusive or acellular blind FNAC procedure',
      'Diagnostic or therapeutic pleural/ascitic fluid aspiration, cyst drainage, or abscess tap',
    ],
    sections: [
      {
        heading: 'Guided FNAC (Cytology) vs Guided Core Needle Biopsy (Histopathology)',
        body: 'Guided FNAC uses an ultra-fine 23–25G needle to harvest diagnostic cells quickly — ideal for thyroid nodules (Bethesda grading) and reactive vs TB lymph nodes. Guided Core Biopsy uses buffered local anesthesia and an automated spring-loaded needle to extract intact tissue strips preserving architecture required for breast IHC (ER/PR/HER2), lymphoma subtyping, and somatic NGS panels.',
      },
      {
        heading: 'Continuous Doppler Vessel Mapping & Aseptic Safety Protocol',
        body: 'Every procedure begins with real-time Color Doppler mapping to plot a safe needle trajectory away from carotid arteries, jugular veins, or organ vessels. Under sterile draping, vital monitoring, and buffered lidocaine, the radiologist tracks the needle tip live inside the viable solid periphery of the lesion.',
      },
      {
        heading: 'Direct MD Radiologist & MD Pathologist Coordination',
        body: 'Unlike fragmented centers where patients hand-carry unfixed slides across town, our radiologists coordinate directly with MD Pathologist Dr. Amulya Patil for rapid slide staining, fixative adequacy, Bethesda/histopathology sign-off, and seamless escalation to immunohistochemistry or liquid/tissue NGS oncology panels.',
      },
    ],
    preparation: [
      'Share blood-thinner medications (aspirin, clopidogrel, warfarin, DOACs) before booking — never stop without physician advice.',
      'Bring recent CBC, platelet count, PT-INR, and aPTT coagulation labs (mandatory for core biopsy & deep targets).',
      'No fasting is required for superficial thyroid/neck/breast FNAC; confirm fasting for liver/abdominal biopsies.',
      'Carry all prior Ultrasound, CT, MRI, or PET-CT scans and bring one accompanying adult.',
    ],
    faqs: [
      {
        question: 'Is Ultrasound Guided FNAC or Core Biopsy painful?',
        answer:
          'Guided FNAC uses a very thin needle (23–25G) comparable to a quick blood test with minimal discomfort. Core biopsies use buffered local anesthesia (2% lidocaine) to numb the skin and trajectory thoroughly before sampling.',
      },
      {
        question: 'How long does it take to get cytology and histopathology reports?',
        answer:
          'Your radiology procedure note is ready within 45 minutes. FNAC cytology reports take 24–48 hours, and Core Needle Biopsy histopathology reports take 3–5 working days (longer if IHC panels are added).',
      },
      {
        question: 'Do I need to stop blood thinners before a Guided Biopsy?',
        answer:
          'Always inform our radiology desk (08879327184) and your prescribing physician before scheduling. Never discontinue anticoagulants independently without medical clearance.',
      },
      {
        question: 'Can core biopsy tissue be used for ER/PR/HER2 or NGS cancer panels?',
        answer:
          'Yes. Ultrasound-Guided Core Biopsy preserves intact tissue cylinders fixed in buffered formalin — fully suitable for histopathology, IHC receptor markers, and somatic NGS testing.',
      },
      {
        question: 'What is the cost of Ultrasound Guided FNAC vs Guided Core Biopsy?',
        answer:
          'Guided aspiration starts from ₹2,800, Ultrasound-Guided FNAC ranges ₹3,500–₹5,500, and Core Needle Biopsy ranges ₹6,500–₹14,500 depending on organ site and pathology panel.',
      },
      {
        question: 'Is hospitalization required after an Ultrasound Guided Procedure?',
        answer:
          'No. These are outpatient procedures with a brief post-procedure hemostasis Doppler check and observation window before you head home the same day.',
      },
    ],
    relatedSlugs: [
      'ultrasound-scan',
      'thyroid-neck-parotid-ultrasound',
      'breast-axilla-ultrasound',
      'whole-abdomen-ultrasound',
    ],
    lastReviewed: '2026-12-24',
  },
];
