import type {
  FetalReportingStandard,
  MaternalScenarioItem,
  MaternalSuiteStage,
  MaternalWorkflowStep,
  ObstetricPrepProtocol,
  PregnancyCategory,
  PregnancyFaqItem,
  PregnancyFeaturedPackage,
  PregnancyReference,
  PregnancyServiceItem,
  PregnancyTimelineMilestone,
  PreScanPcpndtChecklistItem,
  SampleObstetricReport,
  TrimesterComparisonRow,
} from './types';

export const PREGNANCY_PHONE_DISPLAY = '08879327184';
export const PREGNANCY_PHONE_HREF = 'tel:08879327184';
export const PREGNANCY_WHATSAPP_NUMBER = '918879327184';
export const PREGNANCY_LIVE_SITE_ORIGIN = 'https://www.henoticdiagnostics.com';
export const PREGNANCY_GOOGLE_MAPS_URL = 'https://maps.google.com/?cid=11779150789147957572';
export const PREGNANCY_GBP_PROFILE_URL = 'https://share.google/cfhShzzofe7LmgiPN';

/**
 * 6 bespoke obstetric & fetal medicine images stored locally under /public/images/pregnancy/
 * plus 2 verified first-party Henotic CDN images (strictly zero legacy GCS bucket URLs).
 */
export const PREGNANCY_IMAGES = {
  heroSuite: '/images/pregnancy/hero-pregnancy-sonography.jpg',
  earlyNtConsole: '/images/pregnancy/early-nt-trimester.jpg',
  anomalyConsult: '/images/pregnancy/anomaly-level2-scan.jpg',
  growthWellbeing: '/images/pregnancy/growth-wellbeing-cervical.jpg',
  dopplerEcho: '/images/pregnancy/doppler-fetal-echo.jpg',
  highRiskTwins: '/images/pregnancy/high-risk-twin-fetal-medicine.jpg',
  flagshipBuilding:
    'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-oncology-molecular-hub-main-building-mobile-with-bg.webp',
  requisitionDesk:
    'https://cdn.henoticdiagnostics.com/Liquid%20Bipsy%20Ngs/henotic-diagnostics-digital-requisition-consent-desk-mobile-with-bg.webp',
} as const;

/**
 * Ensures OG metadata, Twitter cards, Schema.org ImageObject, and XML image sitemaps
 * always emit absolute HTTPS URLs.
 */
export function toAbsolutePregnancyImageUrl(url: string): string {
  if (!url) return `${PREGNANCY_LIVE_SITE_ORIGIN}${PREGNANCY_IMAGES.heroSuite}`;
  if (/^https?:\/\//i.test(url)) return url;
  return `${PREGNANCY_LIVE_SITE_ORIGIN}${url.startsWith('/') ? url : `/${url}`}`;
}

export const PREGNANCY_BOOKING_TIME_SLOT_GROUPS = [
  {
    label: 'Morning (07:30 AM – 12:00 PM)',
    slots: ['07:30 AM', '08:30 AM', '09:30 AM', '10:30 AM', '11:30 AM'],
  },
  {
    label: 'Afternoon (12:00 PM – 04:30 PM)',
    slots: ['12:30 PM', '01:30 PM', '02:30 PM', '03:30 PM', '04:15 PM'],
  },
  {
    label: 'Evening (04:30 PM – 09:00 PM)',
    slots: ['05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM', '08:45 PM'],
  },
];

export const PREGNANCY_CATEGORIES: PregnancyCategory[] = [
  {
    id: "core-antenatal",
    code: "CAT 01",
    shortLabel: "Core & Trimesters (6)",
    title: "Core Antenatal, Obstetric & Trimester Scans",
    tagline: "Complete trimester-by-trimester radiation-free pregnancy imaging",
    overview:
      "ISUOG-aligned obstetric ultrasound monitoring from early confirmation through late third trimester—tracking fetal vitality, placental location, amniotic fluid index (AFI), presentation, and maternal pelvic integrity under strict PCPNDT compliance.",
    guidelineBadge: "ISUOG & PCPNDT Compliant",
    clinicalScope: [
      "Zero ionizing radiation — safe throughout all three trimesters",
      "Female radiologist & private chaperone available on request",
      "MD-verified print + digital WhatsApp PDF report in 20–45 min",
    ],
    bannerImage: PREGNANCY_IMAGES.heroSuite,
    bannerAlt: "Compassionate MD radiologist performing obstetric pregnancy sonography",
    accentBadge: "bg-rose-500/20 text-rose-200 border-rose-400/35",
  },
  {
    id: "early-dating-nt",
    code: "CAT 02",
    shortLabel: "Early, Dating & NT (5)",
    title: "Early Pregnancy, Dating, Viability & NT Screening",
    tagline: "First-trimester confirmation, accurate EDD & chromosomal screening",
    overview:
      "Precision early obstetric and first-trimester imaging confirming intrauterine gestation, cardiac pulsation, crown-rump length (CRL) due-date accuracy, chorionicity, and FMF UK-standardized Nuchal Translucency (NT) and nasal bone screening.",
    guidelineBadge: "FMF UK 11–13+6w Protocol",
    clinicalScope: [
      "Exact CRL dating (±3–5 days) & ectopic pregnancy exclusion",
      "Fetal heart rate (FHR), yolk sac & gestational sac symmetry",
      "FMF-aligned NT, nasal bone, ductus venosus & uterine PI",
    ],
    bannerImage: PREGNANCY_IMAGES.earlyNtConsole,
    bannerAlt: "High-resolution digital obstetric ultrasound console for early and NT scans",
    accentBadge: "bg-pink-500/20 text-pink-200 border-pink-400/35",
  },
  {
    id: "anomaly-level2",
    code: "CAT 03",
    shortLabel: "Anomaly & Level 2 (4)",
    title: "Anomaly, Target & Level 2 Structural Scans",
    tagline: "Detailed head-to-toe mid-trimester fetal organ mapping (18–22w)",
    overview:
      "Comprehensive mid-trimester targeted morphology assessment following ISUOG and AIUM Level 2 checklists—evaluating the fetal brain, spine, face, four-chamber heart, diaphragm, stomach, kidneys, bladder, limbs, umbilical cord, and placenta.",
    guidelineBadge: "ISUOG / AIUM Level 2 Checklist",
    clinicalScope: [
      "Systematic cranial, spinal, facial & cardiac outflow screening",
      "Abdominal wall, GI, renal, bladder & skeletal evaluation",
      "Uterine artery Doppler & mid-trimester cervical check option",
    ],
    bannerImage: PREGNANCY_IMAGES.anomalyConsult,
    bannerAlt: "Fetal medicine specialist explaining Level 2 anomaly scan findings to expectant couple",
    accentBadge: "bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/35",
  },
  {
    id: "growth-cervical",
    code: "CAT 04",
    shortLabel: "Growth & Cervical (5)",
    title: "Fetal Growth, Wellbeing, Weight & Cervical Length",
    tagline: "Interval biometry, Hadlock EFW percentiles & preterm-birth checks",
    overview:
      "Serial biometric surveillance tracking biparietal diameter (BPD), head circumference (HC), abdominal circumference (AC), and femur length (FL) to verify healthy weight velocity, amniotic fluid volume, fetal lie, and cervical competency.",
    guidelineBadge: "Hadlock / Intergrowth-21st Curves",
    clinicalScope: [
      "Accurate estimated fetal weight (EFW) & growth centile plotting",
      "Early detection of FGR/IUGR, LGA, oligohydramnios & polyhydramnios",
      "High-resolution TVS cervical length screening for preterm risk",
    ],
    bannerImage: PREGNANCY_IMAGES.growthWellbeing,
    bannerAlt: "Serene third-trimester fetal growth and wellbeing ultrasound examination",
    accentBadge: "bg-amber-500/20 text-amber-200 border-amber-400/35",
  },
  {
    id: "doppler-echo-bpp",
    code: "CAT 05",
    shortLabel: "Doppler, Echo & BPP (6)",
    title: "Fetal Doppler, Echocardiography & BPP Scans",
    tagline: "Placental perfusion, cardiac chamber anatomy & Manning scoring",
    overview:
      "Advanced functional fetal assessment uniting Color/Spectral Doppler (umbilical, MCA, ductus venosus, uterine arteries), dedicated fetal echocardiography (22–28w), and Manning Biophysical Profile (BPP) scoring for delivery-timing confidence.",
    guidelineBadge: "ISUOG Doppler & Cardiac Protocol",
    clinicalScope: [
      "Umbilical, MCA, CPR ratio & ductus venosus waveform metrics",
      "Dedicated 4-chamber, outflow, 3VV & rhythm fetal cardiology",
      "Structured 8/8 Biophysical Profile (breathing, tone, movement, AFI)",
    ],
    bannerImage: PREGNANCY_IMAGES.dopplerEcho,
    bannerAlt: "Color Doppler fetal blood flow and spectral echocardiography console display",
    accentBadge: "bg-rose-400/20 text-rose-100 border-rose-300/35",
  },
  {
    id: "high-risk-twins",
    code: "CAT 06",
    shortLabel: "High-Risk & Twins (4)",
    title: "High-Risk, Twin / Multiple & Fetal Medicine Scans",
    tagline: "Specialist maternal-fetal surveillance for complex pregnancies",
    overview:
      "Consultant-led imaging pathways designed for twin/multiple gestations, IVF pregnancies, gestational diabetes, preeclampsia, Rh-negative status, prior pregnancy loss, or suspected fetal structural variants needing tailored surveillance.",
    guidelineBadge: "Consultant Fetal Medicine Protocol",
    clinicalScope: [
      "Twin chorionicity (DCDA / MCDA / MCMA) & TTTS Doppler checks",
      "Dedicated serial scans for GDM, hypertension & thyroid disorders",
      "Direct OB/GYN & perinatologist clinical report coordination",
    ],
    bannerImage: PREGNANCY_IMAGES.highRiskTwins,
    bannerAlt: "Two senior fetal medicine specialists collaborating over high-risk antenatal scans",
    accentBadge: "bg-purple-500/20 text-purple-200 border-purple-400/35",
  },
];


const PILLAR_MAP: Record<string, string> = {
  "pregnancy-sonography": "pregnancy-sonography",
  "obstetric-ultrasound": "pregnancy-sonography",
  "antenatal-scan": "pregnancy-sonography",
  "first-trimester-scan": "pregnancy-sonography",
  "second-trimester-scan": "pregnancy-sonography",
  "third-trimester-scan": "pregnancy-sonography",
  "early-pregnancy-scan": "early-pregnancy-dating-viability-scan",
  "pregnancy-dating-scan": "early-pregnancy-dating-viability-scan",
  "dating-scan": "early-pregnancy-dating-viability-scan",
  "viability-scan": "early-pregnancy-dating-viability-scan",
  "nt-scan": "nt-scan",
  "anomaly-scan": "anomaly-level-2-scan",
  "target-scan": "anomaly-level-2-scan",
  "targeted-anomaly-scan": "anomaly-level-2-scan",
  "level-2-scan": "anomaly-level-2-scan",
  "growth-scan": "fetal-growth-wellbeing-scan",
  "fetal-growth-scan": "fetal-growth-wellbeing-scan",
  "fetal-wellbeing-scan": "fetal-growth-wellbeing-scan",
  "fetal-weight-estimation": "fetal-growth-wellbeing-scan",
  "cervical-length-scan": "cervical-length-scan",
  "fetal-doppler": "fetal-doppler-study",
  "fetal-doppler-study": "fetal-doppler-study",
  "fetal-echocardiography": "fetal-echocardiography",
  "fetal-echo": "fetal-echocardiography",
  "biophysical-profile": "biophysical-profile-bpp-scan",
  "fetal-bpp": "biophysical-profile-bpp-scan",
  "bpp-scan": "biophysical-profile-bpp-scan",
  "high-risk-pregnancy-scan": "high-risk-twin-fetal-medicine-scan",
  "multiple-pregnancy-scan": "high-risk-twin-fetal-medicine-scan",
  "twin-pregnancy-scan": "high-risk-twin-fetal-medicine-scan",
  "fetal-medicine-scan": "high-risk-twin-fetal-medicine-scan"
};

const makeSvc = (
  item: Omit<PregnancyServiceItem, 'id' | 'href' | 'pillarSlug' | 'canonicalUrl'>
): PregnancyServiceItem => {
  const pillarSlug = PILLAR_MAP[item.slug] || 'pregnancy-sonography';
  const href = `/services/pregnancy-fetal-medicine/${pillarSlug}`;
  return {
    ...item,
    id: item.slug,
    pillarSlug,
    href,
    canonicalUrl: `${PREGNANCY_LIVE_SITE_ORIGIN}${href}`,
  };
};

// ALL 30 EXACT PREGNANCY & FETAL MEDICINE SERVICES
export const ALL_PREGNANCY_SERVICES: PregnancyServiceItem[] = [
  // ── CAT 01: CORE ANTENATAL, OBSTETRIC & TRIMESTER SCANS (6) ──────────────
  makeSvc({
    slug: "pregnancy-sonography",
    code: "OBS-01",
    name: "Pregnancy Sonography",
    categoryId: "core-antenatal",
    gestationalWindow: "5–40 Weeks",
    trimesterTag: "All Trimesters",
    tagline: "Safe, radiation-free prenatal imaging at every milestone",
    summary:
      "Complete PCPNDT-compliant pregnancy sonography spanning early viability, NT screening, Level 2 anomaly mapping, serial growth checks, amniotic fluid indexing, and Color Doppler fetal surveillance.",
    clinicalDetail:
      "At Henotic Diagnostics, Pregnancy Sonography is performed by experienced MD Radiologists using calibrated high-definition obstetric consoles with warmed hypoallergenic gel and gentle acoustic energy (ALARA principle). Every examination tracks fetal wellbeing, placental health, and maternal comfort while strictly complying with statutory PCPNDT Form F documentation.",
    whyTimingMatters:
      "Different anatomical landmarks and growth velocity checkpoints become optimally visible at specific gestational windows—early dating before 12 weeks, NT at 11–13+6 weeks, anomaly at 18–22 weeks, and growth/Doppler from 28 weeks onward.",
    parametersEvaluated: [
      "Fetal cardiac activity & heart rate (FHR)",
      "Crown-rump length (CRL) or fetal biometry",
      "Placental location, grade & umbilical cord",
      "Amniotic fluid volume (SDP / AFI)",
      "Cervical canal & maternal pelvic adnexa",
    ],
    keyIndications: [
      "Routine antenatal care across trimesters",
      "Confirming pregnancy & expected due date",
      "Tracking fetal growth, weight & presentation",
      "Evaluating spotting, pain, or reduced movements",
    ],
    transducer: "GE Voluson / Philips EPIQ Class 2–5 MHz + 5–9 MHz TVS",
    guidelineStandard: "ISUOG / PCPNDT Compliant",
    prepTag: "Comfortably Full / None",
    prepInstructions:
      "Before 12 weeks drink 2–3 glasses of water 45 min prior (unless TVS is requested). After 16 weeks no fasting or full bladder is needed. Carry original valid photo ID, OB/GYN prescription, and prior scan reports.",
    duration: "15–30 min",
    tat: "20–45 min",
    priceRange: "₹1,500 – ₹4,500",
    popular: true,
    imageUrl: PREGNANCY_IMAGES.heroSuite,
    serviceFaqs: [
      {
        q: "Is Pregnancy Sonography safe for the baby?",
        a: "Yes. Diagnostic ultrasound uses gentle sound waves with zero ionizing radiation and strictly follows ALARA thermal/mechanical safety indices recommended by ISUOG and AIUM.",
      },
      {
        q: "What documents are mandatory for Pregnancy Sonography in India?",
        a: "Under the PCPNDT Act, bring an original valid government photo ID (Aadhaar/Passport/PAN/Voter ID) and your obstetrician's signed prescription with registration number for Form F completion.",
      },
      {
        q: "Does Henotic Diagnostics perform fetal sex determination?",
        a: "No. Sex determination is strictly prohibited under the PCPNDT Act and is never performed or disclosed at Henotic Diagnostics.",
      },
    ],
  }),
  makeSvc({
    slug: "obstetric-ultrasound",
    code: "OBS-02",
    name: "Obstetric Ultrasound",
    categoryId: "core-antenatal",
    gestationalWindow: "5–40 Weeks",
    trimesterTag: "All Trimesters",
    tagline: "Quantitative maternal-fetal ultrasound aligned with OB/GYN care",
    summary:
      "Structured medical obstetric ultrasound delivering standardized biometry centiles, placental grading, Doppler hemodynamics, and fetal presentation records to guide safe antenatal management and delivery planning.",
    clinicalDetail:
      "Obstetric Ultrasound goes beyond basic visual confirmation to generate reproducible clinical metrics—gestational age estimation, expected delivery date (EDD), amniotic fluid index (AFI), placental margin distance from the internal os, and presentation (cephalic, breech, or transverse).",
    whyTimingMatters:
      "Scheduling obstetric ultrasounds at guideline-defined milestones ensures accurate dating, timely chromosomal/structural screening, and proactive detection of placental insufficiency or growth restriction before term.",
    parametersEvaluated: [
      "Fetal number, viability & heart rate",
      "Standardized BPD, HC, AC & FL biometry",
      "Placental site & internal os distance",
      "Amniotic fluid pockets (AFI / SDP)",
      "Fetal lie, presentation & cord loops",
    ],
    keyIndications: [
      "Routine obstetric physician referral",
      "Monitoring blood pressure or sugar in pregnancy",
      "Evaluating placental previa or low-lying margin",
      "Pre-delivery fetal weight & lie verification",
    ],
    transducer: "Curvilinear 2–5 MHz Harmonic Obstetric Probe + Doppler",
    guidelineStandard: "AIUM / ISUOG Obstetric Standards",
    prepTag: "Comfortably Full / None",
    prepInstructions:
      "No fasting required. Light hydration is ideal in early pregnancy; after 16 weeks eat normally and wear a comfortable two-piece outfit.",
    duration: "15–25 min",
    tat: "20–45 min",
    priceRange: "₹1,500 – ₹3,800",
    imageUrl: PREGNANCY_IMAGES.heroSuite,
    serviceFaqs: [
      {
        q: "How is Obstetric Ultrasound different from a regular pelvic scan?",
        a: "Obstetric ultrasound specifically focuses on the developing fetus, placenta, umbilical cord, and amniotic fluid using specialized obstetric biometric presets and ALARA fetal power limits.",
      },
      {
        q: "Can my partner accompany me inside the scan room?",
        a: "In accordance with suite comfort and clinical workflow, our team welcomes supportive presence during consultation and reporting while ensuring focused scan accuracy.",
      },
      {
        q: "How quickly is the Obstetric Ultrasound report delivered?",
        a: "Your MD Radiologist signs and releases the printed dossier and encrypted WhatsApp PDF report typically within 20–45 minutes.",
      },
    ],
  }),
  makeSvc({
    slug: "first-trimester-scan",
    code: "OBS-03",
    name: "First Trimester Scan",
    categoryId: "core-antenatal",
    gestationalWindow: "6–13+6 Weeks",
    trimesterTag: "1st Trimester",
    tagline: "Foundational early pregnancy confirmation & risk screening",
    summary:
      "Comprehensive first-trimester assessment covering intrauterine location, viability, CRL dating, multiple-gestation chorionicity, early anatomy check, and NT/chromosomal screening between 11–13+6 weeks.",
    clinicalDetail:
      "The first trimester establishes the blueprint for safe antenatal care. From confirming cardiac activity at 6–8 weeks to measuring nuchal translucency, nasal bone, and uterine artery resistance at 11–13+6 weeks, accurate early imaging prevents unnecessary due-date confusion later in pregnancy.",
    whyTimingMatters:
      "Crown-rump length (CRL) in the first trimester is the single most accurate method in obstetrics to assign your Expected Date of Delivery (EDD), and chorionicity in twins is best determined before 14 weeks.",
    parametersEvaluated: [
      "Intrauterine gestational sac & yolk sac",
      "Fetal pole CRL & cardiac pulsation",
      "Chorionicity & amnionicity (if twins)",
      "Early brain, stomach, bladder & limbs (11–13+6w)",
      "Uterus, fibroids & bilateral ovarian check",
    ],
    keyIndications: [
      "First antenatal visit after positive urine/beta-hCG",
      "Uncertain last menstrual period (LMP) dating",
      "First-trimester screening with dual marker labs",
      "Early pelvic pain or mild vaginal spotting",
    ],
    transducer: "Curvilinear 2–5 MHz + High-Res 5–9 MHz TVS (if early)",
    guidelineStandard: "FMF UK / ISUOG First Trimester",
    prepTag: "Comfortably Full / None",
    prepInstructions:
      "Drink 2–3 glasses of water 45 minutes prior for abdominal scans; if TVS is needed for early clarity (<8 weeks), you will empty your bladder right before scanning. Carry valid photo ID & OB/GYN prescription.",
    duration: "15–25 min",
    tat: "20–45 min",
    priceRange: "₹1,500 – ₹3,000",
    imageUrl: PREGNANCY_IMAGES.earlyNtConsole,
    serviceFaqs: [
      {
        q: "When is the best week for a First Trimester Scan?",
        a: "Doctors typically schedule an early viability/dating scan at 6–8 weeks and a detailed NT screening scan at 11 weeks 0 days to 13 weeks 6 days.",
      },
      {
        q: "Do I need to fast for a First Trimester Scan?",
        a: "No fasting is required. Eat a normal light meal and stay comfortably hydrated.",
      },
      {
        q: "What if I have mild spotting in the first trimester?",
        a: "Call 08879327184 immediately for a priority same-day slot to confirm intrauterine viability and check for any subchorionic hematoma.",
      },
    ],
  }),
  makeSvc({
    slug: "second-trimester-scan",
    code: "OBS-04",
    name: "Second Trimester Scan",
    categoryId: "core-antenatal",
    gestationalWindow: "14–27 Weeks",
    trimesterTag: "2nd Trimester",
    tagline: "Mid-pregnancy fetal morphology, growth & cervical check",
    summary:
      "Detailed mid-trimester ultrasound evaluating developing organ systems (ideal anomaly window 18–22 weeks), placental position relative to the cervix, amniotic fluid balance, and early fetal growth trajectory.",
    clinicalDetail:
      "During the second trimester, fetal structures expand dramatically while amniotic fluid provides an ideal acoustic window. This allows MD Radiologists to verify cranial anatomy, cardiac chambers, kidneys, spine alignment, limb symmetry, and placental cord insertion with crisp clarity.",
    whyTimingMatters:
      "18–22 weeks is the optimal window for structural screening because fetal organs are well-formed and not yet shadowed by late-pregnancy bone calcification or low fetal position.",
    parametersEvaluated: [
      "Complete structural anatomy (if 18–22w)",
      "Placental location & cord insertion site",
      "Amniotic fluid volume & fetal movements",
      "Cervical length & internal os status",
      "BPD, HC, AC, FL growth metrics",
    ],
    keyIndications: [
      "Routine mid-pregnancy antenatal checkup",
      "Follow-up of borderline NT or dual marker",
      "Monitoring low-lying placenta or short cervix",
      "Screening for early fetal growth lag",
    ],
    transducer: "High-Definition Curvilinear 2–6 MHz + Color Doppler",
    guidelineStandard: "ISUOG Mid-Trimester Standard",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting or full bladder needed after 16 weeks. Bring your first-trimester NT/dating report and valid government photo ID.",
    duration: "25–40 min",
    tat: "30–45 min",
    priceRange: "₹2,200 – ₹3,600",
    imageUrl: PREGNANCY_IMAGES.anomalyConsult,
    serviceFaqs: [
      {
        q: "Is the Second Trimester Scan the same as the Anomaly Scan?",
        a: "Yes — the centerpiece second-trimester scan at 18–22 weeks is the Level 2 Targeted Anomaly Scan evaluating fetal organ anatomy head to toe.",
      },
      {
        q: "Do I need a full bladder for a Second Trimester Scan?",
        a: "No. By the second trimester the amniotic fluid provides a natural acoustic window, so normal comfort is ideal.",
      },
      {
        q: "Can cervical length be checked during this visit?",
        a: "Yes, an abdominal or optional TVS cervical length check can be combined at your obstetrician's request.",
      },
    ],
  }),
  makeSvc({
    slug: "third-trimester-scan",
    code: "OBS-05",
    name: "Third Trimester Scan",
    categoryId: "core-antenatal",
    gestationalWindow: "28–40 Weeks",
    trimesterTag: "3rd Trimester",
    tagline: "Late-pregnancy growth, weight, fluid, lie & delivery readiness",
    summary:
      "Essential late-trimester obstetric scan confirming estimated fetal weight (EFW), head-down vs breech presentation, placental maturation, amniotic fluid index (AFI), cord loops, and Doppler wellbeing ahead of delivery.",
    clinicalDetail:
      "As pregnancy approaches full term, Third Trimester Scans empower obstetricians to plan safe vaginal or cesarean delivery timing. Biometric centiles identify both small-for-gestational-age (SGA/FGR) and macrosomic (large) babies, while Color Doppler and BPP verify placental oxygen reserve.",
    whyTimingMatters:
      "Typically performed around 28–32 weeks and again at 35–37 weeks, these checks catch late-onset placental insufficiency, changing fluid levels, or persistent breech presentation when intervention options remain flexible.",
    parametersEvaluated: [
      "Estimated fetal weight (Hadlock EFW & centile)",
      "Fetal lie & presentation (cephalic/breech)",
      "Amniotic fluid index (AFI) — 4 quadrants",
      "Placental maturity & previa clearance",
      "Optional umbilical/MCA Doppler & BPP",
    ],
    keyIndications: [
      "Routine 32-week & 36-week delivery planning",
      "Gestational diabetes or pregnancy hypertension",
      "Reduced fetal movement reassurance",
      "Suspected large or small baby on palpation",
    ],
    transducer: "Curvilinear 2–5 MHz + Spectral Color Doppler",
    guidelineStandard: "ISUOG / Hadlock Late Trimester",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting or full bladder needed. Eat normally beforehand (a light snack can even encourage helpful fetal movement during BPP checks). Carry prior scan reports and photo ID.",
    duration: "20–30 min",
    tat: "20–45 min",
    priceRange: "₹2,000 – ₹3,500",
    imageUrl: PREGNANCY_IMAGES.growthWellbeing,
    serviceFaqs: [
      {
        q: "How accurate is fetal weight estimation in the third trimester?",
        a: "Standard Hadlock ultrasound biometry estimates fetal weight within approximately ±10–15% of birth weight, providing reliable trend tracking across serial visits.",
      },
      {
        q: "Can a Third Trimester Scan show a nuchal cord loop?",
        a: "Yes, Color Doppler evaluates umbilical cord loops around the neck region as part of routine third-trimester reporting when visible.",
      },
      {
        q: "How many scans are usually done in the third trimester?",
        a: "Low-risk pregnancies typically have 1–2 growth scans (around 32 and 36 weeks); high-risk pregnancies may undergo closer serial scans with Doppler and BPP.",
      },
    ],
  }),
  makeSvc({
    slug: "antenatal-scan",
    code: "OBS-06",
    name: "Antenatal Scan",
    categoryId: "core-antenatal",
    gestationalWindow: "5–40 Weeks",
    trimesterTag: "All Trimesters",
    tagline: "Scheduled prenatal ultrasound checkups tailored to your care plan",
    summary:
      "Full-spectrum antenatal imaging supporting routine OB/GYN schedules from first confirmation through term delivery—combining clinical precision, gentle care, female radiologist option, and rapid WhatsApp reporting.",
    clinicalDetail:
      "Consistent antenatal scans archived inside one PACS record allow our radiologists to track interval growth curves, placental migration (resolving low-lying placenta), and amniotic fluid trends with far greater accuracy than isolated snapshots at separate clinics.",
    whyTimingMatters:
      "Adhering to your obstetrician's milestone schedule (6–8w, 11–13+6w, 18–22w, 28–32w, and 35–37w) safeguards both maternal and fetal health through proactive early detection.",
    parametersEvaluated: [
      "Viability, FHR & gestational age",
      "Trimester-appropriate organ survey",
      "Growth curve centile plotting",
      "Placental site, cord & AFI balance",
      "Maternal uterus, cervix & adnexa",
    ],
    keyIndications: [
      "Complete pregnancy milestone tracking",
      "OB/GYN routine antenatal orders",
      "Comparing interval fetal weight velocity",
      "Coordinating prenatal care in Navi Mumbai",
    ],
    transducer: "Multi-Frequency Obstetric Suite (2–9 MHz + Doppler)",
    guidelineStandard: "ISUOG / PCPNDT Compliant",
    prepTag: "Comfortably Full / None",
    prepInstructions:
      "Drink 2–3 glasses of water before 12 weeks; no prep needed after 16 weeks. Bring valid government photo ID, doctor's prescription, and previous scan folder.",
    duration: "15–30 min",
    tat: "20–45 min",
    priceRange: "₹1,500 – ₹3,500",
    imageUrl: PREGNANCY_IMAGES.heroSuite,
    serviceFaqs: [
      {
        q: "How many antenatal scans are recommended in a normal pregnancy?",
        a: "Most uncomplicated pregnancies involve 4–5 key scans: early viability/dating, NT scan, Level 2 anomaly scan, and 1–2 third-trimester growth scans.",
      },
      {
        q: "Should I bring all previous scan reports to each antenatal scan?",
        a: "Yes — bringing prior reports lets the radiologist compare growth velocity, placental migration, and cervical length directly.",
      },
      {
        q: "Are female radiologists available for Antenatal Scans?",
        a: "Yes. Request a female radiologist during booking at 08879327184 or via WhatsApp; private suites and chaperones are provided.",
      },
    ],
  }),

  // ── CAT 02: EARLY PREGNANCY, DATING, VIABILITY & NT SCREENING (5) ────────
  makeSvc({
    slug: "early-pregnancy-scan",
    code: "OBS-07",
    name: "Early Pregnancy Scan",
    categoryId: "early-dating-nt",
    gestationalWindow: "5–10 Weeks",
    trimesterTag: "Early 1st Trim",
    tagline: "Intrauterine confirmation, heartbeat check & ectopic exclusion",
    summary:
      "Gentle, high-resolution early scan confirming that pregnancy is safely located inside the uterus, visualizing the gestational sac, yolk sac, fetal pole, and early cardiac activity while ruling out ectopic pregnancy.",
    clinicalDetail:
      "Performed transabdominally or via sterile-sheathed high-resolution transvaginal probe (TVS) for superior clarity at 5–7 weeks, the Early Pregnancy Scan brings immediate reassurance to newly expectant parents—especially following IVF, prior miscarriage, pain, or spotting.",
    whyTimingMatters:
      "A gestational sac typically appears around 5 weeks, yolk sac at 5.5 weeks, and detectable fetal cardiac pulsation around 6–6.5 weeks. Scanning too early may simply prompt a reassuring 7–10 day repeat check.",
    parametersEvaluated: [
      "Intrauterine vs ectopic sac location",
      "Mean sac diameter (MSD) & yolk sac",
      "Fetal pole CRL & early heartbeat (FHR)",
      "Single vs twin/multiple gestation count",
      "Subchorionic bleed / ovarian cyst screen",
    ],
    keyIndications: [
      "Positive pregnancy test confirmation",
      "Early pelvic cramping or light spotting",
      "History of prior ectopic or miscarriage",
      "Post-IVF / fertility-treatment milestone",
    ],
    transducer: "Endocavitary 5–9 MHz TVS & Curvilinear 2–5 MHz",
    guidelineStandard: "SRU / ISUOG Early Pregnancy",
    prepTag: "Comfortably Full / None",
    prepInstructions:
      "Come with a lightly full bladder (2 glasses of water) for an initial abdominal look; if TVS gives sharper detail, you can empty your bladder right beforehand. Carry photo ID & prescription.",
    duration: "15–20 min",
    tat: "20–30 min",
    priceRange: "₹1,400 – ₹2,200",
    popular: true,
    imageUrl: PREGNANCY_IMAGES.earlyNtConsole,
    serviceFaqs: [
      {
        q: "Can a heartbeat be seen at 6 weeks?",
        a: "Yes, cardiac pulsation is usually detectable around 6 to 6.5 weeks on high-resolution TVS. If your cycle is irregular or ovulation was late, a follow-up scan in 7–10 days confirms progression.",
      },
      {
        q: "Is a transvaginal (TVS) scan safe in early pregnancy?",
        a: "Completely safe. The slender, sterile-sheathed probe rests gently in the lower vagina and never touches or harms the uterus or developing embryo.",
      },
      {
        q: "What causes a subchorionic hematoma noted on an early scan?",
        a: "It is a small blood collection next to the gestational sac that is fairly common in early pregnancy and often resolves smoothly under obstetrician monitoring.",
      },
    ],
  }),
  makeSvc({
    slug: "pregnancy-dating-scan",
    code: "OBS-08",
    name: "Pregnancy Dating Scan",
    categoryId: "early-dating-nt",
    gestationalWindow: "7–13+6 Weeks",
    trimesterTag: "1st Trimester",
    tagline: "Most accurate EDD calculation using Crown-Rump Length (CRL)",
    summary:
      "Precision obstetric dating scan establishing your official Expected Date of Delivery (EDD) from fetal Crown-Rump Length (CRL), confirming cardiac activity, and documenting singleton vs multiple gestation.",
    clinicalDetail:
      "Last Menstrual Period (LMP) dates can drift by weeks in women with irregular cycles, PCOS, or recent hormonal contraception. Measuring CRL in the first trimester gives obstetricians a locked, gold-standard baseline (±3–5 days) so every future NT, Anomaly, and Growth scan is timed precisely.",
    whyTimingMatters:
      "Once locked in the first trimester, the EDD should rarely be shifted later—accurate dating prevents false diagnoses of preterm risk, post-term induction, or slowed fetal growth.",
    parametersEvaluated: [
      "Crown-rump length (CRL) in millimeters",
      "Calculated gestational age & locked EDD",
      "Fetal heart rate (bpm) & rhythm",
      "Singleton vs twin gestation & membrane",
      "Uterine fibroids & bilateral ovaries",
    ],
    keyIndications: [
      "Irregular menstrual cycles or PCOS",
      "Unsure or forgotten LMP date",
      "Conception while breastfeeding / on pills",
      "Establishing official EDD for booking care",
    ],
    transducer: "Curvilinear 2–5 MHz + Optional High-Res TVS",
    guidelineStandard: "NICE / ISUOG Dating Standard",
    prepTag: "Full Bladder",
    prepInstructions:
      "Drink 2–3 glasses of plain water 45 min before your scan for clear transabdominal CRL views. No fasting required. Bring valid photo ID and OB/GYN slip.",
    duration: "15 min",
    tat: "20–30 min",
    priceRange: "₹1,400 – ₹2,000",
    imageUrl: PREGNANCY_IMAGES.earlyNtConsole,
    serviceFaqs: [
      {
        q: "How accurate is a Pregnancy Dating Scan?",
        a: "First-trimester CRL dating between 7 and 13+6 weeks is accurate to within ±3 to 5 days — the most reliable due-date tool in obstetrics.",
      },
      {
        q: "Why does my ultrasound EDD differ from my LMP date?",
        a: "If ovulation occurred earlier or later than day 14 of a textbook 28-day cycle, ultrasound reflects actual fetal size and provides a more accurate due date.",
      },
      {
        q: "Can Pregnancy Dating Scan be combined with the NT Scan?",
        a: "Yes — if performed between 11 weeks 0 days and 13 weeks 6 days, your dating scan and NT screening are seamlessly completed in one visit.",
      },
    ],
  }),
  makeSvc({
    slug: "dating-scan",
    code: "OBS-09",
    name: "Dating Scan",
    categoryId: "early-dating-nt",
    gestationalWindow: "7–13+6 Weeks",
    trimesterTag: "1st Trimester",
    tagline: "Fast, accurate gestational age & expected due date verification",
    summary:
      "Quick, reassuring first-trimester scan determining exact gestational weeks and days, verifying live fetal heartbeat, checking gestational sac health, and ruling out early pelvic abnormalities.",
    clinicalDetail:
      "Designed as the essential booking scan of pregnancy, our Dating Scan records crisp annotated CRL caliper plates so your gynecologist, maternity hospital, and blood-screening lab share one verified gestational age baseline.",
    whyTimingMatters:
      "Accurate dating ensures time-sensitive screenings like Dual Marker + NT Scan (11–13+6w) and Level 2 Anomaly Scan (18–22w) are booked in the exact diagnostic window.",
    parametersEvaluated: [
      "CRL measurement & gestational age",
      "Assigned Expected Date of Delivery (EDD)",
      "Live fetal cardiac activity (bpm)",
      "Gestational sac contour & position",
      "Number of embryos / fetuses",
    ],
    keyIndications: [
      "First routine pregnancy scan",
      "Unsure LMP / variable cycle length",
      "Confirming due date for employer/travel",
      "Baseline prior to NT screening",
    ],
    transducer: "Curvilinear 2–5 MHz Harmonic Probe",
    guidelineStandard: "ISUOG CRL Dating Protocol",
    prepTag: "Full Bladder",
    prepInstructions:
      "Drink 2–3 glasses of plain water 45 minutes prior (do not overfill to discomfort). No fasting needed. Bring government photo ID and referral prescription.",
    duration: "15 min",
    tat: "20–30 min",
    priceRange: "₹1,400 – ₹2,000",
    imageUrl: PREGNANCY_IMAGES.heroSuite,
    serviceFaqs: [
      {
        q: "Can I eat before a Dating Scan?",
        a: "Yes, eat normally. No fasting is needed for any routine dating scan.",
      },
      {
        q: "Will I hear or see the heartbeat on my Dating Scan?",
        a: "Yes — by 7 weeks onward, live cardiac motion is clearly visualized and heart rate (bpm) is documented on your MD-signed report.",
      },
      {
        q: "How long does the Dating Scan take?",
        a: "The scan itself takes around 10–15 minutes, with your digital WhatsApp PDF and printed report ready within 20–30 minutes.",
      },
    ],
  }),
  makeSvc({
    slug: "viability-scan",
    code: "OBS-10",
    name: "Viability Scan",
    categoryId: "early-dating-nt",
    gestationalWindow: "6–10 Weeks",
    trimesterTag: "Early 1st Trim",
    tagline: "Reassuring heartbeat & early embryo wellness confirmation",
    summary:
      "Dedicated early-pregnancy scan verifying live fetal cardiac pulsation, appropriate yolk sac and gestational sac growth, intrauterine implantation, and absence of early bleeding or ectopic risk.",
    clinicalDetail:
      "Anxieties are completely natural in the opening weeks of pregnancy—especially after IVF, previous loss, or sudden loss of nausea. Our gentle, compassionate MD Radiologists provide immediate verbal reassurance and precise biometric proof of early embryonic development.",
    whyTimingMatters:
      "Scanning around 6.5–8 weeks offers the highest chance of visualizing a clear fetal pole and steady heartbeat on the very first visit without unnecessary repeat anxiety.",
    parametersEvaluated: [
      "Live fetal heartbeat & FHR (bpm)",
      "CRL vs gestational sac proportionality",
      "Yolk sac diameter & shape",
      "Corpus luteum & adnexal health",
      "Exclusion of subchorionic bleed",
    ],
    keyIndications: [
      "Reassurance after positive pregnancy test",
      "History of recurrent miscarriage or IVF",
      "Early spotting, cramping, or sudden pain",
      "Confirming healthy twin/singleton heartbeat",
    ],
    transducer: "High-Res Endocavitary 5–9 MHz TVS / Abdominal 2–5 MHz",
    guidelineStandard: "SRU Early Viability Criteria",
    prepTag: "Comfortably Full / None",
    prepInstructions:
      "No fasting required. Come lightly hydrated; if TVS gives sharper embryonic resolution, we will ask you to empty your bladder just before entering the suite.",
    duration: "15 min",
    tat: "20–30 min",
    priceRange: "₹1,400 – ₹2,200",
    imageUrl: PREGNANCY_IMAGES.earlyNtConsole,
    serviceFaqs: [
      {
        q: "What is a normal fetal heart rate on a Viability Scan?",
        a: "At 6–7 weeks heart rate typically starts around 100–120 bpm, rising smoothly to 140–170 bpm between 8 and 10 weeks.",
      },
      {
        q: "What if the fetal pole is not yet visible?",
        a: "This often happens if ovulation was later than expected (<6 weeks). Your obstetrician may advise a reassuring repeat scan in 7–10 days alongside beta-hCG trends.",
      },
      {
        q: "Can a Viability Scan tell if I am expecting twins?",
        a: "Yes — by 6–7 weeks we can clearly identify multiple gestational sacs or embryos and begin documenting chorionicity.",
      },
    ],
  }),
  makeSvc({
    slug: "nt-scan",
    code: "OBS-11",
    name: "NT Scan",
    categoryId: "early-dating-nt",
    gestationalWindow: "11w 0d – 13w 6d",
    trimesterTag: "1st Trimester",
    tagline: "FMF UK-aligned Nuchal Translucency & nasal bone screening",
    summary:
      "Critical first-trimester screening scan measuring the fetal Nuchal Translucency (NT) fluid space, nasal bone, ductus venosus, tricuspid flow, and uterine artery Doppler—ideally paired with Dual Marker blood testing.",
    clinicalDetail:
      "Precision matters down to tenths of a millimeter during an NT Scan. Our MD Radiologists obtain a strict mid-sagittal neutral fetal profile (CRL 45–84 mm) per Fetal Medicine Foundation (FMF UK) criteria to support accurate combined screening for chromosomal conditions (e.g., Trisomy 21, 18, 13) and early preeclampsia risk.",
    whyTimingMatters:
      "NT screening is strictly valid only when CRL measures between 45 mm and 84 mm (11w 0d to 13w 6d). Booking early guarantees you never miss this narrow diagnostic window.",
    parametersEvaluated: [
      "Nuchal Translucency (NT) in mm (mid-sagittal)",
      "Fetal nasal bone presence / absence",
      "Crown-rump length (45–84 mm) & FHR",
      "Ductus venosus & tricuspid Doppler option",
      "Early anatomy & uterine artery PI Doppler",
    ],
    keyIndications: [
      "Universal first-trimester prenatal screening",
      "Combined with Dual Marker (PAPP-A + free β-hCG)",
      "Maternal age ≥35 or family history review",
      "Early preeclampsia screening (uterine PI)",
    ],
    transducer: "High-Res Obstetric Curvilinear / Linear + Doppler",
    guidelineStandard: "FMF UK (11–13+6w) Protocol",
    prepTag: "Comfortably Full / None",
    prepInstructions:
      "No fasting required. Lightly hydrate; avoid heavy cream on your lower abdomen. Bring your dating scan report, valid photo ID, and OB/GYN prescription (for PCPNDT Form F). Dual Marker blood draw can be coordinated on the same visit.",
    duration: "20–30 min",
    tat: "30–45 min",
    priceRange: "₹2,200 – ₹3,200",
    popular: true,
    imageUrl: PREGNANCY_IMAGES.earlyNtConsole,
    serviceFaqs: [
      {
        q: "Can an NT Scan be done after 14 weeks?",
        a: "No — the fetal lymphatic fluid changes after 13 weeks 6 days (CRL > 84 mm). Always schedule between 11w 0d and 13w 6d.",
      },
      {
        q: "Should I do the Dual Marker blood test on the same day as my NT Scan?",
        a: "Yes, pairing NT Scan metrics with Dual Marker (PAPP-A & free β-hCG) delivers significantly higher combined screening detection accuracy than either test alone.",
      },
      {
        q: "What if the baby is lying in a difficult position during the NT Scan?",
        a: "Our radiologist gives you a short relaxed break, a gentle walk, or a light snack so the baby shifts into an ideal mid-sagittal profile for accurate measurement.",
      },
    ],
  }),

  // ── CAT 03: ANOMALY, TARGET & LEVEL 2 STRUCTURAL SCANS (4) ───────────────
  makeSvc({
    slug: "anomaly-scan",
    code: "OBS-12",
    name: "Anomaly Scan",
    categoryId: "anomaly-level2",
    gestationalWindow: "18–22 Weeks",
    trimesterTag: "2nd Trimester",
    tagline: "Head-to-toe mid-trimester structural organ morphology survey",
    summary:
      "Our comprehensive 18–22 week fetal anatomy examination systematically inspecting the brain, spine, face, heart chambers, diaphragm, stomach, kidneys, bladder, limbs, umbilical cord, placenta, and cervix.",
    clinicalDetail:
      "Every Anomaly Scan follows the structured ISUOG mid-trimester protocol—capturing diagnostic standard planes of the cerebral ventricles, cerebellum, upper lip/palate, spine in sagittal/axial views, four-chamber heart, outflow tracts, three-vessel trachea view, abdominal wall cord insertion, bilateral kidneys, and all four limbs.",
    whyTimingMatters:
      "Between 18 and 22 weeks (ideally 19–21 weeks), major fetal organs have finished developing and acoustic penetration through amniotic fluid is at its peak—making subtle variants clearest to assess.",
    parametersEvaluated: [
      "Brain (ventricles, CSP, cerebellum, CM)",
      "Face (orbits, profile, nose & upper lip)",
      "Spine (cervical to sacral skin cover)",
      "Heart (4-chamber, LVOT, RVOT & 3VV)",
      "GI, kidneys, bladder, limbs & cord",
    ],
    keyIndications: [
      "Mandatory milestone for every pregnancy",
      "Evaluating organ & structural integrity",
      "Placental site & uterine artery PI screening",
      "Follow-up of raised NT or soft markers",
    ],
    transducer: "High-Res GE Voluson / Philips EPIQ Obstetric Probe",
    guidelineStandard: "ISUOG 18–22w Anatomy Protocol",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting or full bladder needed. Eat a normal light meal beforehand (helps comfortable baby movement). Carry original valid photo ID, signed OB/GYN prescription, and NT/dating scan reports.",
    duration: "30–45 min",
    tat: "30–45 min",
    priceRange: "₹2,800 – ₹4,200",
    popular: true,
    imageUrl: PREGNANCY_IMAGES.anomalyConsult,
    serviceFaqs: [
      {
        q: "How long does an Anomaly Scan take?",
        a: "Plan for 30–45 minutes. If the fetus faces away from the probe, we may invite you for a relaxed 15-minute walk so every heart and spine view is clearly captured.",
      },
      {
        q: "Can an Anomaly Scan detect every single birth condition?",
        a: "While high-resolution Level 2 Anomaly Scans detect the vast majority of major structural anomalies, some subtle functional conditions or late-developing findings may not be visible on ultrasound.",
      },
      {
        q: "Is an Anomaly Scan the same as a Target Scan or Level 2 Scan?",
        a: "Yes — in clinical practice in India, Anomaly Scan, Target Scan, Targeted Anomaly Scan, and Level 2 Scan all describe this thorough 18–22 week structural morphology ultrasound.",
      },
    ],
  }),
  makeSvc({
    slug: "target-scan",
    code: "OBS-13",
    name: "Target Scan",
    categoryId: "anomaly-level2",
    gestationalWindow: "18–22 Weeks",
    trimesterTag: "2nd Trimester",
    tagline: "High-resolution targeted fetal morphology & soft-marker review",
    summary:
      "Clinician-focused Target Scan (TIFFA) evaluating fetal organ systems, genetic soft markers, cardiac outflow tracts, placental insertion, and uterine Doppler resistance to support confident obstetric care.",
    clinicalDetail:
      "Commonly referred to as TIFFA (Targeted Imaging for Fetal Anomalies), the Target Scan inspects over 25 standardized anatomical checkpoints alongside genetic soft markers (such as nuchal fold thickness, echogenic bowel, or renal pyelectasis) and correlates them directly with first-trimester Dual/Quad screening.",
    whyTimingMatters:
      "Optimal visualization falls between 19 and 21 weeks, allowing clear imaging of tiny cardiac valves, posterior fossa structures, and fine facial/extremity contours.",
    parametersEvaluated: [
      "Detailed CNS, skull contour & spine",
      "Facial profile, lens, lips & nasal bone",
      "Cardiac situs, 4CH, outflows & 3VV",
      "Stomach, bowel, kidneys & cord vessels",
      "Soft markers & cervical length check",
    ],
    keyIndications: [
      "Routine 18–22w TIFFA / Target Scan referral",
      "Correlating borderline Dual / Quad Marker",
      "Maternal diabetes, thyroid, or medication use",
      "Family history of structural birth variants",
    ],
    transducer: "High-Definition Obstetric Probe + Color Doppler",
    guidelineStandard: "AIUM / ISUOG TIFFA Checklist",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting or full bladder needed. Wear a comfortable two-piece outfit. Bring original photo ID, OB/GYN prescription, and all earlier scan/blood screening reports.",
    duration: "30–45 min",
    tat: "30–45 min",
    priceRange: "₹2,800 – ₹4,200",
    imageUrl: PREGNANCY_IMAGES.anomalyConsult,
    serviceFaqs: [
      {
        q: "What does TIFFA stand for in a Target Scan?",
        a: "TIFFA stands for Targeted Imaging for Fetal Anomalies — a detailed mid-trimester ultrasound scanning fetal organs, soft markers, heart, spine, and placenta.",
      },
      {
        q: "Should I bring my Dual Marker or NIPT report?",
        a: "Yes — reviewing biochemical or NIPT screening alongside the Target Scan helps the radiologist interpret minor soft markers in complete clinical context.",
      },
      {
        q: "Will sex of the baby be revealed during the Target Scan?",
        a: "No. Henotic Diagnostics strictly complies with the PCPNDT Act; fetal sex is neither checked nor disclosed under any circumstance.",
      },
    ],
  }),
  makeSvc({
    slug: "targeted-anomaly-scan",
    code: "OBS-14",
    name: "Targeted Anomaly Scan",
    categoryId: "anomaly-level2",
    gestationalWindow: "18–22 Weeks",
    trimesterTag: "2nd Trimester",
    tagline: "Extended fetal medicine morphology review with Color Doppler",
    summary:
      "Comprehensive specialist-level Targeted Anomaly Scan delivering extended organ-by-organ documentation, fetal cardiac screening views, cord/placental Doppler assessment, and maternal cervical screening.",
    clinicalDetail:
      "Recommended both for universal reassurance and elevated-risk pregnancies (IVF, twins, pre-existing diabetes, or prior affected child), our Targeted Anomaly Scan dedicates extra examination time to fine intracranial planes, subtle cardiac outflow angles, limb extremities, and placental morphology.",
    whyTimingMatters:
      "Completing the Targeted Anomaly Scan within 18–22 weeks gives obstetricians and maternal-fetal medicine specialists maximum time to plan additional checks like Fetal Echocardiography if needed.",
    parametersEvaluated: [
      "Extended neurosonography screening views",
      "Color Doppler cardiac inflow & outflows",
      "Facial, palatal, thoracic & diaphragm check",
      "Abdominal wall, hepatobiliary & renal tract",
      "Placenta, 3-vessel cord & uterine artery PI",
    ],
    keyIndications: [
      "High-resolution universal anomaly check",
      "IVF, ICSI, or twin/multiple gestation",
      "Pre-gestational diabetes or chronic meds",
      "Second-opinion review of suspected finding",
    ],
    transducer: "GE Voluson / Philips EPIQ + Spectral Color Doppler",
    guidelineStandard: "ISUOG Extended Level 2 Standard",
    prepTag: "No Prep Needed",
    prepInstructions:
      "Eat normally before arriving; no fasting or full bladder needed. Carry original photo ID, OB/GYN prescription, NT/Dual Marker, and prior imaging reports.",
    duration: "35–50 min",
    tat: "30–45 min",
    priceRange: "₹3,000 – ₹4,500",
    imageUrl: PREGNANCY_IMAGES.highRiskTwins,
    serviceFaqs: [
      {
        q: "How is Targeted Anomaly Scan different from a standard scan?",
        a: "It examines extended neurosonography, cardiac Color Doppler outflow, facial profile, extremities, and uterine artery resistance in far greater detail than a routine growth check.",
      },
      {
        q: "What happens if an organ view is sub-optimal due to baby position?",
        a: "We schedule a complimentary quick re-look window on the same day or shortly afterward so all critical views are documented accurately.",
      },
      {
        q: "When is Fetal Echocardiography recommended after this scan?",
        a: "Your specialist may advise a dedicated Fetal Echo (22–28w) if there is maternal diabetes, IVF conception, family CHD history, or a cardiac screening query.",
      },
    ],
  }),
  makeSvc({
    slug: "level-2-scan",
    code: "OBS-15",
    name: "Level 2 Scan",
    categoryId: "anomaly-level2",
    gestationalWindow: "18–22 Weeks",
    trimesterTag: "2nd Trimester",
    tagline: "Gold-standard AIUM Level 2 detailed obstetric anatomy survey",
    summary:
      "Detailed Level 2 diagnostic ultrasound performed by senior MD Radiologists capturing complete organ-by-organ fetal biometry, structural morphology, Color Doppler cardiac views, and annotated plate records.",
    clinicalDetail:
      "Whereas a basic Level 1 scan verifies viability, fluid, and growth, a Level 2 Scan performs a systematic structural audit across every fetal organ system—ideal for routine mid-trimester reassurance as well as elevated-risk pregnancies referred by OB/GYNs and perinatologists.",
    whyTimingMatters:
      "Most gynecologists recommend booking your Level 2 Scan at 19–20 weeks so fetal heart chambers, brain ventricles, spine skin cover, and limbs are large enough for sharp detail while fluid remains abundant.",
    parametersEvaluated: [
      "Complete cranial, facial & spinal survey",
      "4-chamber heart, LVOT, RVOT & rhythm",
      "Lungs, diaphragm, stomach & cord entry",
      "Kidneys, urinary bladder & genitalia* (*PCPNDT compliant)",
      "All 4 limbs, digits, placenta & cervix",
    ],
    keyIndications: [
      "Standard 19–20 week OB/GYN Level 2 order",
      "Maternal age ≥35 or abnormal marker screen",
      "Family history of congenital conditions",
      "Follow-up of earlier subtle ultrasound finding",
    ],
    transducer: "High-Resolution Curvilinear 2–6 MHz + Doppler",
    guidelineStandard: "AIUM Level 2 Detailed Survey",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting or full bladder needed. Note: fetal sex is strictly NOT checked or disclosed under PCPNDT Act. Carry original government photo ID, signed prescription, and prior reports.",
    duration: "30–45 min",
    tat: "30–45 min",
    priceRange: "₹2,800 – ₹4,200",
    popular: true,
    imageUrl: PREGNANCY_IMAGES.anomalyConsult,
    serviceFaqs: [
      {
        q: "What is the difference between a Level 1 and Level 2 Scan?",
        a: "Level 1 confirms basic heartbeat, growth, placenta, and fluid. Level 2 performs an exhaustive organ-by-organ anatomy, brain, spine, heart, kidney, and limb assessment.",
      },
      {
        q: "Is Level 2 Scan safe and painless?",
        a: "Yes — it is completely non-invasive, radiation-free, and uses warmed hypoallergenic acoustic gel on your abdomen.",
      },
      {
        q: "How should I prepare for a Level 2 Scan?",
        a: "Eat normally, avoid abdominal lotions/oils that morning, wear comfortable two-piece clothing, and bring your valid photo ID, prescription, and earlier scans.",
      },
    ],
  }),

  // ── CAT 04: FETAL GROWTH, WELLBEING, WEIGHT & CERVICAL LENGTH (5) ────────
  makeSvc({
    slug: "growth-scan",
    code: "OBS-16",
    name: "Growth Scan",
    categoryId: "growth-cervical",
    gestationalWindow: "28–38 Weeks",
    trimesterTag: "3rd Trimester",
    tagline: "Serial fetal biometry, percentile curve & amniotic fluid check",
    summary:
      "Essential third-trimester Growth Scan measuring BPD, HC, AC, and FL to calculate estimated fetal weight (EFW), plot growth velocity centiles, evaluate amniotic fluid (AFI), placental location, and fetal presentation.",
    clinicalDetail:
      "Comparing current measurements directly against your locked first-trimester dating scan and prior Level 2 values enables our radiologists to verify harmonious growth velocity—catching early growth restriction (FGR), excess weight gain (LGA in gestational diabetes), or shifting fluid balance.",
    whyTimingMatters:
      "Doctors commonly request a Growth Scan around 28–32 weeks and a pre-delivery check around 35–37 weeks to confirm optimal weight trajectory and safe delivery planning.",
    parametersEvaluated: [
      "BPD, HC, AC & FL biometric indices",
      "Estimated Fetal Weight (EFW) & centile",
      "HC/AC & FL/AC symmetry ratios",
      "Amniotic Fluid Index (AFI / SDP)",
      "Placental site, grade & fetal lie",
    ],
    keyIndications: [
      "Routine 28–32w & 35–37w growth checks",
      "Gestational diabetes (GDM) weight watch",
      "Fundal height measuring small or large",
      "Follow-up of low-lying placenta margin",
    ],
    transducer: "Curvilinear 2–5 MHz Harmonic Obstetric Probe",
    guidelineStandard: "Hadlock / Intergrowth-21st Curves",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting or full bladder needed. Bring your dating, NT, Level 2, and prior growth scan reports so accurate velocity charts can be generated.",
    duration: "15–25 min",
    tat: "20–45 min",
    priceRange: "₹1,800 – ₹2,800",
    popular: true,
    imageUrl: PREGNANCY_IMAGES.growthWellbeing,
    serviceFaqs: [
      {
        q: "At what weeks are Growth Scans usually done?",
        a: "Most obstetricians schedule them around 28–32 weeks and again at 35–37 weeks, or more frequently if blood pressure, sugar, or twin gestation needs monitoring.",
      },
      {
        q: "What if the baby measures slightly small or large on a Growth Scan?",
        a: "A single centile reading is interpreted alongside parental build, exact dating, and Fetal Doppler blood flow to distinguish healthy variation from true growth restriction.",
      },
      {
        q: "Can Fetal Doppler be added to a Growth Scan?",
        a: "Yes — Color Doppler (umbilical & MCA arteries) is frequently combined with third-trimester Growth Scans to verify placental oxygenation.",
      },
    ],
  }),
  makeSvc({
    slug: "fetal-growth-scan",
    code: "OBS-17",
    name: "Fetal Growth Scan",
    categoryId: "growth-cervical",
    gestationalWindow: "24–40 Weeks",
    trimesterTag: "Late 2nd–3rd Trim",
    tagline: "Charted fetal size, interval velocity & placental reserve tracking",
    summary:
      "Precision fetal biometry study charting head, abdominal, and femur measurements alongside amniotic fluid index, placental grading, and fetal movement patterns to confirm steady intrauterine nourishment.",
    clinicalDetail:
      "Especially valuable when the obstetrician tracks potential fetal growth restriction (FGR) or macrosomia, the Fetal Growth Scan pairs Hadlock weight percentiles with symmetrical vs asymmetrical growth ratio interpretation—ready for immediate OB/GYN decision making.",
    whyTimingMatters:
      "Serial growth scans should typically be spaced at least 2–3 weeks apart to avoid measurement overlap and produce a clear, reliable growth-velocity trajectory.",
    parametersEvaluated: [
      "Interval ΔEFW velocity vs prior scan",
      "Abdominal circumference (AC) centile",
      "Head & femur biometric proportionality",
      "Four-quadrant AFI & deepest pocket",
      "Placental attachment & fetal presentation",
    ],
    keyIndications: [
      "Suspected FGR / IUGR serial follow-up",
      "GDM / maternal obesity size surveillance",
      "Chronic hypertension or preeclampsia watch",
      "Term delivery timing & mode planning",
    ],
    transducer: "Curvilinear 2–5 MHz + Optional Color Doppler",
    guidelineStandard: "ISUOG Growth Assessment Standard",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting or full bladder needed. Carry your full pregnancy scan file, original photo ID, and signed OB/GYN prescription.",
    duration: "20–25 min",
    tat: "20–45 min",
    priceRange: "₹1,800 – ₹2,800",
    imageUrl: PREGNANCY_IMAGES.growthWellbeing,
    serviceFaqs: [
      {
        q: "How often should a Fetal Growth Scan be repeated if baby is small?",
        a: "Typically every 2–3 weeks for biometry, with closer weekly or twice-weekly Fetal Doppler / BPP surveillance if advised by your obstetrician.",
      },
      {
        q: "Why is Abdominal Circumference (AC) closely watched?",
        a: "AC reflects fetal liver glycogen and subcutaneous fat reserves — making it the most sensitive biometric indicator of nutritional growth.",
      },
      {
        q: "Does a Fetal Growth Scan also check amniotic fluid?",
        a: "Yes, every Fetal Growth Scan measures both AFI and single deepest vertical pocket (SDP) to confirm healthy fluid balance.",
      },
    ],
  }),
  makeSvc({
    slug: "fetal-wellbeing-scan",
    code: "OBS-18",
    name: "Fetal Wellbeing Scan",
    categoryId: "growth-cervical",
    gestationalWindow: "24–40 Weeks",
    trimesterTag: "Late 2nd–3rd Trim",
    tagline: "Reassuring heart rate, movement, fluid & placenta health check",
    summary:
      "Focused fetal wellbeing check assessing live heartbeat, active body movements, breathing motion, muscle tone, amniotic fluid pocket, placental position, and optional umbilical Doppler perfusion.",
    clinicalDetail:
      "When an expectant mother notices reduced fetal movements or needs reassurance between scheduled growth visits, a Fetal Wellbeing Scan offers rapid, empathetic, evidence-based verification from an MD Radiologist—with urgent same-day priority slots.",
    whyTimingMatters:
      "Prompt assessment of reduced fetal movements or late-pregnancy maternal symptoms ensures early identification of cord compression, low fluid, or placental fatigue.",
    parametersEvaluated: [
      "Fetal heart rate (FHR) & rhythm",
      "Gross fetal movements & limb tone",
      "Fetal diaphragmatic breathing motion",
      "Amniotic fluid (SDP / AFI)",
      "Placental appearance & Doppler flow",
    ],
    keyIndications: [
      "Perceived drop in fetal kicks/movements",
      "Routine late-trimester reassurance",
      "Follow-up of borderline AFI or BP spike",
      "Post-due-date (40w+) monitoring",
    ],
    transducer: "Curvilinear 2–5 MHz + Spectral Color Doppler",
    guidelineStandard: "RCOG / ISUOG Wellbeing Check",
    prepTag: "No Prep Needed",
    prepInstructions:
      "Have a light meal or cool water beforehand to encourage normal baby activity. For noticeably reduced movements, call 08879327184 for immediate priority triage.",
    duration: "15–25 min",
    tat: "20–30 min",
    priceRange: "₹1,600 – ₹2,500",
    imageUrl: PREGNANCY_IMAGES.heroSuite,
    serviceFaqs: [
      {
        q: "Can I book a same-day Fetal Wellbeing Scan for reduced movements?",
        a: "Yes — call 08879327184 immediately and our desk prioritizes urgent maternal-fetal wellbeing checks alongside informing your OB/GYN.",
      },
      {
        q: "How does a Wellbeing Scan differ from a full BPP Scan?",
        a: "A Wellbeing Scan combines movement, fluid, heart rate, and growth overview; a formal Biophysical Profile (BPP) records a timed 30-minute Manning score out of 8.",
      },
      {
        q: "Is fasting required before a Fetal Wellbeing Scan?",
        a: "No fasting needed — eating normally before arrival often helps demonstrate reassuring active fetal movement.",
      },
    ],
  }),
  makeSvc({
    slug: "fetal-weight-estimation",
    code: "OBS-19",
    name: "Fetal Weight Estimation",
    categoryId: "growth-cervical",
    gestationalWindow: "26–40 Weeks",
    trimesterTag: "3rd Trimester",
    tagline: "Calibrated Hadlock EFW & centile mapping for delivery planning",
    summary:
      "Targeted obstetric biometry quantifying Estimated Fetal Weight (EFW) in grams and kilograms using Hadlock's multi-parameter equation (BPD, HC, AC, FL), complete with percentile plotting and presentation check.",
    clinicalDetail:
      "Accurate late-pregnancy weight estimation supports informed obstetric discussions around spontaneous labor, gestational diabetes targets, trial of labor after cesarean (TOLAC), and macrosomia/FGR prevention—paired with amniotic fluid and placental assessment.",
    whyTimingMatters:
      "Performed most commonly around 32–34 weeks and 36–38 weeks when fetal fat accretion peaks and delivery mode decisions are finalized.",
    parametersEvaluated: [
      "Biparietal diameter (BPD) & HC",
      "Abdominal circumference (AC)",
      "Femur diaphysis length (FL)",
      "Calculated Hadlock EFW (g / kg) & centile",
      "Presentation & amniotic fluid check",
    ],
    keyIndications: [
      "Pre-delivery fetal weight estimation",
      "Gestational diabetes macrosomia check",
      "Tracking small-for-dates weight gain",
      "VBAC / TOLAC obstetric planning",
    ],
    transducer: "Curvilinear 2–5 MHz Calibrated Obstetric Array",
    guidelineStandard: "Hadlock-4 Biometry Equation",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting or full bladder needed. Bring your earliest dating report so the exact gestational age centile is calculated accurately.",
    duration: "15 min",
    tat: "20–30 min",
    priceRange: "₹1,500 – ₹2,200",
    imageUrl: PREGNANCY_IMAGES.growthWellbeing,
    serviceFaqs: [
      {
        q: "Why does ultrasound weight have a ±10–15% margin?",
        a: "Ultrasound calculates weight indirectly from bone and abdominal measurements rather than directly weighing tissue; a ±10–15% range is the universal medical standard.",
      },
      {
        q: "Which formula does Henotic Diagnostics use for Fetal Weight Estimation?",
        a: "We use the internationally validated Hadlock 4-parameter model combining BPD, HC, AC, and FL against standardized gestational centile charts.",
      },
      {
        q: "Will the report also mention if my baby is head-down?",
        a: "Yes — fetal lie and presentation (cephalic/head-down, breech, or transverse) are always documented.",
      },
    ],
  }),
  makeSvc({
    slug: "cervical-length-scan",
    code: "OBS-20",
    name: "Cervical Length Scan",
    categoryId: "growth-cervical",
    gestationalWindow: "14–28 Weeks",
    trimesterTag: "2nd Trim / Screening",
    tagline: "High-precision TVS cervical length screening for preterm risk",
    summary:
      "Gold-standard measurement of the closed endocervical canal length and internal os contour (funneling check) using a gentle, sterile-sheathed transvaginal probe to guide preterm-birth prevention.",
    clinicalDetail:
      "Transabdominal estimates can falsely lengthen or hide the cervix due to bladder pressure or fetal head shadowing. Performing a dedicated Cervical Length Scan transvaginally with an empty bladder yields millimeter-accurate, reproducible measurements (with optional gentle fundal pressure/Valsalva check) to help OB/GYNs decide on progesterone or cerclage care.",
    whyTimingMatters:
      "Most commonly assessed between 16 and 24 weeks — especially alongside the Level 2 Anomaly Scan — when early preventive interventions are most effective.",
    parametersEvaluated: [
      "Closed endocervical canal length (mm)",
      "Internal os shape (T, Y, V, or U funneling)",
      "Dynamic change on gentle straining",
      "Placental edge distance from internal os",
      "Cervical stitch (cerclage) check if present",
    ],
    keyIndications: [
      "History of prior preterm birth or loss",
      "Twin or multiple pregnancy surveillance",
      "Prior cervical procedure (LEEP / cone)",
      "Routine mid-trimester preterm screening",
    ],
    transducer: "Endocavitary 5–9 MHz Sterile-Sheathed TVS Probe",
    guidelineStandard: "FMF UK / SMFM Cervical Protocol",
    prepTag: "Empty Bladder (TVS)",
    prepInstructions:
      "Empty your urinary bladder completely right before entering the suite for comfort and accurate measurement. Female radiologist & chaperone available. Bring photo ID & prescription.",
    duration: "10–15 min",
    tat: "20–30 min",
    priceRange: "₹1,500 – ₹2,200",
    imageUrl: PREGNANCY_IMAGES.earlyNtConsole,
    serviceFaqs: [
      {
        q: "What is considered a normal Cervical Length in mid-pregnancy?",
        a: "Generally a closed cervical length above 25–30 mm around 18–24 weeks is reassuring; lengths under 25 mm prompt closer OB/GYN monitoring or supportive therapy.",
      },
      {
        q: "Is transvaginal Cervical Length Scan safe during pregnancy?",
        a: "Yes — it is completely safe, gentle, painless, and recognized worldwide as more accurate than abdominal measurements for predicting preterm risk.",
      },
      {
        q: "Should my bladder be full or empty?",
        a: "Completely empty. A full bladder artificially stretches the cervix and hides subtle internal os funneling.",
      },
    ],
  }),

  // ── CAT 05: FETAL DOPPLER, ECHOCARDIOGRAPHY & BPP SCANS (6) ──────────────
  makeSvc({
    slug: "fetal-doppler",
    code: "OBS-21",
    name: "Fetal Doppler",
    categoryId: "doppler-echo-bpp",
    gestationalWindow: "24–40 Weeks",
    trimesterTag: "Late 2nd–3rd Trim",
    tagline: "Color & Spectral Doppler placental blood-flow assessment",
    summary:
      "Specialized non-invasive blood-flow ultrasound evaluating umbilical artery (UA), middle cerebral artery (MCA), cerebroplacental ratio (CPR), uterine arteries, and ductus venosus waveforms.",
    clinicalDetail:
      "While a Growth Scan measures how big the baby is, Fetal Doppler evaluates *how well the placenta is nourishing and oxygenating the baby*. Elevated umbilical resistance or brain-sparing MCA flow alerts obstetricians early to placental insufficiency so safe monitoring or delivery timing can be arranged.",
    whyTimingMatters:
      "Vital from 28 weeks onward in growth-restricted fetuses, maternal hypertension, gestational diabetes, oligohydramnios, post-term care, or twin gestations.",
    parametersEvaluated: [
      "Umbilical Artery (UA) PI, RI & S/D ratio",
      "Middle Cerebral Artery (MCA) PI & PSV",
      "Cerebroplacental Ratio (CPR)",
      "Bilateral Uterine Artery PI & notching",
      "Ductus Venosus (when clinically indicated)",
    ],
    keyIndications: [
      "Fetal Growth Restriction (FGR / IUGR)",
      "Pregnancy-induced hypertension / preeclampsia",
      "Gestational diabetes or low AFI",
      "Reduced movements or Rh-negative PSV check",
    ],
    transducer: "Curvilinear 2–5 MHz Spectral & Color Doppler Suite",
    guidelineStandard: "ISUOG Doppler Velocimetry",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting or full bladder needed. Avoid caffeine/nicotine 2 hours prior. Bring previous growth/Doppler reports, valid photo ID, and OB/GYN prescription.",
    duration: "20–30 min",
    tat: "25–45 min",
    priceRange: "₹2,200 – ₹3,500",
    popular: true,
    imageUrl: PREGNANCY_IMAGES.dopplerEcho,
    serviceFaqs: [
      {
        q: "Is Fetal Doppler safe for the baby?",
        a: "Yes. Our radiologists strictly adhere to ALARA Doppler exposure guidelines, keeping spectral sampling duration brief and thermal indices within safe fetal limits.",
      },
      {
        q: "What does a normal Umbilical Artery Doppler indicate?",
        a: "Low-resistance forward flow throughout the cardiac cycle indicates healthy placental blood exchange supplying oxygen and nutrients effectively.",
      },
      {
        q: "What is the Cerebroplacental Ratio (CPR)?",
        a: "CPR divides MCA PI by UA PI — it detects subtle early placental stress before either individual vessel becomes markedly abnormal.",
      },
    ],
  }),
  makeSvc({
    slug: "fetal-doppler-study",
    code: "OBS-22",
    name: "Fetal Doppler Study",
    categoryId: "doppler-echo-bpp",
    gestationalWindow: "24–40 Weeks",
    trimesterTag: "Late 2nd–3rd Trim",
    tagline: "Comprehensive multi-vessel hemodynamic fetoplacental profile",
    summary:
      "Full quantitative maternal-fetal Doppler profile uniting biometry, amniotic fluid check, uterine artery resistance, umbilical/MCA/CPR ratios, and ductus venosus waveforms for high-precision obstetric management.",
    clinicalDetail:
      "Designed for complex and high-risk surveillance, the Fetal Doppler Study records reproducible spectral waveforms (angle-corrected PSV for fetal anemia/Rh screening and pulsatility indices for placental function) formatted in trend-ready tables for direct OB/GYN and neonatology review.",
    whyTimingMatters:
      "Serial Doppler Studies plotted across weekly or bi-weekly intervals show whether placental hemodynamics are stable, compensating, or warranting timely delivery.",
    parametersEvaluated: [
      "Maternal uterine artery PI & notching",
      "Umbilical artery waveform & end-diastolic flow",
      "MCA pulsatility index & PSV (MoM)",
      "CPR ratio & ductus venosus a-wave",
      "Accompanying growth biometry & AFI",
    ],
    keyIndications: [
      "Longitudinal high-risk FGR surveillance",
      "Severe preeclampsia / chronic hypertension",
      "Rh-isoimmunization / fetal anemia screen",
      "Monochorionic twin selective FGR checks",
    ],
    transducer: "High-Sensitivity Spectral Color Doppler Platform",
    guidelineStandard: "ISUOG Multi-Vessel Doppler",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting required. Bring all previous Doppler trend reports so interval PI/RI shifts can be compared directly.",
    duration: "25–35 min",
    tat: "30–45 min",
    priceRange: "₹2,400 – ₹3,800",
    imageUrl: PREGNANCY_IMAGES.dopplerEcho,
    serviceFaqs: [
      {
        q: "When is Ductus Venosus Doppler added?",
        a: "It is included when early or significant fetal growth restriction is being monitored, helping assess fetal cardiac venous compliance.",
      },
      {
        q: "Can a Fetal Doppler Study check for fetal anemia?",
        a: "Yes — angle-corrected Middle Cerebral Artery Peak Systolic Velocity (MCA-PSV) is the non-invasive gold standard for monitoring Rh-alloimmunized pregnancies.",
      },
      {
        q: "How fast is the Doppler Study report shared?",
        a: "Same-visit printed Doppler waveforms and digital PDF report are delivered within 30–45 minutes, with urgent findings communicated directly to your OB/GYN.",
      },
    ],
  }),
  makeSvc({
    slug: "fetal-echocardiography",
    code: "OBS-23",
    name: "Fetal Echocardiography",
    categoryId: "doppler-echo-bpp",
    gestationalWindow: "22–28 Weeks",
    trimesterTag: "Specialized Cardiac",
    tagline: "Dedicated high-resolution fetal heart chamber, valve & rhythm scan",
    summary:
      "Specialized fetal cardiology ultrasound examining heart situs, four chambers, valves, major arteries, aortic/ductal arches, systemic/pulmonary veins, and cardiac rhythm using advanced Color & M-mode Doppler.",
    clinicalDetail:
      "While a Level 2 Anomaly Scan screens basic cardiac views, Fetal Echocardiography performs a deep-dive cardiac audit—essential for pre-existing diabetes, IVF conception, maternal autoimmune antibodies (SSA/SSB), elevated NT (>3.5 mm), family history of congenital heart defects (CHD), or suspected rhythm changes.",
    whyTimingMatters:
      "The sweet spot is 22–26 weeks (up to 28w): the fetal heart is large enough to resolve tiny valves and septal walls sharply, yet rib shadowing remains minimal.",
    parametersEvaluated: [
      "Visceral/cardiac situs & axis",
      "Four-chamber symmetry & AV valves",
      "LVOT, RVOT, 3VV & 3-vessel trachea",
      "Aortic & ductal arches (sagittal views)",
      "M-mode / PW Doppler rhythm & rate",
    ],
    keyIndications: [
      "Maternal diabetes (Type 1/2 or early GDM)",
      "IVF / ICSI or monochorionic twins",
      "Family history of congenital heart disease",
      "Raised NT, abnormal Level 2 heart view, or arrhythmia",
    ],
    transducer: "Dedicated Fetal Cardiology Color / PW / M-Mode Suite",
    guidelineStandard: "ISUOG / AHA / ASE Fetal Echo",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting needed. Have a normal meal beforehand. Carry your Level 2 Anomaly Scan, NT report, valid photo ID, and specialist referral slip.",
    duration: "30–45 min",
    tat: "30–45 min",
    priceRange: "₹3,500 – ₹5,500",
    popular: true,
    imageUrl: PREGNANCY_IMAGES.dopplerEcho,
    serviceFaqs: [
      {
        q: "What is the best week to book Fetal Echocardiography?",
        a: "22 to 26 weeks (acceptable up to 28 weeks) offers optimal heart size and minimal rib bone shadowing for crystal-clear valve and outflow views.",
      },
      {
        q: "Is Fetal Echo needed in every pregnancy?",
        a: "Not universally, but obstetricians strongly advise it for maternal diabetes, IVF pregnancies, family CHD history, elevated NT, twins, or if an Anomaly Scan flagged a cardiac question.",
      },
      {
        q: "Can Fetal Echocardiography detect heart rhythm issues (arrhythmias)?",
        a: "Yes — M-mode and pulsed-wave Doppler measure exact atrial and ventricular beats simultaneously to identify tachyarrhythmias, ectopic beats, or heart block.",
      },
    ],
  }),
  makeSvc({
    slug: "fetal-bpp",
    code: "OBS-24",
    name: "Fetal BPP",
    categoryId: "doppler-echo-bpp",
    gestationalWindow: "28–40 Weeks",
    trimesterTag: "3rd Trimester",
    tagline: "Manning Biophysical Profile (8/8) oxygenation & tone scoring",
    summary:
      "Structured 30-minute real-time ultrasound evaluation scoring four key fetal behaviors—breathing movements, gross body movement, muscular tone, and amniotic fluid pocket—to verify acute fetal oxygenation.",
    clinicalDetail:
      "Developed by Manning et al., Fetal BPP acts like an in-utero Apgar check. Each of the four ultrasound parameters earns 2 points (normal) or 0 points (absent) for a maximum ultrasound score of 8/8 (or 10/10 when paired with an OB/GYN NST strip), reassuring teams that fetal acid-base balance is healthy.",
    whyTimingMatters:
      "Ordered in high-risk third-trimester pregnancies, post-dated gestations (40w+), reduced movements, or non-reactive NST results to guide timely delivery decisions.",
    parametersEvaluated: [
      "Fetal breathing movements (≥30s, 2 pts)",
      "Gross body/limb movements (≥3, 2 pts)",
      "Fetal muscle flexion tone (2 pts)",
      "Amniotic fluid pocket (SDP ≥2 cm, 2 pts)",
      "Total Manning score out of 8/8",
    ],
    keyIndications: [
      "Non-reactive NST follow-up",
      "Decreased fetal movements",
      "Hypertension, GDM, FGR, or oligohydramnios",
      "Post-term (>40 weeks) monitoring",
    ],
    transducer: "Curvilinear 2–5 MHz Real-Time Obstetric Probe",
    guidelineStandard: "ACOG / Manning BPP (8/8) Scale",
    prepTag: "No Prep Needed",
    prepInstructions:
      "Eat a normal meal 1–2 hours prior to avoid sleepy fasting fetal states. Allow up to 30–40 minutes for quiet observation. Bring photo ID & prescription.",
    duration: "25–35 min",
    tat: "20–30 min",
    priceRange: "₹1,800 – ₹2,800",
    imageUrl: PREGNANCY_IMAGES.growthWellbeing,
    serviceFaqs: [
      {
        q: "What is a reassuring Fetal BPP score?",
        a: "An ultrasound BPP score of 8/8 (or 8/10–10/10 with NST) is reassuring and indicates normal acute fetal wellbeing.",
      },
      {
        q: "Why might Fetal BPP take up to 30 minutes?",
        a: "Babies naturally sleep in 20–40 minute cycles; we patiently observe through an active phase so normal breathing and movements aren't missed.",
      },
      {
        q: "Should I eat before a Fetal BPP?",
        a: "Yes! A regular meal or light snack before arriving helps gently wake the baby during the observation window.",
      },
    ],
  }),
  makeSvc({
    slug: "biophysical-profile",
    code: "OBS-25",
    name: "Biophysical Profile",
    categoryId: "doppler-echo-bpp",
    gestationalWindow: "28–40 Weeks",
    trimesterTag: "3rd Trimester",
    tagline: "Complete in-utero functional wellbeing & amniotic fluid score",
    summary:
      "Clinical Biophysical Profile scoring fetal breathing, movement, tone, and amniotic fluid pocket—optionally paired with Color Doppler velocimetry—for clear third-trimester risk stratification.",
    clinicalDetail:
      "Biophysical Profile translates complex central-nervous-system and placental physiology into an objective 0–8 score (each parameter clearly timed and documented on your MD-signed report), helping your gynecologist differentiate normal fetal sleep cycles from genuine stress.",
    whyTimingMatters:
      "Often scheduled weekly or twice-weekly during the final month for diabetes, preeclampsia, low fluid, or growth-restricted pregnancies.",
    parametersEvaluated: [
      "Diaphragmatic breathing episode duration",
      "Distinct trunk/limb movement count",
      "Active flexion-extension tone check",
      "Single deepest amniotic pocket (SDP)",
      "FHR baseline & optional UA Doppler",
    ],
    keyIndications: [
      "Weekly high-risk third-trimester protocol",
      "Evaluating low amniotic fluid (oligo)",
      "Reassurance after maternal fall/illness",
      "Assessing post-term delivery timing",
    ],
    transducer: "Curvilinear 2–5 MHz + Optional Color Doppler",
    guidelineStandard: "Manning Ultrasound BPP (8/8)",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting required. Stay hydrated, have a light meal before arrival, and carry your OB/GYN referral and any recent NST strip.",
    duration: "25–35 min",
    tat: "20–30 min",
    priceRange: "₹1,800 – ₹2,800",
    imageUrl: PREGNANCY_IMAGES.growthWellbeing,
    serviceFaqs: [
      {
        q: "What is the difference between Modified BPP and full BPP?",
        a: "Modified BPP pairs an NST with amniotic fluid (AFI/SDP); a full ultrasound BPP scores breathing, body movement, tone, and amniotic fluid together.",
      },
      {
        q: "What happens if the BPP score is 6/8?",
        a: "Your radiologist immediately shares the finding with your obstetrician, who may repeat the BPP shortly or pair it with an NST/Doppler depending on gestational week.",
      },
      {
        q: "Is Biophysical Profile safe to repeat weekly?",
        a: "Yes — ultrasound BPP uses zero radiation and is completely safe for repeated weekly surveillance in late pregnancy.",
      },
    ],
  }),
  makeSvc({
    slug: "bpp-scan",
    code: "OBS-26",
    name: "BPP Scan",
    categoryId: "doppler-echo-bpp",
    gestationalWindow: "28–40 Weeks",
    trimesterTag: "3rd Trimester",
    tagline: "Rapid-report BPP assessment for late-pregnancy reassurance",
    summary:
      "Focused BPP Scan providing an objective 8-point fetal oxygenation and wellbeing score alongside amniotic fluid measurement and immediate OB/GYN-ready digital reporting.",
    clinicalDetail:
      "Because late-pregnancy concerns cannot wait days for a report, every BPP Scan is personally observed by our MD Radiologist and delivered as a printed sheet plus WhatsApp PDF immediately upon completion—flagging any borderline score promptly.",
    whyTimingMatters:
      "Performed from 28–40+ weeks whenever clinicians want objective verification of acute fetal wellbeing beyond a simple heart-rate check.",
    parametersEvaluated: [
      "Fetal breathing (0 or 2 points)",
      "Fetal body movement (0 or 2 points)",
      "Fetal limb tone (0 or 2 points)",
      "Amniotic fluid SDP ≥2 cm (0 or 2 points)",
      "Cardiovascular FHR & presentation",
    ],
    keyIndications: [
      "OB/GYN BPP order after 32 weeks",
      "Borderline NST or reduced movement",
      "Monitoring GDM / PIH near term",
      "Pre-induction wellbeing clearance",
    ],
    transducer: "Curvilinear 2–5 MHz Real-Time Obstetric Suite",
    guidelineStandard: "Manning BPP / ACOG Guideline",
    prepTag: "No Prep Needed",
    prepInstructions:
      "Eat normally before the scan; no full bladder required. Bring your antenatal card, photo ID, and doctor's prescription.",
    duration: "25–35 min",
    tat: "20–30 min",
    priceRange: "₹1,800 – ₹2,800",
    imageUrl: PREGNANCY_IMAGES.heroSuite,
    serviceFaqs: [
      {
        q: "Does a BPP Scan replace my obstetrician's NST?",
        a: "They complement each other! Your obstetrician interprets the ultrasound BPP score (out of 8) alongside an NST tracing (adding 2 points for 10/10 total) when needed.",
      },
      {
        q: "How soon will I receive the BPP Scan score?",
        a: "Immediately upon completion — printed copy plus digital WhatsApp PDF within 20–30 minutes.",
      },
      {
        q: "Can Growth + Doppler + BPP be combined in one visit?",
        a: "Yes — we seamlessly combine all three when ordered by your obstetrician, saving extra visits and offering bundled pricing.",
      },
    ],
  }),

  // ── CAT 06: HIGH-RISK, TWIN / MULTIPLE & FETAL MEDICINE SCANS (4) ────────
  makeSvc({
    slug: "high-risk-pregnancy-scan",
    code: "OBS-27",
    name: "High Risk Pregnancy Scan",
    categoryId: "high-risk-twins",
    gestationalWindow: "6–40 Weeks",
    trimesterTag: "Specialist Care",
    tagline: "Tailored maternal-fetal surveillance for complex pregnancies",
    summary:
      "Extended consultant-supervised imaging uniting detailed anatomy, growth velocity curves, multi-vessel Color Doppler, cervical length, and BPP tailored for GDM, hypertension, thyroid, IVF, or prior pregnancy loss.",
    clinicalDetail:
      "High-risk pregnancies deserve calm, unhurried, specialist attention. Our MD Radiologists coordinate directly with your obstetrician, diabetologist, or perinatologist—tracking subtle trends across archived visits so timely preventive adjustments safeguard mother and baby.",
    whyTimingMatters:
      "Customized surveillance cadences (e.g., uterine Doppler at 11–13+6w & 20w, fetal echo at 22–26w, bi-weekly growth/Doppler from 28w) markedly improve outcomes in complex gestations.",
    parametersEvaluated: [
      "Risk-tailored growth & structural review",
      "Multi-vessel Doppler (UA, MCA, CPR, UtA)",
      "Placental morphology & accreta screening",
      "Cervical length & BPP (as indicated)",
      "Direct OB/GYN care-plan coordination",
    ],
    keyIndications: [
      "Gestational or pre-existing diabetes / HTN",
      "IVF, advanced maternal age, or Rh-negative",
      "Prior preeclampsia, FGR, or preterm delivery",
      "Autoimmune (SLE/APS) or thyroid conditions",
    ],
    transducer: "Full High-Def Obstetric + Spectral Doppler + TVS",
    guidelineStandard: "SMFM / ISUOG High-Risk Care",
    prepTag: "Comfortably Full / None",
    prepInstructions:
      "Bring your complete medical file (sugar/BP logs, prior scan reports, medications), valid government photo ID, and OB/GYN prescription.",
    duration: "30–45 min",
    tat: "30–45 min",
    priceRange: "₹2,800 – ₹5,500",
    popular: true,
    imageUrl: PREGNANCY_IMAGES.highRiskTwins,
    serviceFaqs: [
      {
        q: "What makes a pregnancy qualify for a High Risk Pregnancy Scan?",
        a: "Factors include high blood pressure/preeclampsia, diabetes, twins/multiples, IVF, maternal age ≥35, autoimmune disorders, prior preterm loss, low placenta, or suspected growth restriction.",
      },
      {
        q: "Will your radiologist speak with my obstetrician if needed?",
        a: "Yes — urgent Doppler, cervical, fluid, or growth alerts are promptly communicated directly to your referring OB/GYN.",
      },
      {
        q: "Are serial High Risk scans archived for side-by-side comparison?",
        a: "Yes, all measurements, centiles, and Doppler waveforms are stored securely in our PACS so every visit builds on prior baseline data.",
      },
    ],
  }),
  makeSvc({
    slug: "multiple-pregnancy-scan",
    code: "OBS-28",
    name: "Multiple Pregnancy Scan",
    categoryId: "high-risk-twins",
    gestationalWindow: "6–38 Weeks",
    trimesterTag: "Twins / Multiples",
    tagline: "Chorionicity, separate fetal labeling & discordant growth tracking",
    summary:
      "Dedicated extended-time imaging for twins, triplets, or higher-order gestations documenting chorionicity/amnionicity (DCDA/MCDA/MCMA), individualized Twin A/B growth charts, fluid pockets, and TTTS Doppler screening.",
    clinicalDetail:
      "Multiple pregnancies require meticulous fetal labeling (Twin 1/Twin 2 with presenting/membrane landmarks) so each baby is tracked consistently across every visit. Early determination of shared vs separate placentas sets the entire downstream screening schedule.",
    whyTimingMatters:
      "Monochorionic twins share a single placenta and require fortnightly scans from 16 weeks onward to screen early for twin-to-twin transfusion syndrome (TTTS) and selective FGR.",
    parametersEvaluated: [
      "Chorionicity & amnionicity (lambda/T sign)",
      "Consistent Twin A / Twin B labeling",
      "Individualized biometry & weight discordance %",
      "Maximum vertical pocket (MVP) per sac",
      "Paired umbilical/MCA Doppler & cervix",
    ],
    keyIndications: [
      "Confirmed twins, triplets, or higher order",
      "Fertility / IVF multiple gestation",
      "Monitoring inter-twin weight discordance",
      "Screening monochorionic TTTS / TAPS",
    ],
    transducer: "Extended Curvilinear 2–5 MHz + Spectral Doppler",
    guidelineStandard: "ISUOG Twin / Multiple Guideline",
    prepTag: "Comfortably Full / None",
    prepInstructions:
      "No fasting needed; allow 40–60 minutes for thorough individual evaluation of each baby. Carry valid photo ID, prescription, and all earlier scan records.",
    duration: "40–60 min",
    tat: "35–50 min",
    priceRange: "₹3,200 – ₹6,000",
    imageUrl: PREGNANCY_IMAGES.highRiskTwins,
    serviceFaqs: [
      {
        q: "When is the best time to confirm chorionicity in multiple pregnancy?",
        a: "Before 14 weeks (ideally 11–13+6w). The lambda sign (dichorionic) vs T-sign (monochorionic) is clearest in the first trimester.",
      },
      {
        q: "How often do twin/multiple pregnancies need scans?",
        a: "DCDA twins are typically scanned every 4 weeks after 24 weeks; MCDA twins require closer every-2-week checks from 16 weeks onward to monitor TTTS safely.",
      },
      {
        q: "Why does the report calculate weight discordance percentage?",
        a: "It compares the weight gap between the larger and smaller baby; significant discordance (>20%) prompts closer Doppler and OB/GYN surveillance.",
      },
    ],
  }),
  makeSvc({
    slug: "twin-pregnancy-scan",
    code: "OBS-29",
    name: "Twin Pregnancy Scan",
    categoryId: "high-risk-twins",
    gestationalWindow: "6–38 Weeks",
    trimesterTag: "Twin Specialist",
    tagline: "Dedicated DCDA / MCDA twin growth, anatomy & Doppler care",
    summary:
      "Tailored twin-specific ultrasound protocol covering chorionicity confirmation, dual NT/Level 2 anatomy surveys, inter-twin fluid and weight discordance tracking, TTTS screening, and cervical length monitoring.",
    clinicalDetail:
      "Our radiologists allocate double the standard appointment window for every Twin Pregnancy Scan—capturing dedicated biometry, heart rate, fluid deepest pocket, placental cord insertion, and presentation separately for Twin A and Twin B in crisp, side-by-side comparison reports.",
    whyTimingMatters:
      "Early chorionicity mapping (<14w) and structured second/third-trimester surveillance detect shared-placenta imbalances and preterm cervical shortening well before complications arise.",
    parametersEvaluated: [
      "DCDA vs MCDA vs MCMA membrane typing",
      "Twin A & Twin B individual anatomy & NT",
      "Inter-twin EFW discordance % calculation",
      "Separate deepest fluid pocket & bladder check",
      "Dual Doppler studies & cervical length",
    ],
    keyIndications: [
      "Twin early viability, NT & Level 2 scans",
      "Fortnightly MCDA TTTS monitoring",
      "Monthly DCDA twin growth velocity",
      "Pre-delivery twin presentation mapping",
    ],
    transducer: "High-Res Obstetric Probe + Color Doppler + TVS",
    guidelineStandard: "ISUOG Twin Surveillance Protocol",
    prepTag: "Comfortably Full / None",
    prepInstructions:
      "Eat a light meal before arrival and wear comfortable two-piece clothing. Bring prior twin labeling sheets, valid government photo ID, and OB/GYN prescription.",
    duration: "40–60 min",
    tat: "35–50 min",
    priceRange: "₹3,000 – ₹5,800",
    imageUrl: PREGNANCY_IMAGES.highRiskTwins,
    serviceFaqs: [
      {
        q: "How does a Twin Pregnancy Scan check for TTTS?",
        a: "In monochorionic (MCDA) twins, we measure each baby's deepest fluid pocket (MVP), urinary bladder filling, and umbilical/MCA Doppler to spot fluid imbalance early.",
      },
      {
        q: "Do I get separate measurements for both babies?",
        a: "Yes — your report clearly tabulates Twin A (presenting) and Twin B metrics side by side, along with presentations and discordance %.",
      },
      {
        q: "Is Cervical Length Scan recommended for twin pregnancies?",
        a: "Yes — twins carry higher preterm-delivery likelihood, so clinicians frequently check cervical length around 16–24 weeks.",
      },
    ],
  }),
  makeSvc({
    slug: "fetal-medicine-scan",
    code: "OBS-30",
    name: "Fetal Medicine Scan",
    categoryId: "high-risk-twins",
    gestationalWindow: "11–40 Weeks",
    trimesterTag: "Perinatology",
    tagline: "Expert maternal-fetal diagnostic imaging & genetic correlation",
    summary:
      "Consultant-level Fetal Medicine Scan integrating FMF first-trimester screening, extended neurosonography, cardiac outflow views, multi-vessel Doppler, and multi-disciplinary OB/GYN & genetics correlation.",
    clinicalDetail:
      "Referred when standard scans raise subtle questions—or for families seeking the highest tier of prenatal diagnostic precision—our Fetal Medicine Scan evaluates complex anatomy, soft markers, placental disorders, and fetal hemodynamics calmly and thoroughly, with compassionate counseling on next steps.",
    whyTimingMatters:
      "Prompt specialist evaluation minimizes anxious waiting periods and gives expectant parents and obstetricians clear, evidence-backed guidance on targeted testing (e.g., Fetal Echo, NIPT, or closer follow-up).",
    parametersEvaluated: [
      "Detailed FMF / ISUOG targeted evaluation",
      "Extended fetal brain & cardiac planes",
      "Soft-marker & genetic risk correlation",
      "Uterine, UA, MCA, CPR & DV Dopplers",
      "Second-opinion imaging & OB consult note",
    ],
    keyIndications: [
      "Second opinion after borderline outside scan",
      "Positive Dual/Quad Marker or NIPT result",
      "Suspected fetal structural or cardiac variant",
      "Complex high-risk or monochorionic twins",
    ],
    transducer: "High-End GE Voluson / Philips EPIQ Fetal Medicine Suite",
    guidelineStandard: "FMF UK / ISUOG Specialist Tier",
    prepTag: "No Prep Needed",
    prepInstructions:
      "Carry your entire pregnancy dossier (all prior scans, images, Dual/Quad/NIPT/genetics labs, medications), original photo ID, and specialist referral letter.",
    duration: "35–55 min",
    tat: "35–60 min",
    priceRange: "₹3,500 – ₹6,500",
    popular: true,
    imageUrl: PREGNANCY_IMAGES.highRiskTwins,
    serviceFaqs: [
      {
        q: "When should I book a Fetal Medicine Scan?",
        a: "Whenever your obstetrician requests a specialist second opinion, after an abnormal blood screening test, for suspected structural/cardiac variants, or in complex high-risk/twin pregnancies.",
      },
      {
        q: "Can I bring outside ultrasound reports for review?",
        a: "Yes — bringing prior printed plates, CDs, and lab reports allows our senior specialist to perform focused comparative correlation.",
      },
      {
        q: "Is genetic counselling coordination available if needed?",
        a: "Yes — our diagnostic ecosystem coordinates seamlessly with molecular genetics specialists and your OB/GYN whenever follow-up genetic evaluation is indicated.",
      },
    ],
  }),
];

// ── GESTATIONAL TIMELINE MILESTONES (INTERACTIVE 6-STAGE ROADMAP) ────────────
export const PREGNANCY_TIMELINE_MILESTONES: PregnancyTimelineMilestone[] = [
  {
    id: "wk-6-10",
    weeks: "6–10w",
    title: "Early Viability & Dating",
    desc: "Confirm intrauterine location, fetal heartbeat, singleton vs twin count, and lock accurate EDD.",
    serviceIds: ["early-pregnancy-scan", "viability-scan", "dating-scan"],
  },
  {
    id: "wk-11-14",
    weeks: "11–13+6w",
    title: "NT & First-Trim Screening",
    desc: "FMF-aligned Nuchal Translucency, nasal bone, early anatomy, chorionicity & Dual Marker pairing.",
    serviceIds: ["nt-scan", "first-trimester-scan", "pregnancy-dating-scan"],
  },
  {
    id: "wk-16-24",
    weeks: "16–24w",
    title: "Cervical Length Check",
    desc: "Gold-standard TVS endocervical canal measurement to assess preterm risk and guide support.",
    serviceIds: ["cervical-length-scan", "second-trimester-scan"],
  },
  {
    id: "wk-18-22",
    weeks: "18–22w",
    title: "Level 2 Anomaly / Target",
    desc: "Complete head-to-toe organ morphology audit: brain, face, spine, heart, kidneys, limbs & placenta.",
    serviceIds: ["anomaly-scan", "level-2-scan", "targeted-anomaly-scan"],
  },
  {
    id: "wk-22-28",
    weeks: "22–28w",
    title: "Fetal Echo & High-Risk",
    desc: "Dedicated cardiac valves, arches & rhythm audit alongside specialist fetal medicine checks.",
    serviceIds: ["fetal-echocardiography", "fetal-medicine-scan", "twin-pregnancy-scan"],
  },
  {
    id: "wk-28-40",
    weeks: "28–40w",
    title: "Growth, Doppler & BPP",
    desc: "Serial weight centiles, amniotic fluid, presentation, placental Doppler perfusion & 8/8 BPP.",
    serviceIds: ["growth-scan", "fetal-doppler", "biophysical-profile"],
  },
];

// ── 4 FEATURED OBSTETRIC & FETAL MEDICINE PACKAGES ───────────────────────────
export const FEATURED_OBSTETRIC_PACKAGES: PregnancyFeaturedPackage[] = [
  {
    id: 'pkg-nt-screening',
    code: 'PREG-PKG-NT',
    topPillLabel: '11w 0d – 13w 6d',
    title: 'NT Scan + Uterine Doppler',
    subtitle:
      'FMF UK-aligned Nuchal Translucency, nasal bone, CRL dating, early anatomy & preeclampsia uterine artery PI check.',
    price: '2,200',
    offerPrice: 2200,
    mrp: '3,200',
    mrpPrice: 3200,
    savings: '1,000',
    savingsPercent: 31,
    discountBadge: '31% OFF',
    tat: 'Report in 30–45 min',
    tags: ['FMF UK', 'NASAL BONE', 'CRL'],
    imageUrl: PREGNANCY_IMAGES.earlyNtConsole,
    imageAlt: 'NT Scan and First Trimester Ultrasound Console',
    highlights: [
      'Mid-sagittal NT measurement & nasal bone check',
      'Locked EDD via precise CRL (45–84 mm)',
      'Ductus venosus & uterine artery Doppler option',
      'Dual Marker blood coordination on same visit',
    ],
    bookingName: 'NT Scan',
  },
  {
    id: 'pkg-level2-anomaly',
    code: 'PREG-PKG-L2',
    topPillLabel: '18–22 Weeks • Popular',
    title: 'Level 2 Targeted Anomaly Scan',
    subtitle:
      'Complete ISUOG/AIUM head-to-toe fetal anatomy survey covering brain, face, spine, heart outflows, kidneys, limbs & cervix.',
    price: '2,800',
    offerPrice: 2800,
    mrp: '4,200',
    mrpPrice: 4200,
    savings: '1,400',
    savingsPercent: 33,
    discountBadge: '33% OFF',
    tat: 'Report in 30–45 min',
    popular: true,
    tags: ['TIFFA', 'LEVEL 2', 'DOPPLER'],
    imageUrl: PREGNANCY_IMAGES.anomalyConsult,
    imageAlt: 'Level 2 Targeted Anomaly Scan Consultation',
    highlights: [
      '25+ ISUOG organ & cardiac outflow viewpoints',
      'Soft-marker review synced with Dual/Quad labs',
      'Placental site, 3-vessel cord & uterine PI',
      'Female MD radiologist & chaperone available',
    ],
    bookingName: 'Level 2 Scan',
  },
  {
    id: 'pkg-growth-doppler-bpp',
    code: 'PREG-PKG-GDB',
    topPillLabel: '28–40 Weeks',
    title: 'Growth + Fetal Doppler + BPP',
    subtitle:
      'Complete third-trimester wellbeing triad combining Hadlock EFW weight centile, umbilical/MCA Doppler & Manning 8/8 BPP.',
    price: '3,400',
    offerPrice: 3400,
    mrp: '5,000',
    mrpPrice: 5000,
    savings: '1,600',
    savingsPercent: 32,
    discountBadge: '32% OFF',
    tat: 'Report in 30–45 min',
    tags: ['EFW CENTILE', 'DOPPLER', 'BPP 8/8'],
    imageUrl: PREGNANCY_IMAGES.growthWellbeing,
    imageAlt: 'Third Trimester Growth, Doppler and BPP Ultrasound',
    highlights: [
      'Hadlock weight, growth curve & presentation',
      'UA, MCA & CPR placental oxygenation ratios',
      'Timed 8/8 Biophysical Profile wellbeing score',
      'Four-quadrant AFI & cord-loop check',
    ],
    bookingName: 'Fetal Doppler',
  },
  {
    id: 'pkg-fetal-echo-specialist',
    code: 'PREG-PKG-ECHO',
    topPillLabel: '22–28 Weeks',
    title: 'Fetal Echo / Specialist Review',
    subtitle:
      'Dedicated high-resolution fetal heart chamber, valve, arch & rhythm echocardiography with Color/PW/M-mode Doppler.',
    price: '3,500',
    offerPrice: 3500,
    mrp: '5,200',
    mrpPrice: 5200,
    savings: '1,700',
    savingsPercent: 33,
    discountBadge: '33% OFF',
    tat: 'Report in 30–45 min',
    tags: ['FETAL ECHO', '4CH / 3VV', 'RHYTHM'],
    imageUrl: PREGNANCY_IMAGES.dopplerEcho,
    imageAlt: 'Fetal Echocardiography Color Doppler Workstation',
    highlights: [
      '4-chamber, LVOT, RVOT, 3VV & arches',
      'M-mode / PW Doppler rhythm verification',
      'Recommended for diabetes, IVF & family CHD',
      'Senior MD Radiologist signed plate dossier',
    ],
    bookingName: 'Fetal Echocardiography',
  },
];

// ── INTERACTIVE MATERNAL SCENARIO MATCHER (6 SCENARIOS) ──────────────────────
export const MATERNAL_SCENARIO_MATCHER: MaternalScenarioItem[] = [
  {
    id: "just-positive",
    code: "M01",
    tag: "5–10 Weeks",
    title: "Newly Pregnant / Confirming Heartbeat & Due Date",
    desc: "Positive urine test, unsure LMP date, light spotting, IVF conception, or wanting reassurance.",
    matchHint: "Maps to Early, Viability & Dating Scans",
    recommendedSlugs: ["early-pregnancy-scan", "viability-scan", "dating-scan"],
    prepTip: "Lightly full bladder (2 glasses of water); carry photo ID & prescription.",
  },
  {
    id: "nt-window",
    code: "M02",
    tag: "11–13+6 Weeks",
    title: "First-Trimester NT & Chromosomal Screening",
    desc: "Scheduled NT + nasal bone check paired with Dual Marker blood test & early dating.",
    matchHint: "Maps to NT, First Trimester & Dating Scans",
    recommendedSlugs: ["nt-scan", "first-trimester-scan", "pregnancy-dating-scan"],
    prepTip: "Book strictly between 11w 0d and 13w 6d (CRL 45–84 mm). No fasting needed.",
  },
  {
    id: "anomaly-window",
    code: "M03",
    tag: "18–22 Weeks",
    title: "Mid-Pregnancy Detailed Organ Anatomy Survey",
    desc: "Doctor ordered Anomaly Scan, Target (TIFFA) Scan, Level 2 Scan, or Cervical Length.",
    matchHint: "Maps to Anomaly, Level 2 & Cervical Length",
    recommendedSlugs: ["anomaly-scan", "level-2-scan", "target-scan", "cervical-length-scan"],
    prepTip: "No fasting or full bladder for Level 2. Empty bladder if TVS Cervical Length is added.",
  },
  {
    id: "third-trim-growth",
    code: "M04",
    tag: "28–40 Weeks",
    title: "Tracking Baby's Weight, Fluid, Position & Wellbeing",
    desc: "Routine 32w/36w check, reduced movements, or checking head-down lie before delivery.",
    matchHint: "Maps to Growth, Weight, Wellbeing & BPP",
    recommendedSlugs: ["growth-scan", "fetal-weight-estimation", "fetal-wellbeing-scan", "bpp-scan"],
    prepTip: "Eat normally before arriving; a light snack helps show active fetal movements.",
  },
  {
    id: "doppler-echo",
    code: "M05",
    tag: "Cardiac & Flow",
    title: "Placental Blood Flow, BP/Diabetes or Fetal Heart Echo",
    desc: "Fetal Echo for diabetes/IVF/CHD history, or Doppler PI/RI & BPP for BP or small baby.",
    matchHint: "Maps to Fetal Echo, Doppler & BPP Scans",
    recommendedSlugs: ["fetal-echocardiography", "fetal-doppler", "biophysical-profile"],
    prepTip: "Bring prior Level 2 & growth reports for trend comparisons. Zero radiation.",
  },
  {
    id: "twins-highrisk",
    code: "M06",
    tag: "Twins / High-Risk",
    title: "Twin / Multiple Pregnancy or Specialist Second Opinion",
    desc: "DCDA/MCDA twins, abnormal marker screen, prior loss, or complex maternal-fetal care.",
    matchHint: "Maps to Twin, Multiple & Fetal Medicine",
    recommendedSlugs: ["twin-pregnancy-scan", "multiple-pregnancy-scan", "high-risk-pregnancy-scan", "fetal-medicine-scan"],
    prepTip: "Allow 40–60 min unhurried slot. Bring your entire pregnancy scan & lab folder.",
  },
];

// ── 10-ROW TRIMESTER & SPECIALTY COMPARISON MATRIX ───────────────────────────
export const TRIMESTER_COMPARISON_ROWS: TrimesterComparisonRow[] = [
  {
    parameter: "Ideal Gestational Window",
    early: "6–10 Weeks",
    nt: "11w 0d–13w 6d",
    level2: "18–22 Weeks",
    growthDoppler: "28–40 Weeks",
    echoBpp: "22–28w / 28–40w",
    twins: "Every 2–4w",
  },
  {
    parameter: "Primary Guideline",
    early: "SRU Early Preg",
    nt: "FMF UK Protocol",
    level2: "ISUOG / AIUM L2",
    growthDoppler: "Hadlock / ISUOG",
    echoBpp: "AHA / Manning",
    twins: "ISUOG Twin Guide",
  },
  {
    parameter: "Radiation Exposure",
    early: "Zero (Safe)",
    nt: "Zero (Safe)",
    level2: "Zero (Safe)",
    growthDoppler: "Zero (Safe)",
    echoBpp: "Zero (Safe)",
    twins: "Zero (Safe)",
  },
  {
    parameter: "Color Doppler Included",
    early: "As Needed",
    nt: "DV / UtA Option",
    level2: "included",
    growthDoppler: "included",
    echoBpp: "included",
    twins: "included",
  },
  {
    parameter: "Fasting Requirement",
    early: "None",
    nt: "None",
    level2: "None",
    growthDoppler: "None",
    echoBpp: "None (Snack OK)",
    twins: "None",
  },
  {
    parameter: "Urinary Bladder Prep",
    early: "Light / Empty TVS",
    nt: "Light / None",
    level2: "Normal (None)",
    growthDoppler: "Normal (None)",
    echoBpp: "Normal (None)",
    twins: "Normal / Empty TVS",
  },
  {
    parameter: "PCPNDT Form F & Photo ID",
    early: "Mandatory",
    nt: "Mandatory",
    level2: "Mandatory",
    growthDoppler: "Mandatory",
    echoBpp: "Mandatory",
    twins: "Mandatory",
  },
  {
    parameter: "Typical Scan Duration",
    early: "15–20 min",
    nt: "20–30 min",
    level2: "30–45 min",
    growthDoppler: "20–35 min",
    echoBpp: "25–45 min",
    twins: "40–60 min",
  },
  {
    parameter: "MD Report Turnaround",
    early: "20–30 min",
    nt: "30–45 min",
    level2: "30–45 min",
    growthDoppler: "20–45 min",
    echoBpp: "20–45 min",
    twins: "35–50 min",
  },
  {
    parameter: "Indicative Tariff Range",
    early: "₹1,400+",
    nt: "₹2,200+",
    level2: "₹2,800+",
    growthDoppler: "₹1,800+",
    echoBpp: "₹1,800–₹3,500+",
    twins: "₹3,000+",
  },
];

// ── 8-STEP PATIENT JOURNEY ───────────────────────────────────────────────────
export const MATERNAL_WORKFLOW_STEPS: MaternalWorkflowStep[] = [
  {
    code: "01",
    phase: "Booking",
    title: "Select Milestone & Window",
    desc: "Book your exact gestational scan (e.g., 11–13+6w NT or 18–22w Level 2) via phone or WhatsApp.",
    metric: "Same-Day Slots",
    iconKey: "calendar",
  },
  {
    code: "02",
    phase: "Documents",
    title: "Photo ID & Prescription",
    desc: "Bring valid government photo ID & OB/GYN referral slip for quick PCPNDT Form F registration.",
    metric: "100% Compliant",
    iconKey: "shield",
  },
  {
    code: "03",
    phase: "Comfort",
    title: "Private Maternal Suite",
    desc: "Unhurried, spotless scan room with bolstered pillows, warmed hypoallergenic gel & chaperone.",
    metric: "Female MD Option",
    iconKey: "heart",
  },
  {
    code: "04",
    phase: "Imaging",
    title: "ALARA-Safe HD Scanning",
    desc: "High-definition B-mode, Harmonic & brief Color Doppler presets adhering strictly to fetal safety.",
    metric: "Zero Radiation",
    iconKey: "radio",
  },
  {
    code: "05",
    phase: "Checklist",
    title: "FMF / ISUOG Protocol",
    desc: "Every mandated plane, NT caliper, structural organ view, or twin label verified systematically.",
    metric: "25+ Checkpoints",
    iconKey: "target",
  },
  {
    code: "06",
    phase: "Metrics",
    title: "Biometry & Doppler Charts",
    desc: "Hadlock weight centiles, AFI, cervical length & UA/MCA PI ratios plotted against prior scans.",
    metric: "PACS Archived",
    iconKey: "activity",
  },
  {
    code: "07",
    phase: "Sign-Off",
    title: "MD Radiologist Review",
    desc: "Structured antenatal report verified and digitally signed by senior MD/DNB Radiologist.",
    metric: "Clinician-Ready",
    iconKey: "stethoscope",
  },
  {
    code: "08",
    phase: "Delivery",
    title: "Print + WhatsApp PDF",
    desc: "Receive annotated plate dossier plus instant digital PDF report within 20–45 minutes.",
    metric: "20–45 Min TAT",
    iconKey: "file",
  },
];

// ── PREPARATION PROTOCOLS & INTERACTIVE PCPNDT CHECKLIST ─────────────────────
export const OBSTETRIC_PREP_PROTOCOLS: ObstetricPrepProtocol[] = [
  {
    group: "Mandatory PCPNDT Docs",
    scans: "All 30 Pregnancy & Fetal Medicine Scans",
    rule: "Original government photo ID (Aadhaar, PAN, Passport, or Voter ID) plus signed OB/GYN prescription with registration number are legally required for Form F.",
    badgeClass: "bg-rose-50 text-rose-900 border-rose-200",
  },
  {
    group: "Lightly Full Bladder",
    scans: "Early Pregnancy (<10w), Dating & NT Scan (Abdominal)",
    rule: "Drink 2–3 glasses of plain water 45 minutes before arrival. Do NOT overfill to discomfort. No fasting is required.",
    badgeClass: "bg-pink-50 text-pink-900 border-pink-200",
  },
  {
    group: "Completely Empty Bladder",
    scans: "Cervical Length Scan (TVS) & Early Transvaginal Scan",
    rule: "Empty your bladder right before entering the room so the sterile-sheathed TVS probe gives crystal-clear, comfortable measurements.",
    badgeClass: "bg-purple-50 text-purple-900 border-purple-200",
  },
  {
    group: "Normal Meal / No Fasting",
    scans: "Level 2 Anomaly, Fetal Echo, Growth, Doppler & BPP",
    rule: "Eat normally and stay hydrated — a light snack 1 hour prior often encourages reassuring active fetal movement during Anomaly & BPP checks.",
    badgeClass: "bg-emerald-50 text-emerald-900 border-emerald-200",
  },
  {
    group: "No Abdominal Oils / Creams",
    scans: "All Abdominal Obstetric & Twin Scans",
    rule: "Skip thick stretch-mark oils, lotions, or powders on the belly the morning of your scan — they can reduce acoustic gel clarity.",
    badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
  },
];

export const PRE_SCAN_PCPNDT_CHECKLIST: PreScanPcpndtChecklistItem[] = [
  {
    id: "ob-id",
    badge: "Mandatory",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    title: "Original Government Photo ID (Aadhaar / Passport / PAN)",
    desc: "Legally mandatory under the PCPNDT Act for every expectant mother before obstetric scanning.",
  },
  {
    id: "ob-rx",
    badge: "Mandatory",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    title: "Signed OB/GYN Prescription (with Reg. Number)",
    desc: "Required for Form F documentation and confirms the exact gestational scan ordered.",
  },
  {
    id: "ob-prior",
    badge: "Trend Check",
    badgeClass: "bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200",
    title: "All Previous Scan Reports & Dual/Quad/NIPT Labs",
    desc: "Enables exact dating consistency, interval growth velocity plotting & twin-label tracking.",
  },
  {
    id: "ob-bladder",
    badge: "Prep Window",
    badgeClass: "bg-pink-50 text-pink-800 border-pink-200",
    title: "Bladder Status Matched to Gestational Week",
    desc: "Lightly full before 12w abdominal; empty for TVS Cervical Length; normal comfort after 16w.",
  },
  {
    id: "ob-meal",
    badge: "Comfort",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    title: "Normal Light Meal & Hydration (Never Fast)",
    desc: "Keeps expectant mothers comfortable and supports reassuring fetal activity for Level 2 & BPP.",
  },
  {
    id: "ob-attire",
    badge: "Clarity",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    title: "Loose Two-Piece Outfit & Skip Belly Oils/Lotions",
    desc: "Ensures quick gentle access and sharpest high-frequency ultrasound probe contact.",
  },
];

// ── REPORTING STANDARDS & ANONYMIZED SAMPLE REPORTS ──────────────────────────
export const FETAL_REPORTING_STANDARDS: FetalReportingStandard[] = [
  {
    code: "01",
    tag: "11–13+6w",
    title: "FMF UK First Trimester",
    desc: "Mid-sagittal NT calipers, CRL (45–84 mm), nasal bone, ductus venosus & uterine artery PI ready for Dual Marker software.",
    footer: "Chromosomal Precision",
  },
  {
    code: "02",
    tag: "18–22w",
    title: "ISUOG Level 2 Checklist",
    desc: "25+ documented structural views spanning CNS, face, spine, 4CH/outflows, kidneys, diaphragm, limbs & cord vessels.",
    footer: "Morphology Gold Standard",
  },
  {
    code: "03",
    tag: "24–40w",
    title: "Hadlock Growth & Doppler",
    desc: "BPD/HC/AC/FL centile curves, EFW in grams/kg, umbilical/MCA/CPR indices & four-quadrant amniotic fluid index (AFI).",
    footer: "Velocity Tracked",
  },
  {
    code: "04",
    tag: "28–40w",
    title: "Manning BPP (8/8 Scale)",
    desc: "Objective 0–2 point scoring for breathing, movement, muscle tone & SDP pocket — trusted for term delivery readiness.",
    footer: "OB/GYN Ready",
  },
];

export const SAMPLE_OBSTETRIC_REPORTS: SampleObstetricReport[] = [
  {
    id: "rpt-nt",
    tabLabel: "NT Scan (12w 4d)",
    code: "SAMPLE • OBS-11",
    modality: "First Trimester NT & Nasal Bone Screening (FMF Aligned)",
    ga: "12 Weeks 4 Days (by CRL 62.4 mm)",
    findings: [
      {
        label: "Viability & FHR",
        text: "Single live intrauterine fetus in active posture. Regular cardiac pulsation documented at 158 bpm.",
      },
      {
        label: "NT & Nasal Bone",
        text: "Neutral mid-sagittal profile obtained. Nuchal Translucency (NT) measures 1.5 mm (normal for CRL). Fetal nasal bone is clearly visualized and present.",
      },
      {
        label: "Early Anatomy Screen",
        text: "Cranial vault symmetry, butterfly choroid plexus, stomach bubble, urinary bladder, abdominal cord entry, and all four limbs visualized normally.",
      },
      {
        label: "Doppler & Placenta",
        text: "Developing placenta posterior, not covering os. Ductus venosus shows positive a-wave. Mean uterine artery PI: 1.48 (normal range).",
      },
    ],
    impression:
      "Single live intrauterine gestation of 12w 4d with normal NT (1.5 mm) and present nasal bone. Correlate with Dual Marker biochemistry. Next milestone: Level 2 Anomaly Scan at 19–20 weeks.",
    signedBy: "Dr. Prathibha Patil • MBBS, MD, DNB (MMC 61719)",
  },
  {
    id: "rpt-anomaly",
    tabLabel: "Level 2 Anomaly (20w 2d)",
    code: "SAMPLE • OBS-15",
    modality: "Level 2 Targeted Anomaly Scan (ISUOG / AIUM Protocol)",
    ga: "20 Weeks 2 Days (Synced to 1st Trim EDD)",
    findings: [
      {
        label: "CNS, Face & Spine",
        text: "Normal cranial contour, lateral ventricles (6.1 mm), CSP, cerebellum & cisterna magna. Intact upper lip, orbits & profile. Spine intact along full length in sagittal & axial views.",
      },
      {
        label: "Thorax & Heart",
        text: "Normal situs solitus, four-chamber symmetry, intact crux, crossing LVOT/RVOT outflow tracts & normal 3-vessel trachea view. Regular heart rate 146 bpm.",
      },
      {
        label: "Abdomen & Kidneys",
        text: "Normal diaphragm, stomach bubble, anterior abdominal wall cord insertion (3-vessel cord), bilateral normal kidneys without pelviectasis, and normal urinary bladder.",
      },
      {
        label: "Limbs, Placenta & Cervix",
        text: "All four extremities visualized with normal long-bone ratios. Placenta anterior, fundal, clear of internal os. Closed cervical length: 34 mm. Amniotic fluid normal.",
      },
    ],
    impression:
      "Single live intrauterine gestation (20w 2d) with no gross structural anomaly detected on ISUOG Level 2 survey. Normal amniotic fluid & cervical length. Next milestone: Growth Scan at 28–32 weeks.",
    signedBy: "Dr. Prathibha Patil • MBBS, MD, DNB (MMC 61719)",
  },
  {
    id: "rpt-growth-doppler",
    tabLabel: "Growth + Doppler + BPP",
    code: "SAMPLE • OBS-16 / OBS-21 / OBS-24",
    modality: "Third Trimester Growth, Fetal Doppler & BPP (34w 1d)",
    ga: "34 Weeks 1 Day (Cephalic Presentation)",
    findings: [
      {
        label: "Biometry & Weight",
        text: "BPD 85.1 mm • HC 312 mm • AC 298 mm • FL 66.4 mm. Estimated Fetal Weight (Hadlock): 2,290 g (±10%) — tracking harmoniously on the 48th centile.",
      },
      {
        label: "Fluid & Placenta",
        text: "Four-quadrant Amniotic Fluid Index (AFI): 13.4 cm (SDP 4.6 cm — normal). Placenta anterior Grade II, well away from internal os.",
      },
      {
        label: "Color Doppler",
        text: "Umbilical Artery PI: 0.89 (normal forward end-diastolic flow). Middle Cerebral Artery PI: 1.72. Cerebroplacental Ratio (CPR): 1.93 (normal — no brain sparing).",
      },
      {
        label: "Manning BPP Score",
        text: "Breathing: 2/2 • Movement: 2/2 • Tone: 2/2 • Amniotic Fluid: 2/2. Total Ultrasound BPP Score: 8/8 (Reassuring).",
      },
    ],
    impression:
      "Single live cephalic fetus (34w 1d), EFW 2,290 g (48th centile), normal AFI, healthy fetoplacental Doppler & reassuring BPP 8/8.",
    signedBy: "Dr. Prathibha Patil • MBBS, MD, DNB (MMC 61719)",
  },
];

// ── MATERNAL IMAGING SUITE WALKTHROUGH (6 STATIONS) ──────────────────────────
export const MATERNAL_SUITE_STAGES: MaternalSuiteStage[] = [
  {
    step: "01",
    tag: "Maternal Suite",
    title: "Calm, Sunlit Obstetric Ultrasound Rooms",
    subtitle:
      "Warm pearl interiors, bolstered examination couches, warmed gel & private chaperone support for expectant mothers.",
    image: PREGNANCY_IMAGES.heroSuite,
  },
  {
    step: "02",
    tag: "NT Console",
    title: "First-Trimester & High-Resolution Early Consoles",
    subtitle:
      "Dedicated obstetric transducers optimized for sub-millimeter CRL, NT, nasal bone & early viability clarity.",
    image: PREGNANCY_IMAGES.earlyNtConsole,
  },
  {
    step: "03",
    tag: "Level 2 Review",
    title: "Expectant-Couple Anomaly Consultation Alcove",
    subtitle:
      "Clear, compassionate walkthrough of Level 2 morphology checklists and milestones in plain, reassuring language.",
    image: PREGNANCY_IMAGES.anomalyConsult,
  },
  {
    step: "04",
    tag: "Growth & BPP",
    title: "Comfort-First Late-Trimester Wellbeing Checks",
    subtitle:
      "Semi-reclined cushioned positioning minimizing supine discomfort during 30–40 minute growth and BPP sessions.",
    image: PREGNANCY_IMAGES.growthWellbeing,
  },
  {
    step: "05",
    tag: "Doppler & Echo",
    title: "Dedicated Fetal Cardiology & Doppler Workstations",
    subtitle:
      "High-frame-rate Color, Pulsed-Wave & M-mode Doppler platforms resolving tiny fetal cardiac valves and vessels.",
    image: PREGNANCY_IMAGES.dopplerEcho,
  },
  {
    step: "06",
    tag: "Fetal Medicine",
    title: "Senior Specialist High-Risk & Twin Review",
    subtitle:
      "Collaborative consultant oversight for twins, high-risk pregnancies, second opinions & direct OB/GYN liaison.",
    image: PREGNANCY_IMAGES.highRiskTwins,
  },
];

export const PREGNANCY_CORE_FAQS: PregnancyFaqItem[] = [
  {
    question: "Are Pregnancy Sonography and Obstetric Ultrasounds completely safe for my baby?",
    answer: "Yes. All 30 prenatal scans—from Early Viability and NT Scan to Level 2 Anomaly, Fetal Echo, Doppler, and BPP—use non-ionizing sound waves with zero X-ray radiation and adhere strictly to ALARA (As Low As Reasonably Achievable) thermal and mechanical safety indices.",
  },
  {
    question: "What documents are legally required for any pregnancy scan in India (PCPNDT Act)?",
    answer: "Under the PCPNDT Act, every expectant mother must carry: (1) an original valid government photo ID (Aadhaar Card, Passport, PAN Card, or Voter ID) and (2) a signed prescription/referral from a registered obstetrician/physician containing their registration number so Form F can be completed. Fetal sex determination is strictly prohibited and never performed.",
  },
  {
    question: "What is the exact timeline for key pregnancy scans from 6 to 40 weeks?",
    answer: "A standard antenatal schedule includes: Early Viability & Dating Scan (6–10 weeks), NT Scan with nasal bone (strictly 11w 0d–13w 6d), Level 2 Anomaly / Target Scan (18–22 weeks; optional Cervical Length check at 16–24 weeks), Fetal Echocardiography if indicated (22–28 weeks), and Growth Scans with Doppler / BPP in the third trimester (28–32 weeks and 35–37 weeks).",
  },
  {
    question: "What is the difference between Anomaly Scan, Target Scan, Targeted Anomaly Scan, and Level 2 Scan?",
    answer: "All four terms describe the detailed mid-trimester structural morphology ultrasound performed between 18 and 22 weeks (TIFFA). It systematically surveys over 25 fetal checkpoints including the brain, face, spine, four-chamber heart, outflow tracts, diaphragm, stomach, kidneys, bladder, limbs, umbilical cord, and placenta.",
  },
  {
    question: "Why must the NT Scan be performed strictly between 11w 0d and 13w 6d?",
    answer: "FMF UK Nuchal Translucency (NT) reference charts are validated exclusively when Crown-Rump Length (CRL) measures 45–84 mm (11w 0d to 13w 6d). After 14 weeks, normal lymphatic maturation changes the fluid thickness behind the neck, making NT measurements unreliable for chromosomal screening.",
  },
  {
    question: "How do Fetal Growth Scan, Fetal Wellbeing Scan, and Fetal Weight Estimation differ?",
    answer: "A Growth Scan / Fetal Growth Scan tracks BPD, HC, AC, and FL against prior centile curves plus amniotic fluid and placenta. Fetal Weight Estimation focuses specifically on calibrated Hadlock EFW (grams/kg) and presentation ahead of delivery. A Fetal Wellbeing Scan adds rapid reassurance checks of heart rate, body movement, breathing, and fluid—ideal if movements feel reduced.",
  },
  {
    question: "What does a Fetal Doppler / Fetal Doppler Study measure?",
    answer: "Fetal Doppler uses Color and Spectral waveforms to measure placental blood flow across the umbilical artery (UA), fetal middle cerebral artery (MCA), cerebroplacental ratio (CPR), uterine arteries, and occasionally ductus venosus—vital for detecting placental insufficiency, preeclampsia stress, FGR, or fetal anemia.",
  },
  {
    question: "Who needs a Fetal Echocardiography scan and when is it done?",
    answer: "Optimal timing is 22–26 weeks (up to 28 weeks). Obstetricians recommend it for maternal diabetes, IVF/ICSI conception, monochorionic twins, family history of congenital heart defects, raised NT (>3.5 mm), maternal autoimmune antibodies, or if a Level 2 Anomaly Scan flagged a cardiac screening question.",
  },
  {
    question: "What is a Fetal BPP / Biophysical Profile / BPP Scan score out of 8?",
    answer: "The Manning ultrasound Biophysical Profile scores four real-time parameters (2 points each): fetal breathing movements, gross body movements, muscle flexion tone, and amniotic fluid single deepest pocket (SDP ≥2 cm). A score of 8/8 (or 8/10–10/10 when combined with an OB/GYN NST) indicates reassuring acute fetal oxygenation.",
  },
  {
    question: "Should my bladder be full or empty for my pregnancy scan?",
    answer: "Before 12 weeks (abdominal Early/Dating/NT scans), come with a lightly full bladder (2–3 glasses of water). For transvaginal Cervical Length Scans (TVS) or early TVS, empty your bladder completely right before scanning. After 16 weeks (Level 2, Growth, Doppler, Fetal Echo, BPP), no full bladder and NO fasting are needed.",
  },
  {
    question: "Why do Twin & Multiple Pregnancy Scans need earlier chorionicity checks?",
    answer: "Determining whether twins have separate placentas (DCDA) or share a single placenta (MCDA/MCMA) is clearest before 14 weeks via the lambda or T-sign. Monochorionic twins share blood vessels and require every-2-week surveillance from 16 weeks onward to detect twin-to-twin transfusion syndrome (TTTS) early.",
  },
  {
    question: "Is a female radiologist available, and how quickly are reports delivered?",
    answer: "Yes — request a female radiologist or chaperone when booking at 08879327184 or via WhatsApp. Standard MD-signed printed plates and encrypted WhatsApp PDF reports are typically ready within 20–45 minutes (35–60 minutes for extended twin or fetal medicine scans).",
  },
];

export const FETAL_MEDICINE_REFERENCES: PregnancyReference[] = [
  {
    code: "REF 01",
    org: "ISUOG",
    title: "Practice Guidelines for Obstetric, Anomaly, Doppler & Twin Ultrasound",
    url: "https://www.isuog.org/clinical-resources/isuog-guidelines.html",
  },
  {
    code: "REF 02",
    org: "Fetal Medicine Foundation (FMF UK)",
    title: "11–13+6 Weeks NT, Nasal Bone & Preeclampsia Screening Protocols",
    url: "https://fetalmedicine.org/",
  },
  {
    code: "REF 03",
    org: "AIUM — American Institute of Ultrasound",
    title: "Detailed Second-Trimester (Level 2) & Fetal Echo Parameters",
    url: "https://www.aium.org/resources/practice-parameters",
  },
  {
    code: "REF 04",
    org: "MoHFW India — PCPNDT Act",
    title: "Statutory Diagnostic Imaging Compliance & Form F Mandate",
    url: "https://pcpndt.mohfw.gov.in/",
  },
];
