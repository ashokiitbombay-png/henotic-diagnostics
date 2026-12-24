import type { DiagnosticPageContent } from './types';
import { DIAGNOSTIC_IMAGES } from './data';

/** Primary hero SERP / OG / Image-Sitemap asset for the Diagnostic Services 4-level silo. */
export const DIAGNOSTIC_HERO_SERP_IMAGE = DIAGNOSTIC_IMAGES.flagshipAtrium;

/** 5 canonical non-cannibalizing pillar links for cross-navigation, guides & sitemaps. */
export const DIAGNOSTIC_CORE_PILLAR_LINKS: Array<{ slug: string; label: string; href: string }> = [
  {
    slug: 'diagnostic-center',
    label: 'Diagnostic Center',
    href: '/services/diagnostic-services/diagnostic-center',
  },
  {
    slug: 'radiology-center',
    label: 'Radiology Center',
    href: '/services/diagnostic-services/radiology-center',
  },
  {
    slug: 'medical-imaging-center',
    label: 'Medical Imaging Center',
    href: '/services/diagnostic-services/medical-imaging-center',
  },
  {
    slug: 'pathology-lab',
    label: 'Pathology Lab',
    href: '/services/diagnostic-services/pathology-lab',
  },
  {
    slug: 'diagnostic-lab',
    label: 'Diagnostic Lab',
    href: '/services/diagnostic-services/diagnostic-lab',
  },
];

/**
 * 5 canonical non-cannibalizing Diagnostic Services clinical pillars consolidating all
 * 10 requested Diagnostic Services keywords. Each pillar has unique metaTitle (<=65),
 * metaDescription (110–175), H1 containing keyword, quickAnswer (30–80 words containing
 * keyword), >=3 editorial sections, >=6 FAQs, and bespoke `/images/diagnostics/*.jpg` imagery.
 */
export const STATIC_DIAGNOSTIC_PAGES: DiagnosticPageContent[] = [
  // ── 1. PRIMARY PILLAR (L4 Macro-Hubs + 349 Localities) ───────────────────
  {
    slug: 'diagnostic-center',
    keyword: 'Diagnostic Center',
    secondaryKeywords: [
      'diagnostic center near me',
      'medical diagnostics',
      'diagnostic services',
      'nabl diagnostic center',
      'diagnostic center navi mumbai',
      'diagnostic center kharghar',
    ],
    metaTitle: 'Diagnostic Center in Navi Mumbai | NABL 24/7 | Henotic',
    metaDescription:
      'Henotic Diagnostics is a NABL, ISO, AERB & PCPNDT Diagnostic Center offering MRI, CT, Ultrasound, Doppler, Pathology Lab & 24/7 home pickup with same-day MD reports.',
    h1: 'Diagnostic Center — Integrated Radiology, Pathology & Genomics',
    heroSubtitle:
      'Flagship multi-specialty diagnostic center uniting high-resolution imaging, automated NABL/ISO 15189 blood labs, preventive health checkups, and 24/7 home collection under one roof.',
    eyebrow: 'Flagship Hub · Consolidates Medical Diagnostics · 24/7 Care',
    intro:
      'Located at Millennium Empire Business Park, Sector 15, Kharghar, and anchored across 126 verified partner centers in Mumbai, Navi Mumbai, Thane, Pune, and Raigad, Henotic Diagnostics eliminates fragmented clinic trips with unified PACS + LIMS records and dual MD specialist governance.',
    quickAnswer:
      'Henotic Diagnostics is a 24/7 NABL, ISO 15189, AERB, and PCPNDT-compliant Diagnostic Center offering 3.0T MRI, 128-slice CT, PET-CT, Ultrasound, Color Doppler, Automated Pathology, Preventive Checkups, and NGS Genomics across Navi Mumbai, Mumbai, Thane, Pune, and Raigad — with home blood pickup and same-day MD-verified digital reports.',
    primaryImage: {
      url: DIAGNOSTIC_IMAGES.flagshipAtrium,
      alt: 'Sunlit reception atrium of Henotic Diagnostics flagship multi-specialty Diagnostic Center in Kharghar',
      caption: 'Henotic Diagnostics flagship Diagnostic Center — Sector 15, Kharghar, Navi Mumbai.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹150',
    defaultPillarId: 'all',
    featuredPackageCodes: ['DX-PKG-02', 'DX-PKG-01', 'DX-PKG-03', 'DX-PKG-04'],
    highlightedServiceSlugs: ['diagnostic-center', 'medical-diagnostics', 'diagnostic-services'],
    collectionMode: 'both',
    whoShouldBook: [
      'Patients needing both fasting blood panels and ultrasound/X-Ray in one single visit',
      'Families scheduling annual preventive checkups, senior care, or chronic disease monitoring',
      'Physicians seeking unified PACS imaging + LIMS pathology correlation for complex referrals',
      'Oncology & rare-disease patients needing guided biopsy, PET-CT, Liquid Biopsy, or WES',
    ],
    sections: [
      {
        heading: 'Why Choose a Unified Multi-Specialty Diagnostic Center?',
        body: 'Splitting blood draws, ultrasound, cardiac tests, and radiology scans across multiple standalone clinics causes lost records, delayed diagnoses, and repeated travel. Henotic Diagnostics integrates every department inside one digital PACS + LIMS record so a single abnormal TSH or rising D-dimer triggers rapid TI-RADS ultrasound or urgent DVT Doppler seamlessly.',
      },
      {
        heading: '126-Center Fulfillment Network With Dual MD Governance',
        body: 'Anchored by our 24/7 flagship headquarters at Sector 15, Kharghar (410210), our network extends across Mumbai, Thane, Pune & PCMC, and Raigad through 126 verified diagnostic centers. Senior MMC-registered leaders — Dr. Prathibha Patil (MD, DNB Radiodiagnosis) and Dr. Amulya Patil (MD, DNB Pathology) — oversee quality, safety, and critical-value physician alerts.',
      },
      {
        heading: 'Accredited Precision: NABL, ISO 15189, CAP, AERB & PCPNDT',
        body: 'Every blood sample carries a tamper-proof barcode scanned straight into calibrated analyzers running daily Westgard QC and external EQAS checks. Every imaging suite maintains AERB radiation-dose logs and strict PCPNDT Form F compliance — with zero fetal sex determination and female radiologists available on request.',
      },
    ],
    preparation: [
      'Fast 10–12 hours (plain water allowed) for Lipid, Fasting Glucose, and Master Blood Checkups.',
      'Fast 6–8 hours for Abdominal Ultrasound; drink 4–5 glasses of water 1h prior for KUB/Pelvis scans.',
      'Carry original government photo ID and signed OB/GYN prescription for PCPNDT pregnancy scans.',
      'Bring prior lab PDFs, scan CDs, or medication lists for longitudinal MD trend comparison.',
    ],
    faqs: [
      {
        question: 'Where is Henotic Diagnostics flagship Diagnostic Center located?',
        answer:
          'Second floor, Millennium Empire Business Park, Plot No 47, D Mart Rd, Sector 15, Kharghar, Navi Mumbai, Maharashtra 410210 — open 24×7 with elevator access and 126 partner centers across MMR, Thane, Pune, and Raigad.',
      },
      {
        question: 'Can I combine fasting blood tests and an ultrasound in one visit?',
        answer:
          'Yes. Our desk prioritizes your fasting blood draw upon arrival and transitions you straight into your abdominal, pelvic, thyroid, or Doppler imaging slot in one coordinated trip.',
      },
      {
        question: 'Are your diagnostic reports accepted by major hospitals and insurers?',
        answer:
          'Yes. All reports follow NABL/ISO 15189 and CAP-aligned standards with dual MMC-registered MD signatures and itemized GST invoices eligible for corporate/mediclaim reimbursements and Section 80D.',
      },
      {
        question: 'Do you offer 24/7 home blood collection?',
        answer:
          'Yes. Uniformed phlebotomists perform gentle sterile doorstep blood draws 24/7 across Kharghar, Navi Mumbai, Mumbai, Thane, Pune, and Raigad using cold-chain transport packs.',
      },
      {
        question: 'How fast will I get my digital reports?',
        answer:
          'Ultrasound, Pregnancy & Doppler reports arrive within 20–45 minutes (15–30 min urgent DVT). Routine blood tests deliver within 4–8 hours same day; CT/MRI same day; NGS panels 7–14 days.',
      },
      {
        question: 'Is the flagship center wheelchair-accessible for senior citizens?',
        answer:
          'Yes. Millennium Empire Business Park offers full elevator access, wide corridors, comfortable seating, and dedicated fine-gauge butterfly-needle phlebotomists for elderly patients.',
      },
    ],
    relatedSlugs: ['radiology-center', 'medical-imaging-center', 'pathology-lab', 'diagnostic-lab'],
    lastReviewed: '2026-12-24',
  },

  // ── 2. RADIOLOGY CENTER ──────────────────────────────────────────────────
  {
    slug: 'radiology-center',
    keyword: 'Radiology Center',
    secondaryKeywords: [
      'radiology services',
      'radiology center near me',
      'digital x ray center',
      'ct mri radiology clinic',
      'ultrasound radiology center',
      'md radiologist reporting',
    ],
    metaTitle: 'Radiology Center | X-Ray, USG, CT, MRI & Biopsy | Henotic',
    metaDescription:
      'AERB & PCPNDT accredited Radiology Center offering Digital X-Ray, Ultrasound, Color Doppler, 128-slice CT, 3.0T MRI, PET-CT & guided biopsy — signed by senior MD Radiologists.',
    h1: 'Radiology Center — MD-Led Subspecialty Diagnostic Imaging',
    heroSubtitle:
      'Complete radiology services using globally recognized ACR TI-RADS, ACR BI-RADS, SRU/NASCET, ISUOG, and FMF UK structured reporting — rapid same-day MD Radiologist sign-off.',
    eyebrow: 'Radiology Wing · Consolidates Radiology Service · AERB Certified',
    intro:
      'Imaging hardware is only half the answer — clinical precision depends on the radiologist interpreting every slice and waveform. Henotic Diagnostics’ Radiology Center combines low-dose DR X-Ray, GE Voluson/Philips EPIQ ultrasound, spectral Doppler, CT, MRI, and interventional guided biopsy under senior MMC-registered specialists.',
    quickAnswer:
      'Henotic Diagnostics Radiology Center delivers AERB and PCPNDT-compliant X-Ray, 34+ Ultrasound scans, 30+ Obstetric scans, 21+ Color Doppler studies, 128-slice CT, 3.0T MRI, PET-CT, and guided FNAC/biopsies. Structured MD Radiologist reports using TI-RADS, BI-RADS, and NASCET grading arrive within 20–60 minutes for USG/Doppler and same day for CT/MRI.',
    primaryImage: {
      url: DIAGNOSTIC_IMAGES.ultrasoundRoom,
      alt: 'High-definition ultrasound and Doppler room inside Henotic Diagnostics Radiology Center',
      caption: 'MD-led Radiology Center suites — strictly in-center, AERB & PCPNDT compliant.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹450',
    defaultPillarId: 'radiology-imaging',
    featuredPackageCodes: ['DX-PKG-04', 'DX-PKG-02', 'DX-PKG-01', 'DX-PKG-03'],
    highlightedServiceSlugs: ['radiology-center', 'radiology-services', 'diagnostic-imaging'],
    collectionMode: 'center',
    whoShouldBook: [
      'Orthopedic, spine, trauma, and chest patients needing low-dose Digital X-Ray, CT, or 3T MRI',
      'Referrals for TI-RADS thyroid, BI-RADS breast, MSK tendon, or abdominal ultrasound',
      'Urgent clinical triage for suspected DVT, kidney colic, acute pain, or obstetric Doppler',
      'Patients requiring minimally invasive ultrasound-guided FNAC or core needle biopsy',
    ],
    sections: [
      {
        heading: 'Structured Reporting Lexicons Specialists Trust',
        body: 'Every study signed at our Radiology Center follows international scoring templates: ACR TI-RADS for thyroid nodules, ACR BI-RADS for breast lesions, SRU/NASCET for carotid and renal Doppler, and ISUOG/FMF UK standards for prenatal scans — ensuring surgeons and physicians can act immediately without ambiguity.',
      },
      {
        heading: 'AERB Radiation Governance & Urgent Critical-Value Alerts',
        body: 'Ionizing scans (Digital X-Ray, CT, PET-CT, DEXA) operate under strict AERB shielding audits and ALARA dose optimization. When acute emergencies appear — such as deep vein thrombosis, acute stroke stenosis, ectopic pregnancy, or trauma — our MD Radiologist calls the referring physician directly.',
      },
      {
        heading: 'Image-Guided Interventional Precision Under One Roof',
        body: 'When a lump or suspicious nodule needs tissue diagnosis, our radiologists perform sterile ultrasound-guided FNAC, core needle biopsy, and fluid aspiration under local anesthesia — handing specimens directly to our on-site MD Pathology Lab for rapid cytology and histopathology correlation.',
      },
    ],
    preparation: [
      'Bring a valid signed doctor prescription (legally mandatory for X-Ray, CT, PET-CT, and obstetric USG).',
      'Carry recent serum creatinine lab reports prior to contrast-enhanced CT or MRI examinations.',
      'Bring prior films, DICOM CDs, or digital PDFs so radiologists can measure millimeter interval changes.',
      'All pregnancy scans strictly require original government photo ID and Form F (zero sex determination).',
    ],
    faqs: [
      {
        question: 'Can I walk into the Radiology Center for urgent X-Ray or Ultrasound?',
        answer:
          'Yes. We reserve daily rapid-triage slots for acute fractures, chest X-rays, kidney stone colic, suspected DVT, and urgent obstetric evaluations.',
      },
      {
        question: 'How fast are Radiology Center reports delivered?',
        answer:
          'Ultrasound, Pregnancy, and Color Doppler reports release within 20–45 minutes (15–30 min urgent DVT). Digital X-Ray delivers same hour; CT and MRI reports deliver same day via WhatsApp PDF and printed plates.',
      },
      {
        question: 'Do you perform ultrasound-guided FNAC and core biopsies on-site?',
        answer:
          'Yes. Minimally invasive guided FNAC and core needle biopsies are performed under sterile local anesthesia with seamless on-site MD Pathology correlation.',
      },
      {
        question: 'Are female radiologists available for Breast, Pelvic, or Pregnancy scans?',
        answer:
          'Yes. Request a female radiologist or trained chaperone when booking any Breast, Axilla, Pelvic, TVS, or Obstetric scan for complete privacy and comfort.',
      },
      {
        question: 'Do I need a prescription for X-Ray or CT scans?',
        answer:
          'Yes. Under AERB radiation-safety regulations, all ionizing imaging studies (X-Ray, CT, PET-CT) require a valid doctor prescription; PCPNDT mandates both photo ID and OB/GYN slip for pregnancy scans.',
      },
      {
        question: 'Can I get second-opinion interpretation on outside CT or MRI CDs?',
        answer:
          'Yes. Bring your DICOM CD or shareable cloud link along with prior reports for an independent senior MD Radiologist review.',
      },
    ],
    relatedSlugs: ['medical-imaging-center', 'diagnostic-center', 'pathology-lab', 'diagnostic-lab'],
    lastReviewed: '2026-12-24',
  },

  // ── 3. MEDICAL IMAGING CENTER ────────────────────────────────────────────
  {
    slug: 'medical-imaging-center',
    keyword: 'Medical Imaging Center',
    secondaryKeywords: [
      'diagnostic imaging',
      'medical imaging',
      'wide bore mri center',
      'pacs dicom imaging',
      'low dose ct scan center',
      'private ultrasound suites',
    ],
    metaTitle: 'Medical Imaging Center | Wide-Bore MRI, CT & PACS | Henotic',
    metaDescription:
      'High-definition Medical Imaging Center with wide-bore MRI/CT, Digital DR X-Ray, HD Ultrasound, Doppler, Mammography & encrypted DICOM/PACS archival across MMR & Pune.',
    h1: 'Medical Imaging Center — Wide-Bore Suites & Digital PACS',
    heroSubtitle:
      'Consolidating Diagnostic Imaging and Medical Imaging inside architectural, claustrophobia-friendly suites engineered for crisp contrast, low radiation, and permanent longitudinal comparison.',
    eyebrow: 'Imaging Suites · Consolidates Diagnostic & Medical Imaging',
    intro:
      'Designed around patient comfort and diagnostic clarity, our Medical Imaging Center pairs soft ambient lighting, wide-bore gantries, warmed acoustic gel, and high-frequency 12–18 MHz transducers with encrypted DICOM/PACS archiving so every serial scan compares accurately down to the millimeter.',
    quickAnswer:
      'Henotic Diagnostics Medical Imaging Center provides wide-bore 3.0T MRI, 128-slice low-dose CT, Digital X-Ray, HD Ultrasound, Color Doppler, Mammography, and DEXA inside private, wheelchair-accessible suites. Every exam is permanently stored in encrypted DICOM/PACS for exact serial comparison and signed rapidly by senior MD Radiologists under AERB, ALARA, and PCPNDT safeguards.',
    primaryImage: {
      url: DIAGNOSTIC_IMAGES.radiologyMriCt,
      alt: 'Modern wide-bore MRI and CT suite inside Henotic Diagnostics Medical Imaging Center',
      caption: 'Claustrophobia-friendly wide-bore Medical Imaging suites with encrypted PACS.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹450',
    defaultPillarId: 'radiology-imaging',
    featuredPackageCodes: ['DX-PKG-04', 'DX-PKG-02', 'DX-PKG-03', 'DX-PKG-01'],
    highlightedServiceSlugs: ['medical-imaging-center', 'diagnostic-imaging', 'medical-imaging'],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients anxious in narrow MRI tunnels who prefer calm, wide-bore comfort suites',
      'Chronic follow-up patients tracking nodules, stones, cysts, fibroids, or oncology response',
      'Women seeking dignified, private Breast (BI-RADS), Pelvic, TVS, and Prenatal imaging',
      'CKD, pediatric, and expectant patients benefiting from ALARA radiation-free pathways first',
    ],
    sections: [
      {
        heading: 'Diagnostic Imaging Matched Safely to Your Exact Symptom',
        body: 'Choosing the right modality avoids unnecessary cost, radiation, or delay. Our clinical desk prioritizes radiation-free ultrasound and Color Doppler first for soft organs, thyroid, breast, pregnancy, and blood flow — reserving low-dose CT for bone/lung/stone detail and 3.0T MRI for brain, spine, joint, and deep pelvic clarity.',
      },
      {
        heading: 'Encrypted DICOM / PACS Archiving for Serial Comparisons',
        body: 'Every study acquired at our Medical Imaging Center is archived in full diagnostic resolution inside our secure PACS system. When returning 6 or 12 months later for a follow-up nodule, liver, or oncology staging scan, radiologists measure exact millimeter changes side by side.',
      },
      {
        heading: 'Dignity-First Suites & Multi-Frequency Transducer Fleet',
        body: 'High-contrast 12–18 MHz linear probes resolve superficial tendons, lymph nodes, and thyroid micro-calcifications clearly, while private changing areas, elevator access, and warmed hypoallergenic gel make every visit reassuring for seniors, children, and expectant mothers.',
      },
    ],
    preparation: [
      'Remove all watches, jewelry, belts, and metallic items before entering MRI or CT suites.',
      'Inform staff immediately of pacemakers, cochlear implants, stents, or metal hardware prior to MRI.',
      'Fast 6–8 hours for abdominal ultrasound or contrast CT; carry recent serum creatinine if contrast ordered.',
      'Carry original government photo ID and OB/GYN slip for all PCPNDT obstetric examinations.',
    ],
    faqs: [
      {
        question: 'When do doctors choose Ultrasound vs CT vs MRI?',
        answer:
          'Ultrasound excels for soft organs, gallbladder, kidneys, thyroid, breast, pregnancy, and blood flow with zero radiation. CT excels for bones, lungs, trauma, and tiny renal stones. MRI excels for brain, spine, ligaments, and deep pelvic soft tissue.',
      },
      {
        question: 'What is encrypted DICOM / PACS archiving?',
        answer:
          'PACS securely stores full-resolution original digital scans so future appointments can compare exact millimeter changes in nodules, cysts, stones, or plaques over time.',
      },
      {
        question: 'Are your Medical Imaging Center suites wheelchair-accessible?',
        answer:
          'Yes. Elevator access, wide doorways, and attentive staff support senior citizens, expectant mothers, and patients with limited mobility.',
      },
      {
        question: 'Is Digital DR X-Ray radiation significantly lower than older film X-Rays?',
        answer:
          'Yes. Flat-panel Digital Radiography uses a fraction of the ionizing radiation dose of conventional film X-rays while delivering markedly sharper anatomical contrast.',
      },
      {
        question: 'Can my referring specialist view key images digitally?',
        answer:
          'Yes. Annotated plates and structured MD-signed PDFs are delivered immediately via encrypted WhatsApp and email links alongside optional printed films.',
      },
      {
        question: 'Are daily phantom quality checks performed on your consoles?',
        answer:
          'Yes. Routine calibration logs, ALARA power indexing, and preventive engineering ensure consistent resolution and diagnostic contrast across every modality.',
      },
    ],
    relatedSlugs: ['radiology-center', 'diagnostic-center', 'pathology-lab', 'diagnostic-lab'],
    lastReviewed: '2026-12-24',
  },

  // ── 4. PATHOLOGY LAB ─────────────────────────────────────────────────────
  {
    slug: 'pathology-lab',
    keyword: 'Pathology Lab',
    secondaryKeywords: [
      'pathology lab near me',
      'blood test lab',
      'nabl pathology lab',
      'home blood collection',
      'histopathology biopsy lab',
      'cbc hba1c thyroid lab',
    ],
    metaTitle: 'Pathology Lab | NABL Blood Tests & 24/7 Home Pickup | Henotic',
    metaDescription:
      'NABL / ISO 15189 aligned Pathology Lab for CBC, HbA1c, Thyroid, Lipid, LFT, KFT, Vitamins, Histopathology & FNAC. Free 24/7 home blood pickup, barcode LIMS & same-day MD PDFs.',
    h1: 'Pathology Lab — Automated NABL Testing & 24/7 Home Collection',
    heroSubtitle:
      'Six Sigma clinical biochemistry, immunoassay, hematology, microbiology, cytology (FNAC), and biopsy histopathology backed by barcode-tracked LIMS accuracy and MD Pathologist sign-off.',
    eyebrow: 'Pathology Wing · ISO 15189 & EQAS Benchmarked · 24/7 Pickup',
    intro:
      'From gentle morning home phlebotomy using sealed single-use sterile vacutainers to cold-chain transport, robotic automated analyzers, daily Westgard internal QC, and dual MD Pathologist verification, our Pathology Lab safeguards specimen integrity at every millimeter.',
    quickAnswer:
      'Henotic Diagnostics Pathology Lab runs NABL and ISO 15189-aligned blood, urine, hormone, tumor marker, microbiology, FNAC cytology, and biopsy histopathology tests starting from ₹150. Book 24/7 sterile home blood collection across Navi Mumbai, Mumbai, Thane, Pune, and Raigad with barcode-tracked LIMS chain of custody and same-day MD Pathologist PDFs in 4–8 hours.',
    primaryImage: {
      url: DIAGNOSTIC_IMAGES.pathologyLab,
      alt: 'Automated clinical chemistry and hematology analyzers inside Henotic Diagnostics Pathology Lab',
      caption: 'ISO 15189 / EQAS-benchmarked automated Pathology Lab with 24/7 home phlebotomy.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹150',
    defaultPillarId: 'pathology-lab',
    featuredPackageCodes: ['DX-PKG-01', 'DX-PKG-03', 'DX-PKG-02', 'DX-PKG-04'],
    highlightedServiceSlugs: ['pathology-lab', 'diagnostic-lab', 'diagnostic-center'],
    collectionMode: 'both',
    whoShouldBook: [
      'Patients needing fasting blood checkups (Lipid, Sugar, Master 80+ profile) from home',
      'Chronic-care individuals tracking HbA1c, Thyroid, LFT, KFT, Vitamin D/B12, or Anemia',
      'Acute fever patients needing rapid same-day Dengue, Malaria, Typhoid, CBC, or CRP',
      'Oncology & lump referrals requiring FNAC cytology, core biopsy histopathology, or IHC',
    ],
    sections: [
      {
        heading: 'Zero Mix-Up Barcode LIMS & Cold-Chain Integrity',
        body: 'Every vacutainer tube is labeled with a unique LIMS barcode sticker in front of you at collection time and transported in temperature-monitored cold-chain packs. That barcode is scanned automatically at every analyzer station straight through MD Pathologist sign-off.',
      },
      {
        heading: 'Six Sigma Internal QC & External EQAS Benchmarking',
        body: 'Calibrated multi-vendor biochemistry and immunoassay fleets run daily multi-level Westgard internal QC controls alongside external EQAS proficiency comparisons, guaranteeing reliable, hospital-accepted values every time you compare trends over months.',
      },
      {
        heading: 'On-Site Cytology (FNAC), Biopsy Histopathology & Tumor Markers',
        body: 'Led by Dr. Amulya Patil (MD, DNB Pathology), our laboratory integrates seamlessly with our ultrasound-guided biopsy suite for rapid FNAC cytology, formalin-fixed core biopsy histopathology, IHC receptor panels, Pap smears, and CA-125/PSA/CEA/AFP tumor markers.',
      },
    ],
    preparation: [
      'Fast 10–12 hours overnight (plain water allowed) for Lipid Profile, Fasting Sugar, Insulin, and Iron.',
      'No fasting required for CBC, HbA1c, Thyroid (TSH/T3/T4), Vitamin D/B12, Dengue, or CRP.',
      'Take regular morning blood pressure or heart medicines with plain water unless advised otherwise.',
      'Stay well hydrated before phlebotomy for smooth, painless single-prick venipuncture.',
    ],
    faqs: [
      {
        question: 'How does 24/7 home blood collection work?',
        answer:
          'Book a morning or urgent slot online, by phone, or on WhatsApp. A gloved, trained phlebotomist arrives with sealed sterile vacutainers and cold-chain packs — same-day MD-signed PDFs arrive within 4–8 hours.',
      },
      {
        question: 'Which blood tests strictly require fasting?',
        answer:
          'Fasting Blood Sugar, Lipid Profile, Iron Studies, and Insulin require a 10–12 hour overnight fast (plain water allowed). CBC, HbA1c, Thyroid, Vitamin D/B12, LFT, KFT, and fever panels require no fasting.',
      },
      {
        question: 'How do you prevent sample mix-ups inside the Pathology Lab?',
        answer:
          'Every specimen receives a unique tamper-proof LIMS barcode scanned directly in front of the patient and tracked automatically at every analyzer station through final MD Pathologist verification.',
      },
      {
        question: 'Do you handle biopsy histopathology and FNAC cytology?',
        answer:
          'Yes. Guided FNAC cytology, core needle biopsy histopathology, IHC markers, and Pap smears are processed with 3–5 day specialist MD Pathology turnaround.',
      },
      {
        question: 'Are gentle butterfly needles available for seniors and children?',
        answer:
          'Yes. Experienced phlebotomists use fine-gauge butterfly needles for comfortable, painless draws in children, senior citizens, and patients with delicate veins.',
      },
      {
        question: 'Do I receive GST bills eligible for Section 80D tax deduction?',
        answer:
          'Yes. Itemized GST-compliant receipts are issued for every order, eligible for corporate/mediclaim reimbursements and preventive health tax benefits.',
      },
    ],
    relatedSlugs: ['diagnostic-lab', 'diagnostic-center', 'radiology-center', 'medical-imaging-center'],
    lastReviewed: '2026-12-24',
  },

  // ── 5. DIAGNOSTIC LAB ────────────────────────────────────────────────────
  {
    slug: 'diagnostic-lab',
    keyword: 'Diagnostic Lab',
    secondaryKeywords: [
      'diagnostic lab near me',
      'clinical laboratory',
      'molecular diagnostics lab',
      'allergy prenatal blood lab',
      'pcr ngs testing lab',
      'home blood test pickup',
    ],
    metaTitle: 'Diagnostic Lab | Blood, Allergy, PCR & NGS Testing | Henotic',
    metaDescription:
      'ISO 15189 & Six Sigma Diagnostic Lab offering routine blood/urine tests, Allergy IgE, prenatal markers, PCR & NGS genomics with 24/7 home pickup and smart WhatsApp PDFs.',
    h1: 'Diagnostic Lab — Clinical, Allergy, Prenatal & Molecular DNA',
    heroSubtitle:
      'Trusted family and specialist diagnostic laboratory uniting rapid fever & routine blood panels with Allergy IgE, Dual/Quad prenatal screening, cardiac biomarkers, PCR, and precision NGS.',
    eyebrow: 'Clinical & Molecular Lab · Routine + Specialized DNA · 24/7 Pickup',
    intro:
      'Whether a child needs a fast, gentle fever panel or an oncologist requires ambient Streck-tube cfDNA profiling for Liquid Biopsy NGS, our Diagnostic Lab guarantees strict pre-analytical handling, reliable reference ranges, and color-coded smart digital reports.',
    quickAnswer:
      'Henotic Diagnostics Diagnostic Lab delivers ISO 15189 and Six Sigma clinical testing from ₹150 — spanning routine blood/urine tests, fever panels, Allergy Specific IgE, PCOS/fertility hormones, prenatal Dual/Quad markers, cardiac biomarkers, PCR, Liquid Biopsy NGS, and Whole Exome Sequencing with 24/7 home collection and 4–8 hour routine WhatsApp PDF reports.',
    primaryImage: {
      url: DIAGNOSTIC_IMAGES.homeCollection,
      alt: 'Sterile 24/7 home blood collection by a Henotic Diagnostics phlebotomist for Diagnostic Lab testing',
      caption: 'Gentle 24/7 doorstep sample collection for routine, allergy, prenatal & NGS lab testing.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹150',
    defaultPillarId: 'pathology-lab',
    featuredPackageCodes: ['DX-PKG-01', 'DX-PKG-03', 'DX-PKG-02', 'DX-PKG-04'],
    highlightedServiceSlugs: ['diagnostic-lab', 'pathology-lab', 'diagnostic-center'],
    collectionMode: 'both',
    whoShouldBook: [
      'Families booking routine blood, urine, stool, or rapid seasonal fever panels',
      'Patients needing Allergy Specific IgE, autoimmune profiles, or PCOS/fertility hormones',
      'Expectant mothers ordered Dual/Quad markers, GDM glucose screens, or NIPT cfDNA',
      'Oncologists & geneticists ordering PCR, Liquid Biopsy NGS, or Whole Exome Sequencing',
    ],
    sections: [
      {
        heading: 'From Routine Fever Panels to Ultra-Deep NGS Genomics',
        body: 'Unlike basic collection kiosks, our Diagnostic Lab operates validated pathways across the entire complexity spectrum — from ₹150 CBC/sugar checks and high-sensitivity cardiac troponin/hs-CRP to CAP/CLIA-aligned ambient Streck cfDNA tubes for Liquid Biopsy NGS and 20,000-gene Whole Exome Sequencing.',
      },
      {
        heading: 'Pre-Analytical Rigor & Temperature-Monitored Transport',
        body: 'Over 60% of laboratory errors occur before analysis. Our certified phlebotomists safeguard every specimen with correct additive tube order, immediate gentle inversion, barcode labeling, and -20°C / -80°C or ambient stabilized transport matched strictly to the assay.',
      },
      {
        heading: 'Smart Color-Coded Reports With Longitudinal Trend Charts',
        body: 'Every PDF highlights out-of-range markers clearly alongside age- and sex-specific pediatric or adult reference intervals — plus historical trend plots whenever previous tests exist inside your unified LIMS profile.',
      },
    ],
    preparation: [
      'Zero fasting required for fever panels, Allergy IgE, Thyroid, HbA1c, NIPT, and NGS tests.',
      'Fast 10–12 hours overnight for Fasting Glucose, Lipid Profile, and preventive executive packages.',
      'Never freeze Streck/PAXgene cfDNA tubes used for Liquid Biopsy or NIPT — store ambiently.',
      'Stay normally hydrated prior to sample draw for quick, painless venipuncture.',
    ],
    faqs: [
      {
        question: 'How fast are routine Diagnostic Lab reports released?',
        answer:
          'Most routine tests (CBC, Sugar, Thyroid, LFT, KFT, Lipid, Dengue/Malaria/CRP) are verified by an MD Pathologist and shared via WhatsApp PDF within 4–8 hours. NGS panels take 7–14 days.',
      },
      {
        question: 'Do you offer pediatric and gentle senior home blood collection?',
        answer:
          'Yes. Trained phlebotomists use fine-gauge butterfly needles for painless draws in children, seniors, and patients with fragile veins — 24/7 at home or walk-in.',
      },
      {
        question: 'Can I book Allergy IgE, Prenatal Markers, or Liquid Biopsy NGS here?',
        answer:
          'Yes. Our Diagnostic Lab handles Specific IgE allergy panels, Dual/Quad prenatal markers, NIPT cfDNA, PCR infectious panels, Liquid Biopsy NGS, and Whole Exome Sequencing.',
      },
      {
        question: 'Are out-of-range lab values flagged clearly on digital reports?',
        answer:
          'Yes. Smart color-coded PDFs highlight abnormal flags alongside pediatric/adult reference intervals and automatically escalate critical values directly to your physician.',
      },
      {
        question: 'What is the difference between a Diagnostic Lab and a Pathology Lab?',
        answer:
          'Both share ISO 15189 core quality; our Pathology Lab focuses deeply on clinical chemistry, hematology, cytology & biopsy histopathology, while Diagnostic Lab highlights multi-specialty panels including allergy, prenatal, cardiac, PCR & molecular DNA.',
      },
      {
        question: 'Is doorstep pickup free with preventive packages?',
        answer:
          'Yes. 24/7 home phlebotomy is complimentary on Master Full-Body, Senior Citizen, and preventive health checkup packages across Kharghar, Navi Mumbai, and major MMR/Pune hubs.',
      },
    ],
    relatedSlugs: ['pathology-lab', 'diagnostic-center', 'radiology-center', 'medical-imaging-center'],
    lastReviewed: '2026-12-24',
  },
];
