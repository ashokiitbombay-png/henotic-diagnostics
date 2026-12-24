import type { PregnancyPageContent } from './types';
import { PREGNANCY_CORE_FAQS, PREGNANCY_IMAGES } from './data';

export const PREGNANCY_HERO_SERP_IMAGE = PREGNANCY_IMAGES.heroSuite;

export const PREGNANCY_CORE_PILLAR_LINKS = [
  { label: 'Pregnancy Sonography', href: '/services/pregnancy-fetal-medicine/pregnancy-sonography' },
  { label: 'Early, Dating & Viability', href: '/services/pregnancy-fetal-medicine/early-pregnancy-dating-viability-scan' },
  { label: 'NT Scan (11–13+6w)', href: '/services/pregnancy-fetal-medicine/nt-scan' },
  { label: 'Anomaly & Level 2 Scan', href: '/services/pregnancy-fetal-medicine/anomaly-level-2-scan' },
  { label: 'Fetal Growth & Wellbeing', href: '/services/pregnancy-fetal-medicine/fetal-growth-wellbeing-scan' },
  { label: 'Cervical Length Scan', href: '/services/pregnancy-fetal-medicine/cervical-length-scan' },
  { label: 'Fetal Doppler Study', href: '/services/pregnancy-fetal-medicine/fetal-doppler-study' },
  { label: 'Fetal Echocardiography', href: '/services/pregnancy-fetal-medicine/fetal-echocardiography' },
  { label: 'Biophysical Profile (BPP)', href: '/services/pregnancy-fetal-medicine/biophysical-profile-bpp-scan' },
  { label: 'High-Risk & Twin Scan', href: '/services/pregnancy-fetal-medicine/high-risk-twin-fetal-medicine-scan' },
];

/**
 * 10 canonical, non-cannibalizing Pregnancy & Fetal Medicine clinical pillar pages
 * consolidating all 30 requested legacy slugs + legacy `fetal-echo` (31 total slugs).
 * Strictly PCPNDT compliant — zero fetal sex determination content or claims.
 */
export const STATIC_PREGNANCY_PAGES: PregnancyPageContent[] = [
  {
    slug: 'pregnancy-sonography',
    keyword: 'Pregnancy Sonography',
    secondaryKeywords: [
      'obstetric ultrasound',
      'antenatal scan',
      'first trimester scan',
      'second trimester scan',
      'third trimester scan',
      'pregnancy ultrasound near me',
    ],
    metaTitle: 'Pregnancy Sonography & Fetal Medicine (30 Scans) | Henotic',
    metaDescription:
      'Book PCPNDT-compliant Pregnancy Sonography & Obstetric Ultrasound (30 prenatal scans) from ₹1,400. FMF NT, Level 2 Anomaly, Growth, Doppler, Echo & MD reports in 20–45 min.',
    h1: 'Pregnancy Sonography & Fetal Medicine (30 Prenatal Scans)',
    heroSubtitle:
      'Safe, ALARA-compliant obstetric ultrasound across all three trimesters — early viability, dating, NT scan, Level 2 anomaly, growth, Doppler, fetal echo, BPP, and twins.',
    eyebrow: 'Primary Pillar · 30 PCPNDT-Compliant Prenatal Scans',
    intro:
      'Pregnancy Sonography (also called Obstetric Ultrasound or Antenatal Scan) uses gentle, radiation-free sound waves under strict ALARA safety limits to track your baby from 5 to 40 weeks. Every scan at Henotic Diagnostics is performed by senior MD Radiologists under statutory PCPNDT Form F governance with female radiologists available on request.',
    quickAnswer:
      'Pregnancy Sonography at Henotic Diagnostics is a safe, radiation-free obstetric ultrasound starting from ₹1,400 covering 30 prenatal scans across all three trimesters — Dating, Viability, FMF NT Scan, Level 2 Anomaly, Growth, Cervical Length, Fetal Doppler, Fetal Echo, BPP 8/8, and Twin Surveillance. Bring original photo ID and OB/GYN prescription for PCPNDT Form F; MD reports arrive in 20–45 minutes.',
    primaryImage: {
      url: PREGNANCY_IMAGES.heroSuite,
      alt: 'Compassionate MD Radiologist performing Pregnancy Sonography in sunlit fetal medicine suite',
      caption: 'PCPNDT-compliant Pregnancy Sonography & Fetal Medicine suite at Henotic Diagnostics.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,400',
    defaultCategoryId: 'all',
    featuredPackageCodes: ['PREG-PKG-L2', 'PREG-PKG-NT', 'PREG-PKG-GDB', 'PREG-PKG-ECHO'],
    highlightedServiceSlugs: [
      'pregnancy-sonography',
      'obstetric-ultrasound',
      'antenatal-scan',
      'first-trimester-scan',
      'second-trimester-scan',
      'third-trimester-scan',
    ],
    whoShouldBook: [
      'Newly expectant mothers confirming pregnancy, heartbeat, and accurate first-trimester due date (6–10w)',
      'Parents scheduling FMF UK-aligned NT Scan + Nasal Bone screening strictly between 11w 0d–13w 6d',
      'Mid-trimester patients booked for ISUOG/AIUM Level 2 Targeted Anomaly morphology (18–22w)',
      'Third-trimester families monitoring baby weight centiles, fluid, Doppler flow, and BPP 8/8 (28–40w)',
      'High-risk, IVF, GDM, hypertension, or twin pregnancies needing serial specialist fetal surveillance',
    ],
    sections: [
      {
        heading: 'Complete Trimester-by-Trimester Obstetric Ultrasound Schedule',
        body: 'Standard antenatal care progresses through five milestone windows: Early Viability & Dating (6–10 weeks) to lock EDD, First Trimester NT Scan (11w 0d–13w 6d) with nasal bone and uterine PI, Second Trimester Level 2 Anomaly Scan (18–22 weeks), optional Fetal Echocardiography (22–28 weeks), and Third Trimester Growth, Doppler & BPP checks (28–32w and 35–37w).',
      },
      {
        heading: 'Zero Radiation, ALARA Safety & Female Radiologist Comfort',
        body: 'All obstetric ultrasound presets adhere strictly to ISUOG and AIUM ALARA thermal and mechanical safety indices — keeping imaging completely radiation-free throughout pregnancy. Our suites feature warm acoustic gel, bolstered couches, private changing areas, trained chaperones, and female MD Radiologists upon advance request.',
      },
      {
        heading: 'Strict Statutory PCPNDT Compliance & Zero Sex Determination',
        body: 'Henotic Diagnostics strictly upholds the Government of India PCPNDT Act. Fetal sex determination is prohibited and never performed or disclosed. Every expectant mother should carry an original government photo ID (Aadhaar, Passport, PAN, or Voter ID) and a signed OB/GYN prescription with registration number for Form F completion.',
      },
    ],
    preparation: [
      'Mandatory PCPNDT documents: original government photo ID and signed OB/GYN prescription with reg. number.',
      'Before 12 weeks (abdominal): drink 2–3 glasses of plain water 45 min prior; empty bladder if TVS is advised.',
      'After 16 weeks (Level 2, Growth, Doppler, Echo, BPP): eat normally — no fasting and no full bladder needed.',
      'Carry all previous scan reports and Dual/Quad/NIPT labs for accurate dating and growth-velocity plotting.',
    ],
    faqs: PREGNANCY_CORE_FAQS,
    relatedSlugs: [
      'early-pregnancy-dating-viability-scan',
      'nt-scan',
      'anomaly-level-2-scan',
      'fetal-growth-wellbeing-scan',
      'fetal-doppler-study',
      'fetal-echocardiography',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'early-pregnancy-dating-viability-scan',
    keyword: 'Early Pregnancy & Dating Scan',
    secondaryKeywords: [
      'early pregnancy scan',
      'pregnancy dating scan',
      'dating scan',
      'viability scan',
      'heartbeat scan 6 weeks',
      'edd scan',
    ],
    metaTitle: 'Early Pregnancy, Dating & Viability Scan (₹1,400) | Henotic',
    metaDescription:
      'Gentle Early Pregnancy, Dating (CRL EDD) & Viability Heartbeat Scan from ₹1,400. Confirms intrauterine gestation, ectopic rule-out & twin count with 20–30 min MD reports.',
    h1: 'Early Pregnancy & Dating Scan (Viability & Heartbeat)',
    heroSubtitle:
      'Reassuring 5–13+6 week ultrasound confirming intrauterine location, steady fetal heartbeat (FHR), locked Crown-Rump Length (CRL) EDD, and singleton vs twin gestation.',
    eyebrow: 'Early 1st Trimester · 4 Consolidated Scans',
    intro:
      'Whether your doctor ordered an Early Pregnancy Scan, Pregnancy Dating Scan, Dating Scan, or Viability Scan, this foundational appointment confirms a healthy intrauterine pregnancy, checks early cardiac activity, rules out ectopic implantation, and locks your official Expected Date of Delivery (EDD) with ±3–5 day CRL precision.',
    quickAnswer:
      'An Early Pregnancy & Dating Scan (including Viability & Heartbeat Scan) at Henotic Diagnostics costs ₹1,400–₹2,200 between 5 and 13+6 weeks. Performed gently via transabdominal or sterile-sheathed TVS probe, it confirms intrauterine implantation, fetal heart rate (bpm), singleton vs twin count, and accurate CRL due date (±3–5 days). MD-signed reports arrive in 20–30 minutes.',
    primaryImage: {
      url: PREGNANCY_IMAGES.earlyNtConsole,
      alt: 'High-resolution obstetric console for Early Pregnancy, Dating, and Viability Scan',
      caption: 'Gentle early viability, heartbeat, and Crown-Rump Length (CRL) dating suite.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,400',
    defaultCategoryId: 'early-dating-nt',
    featuredPackageCodes: ['PREG-PKG-NT', 'PREG-PKG-L2', 'PREG-PKG-GDB', 'PREG-PKG-ECHO'],
    highlightedServiceSlugs: [
      'early-pregnancy-scan',
      'pregnancy-dating-scan',
      'dating-scan',
      'viability-scan',
    ],
    whoShouldBook: [
      'Expectant mothers with a newly positive urine pregnancy test or rising beta-hCG blood result',
      'Women with irregular menstrual cycles, PCOS, or uncertain Last Menstrual Period (LMP) dates',
      'Patients experiencing mild early pelvic cramping or spotting needing priority ectopic rule-out',
      'IVF/ICSI conceptions or mothers with prior miscarriage seeking compassionate heartbeat reassurance',
      'Early identification of twin or multiple gestational sacs and baseline chorionicity',
    ],
    sections: [
      {
        heading: 'Why First-Trimester CRL Dating Locks Your True Due Date',
        body: 'LMP-based dates can drift by weeks when ovulation is late or cycles are irregular. Crown-Rump Length (CRL) measured between 7 and 13+6 weeks is the most accurate due-date tool in obstetrics (±3–5 days), ensuring later NT (11–13+6w), Anomaly (18–22w), and Growth scans are timed precisely.',
      },
      {
        heading: 'Transabdominal vs Gentle Transvaginal (TVS) Clarity at 5–7 Weeks',
        body: 'At 5–7 weeks, a slender sterile-sheathed TVS probe visualizes the gestational sac, yolk sac, fetal pole, and cardiac pulsation much earlier and more clearly than abdominal scanning — safely resting inside the lower vagina without ever touching or harming the embryo.',
      },
      {
        heading: 'Immediate Reassurance for Spotting, Cramping or Post-IVF Care',
        body: 'Mild subchorionic hematomas are common in early pregnancy and frequently resolve smoothly. Our compassionate MD Radiologists provide immediate clarity on sac symmetry, fetal heart rate, and adnexal health, sharing your report with your OB/GYN within 20–30 minutes.',
      },
    ],
    preparation: [
      'Drink 2–3 glasses of plain water 45 minutes prior for initial abdominal views; no fasting needed.',
      'If TVS gives clearer detail (<8 weeks), you will empty your bladder right before entering the suite.',
      'Carry original government photo ID and your OB/GYN prescription for statutory PCPNDT Form F.',
      'Note your Last Menstrual Period (LMP) date or IVF embryo-transfer date for exact dating.',
    ],
    faqs: [
      {
        question: 'When can a fetal heartbeat be seen on an Early Pregnancy Scan?',
        answer:
          'Cardiac pulsation is usually detectable around 6 to 6.5 weeks on high-resolution TVS. If ovulation occurred late, a reassuring repeat scan in 7–10 days confirms healthy progression.',
      },
      {
        question: 'How accurate is a Pregnancy Dating Scan compared to LMP?',
        answer:
          'First-trimester CRL dating is accurate to within ±3 to 5 days and outperforms LMP dates for women with irregular cycles, PCOS, or recent hormonal contraception.',
      },
      {
        question: 'Is a transvaginal (TVS) Viability Scan safe for my baby?',
        answer:
          'Yes — TVS is completely safe, uses zero radiation, and never harms the embryo or cervix. A fresh single-use sterile sheath and chaperone are used every time.',
      },
      {
        question: 'Can Dating Scan be combined with the NT Scan?',
        answer:
          'Yes. If scheduled between 11w 0d and 13w 6d (CRL 45–84 mm), your dating verification and NT chromosomal screening are completed together in one visit.',
      },
      {
        question: 'What is a normal fetal heart rate at 6–9 weeks?',
        answer:
          'Heart rate typically begins around 100–120 bpm at 6–7 weeks and rises steadily to 140–170 bpm between 8 and 10 weeks.',
      },
      {
        question: 'How much does an Early Pregnancy, Dating, or Viability Scan cost?',
        answer:
          'Early Pregnancy, Dating, and Viability Scans range from ₹1,400 to ₹2,200 at Henotic Diagnostics, with MD-signed reports delivered in 20–30 minutes.',
      },
    ],
    relatedSlugs: [
      'pregnancy-sonography',
      'nt-scan',
      'anomaly-level-2-scan',
      'high-risk-twin-fetal-medicine-scan',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'nt-scan',
    keyword: 'NT Scan',
    secondaryKeywords: [
      'nuchal translucency scan',
      'nt nb scan',
      '12 week pregnancy scan',
      'first trimester screening scan',
      'nt scan cost',
      'dual marker nt scan',
    ],
    metaTitle: 'NT Scan & Nasal Bone (11–13+6w, FMF UK) | Henotic',
    metaDescription:
      'FMF UK-aligned NT Scan (Nuchal Translucency + Nasal Bone + CRL + Uterine Doppler) from ₹2,200. Strictly 11w 0d–13w 6d with Dual Marker coordination & 30–45 min MD reports.',
    h1: 'NT Scan & Nasal Bone Screening (11w 0d – 13w 6d)',
    heroSubtitle:
      'Sub-millimeter FMF UK-standardized Nuchal Translucency (NT), nasal bone, early anatomy check, ductus venosus, and preeclampsia uterine artery PI screening.',
    eyebrow: 'FMF UK Protocol · Strict 11w 0d–13w 6d Window',
    intro:
      'The NT Scan (Nuchal Translucency & Nasal Bone Scan) is the cornerstone first-trimester prenatal screening study. Obtained strictly in a neutral mid-sagittal profile when Crown-Rump Length measures 45–84 mm, our FMF UK-aligned calipers integrate seamlessly with Dual Marker (PAPP-A + free β-hCG) blood testing.',
    quickAnswer:
      'An NT Scan at Henotic Diagnostics costs ₹2,200–₹3,200 (package tariff ₹2,200 with Uterine Doppler) and must be performed strictly between 11w 0d and 13w 6d (CRL 45–84 mm). Following FMF UK standards, it measures Nuchal Translucency (mm), nasal bone, early anatomy, ductus venosus, and uterine artery PI — zero fasting needed, with PCPNDT compliance and MD reports in 30–45 minutes.',
    primaryImage: {
      url: PREGNANCY_IMAGES.earlyNtConsole,
      alt: 'FMF UK aligned NT Scan and nasal bone ultrasound screening suite at Henotic Diagnostics',
      caption: 'Sub-millimeter 11–13+6w NT Scan, nasal bone, and uterine artery Doppler console.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,200',
    defaultCategoryId: 'early-dating-nt',
    featuredPackageCodes: ['PREG-PKG-NT', 'PREG-PKG-L2', 'PREG-PKG-GDB', 'PREG-PKG-ECHO'],
    highlightedServiceSlugs: ['nt-scan', 'first-trimester-scan'],
    whoShouldBook: [
      'All expectant mothers entering the universal 11w 0d–13w 6d first-trimester screening window',
      'Patients combining NT + Nasal Bone ultrasound with same-day Dual Marker blood testing',
      'Mothers aged 35+, IVF/ICSI pregnancies, or families with prior chromosomal history',
      'Twin gestations needing exact chorionicity confirmation (lambda vs T-sign) before 14 weeks',
      'Early preeclampsia risk screening using bilateral uterine artery Pulsatility Index (PI)',
    ],
    sections: [
      {
        heading: 'Why Timing Strictly Between 11w 0d & 13w 6d Is Essential',
        body: 'FMF UK Nuchal Translucency reference charts are validated exclusively when Crown-Rump Length measures 45–84 mm. After 14 weeks, normal fetal lymphatic development alters the fluid thickness behind the neck, making NT unreliable for chromosomal risk calculation.',
      },
      {
        heading: 'Beyond NT: Nasal Bone, Ductus Venosus & Early Anatomy',
        body: 'Our radiologists assess the fetal nasal bone, cranial vault symmetry, choroid plexus, stomach bubble, urinary bladder, abdominal wall cord entry, and all four limbs — plus optional ductus venosus waveform, tricuspid regurgitation check, and uterine artery PI for early preeclampsia screening.',
      },
      {
        heading: 'Seamless Pairing With Dual Marker & NIPT cfDNA Testing',
        body: 'Combining ultrasound NT metrics with Dual Marker (PAPP-A + free β-hCG) yields markedly stronger combined screening accuracy than either test alone. If additional chromosomal reassurance is desired, we coordinate directly with our NABL-aligned Prenatal Testing (NIPT) division.',
      },
    ],
    preparation: [
      'Book strictly between 11 weeks 0 days and 13 weeks 6 days (confirm from your dating scan).',
      'No fasting required — eat normally and lightly hydrate; avoid heavy cream on your lower belly.',
      'Bring original government photo ID, signed OB/GYN prescription (PCPNDT Form F), and dating report.',
      'Dual Marker blood draw can be coordinated during the very same visit for unified risk calculation.',
    ],
    faqs: [
      {
        question: 'Can an NT Scan be done after 14 weeks?',
        answer:
          'No — fetal lymphatic fluid changes after 13w 6d (CRL >84 mm), making NT measurement invalid. Always book inside the 11w 0d–13w 6d window.',
      },
      {
        question: 'What is a reassuring NT Scan measurement?',
        answer:
          'NT thickness rises gradually with CRL; measurements well below 3.0–3.5 mm combined with a present nasal bone are generally reassuring when interpreted alongside Dual Marker blood screening.',
      },
      {
        question: 'Should I do the Dual Marker blood test on the same day as my NT Scan?',
        answer:
          'Yes — pairing same-day Dual Marker (PAPP-A + free β-hCG) with your NT Scan produces a comprehensive first-trimester combined risk report.',
      },
      {
        question: 'What if the baby is facing away during the NT Scan?',
        answer:
          'Our radiologist gives you a relaxed 15-minute walk or light snack break so the baby shifts into an ideal neutral mid-sagittal profile for accurate measurement.',
      },
      {
        question: 'Does Henotic Diagnostics disclose fetal sex on an NT Scan?',
        answer:
          'Never. Fetal sex determination is strictly prohibited under the PCPNDT Act and is never checked or disclosed.',
      },
      {
        question: 'How much does an NT Scan cost at Henotic Diagnostics?',
        answer:
          'Our NT Scan + Uterine Artery Doppler package starts at ₹2,200 (MRP ₹3,200), with MD Radiologist-signed plates and WhatsApp PDF delivered in 30–45 minutes.',
      },
    ],
    relatedSlugs: [
      'early-pregnancy-dating-viability-scan',
      'anomaly-level-2-scan',
      'pregnancy-sonography',
      'high-risk-twin-fetal-medicine-scan',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'anomaly-level-2-scan',
    keyword: 'Anomaly & Level 2 Scan',
    secondaryKeywords: [
      'anomaly scan',
      'target scan',
      'targeted anomaly scan',
      'level 2 scan',
      'tiffa scan',
      '20 week scan',
    ],
    metaTitle: 'Anomaly Scan, Target (TIFFA) & Level 2 Scan (₹2,800) | Henotic',
    metaDescription:
      'Detailed 18–22w Anomaly & Level 2 Scan (Target / TIFFA) from ₹2,800. 25+ ISUOG organ planes covering brain, spine, heart outflows, kidneys & limbs. MD reports in 30–45 min.',
    h1: 'Anomaly & Level 2 Scan (Target / TIFFA, 18–22 Weeks)',
    heroSubtitle:
      'Comprehensive head-to-toe mid-trimester fetal morphology survey inspecting 25+ ISUOG/AIUM organ planes, cardiac outflow tracts, soft markers, and uterine Doppler.',
    eyebrow: 'ISUOG / AIUM Level 2 · 4 Consolidated Terms',
    intro:
      'In India, Anomaly Scan, Target Scan (TIFFA), Targeted Anomaly Scan, and Level 2 Scan all describe the crucial 18–22 week structural morphology audit. Performed unhurriedly over 30–45 minutes by senior MD Radiologists, this exam surveys the fetal brain, face, spine, heart, diaphragm, kidneys, bladder, limbs, cord, and placenta.',
    quickAnswer:
      'An Anomaly & Level 2 Scan (Target / TIFFA Scan) at Henotic Diagnostics costs ₹2,800–₹4,200 (package tariff ₹2,800) and is ideally performed between 18 and 22 weeks (sweet spot 19–21w). Following ISUOG/AIUM Level 2 checklists, it audits 25+ organ and cardiac Color Doppler planes with zero radiation, zero fasting, and PCPNDT-compliant MD reports in 30–45 minutes.',
    primaryImage: {
      url: PREGNANCY_IMAGES.anomalyConsult,
      alt: 'Fetal medicine specialist reviewing Level 2 Anomaly and Target Scan findings with expectant couple',
      caption: 'ISUOG/AIUM Level 2 Targeted Anomaly Scan (18–22w) with Color Doppler.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,800',
    defaultCategoryId: 'anomaly-level2',
    featuredPackageCodes: ['PREG-PKG-L2', 'PREG-PKG-NT', 'PREG-PKG-ECHO', 'PREG-PKG-GDB'],
    highlightedServiceSlugs: [
      'anomaly-scan',
      'level-2-scan',
      'target-scan',
      'targeted-anomaly-scan',
    ],
    whoShouldBook: [
      'All expectant mothers entering the universal 18–22 week mid-trimester morphology milestone',
      'Patients with borderline NT, Dual Marker, or Quad Marker needing soft-marker correlation',
      'IVF/ICSI, twin, maternal diabetes, thyroid, or chronic medication pregnancies',
      'Second-opinion reviews following an incomplete or uncertain outside anomaly scan',
      'Couples combining Level 2 anatomy with mid-trimester uterine artery PI & cervical length check',
    ],
    sections: [
      {
        heading: '25+ ISUOG/AIUM Structural Planes Audited Head to Toe',
        body: 'Standard views cover the cerebral ventricles, CSP, cerebellum and cisterna magna; facial orbits, profile, nose and intact upper lip; full cervical-to-sacral spine; cardiac situs, four-chamber view, LVOT/RVOT outflow tracts and 3-vessel trachea view; diaphragm, stomach, cord insertion, bilateral kidneys, bladder, and all four limbs.',
      },
      {
        heading: 'Level 1 Routine Scan vs Detailed Level 2 Anomaly Scan',
        body: 'While a basic Level 1 check records viability, growth, fluid, and placental position, a Level 2 Target Scan executes an exhaustive organ-by-organ structural audit alongside genetic soft markers (nuchal fold, echogenic bowel, pyelectasis) correlated with prior screening labs.',
      },
      {
        heading: 'Unhurried Comfort & Complimentary Position Re-Look',
        body: 'Fetal position sometimes hides the cardiac outflow or facial profile momentarily. Rather than rushing, our team offers a short snack/walk break or complimentary same-day re-look window so every critical anatomical plane is documented clearly.',
      },
    ],
    preparation: [
      'No fasting and no full bladder needed — eat a light normal meal beforehand.',
      'Skip abdominal oils, lotions, or stretch-mark creams the morning of your scan.',
      'Wear a comfortable two-piece outfit; request a female radiologist if preferred.',
      'Carry original photo ID, OB/GYN prescription (Form F), NT/dating scan, and Dual/Quad/NIPT reports.',
    ],
    faqs: [
      {
        question: 'Is an Anomaly Scan the same as a Target Scan, TIFFA, or Level 2 Scan?',
        answer:
          'Yes. In clinical practice across India, all four names refer to the comprehensive 18–22 week mid-trimester structural fetal morphology ultrasound.',
      },
      {
        question: 'What is the ideal week to schedule a Level 2 Anomaly Scan?',
        answer:
          'Between 18 and 22 weeks, with 19–21 weeks being the diagnostic sweet spot for crisp cardiac, brain, spinal, and limb visualization.',
      },
      {
        question: 'How long does an Anomaly & Level 2 Scan take?',
        answer:
          'Plan for 30–45 minutes (occasionally slightly longer if baby position prompts a brief walk break). MD-signed reports arrive in 30–45 minutes.',
      },
      {
        question: 'Can a Level 2 Scan detect every congenital condition?',
        answer:
          'High-resolution Level 2 scans detect the vast majority of major structural anomalies, though certain microscopic, functional, or late-developing conditions may not be visible on ultrasound.',
      },
      {
        question: 'Can I add Cervical Length screening during my Anomaly Scan?',
        answer:
          'Yes. Abdominal or gold-standard TVS cervical length screening can be added seamlessly during the same appointment if advised by your OB/GYN.',
      },
      {
        question: 'Does Henotic Diagnostics reveal the gender during the Anomaly Scan?',
        answer:
          'No. Fetal sex determination is strictly prohibited under the PCPNDT Act and is never checked or disclosed.',
      },
    ],
    relatedSlugs: [
      'nt-scan',
      'fetal-echocardiography',
      'cervical-length-scan',
      'fetal-growth-wellbeing-scan',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'fetal-growth-wellbeing-scan',
    keyword: 'Fetal Growth & Wellbeing Scan',
    secondaryKeywords: [
      'growth scan',
      'fetal growth scan',
      'fetal wellbeing scan',
      'fetal weight estimation',
      '32 week scan',
      '36 week scan',
    ],
    metaTitle: 'Fetal Growth, Wellbeing & Weight Estimation Scan | Henotic',
    metaDescription:
      'Third-trimester Fetal Growth & Wellbeing Scan + Hadlock Weight Estimation from ₹1,500. Tracks EFW centiles, AFI fluid, presentation & movements. MD reports in 20–45 min.',
    h1: 'Fetal Growth & Wellbeing Scan (Weight & AFI Check)',
    heroSubtitle:
      'Calibrated Hadlock BPD/HC/AC/FL weight centiles, four-quadrant amniotic fluid index (AFI), presentation check, and rapid reassurance for reduced movements.',
    eyebrow: '3rd Trimester Growth · 4 Consolidated Scans',
    intro:
      'Consolidating Growth Scan, Fetal Growth Scan, Fetal Wellbeing Scan, and Fetal Weight Estimation, this third-trimester pillar verifies steady intrauterine weight velocity, healthy amniotic fluid balance, placental maturation, and head-down vs breech presentation ahead of safe delivery.',
    quickAnswer:
      'A Fetal Growth & Wellbeing Scan at Henotic Diagnostics starts from ₹1,500 (Weight Estimation) and ₹1,800–₹2,800 (full Growth Scan / Wellbeing check). Using validated Hadlock-4 biometry (BPD, HC, AC, FL), it tracks estimated fetal weight (EFW) centiles, AFI fluid volume, placental site, presentation, and active movements — zero fasting needed, with MD reports in 20–45 minutes.',
    primaryImage: {
      url: PREGNANCY_IMAGES.growthWellbeing,
      alt: 'Third-trimester Fetal Growth, Wellbeing, and Weight Estimation ultrasound suite',
      caption: 'Hadlock/Intergrowth-21st Fetal Growth, AFI, and Wellbeing monitoring suite.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,500',
    defaultCategoryId: 'growth-cervical',
    featuredPackageCodes: ['PREG-PKG-GDB', 'PREG-PKG-L2', 'PREG-PKG-ECHO', 'PREG-PKG-NT'],
    highlightedServiceSlugs: [
      'growth-scan',
      'fetal-growth-scan',
      'fetal-wellbeing-scan',
      'fetal-weight-estimation',
    ],
    whoShouldBook: [
      'Routine 28–32 week and 35–37 week third-trimester obstetric growth checkpoints',
      'Gestational diabetes (GDM) patients monitoring macrosomia or accelerated AC growth',
      'Hypertension or suspected small-for-dates (FGR/IUGR) pregnancies tracking interval velocity',
      'Expectant mothers noticing reduced baby kicks needing urgent same-day wellbeing reassurance',
      'Pre-delivery verification of head-down vs breech lie, cord loops, and estimated weight (TOLAC/VBAC)',
    ],
    sections: [
      {
        heading: 'Hadlock-4 Weight Estimation & Serial Velocity Plotting',
        body: 'Comparing BPD, HC, AC, and FL against your locked first-trimester EDD produces an Estimated Fetal Weight (EFW ±10–15%) and centile curve. Archiving every visit in one PACS folder shows true growth velocity rather than relying on an isolated snapshot.',
      },
      {
        heading: 'Amniotic Fluid Index (AFI), Presentation & Placental Clearance',
        body: 'Four-quadrant AFI and single deepest vertical pocket (SDP) detect oligohydramnios or polyhydramnios promptly, while documenting placental maturity, low-lying margin clearance from the internal os, and cephalic vs breech presentation.',
      },
      {
        heading: 'Priority Same-Day Wellbeing Slots for Reduced Movements',
        body: 'If you perceive a drop in fetal movements, call 08879327184 immediately. Our team prioritizes rapid MD-observed heart rate, breathing, movement, fluid, and optional umbilical Doppler checks and shares findings directly with your OB/GYN.',
      },
    ],
    preparation: [
      'No fasting and no full bladder needed — eat a light normal meal 1 hour prior.',
      'Bring your earliest dating scan, Level 2 Anomaly report, and prior growth scans for velocity curves.',
      'Carry original government photo ID and signed OB/GYN prescription (PCPNDT Form F).',
      'For reduced fetal movement, call 08879327184 immediately for urgent priority triage.',
    ],
    faqs: [
      {
        question: 'At what weeks are Growth Scans routinely performed?',
        answer:
          'Most obstetricians schedule Growth Scans around 28–32 weeks and again at 35–37 weeks (every 2–3 weeks if FGR, GDM, hypertension, or twins need closer tracking).',
      },
      {
        question: 'How accurate is ultrasound Fetal Weight Estimation?',
        answer:
          'The internationally validated Hadlock-4 equation estimates birth weight within ±10–15% — ideal for tracking trend velocity and delivery planning.',
      },
      {
        question: 'Why is Abdominal Circumference (AC) closely tracked?',
        answer:
          'AC reflects fetal liver glycogen and subcutaneous fat reserves, making it the most sensitive biometric marker of fetal nutrition and growth.',
      },
      {
        question: 'Can I combine Growth Scan with Fetal Doppler and BPP?',
        answer:
          'Yes — our bundled third-trimester Growth + Fetal Doppler + BPP package (₹3,400, MRP ₹5,000) covers all three in one visit.',
      },
      {
        question: 'Should I eat before a Fetal Growth or Wellbeing Scan?',
        answer:
          'Yes. Eating normally beforehand helps maintain maternal comfort and encourages reassuring active baby movement.',
      },
      {
        question: 'How quickly is my Growth & Wellbeing report delivered?',
        answer:
          'MD Radiologist-signed printed reports and encrypted WhatsApp PDFs are ready within 20–45 minutes.',
      },
    ],
    relatedSlugs: [
      'fetal-doppler-study',
      'biophysical-profile-bpp-scan',
      'anomaly-level-2-scan',
      'pregnancy-sonography',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'cervical-length-scan',
    keyword: 'Cervical Length Scan',
    secondaryKeywords: [
      'tvs cervical length',
      'cervix scan pregnancy',
      'preterm birth screening',
      'internal os funneling scan',
      'cerclage ultrasound',
      'short cervix scan',
    ],
    metaTitle: 'Cervical Length Scan (TVS, Preterm Screening) | Henotic',
    metaDescription:
      'Transvaginal (TVS) Cervical Length Scan from ₹1,500. Accurate closed canal length, funneling check & cerclage follow-up with female radiologist option.',
    h1: 'Cervical Length Scan (TVS Preterm Birth Screening)',
    heroSubtitle:
      'Millimeter-accurate FMF UK / SMFM transvaginal endocervical canal measurement, internal os funneling check, and sterile private suite dignity.',
    eyebrow: 'Preterm Prevention · Gold-Standard TVS Protocol',
    intro:
      'A dedicated transvaginal Cervical Length Scan is the global gold standard for identifying short cervix and early internal os funneling (T, Y, V, or U shapes) — empowering obstetricians to start protective progesterone or cervical cerclage early when needed.',
    quickAnswer:
      'A Cervical Length Scan at Henotic Diagnostics costs ₹1,500–₹2,200 and is typically performed between 16 and 24 weeks using a gentle, sterile-sheathed transvaginal (TVS) probe with a completely empty bladder. It measures closed endocervical length (mm), internal os funneling, and placental edge clearance — private female chaperone suites with 20–30 minute MD reports.',
    primaryImage: {
      url: PREGNANCY_IMAGES.earlyNtConsole,
      alt: 'High-precision transvaginal Cervical Length Scan suite at Henotic Diagnostics',
      caption: 'FMF UK / SMFM empty-bladder TVS Cervical Length measurement suite.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,500',
    defaultCategoryId: 'growth-cervical',
    featuredPackageCodes: ['PREG-PKG-L2', 'PREG-PKG-NT', 'PREG-PKG-GDB', 'PREG-PKG-ECHO'],
    highlightedServiceSlugs: ['cervical-length-scan'],
    whoShouldBook: [
      'Patients with prior preterm delivery, second-trimester pregnancy loss, or incompetent cervix',
      'Twin or multiple pregnancies carrying higher preterm birth risk (16–24w)',
      'Women with prior cervical procedures (LEEP, conization) or uterine anomalies',
      'Mid-trimester Level 2 Anomaly patients whose OB/GYN requested precise TVS cervix length',
      'Follow-up evaluation after progesterone therapy or cervical stitch (cerclage) placement',
    ],
    sections: [
      {
        heading: 'Why Transvaginal (TVS) Beats Abdominal Cervix Measurements',
        body: 'Transabdominal ultrasound frequently overestimates cervical length due to full-bladder compression or obscures the internal os behind the fetal head. Empty-bladder TVS yields sharp, reproducible millimeter measurements recommended by FMF UK and SMFM.',
      },
      {
        heading: 'Documenting Funneling, Dynamic Change & Placental Distance',
        body: 'Every report logs exact closed canal length (mm), internal os shape (T, Y, V, or U), response to gentle straining when indicated, placental edge clearance from the os, and cervical stitch integrity if a cerclage is present.',
      },
      {
        heading: 'Gentle Private Suite Protocol & Sterile Infection Control',
        body: 'All endocavitary probes undergo high-level disinfection and use fresh single-use sterile sheaths and sterile gel packets. A female chaperone is always present, and female MD Radiologists are available upon request at 08879327184.',
      },
    ],
    preparation: [
      'Empty your urinary bladder completely right before entering the suite (mandatory for accuracy).',
      'No fasting is required — eat and drink normally beforehand.',
      'Bring original government photo ID, OB/GYN prescription (PCPNDT Form F), and prior scans.',
      'Request a female radiologist during booking if preferred for complete comfort.',
    ],
    faqs: [
      {
        question: 'What is a normal Cervical Length at 18–24 weeks?',
        answer:
          'A closed cervical length above 25–30 mm is generally reassuring. Measurements below 25 mm prompt closer OB/GYN monitoring or supportive therapy such as progesterone.',
      },
      {
        question: 'Is a transvaginal Cervical Length Scan safe during pregnancy?',
        answer:
          'Yes — it is completely safe, gentle, radiation-free, and does not trigger contractions or harm the cervix or baby.',
      },
      {
        question: 'Should my bladder be full or empty for a Cervical Length Scan?',
        answer:
          'Completely empty. A full bladder artificially stretches the cervix and can mask subtle internal os funneling.',
      },
      {
        question: 'Can Cervical Length Scan be paired with my Level 2 Anomaly Scan?',
        answer:
          'Yes — complete your abdominal Level 2 scan first, then empty your bladder for the quick 5–10 minute TVS cervical check.',
      },
      {
        question: 'How long does the scan take and when is the report ready?',
        answer:
          'The exam takes 10–15 minutes, with your MD Radiologist-signed printed and WhatsApp PDF report ready in 20–30 minutes.',
      },
      {
        question: 'What does a Cervical Length Scan cost?',
        answer:
          'Standalone TVS Cervical Length Scan ranges from ₹1,500 to ₹2,200 at Henotic Diagnostics.',
      },
    ],
    relatedSlugs: [
      'anomaly-level-2-scan',
      'fetal-growth-wellbeing-scan',
      'high-risk-twin-fetal-medicine-scan',
      'pregnancy-sonography',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'fetal-doppler-study',
    keyword: 'Fetal Doppler Study',
    secondaryKeywords: [
      'fetal doppler',
      'color doppler pregnancy',
      'umbilical artery doppler',
      'mca cpr doppler',
      'uterine artery doppler',
      'obstetric doppler cost',
    ],
    metaTitle: 'Fetal Doppler Study (UA, MCA, CPR & UtA PI) | Henotic',
    metaDescription:
      'Fetal Doppler Study from ₹2,200: Umbilical Artery, MCA/PSV, CPR Ratio, Uterine Artery & Ductus Venosus. ALARA-safe MD reports in 25–45 min.',
    h1: 'Fetal Doppler Study (Placental Blood Flow & CPR)',
    heroSubtitle:
      'Multi-vessel Color & Spectral Doppler evaluating Umbilical Artery, MCA, Cerebroplacental Ratio (CPR), Uterine Arteries, and Ductus Venosus under ALARA fetal limits.',
    eyebrow: 'Fetoplacental Hemodynamics · 2 Consolidated Scans',
    intro:
      'While a Growth Scan measures how large the baby is, a Fetal Doppler Study reveals how effectively the placenta delivers oxygen and nutrients. Uniting Fetal Doppler and comprehensive multi-vessel Doppler profiling, this study guides safe high-risk management for FGR, preeclampsia, GDM, Rh-anemia, and twins.',
    quickAnswer:
      'A Fetal Doppler Study at Henotic Diagnostics costs ₹2,200–₹3,800 (Growth + Doppler + BPP bundle ₹3,400). Using ALARA-safe Color and Spectral Doppler, it measures Umbilical Artery PI/RI, Middle Cerebral Artery PI & PSV (for fetal anemia), Cerebroplacental Ratio (CPR), Uterine Artery PI, and Ductus Venosus waveforms — zero fasting needed, with MD reports in 25–45 minutes.',
    primaryImage: {
      url: PREGNANCY_IMAGES.dopplerEcho,
      alt: 'Color and Spectral Fetal Doppler Study console measuring placental blood flow',
      caption: 'ISUOG-aligned UA, MCA, CPR, Uterine Artery & Ductus Venosus Doppler suite.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,200',
    defaultCategoryId: 'doppler-echo-bpp',
    featuredPackageCodes: ['PREG-PKG-GDB', 'PREG-PKG-ECHO', 'PREG-PKG-L2', 'PREG-PKG-NT'],
    highlightedServiceSlugs: ['fetal-doppler', 'fetal-doppler-study'],
    whoShouldBook: [
      'Suspected Fetal Growth Restriction (FGR/IUGR) needing serial placental reserve checks',
      'Maternal hypertension, preeclampsia, chronic kidney disease, or autoimmune (SLE/APS) care',
      'Gestational diabetes (GDM), low amniotic fluid (oligohydramnios), or reduced fetal movements',
      'Rh-isoimmunized pregnancies requiring angle-corrected MCA-PSV fetal anemia monitoring',
      'Monochorionic twins needing selective FGR or twin-to-twin transfusion surveillance',
    ],
    sections: [
      {
        heading: 'Key Vessels Audited: UA, MCA, CPR, Uterine & Ductus Venosus',
        body: 'Reports document Umbilical Artery PI/RI/S/D and end-diastolic flow, Middle Cerebral Artery PI & angle-corrected Peak Systolic Velocity (PSV), Cerebroplacental Ratio (CPR = MCA PI / UA PI), bilateral uterine artery PI/notching, and ductus venosus a-wave whenever indicated.',
      },
      {
        heading: 'Early Detection of Brain-Sparing & Placental Stress',
        body: 'CPR frequently detects subtle placental adaptation earlier than either umbilical or MCA values alone. Serial trend tables stored in our PACS let your OB/GYN judge whether hemodynamics are stable, compensating, or ready for timely delivery planning.',
      },
      {
        heading: 'Strict ALARA Thermal/Mechanical Safety Indices',
        body: 'Pulsed-wave Doppler uses brief focused sampling windows strictly adhering to ISUOG ALARA fetal safety limits — zero ionizing radiation and minimal acoustic energy exposure.',
      },
    ],
    preparation: [
      'No fasting and no full bladder needed — avoid heavy caffeine or nicotine 2 hours prior.',
      'Bring all prior growth and Doppler reports so interval PI/RI trends can be plotted accurately.',
      'Carry original government photo ID and signed OB/GYN prescription (PCPNDT Form F).',
      'Urgent abnormal Doppler alerts are communicated directly to your referring OB/GYN.',
    ],
    faqs: [
      {
        question: 'Is a Fetal Doppler Study safe for my baby?',
        answer:
          'Yes. Our radiologists follow ISUOG ALARA exposure limits strictly, keeping spectral sampling brief and thermal indices within safe obstetric bounds.',
      },
      {
        question: 'What is the Cerebroplacental Ratio (CPR) on a Doppler report?',
        answer:
          'CPR divides MCA PI by Umbilical Artery PI. It flags subtle early placental stress before either individual vessel reading turns markedly abnormal.',
      },
      {
        question: 'Can Fetal Doppler detect fetal anemia in Rh-negative pregnancies?',
        answer:
          'Yes — angle-corrected Middle Cerebral Artery Peak Systolic Velocity (MCA-PSV) is the non-invasive gold standard for monitoring fetal anemia.',
      },
      {
        question: 'When is Ductus Venosus Doppler added?',
        answer:
          'It is added during early or significant FGR monitoring to evaluate fetal cardiac venous compliance and help fine-tune delivery timing.',
      },
      {
        question: 'What is the cost of Fetal Doppler vs Growth + Doppler + BPP?',
        answer:
          'Standalone Fetal Doppler ranges ₹2,200–₹3,800; the combined third-trimester Growth + Fetal Doppler + BPP package is ₹3,400 (MRP ₹5,000).',
      },
      {
        question: 'How fast is the Fetal Doppler Study report ready?',
        answer:
          'Printed waveform dossiers and encrypted WhatsApp PDF reports are delivered within 25–45 minutes.',
      },
    ],
    relatedSlugs: [
      'fetal-growth-wellbeing-scan',
      'biophysical-profile-bpp-scan',
      'fetal-echocardiography',
      'high-risk-twin-fetal-medicine-scan',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'fetal-echocardiography',
    keyword: 'Fetal Echocardiography',
    secondaryKeywords: [
      'fetal echo',
      'fetal heart scan',
      '2d fetal echo',
      'fetal echo cost',
      '24 week heart scan',
      'congenital heart defect scan',
    ],
    metaTitle: 'Fetal Echocardiography (Fetal Echo, 22–28w) | Henotic',
    metaDescription:
      'Dedicated Fetal Echocardiography (Fetal Echo) from ₹3,500 at 22–28w. High-frame-rate 4CH, LVOT/RVOT, 3VV, arches & M-mode rhythm audit for diabetes, IVF & CHD screening.',
    h1: 'Fetal Echocardiography (Fetal Echo Heart Audit)',
    heroSubtitle:
      'Specialized ISUOG/AHA/ASE fetal cardiology ultrasound evaluating four chambers, valves, crossing great arteries, aortic/ductal arches, veins, and heart rhythm.',
    eyebrow: 'Fetal Cardiology · Ideal Window 22–26w (up to 28w)',
    intro:
      'While a Level 2 Anomaly Scan screens basic cardiac views, Fetal Echocardiography (formerly also searched as Fetal Echo) performs a dedicated deep-dive audit of the developing fetal heart chambers, valves, septum, great vessels, arches, and electrical rhythm using high-frame-rate Color, Pulsed-Wave, and M-mode Doppler.',
    quickAnswer:
      'Fetal Echocardiography (Fetal Echo) at Henotic Diagnostics costs ₹3,500–₹5,500 (package tariff ₹3,500) and is ideally performed between 22 and 26 weeks (acceptable up to 28w). Using ISUOG/AHA/ASE Color, PW, and M-mode Doppler, it audits all four chambers, valves, LVOT/RVOT, 3VV, aortic/ductal arches, and heart rhythm — zero fasting, with MD-signed reports in 30–45 minutes.',
    primaryImage: {
      url: PREGNANCY_IMAGES.dopplerEcho,
      alt: 'High-frame-rate Color Doppler Fetal Echocardiography heart audit at Henotic Diagnostics',
      caption: 'ISUOG/AHA/ASE dedicated Fetal Echocardiography (22–28w) console.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹3,500',
    defaultCategoryId: 'doppler-echo-bpp',
    featuredPackageCodes: ['PREG-PKG-ECHO', 'PREG-PKG-L2', 'PREG-PKG-GDB', 'PREG-PKG-NT'],
    highlightedServiceSlugs: ['fetal-echocardiography'],
    whoShouldBook: [
      'Pre-existing Type 1/2 diabetes or early-onset gestational diabetes (GDM)',
      'IVF / ICSI conception or monochorionic (MCDA) twin pregnancies',
      'Family history of congenital heart defects (parents or previous child)',
      'Elevated first-trimester NT (>3.5 mm) or suspected cardiac query on Level 2 Anomaly Scan',
      'Maternal autoimmune antibodies (SSA/SSB), teratogenic medications, or fetal arrhythmia',
    ],
    sections: [
      {
        heading: 'Optimal Timing (22–26 Weeks) for Valve & Arch Precision',
        body: 'Between 22 and 26 weeks (up to 28w), the fetal heart is large enough to resolve millimeter interventricular septa and valve leaflets clearly while overlying rib bone shadowing remains minimal — yielding the highest diagnostic sensitivity.',
      },
      {
        heading: 'Comprehensive Segmental Anatomy + M-Mode Rhythm Audit',
        body: 'Our protocol inspects visceral/cardiac situs and axis, four-chamber symmetry, AV valve inflow, LVOT and RVOT crossover, 3-vessel and 3-vessel-trachea views, sagittal aortic and ductal arches, systemic/pulmonary venous return, and simultaneous atrial/ventricular M-mode rhythm waveforms.',
      },
      {
        heading: 'Calm, Unhurried 30–45 Min Specialist Appointments',
        body: 'Examining a rapidly beating walnut-sized heart requires patience. Our MD Radiologists take full 30–45 minute slots — offering a gentle walk break if baby posture shadows the outflow views — so your family leaves with clear, written cardiac assurance.',
      },
    ],
    preparation: [
      'No fasting needed — have a normal light meal before your appointment.',
      'Carry your Level 2 Anomaly Scan, NT report, and any prior echocardiogram notes.',
      'Bring original government photo ID and signed OB/GYN/pediatric cardiology referral (Form F).',
      'Wear comfortable two-piece clothing and skip abdominal oils or lotions.',
    ],
    faqs: [
      {
        question: 'What is the best week to schedule Fetal Echocardiography?',
        answer:
          '22 to 26 weeks (acceptable up to 28 weeks) offers optimal cardiac chamber size with minimal rib shadowing.',
      },
      {
        question: 'Is Fetal Echo mandatory in every pregnancy?',
        answer:
          'Not universally, but specialists strongly advise it for maternal diabetes, IVF/ICSI, twins, family CHD history, raised NT (>3.5 mm), autoimmune antibodies, or Level 2 cardiac queries.',
      },
      {
        question: 'Can Fetal Echocardiography detect heart rhythm disorders?',
        answer:
          'Yes. M-mode and pulsed-wave Doppler track atrial and ventricular contractions simultaneously to evaluate ectopics, tachyarrhythmias, or heart block.',
      },
      {
        question: 'Is Fetal Echocardiography safe for my baby?',
        answer:
          'Yes — it uses non-ionizing sound waves under strict ALARA fetal cardiac safety limits with zero radiation.',
      },
      {
        question: 'What is the cost of Fetal Echocardiography (Fetal Echo)?',
        answer:
          'Our dedicated Fetal Echo specialist review package starts at ₹3,500 (MRP ₹5,200), with MD-signed reports ready in 30–45 minutes.',
      },
      {
        question: 'What if the scan detects a subtle cardiac variant?',
        answer:
          'Our radiologist coordinates promptly with your OB/GYN and pediatric cardiologist so delivery planning and neonatal care are prepared calmly ahead of birth.',
      },
    ],
    relatedSlugs: [
      'anomaly-level-2-scan',
      'fetal-doppler-study',
      'high-risk-twin-fetal-medicine-scan',
      'pregnancy-sonography',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'biophysical-profile-bpp-scan',
    keyword: 'Biophysical Profile & BPP Scan',
    secondaryKeywords: [
      'biophysical profile',
      'fetal bpp',
      'bpp scan',
      'manning score 8/8',
      'bpp ultrasound pregnancy',
      'non reactive nst bpp',
    ],
    metaTitle: 'Biophysical Profile & BPP Scan (8/8 Score) | Henotic',
    metaDescription:
      'Timed 30-min Biophysical Profile & BPP Scan (Manning 8/8) from ₹1,800. Scores breathing, movement, tone & amniotic fluid SDP with immediate MD reports in 20–30 min.',
    h1: 'Biophysical Profile & BPP Scan (Manning 8/8 Score)',
    heroSubtitle:
      'Objective real-time third-trimester oxygenation check scoring fetal breathing, gross movements, muscular tone, and amniotic fluid pocket (SDP ≥2 cm) out of 8.',
    eyebrow: 'Acute Fetal Wellbeing · 3 Consolidated Scans',
    intro:
      'Acting like an in-utero Apgar assessment, our Biophysical Profile (BPP Scan / Fetal BPP) translates central-nervous-system activity and placental reserve into a clear 0–8 Manning ultrasound score (or 10/10 when paired with your obstetrician’s NST strip).',
    quickAnswer:
      'A Biophysical Profile & BPP Scan (Fetal BPP) at Henotic Diagnostics costs ₹1,800–₹2,800 (Growth + Doppler + BPP bundle ₹3,400) for pregnancies 28–40+ weeks. Over a patient 25–35 minute window, our MD Radiologist scores breathing, body movement, tone, and amniotic fluid SDP ≥2 cm out of 8/8 — eat a light meal beforehand, with immediate reports in 20–30 minutes.',
    primaryImage: {
      url: PREGNANCY_IMAGES.growthWellbeing,
      alt: 'Real-time third-trimester Biophysical Profile and BPP Scan scoring suite',
      caption: 'ACOG / Manning 8/8 Biophysical Profile (BPP) observation suite.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,800',
    defaultCategoryId: 'doppler-echo-bpp',
    featuredPackageCodes: ['PREG-PKG-GDB', 'PREG-PKG-L2', 'PREG-PKG-ECHO', 'PREG-PKG-NT'],
    highlightedServiceSlugs: ['biophysical-profile', 'fetal-bpp', 'bpp-scan'],
    whoShouldBook: [
      'Non-reactive or equivocal NST tracing requiring immediate ultrasound confirmation',
      'Maternal perception of decreased fetal kicks/movements after 28 weeks',
      'Weekly high-risk third-trimester monitoring (GDM, preeclampsia, FGR, low fluid)',
      'Post-due-date (>40 weeks) reassurance ahead of spontaneous labor or induction',
      'Rapid OB/GYN pre-induction wellbeing clearance',
    ],
    sections: [
      {
        heading: 'How the Manning Ultrasound BPP Score (Out of 8) Works',
        body: 'Four live ultrasound behaviors receive 2 points each (normal) or 0 points (absent): fetal diaphragmatic breathing (≥30s continuous), gross trunk/limb movements (≥3 episodes), active flexion-extension tone, and single deepest amniotic fluid pocket (SDP ≥2 cm). A score of 8/8 is reassuring.',
      },
      {
        heading: 'Patient Observation Through Natural Fetal Sleep Cycles',
        body: 'Healthy babies sleep naturally in 20–40 minute cycles. We never rush a BPP — our radiologists observe patiently across a full 25–35 minute window so normal sleep is never confused with distress.',
      },
      {
        heading: 'Immediate Report Handover & OB/GYN Escalation',
        body: 'Late-pregnancy assessments cannot wait. Every BPP report is signed immediately and delivered via printed sheet and WhatsApp PDF in 20–30 minutes — with direct phone notification to your obstetrician for any borderline score (≤6/8).',
      },
    ],
    preparation: [
      'Do NOT fast — eat a regular meal or light snack 1–2 hours prior to avoid a sleepy fetal state.',
      'No full bladder is required; wear loose, comfortable two-piece clothing.',
      'Carry your antenatal card, recent NST strip (if done), original photo ID, and OB/GYN slip (Form F).',
      'Allow 30–40 minutes for quiet, unhurried observation.',
    ],
    faqs: [
      {
        question: 'What is a reassuring Biophysical Profile / BPP score?',
        answer:
          'An ultrasound BPP score of 8/8 (or 8/10–10/10 when paired with a reactive OB/GYN NST strip) indicates reassuring acute fetal oxygenation.',
      },
      {
        question: 'Should I eat before a BPP Scan?',
        answer:
          'Yes! A light normal meal or cool drink 1–2 hours beforehand helps wake the baby during the observation window.',
      },
      {
        question: 'What happens if the BPP score is 6/8?',
        answer:
          'Your radiologist alerts your obstetrician promptly; depending on gestational week and fluid pocket, your OB/GYN may repeat the BPP or add Fetal Doppler/NST.',
      },
      {
        question: 'Is Biophysical Profile safe to repeat every week?',
        answer:
          'Yes — BPP uses zero ionizing radiation and is completely safe for weekly or twice-weekly high-risk monitoring.',
      },
      {
        question: 'Can I combine BPP with a Growth Scan and Fetal Doppler?',
        answer:
          'Yes. Our bundled Growth + Fetal Doppler + BPP package (₹3,400, MRP ₹5,000) performs all three smoothly in one visit.',
      },
      {
        question: 'How quickly will I get my BPP score?',
        answer:
          'Immediately upon scan completion — printed report plus WhatsApp PDF within 20–30 minutes.',
      },
    ],
    relatedSlugs: [
      'fetal-growth-wellbeing-scan',
      'fetal-doppler-study',
      'high-risk-twin-fetal-medicine-scan',
      'pregnancy-sonography',
    ],
    lastReviewed: '2026-12-24',
  },
  {
    slug: 'high-risk-twin-fetal-medicine-scan',
    keyword: 'High-Risk & Twin Pregnancy Scan',
    secondaryKeywords: [
      'high risk pregnancy scan',
      'twin pregnancy scan',
      'multiple pregnancy scan',
      'fetal medicine scan',
      'mcda dcda twin scan',
      'fetal medicine second opinion',
    ],
    metaTitle: 'High-Risk, Twin, Multiple & Fetal Medicine Scan | Henotic',
    metaDescription:
      'Specialist High-Risk & Twin Pregnancy Scan from ₹2,800: DCDA/MCDA chorionicity, TTTS Doppler, weight discordance % & Fetal Medicine second opinions. 40–60 min MD slots.',
    h1: 'High-Risk & Twin Pregnancy Scan (Fetal Medicine)',
    heroSubtitle:
      'Extended consultant-led maternal-fetal surveillance uniting DCDA/MCDA twin labeling, TTTS Doppler, GDM/PIH care, and second-opinion Fetal Medicine reviews.',
    eyebrow: 'Specialist Perinatology · 4 Consolidated Scans',
    intro:
      'Complex and multiple pregnancies demand unhurried expertise. Consolidating High Risk Pregnancy Scan, Twin Pregnancy Scan, Multiple Pregnancy Scan, and Fetal Medicine Scan, our senior MD specialists deliver individualized Twin A/B charting, TTTS screening, extended neuro/cardiac views, and direct OB/GYN & genetics coordination.',
    quickAnswer:
      'A High-Risk & Twin Pregnancy Scan (including Multiple Pregnancy & Fetal Medicine second opinions) at Henotic Diagnostics costs ₹2,800–₹6,500 across extended 35–60 minute MD-led slots. It covers DCDA/MCDA chorionicity, Twin A/B growth discordance %, TTTS Doppler, GDM/hypertension surveillance, and second-opinion reviews — zero fasting, PCPNDT compliant, with detailed reports in 35–60 minutes.',
    primaryImage: {
      url: PREGNANCY_IMAGES.highRiskTwins,
      alt: 'Two senior fetal medicine specialists reviewing High-Risk and Twin Pregnancy scans',
      caption: 'Extended specialist suite for High-Risk, Twin/Multiple & Fetal Medicine reviews.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,800',
    defaultCategoryId: 'high-risk-twins',
    featuredPackageCodes: ['PREG-PKG-ECHO', 'PREG-PKG-GDB', 'PREG-PKG-L2', 'PREG-PKG-NT'],
    highlightedServiceSlugs: [
      'high-risk-pregnancy-scan',
      'twin-pregnancy-scan',
      'multiple-pregnancy-scan',
      'fetal-medicine-scan',
    ],
    whoShouldBook: [
      'Twin, triplet, or higher-order pregnancies needing chorionicity (<14w) & TTTS Doppler checks',
      'Maternal diabetes (GDM/Type 1/2), hypertension/preeclampsia, thyroid, or autoimmune (SLE/APS) care',
      'IVF/ICSI conceptions, advanced maternal age (≥35), Rh-negative, or prior preterm/FGR loss',
      'Second-opinion Fetal Medicine review after an abnormal Dual/Quad Marker, NIPT, or outside scan',
      'Suspected placental previa/accreta or structural/cardiac variants needing OB/genetics coordination',
    ],
    sections: [
      {
        heading: 'Meticulous Twin A / Twin B Labeling & TTTS Surveillance',
        body: 'Early confirmation of dichorionic (DCDA — lambda sign) vs monochorionic (MCDA/MCMA — T-sign) sets the entire care schedule. Side-by-side reports track each baby’s individual biometry, weight discordance %, deepest fluid pocket (MVP), bladder filling, and dual umbilical/MCA Doppler.',
      },
      {
        heading: 'Extended Second-Opinion Fetal Medicine & Genetics Liaison',
        body: 'When outside scans or NIPT/Dual Marker screens raise subtle questions, our senior specialists perform focused extended neurosonography, cardiac outflow, and soft-marker review — coordinating smoothly with our Prenatal Testing (NIPT) and Whole Exome Sequencing teams whenever indicated.',
      },
      {
        heading: 'Direct OB/GYN Communication & PACS Trend Continuity',
        body: 'Every high-risk visit builds on archived baseline measurements inside one PACS record. Urgent shifts in cervical length, Doppler ratios, fluid imbalance, or twin discordance are communicated directly to your referring obstetrician.',
      },
    ],
    preparation: [
      'No fasting needed — have a light normal meal and allow 40–60 min unhurried appointment time.',
      'Bring your entire pregnancy folder: prior scans, Dual/Quad/NIPT labs, BP/sugar logs, and meds list.',
      'Carry original government photo ID and signed OB/GYN or perinatologist referral (Form F).',
      'For monochorionic twins, confirm prior Twin A / Twin B labeling sheets for trend continuity.',
    ],
    faqs: [
      {
        question: 'When should chorionicity be confirmed in a Twin Pregnancy Scan?',
        answer:
          'Before 14 weeks (ideally during the 11–13+6w NT Scan), when the lambda sign (DCDA) vs T-sign (MCDA) membrane landmark is clearest.',
      },
      {
        question: 'How often do DCDA vs MCDA twins need ultrasound monitoring?',
        answer:
          'DCDA twins typically scan every 4 weeks after 24 weeks; MCDA twins require closer every-2-week checks from 16 weeks onward to detect TTTS early.',
      },
      {
        question: 'Do I get separate measurements for both babies?',
        answer:
          'Yes — every Twin and Multiple Pregnancy report tabulates individual biometry, presentation, deepest fluid pocket, Doppler, and weight discordance %.',
      },
      {
        question: 'Can I bring outside scan reports for a Fetal Medicine second opinion?',
        answer:
          'Yes — bring all printed plates, digital images, and blood screening labs so our senior specialist can perform direct side-by-side correlation.',
      },
      {
        question: 'Is genetic counselling coordination available after a high-risk scan?',
        answer:
          'Yes — our diagnostic network coordinates directly with your OB/GYN, NIPT cfDNA lab, and clinical genetics team whenever follow-up testing is warranted.',
      },
      {
        question: 'What is the cost range for High-Risk, Twin & Fetal Medicine Scans?',
        answer:
          'High-Risk Pregnancy Scans range ₹2,800–₹5,500, Twin/Multiple Scans ₹3,000–₹6,000, and specialist Fetal Medicine Scans ₹3,500–₹6,500.',
      },
    ],
    relatedSlugs: [
      'pregnancy-sonography',
      'nt-scan',
      'fetal-echocardiography',
      'fetal-doppler-study',
    ],
    lastReviewed: '2026-12-24',
  },
];
