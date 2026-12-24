import type {
  DopplerCategory,
  DopplerChecklistItem,
  DopplerComparisonRow,
  DopplerFeaturedPackage,
  DopplerPrepProtocol,
  DopplerReference,
  DopplerScenarioItem,
  DopplerServiceItem,
  DopplerTestimonial,
  DopplerWorkflowStep,
  HemodynamicGradingStandard,
  SampleDopplerReport,
  VascularSuiteStage,
  VascularTerritoryZone,
} from './types';

export const DOPPLER_PHONE_DISPLAY = '088793 27184';
export const DOPPLER_PHONE_HREF = 'tel:+918879327184';
export const DOPPLER_LIVE_SITE_ORIGIN = 'https://www.henoticdiagnostics.com';
export const DOPPLER_GOOGLE_MAPS_URL = 'https://maps.google.com/?cid=10523291994997553402';
export const DOPPLER_GBP_PROFILE_URL = 'https://share.google/3vG7yE2b6Q2r9pX5a';

export const DOPPLER_BOOKING_TIME_SLOT_GROUPS = [
  {
    label: 'Morning (07:30 AM – 12:00 PM)',
    slots: ['07:30 AM', '08:30 AM', '09:30 AM', '10:30 AM', '11:30 AM'],
  },
  {
    label: 'Afternoon (12:00 PM – 04:30 PM)',
    slots: ['12:30 PM', '01:30 PM', '02:30 PM', '03:30 PM', '04:15 PM'],
  },
  {
    label: 'Evening (04:30 PM – 08:30 PM)',
    slots: ['04:45 PM', '05:30 PM', '06:15 PM', '07:00 PM', '08:00 PM'],
  },
];

/**
 * Ensures OG metadata, Twitter cards, Schema.org ImageObject, and XML image sitemaps
 * always emit absolute HTTPS URLs.
 */
export function toAbsoluteDopplerImageUrl(url: string): string {
  if (!url) return `${DOPPLER_LIVE_SITE_ORIGIN}/images/doppler/hero-vascular-doppler.jpg`;
  if (/^https?:\/\//i.test(url)) return url;
  return `${DOPPLER_LIVE_SITE_ORIGIN}${url.startsWith('/') ? url : `/${url}`}`;
}

export const DOPPLER_IMAGES = {
  heroVascular: "/images/doppler/hero-vascular-doppler.jpg",
  arterialConsole: "/images/doppler/carotid-renal-arterial.jpg",
  limbDvt: "/images/doppler/limb-arterial-venous-dvt.jpg",
  obstetricDoppler: "/images/doppler/pregnancy-obstetric-doppler.jpg",
  specialistReview: "/images/doppler/vascular-specialist-review.jpg",
};

export const DOPPLER_CATEGORIES: DopplerCategory[] = [
  {
    id: "core-doppler",
    code: "CAT 01",
    shortLabel: "Core Vascular (4)",
    title: "Core Color & Vascular Doppler Studies",
    tagline: "Real-time triplex blood-flow velocity & lumen imaging",
    overview:
      "Non-invasive, contrast-free triplex ultrasound uniting B-mode vessel anatomy, Color Doppler flow direction, and Spectral Pulsed-Wave (PW) velocity waveforms—safely diagnosing stenosis, thrombus, plaque, and abnormal organ perfusion.",
    flowBadge: "Triplex: B-Mode + Color + PW Spectral",
    clinicalScope: [
      "Zero contrast dye & zero radiation — safe with high creatinine",
      "Real-time directional flow mapping (arterial crimson / venous blue)",
      "Same-day MD-verified waveforms & digital PDF in 25–45 min",
    ],
    bannerImage: DOPPLER_IMAGES.heroVascular,
    bannerAlt: "MD radiologist performing carotid vascular Color Doppler ultrasound",
    accentBadge: "bg-sky-500/20 text-sky-200 border-sky-400/35",
  },
  {
    id: "arterial-organ",
    code: "CAT 02",
    shortLabel: "Arterial, Carotid & Renal (4)",
    title: "Arterial, Carotid & Renal Organ Dopplers",
    tagline: "Stroke-risk plaque grading & renovascular hypertension studies",
    overview:
      "High-precision arterial duplex assessments quantifying peak systolic velocity (PSV), end-diastolic velocity (EDV), plaque vulnerability, carotid stenosis percentages (NASCET), and renal-to-aortic ratios (RAR) without catheterization.",
    flowBadge: "SRU / NASCET & RAR Grading",
    clinicalScope: [
      "Carotid/vertebral plaque, IMT & NASCET stenosis percentages",
      "Renal artery stenosis, RAR, intrarenal RI & tardus-parvus check",
      "Waveform morphology (triphasic, biphasic, monophasic)",
    ],
    bannerImage: DOPPLER_IMAGES.arterialConsole,
    bannerAlt: "Dark vascular duplex workstation showing arterial Color Doppler waveforms",
    accentBadge: "bg-rose-500/20 text-rose-200 border-rose-400/35",
  },
  {
    id: "limb-peripheral",
    code: "CAT 03",
    shortLabel: "Limb & PAD (3)",
    title: "Lower Limb, Upper Limb & Peripheral Arterial Dopplers",
    tagline: "Comprehensive limb arterial/venous mapping & diabetic foot care",
    overview:
      "Segment-by-segment hemodynamic evaluation of arm and leg vasculature—essential for intermittent claudication, diabetic foot ulcers, cold extremities, non-healing wounds, subclavian steal, thoracic outlet, and pre-AV fistula mapping.",
    flowBadge: "Segmental PSV & Spectral Ratios",
    clinicalScope: [
      "Femoral, popliteal, tibial & pedal arterial triphasic waveforms",
      "Upper limb subclavian, brachial, radial & ulnar mapping",
      "Plaque calcification, collateral flow & occlusion length mapping",
    ],
    bannerImage: DOPPLER_IMAGES.limbDvt,
    bannerAlt: "Radiologist performing lower limb arterial and venous Color Doppler scan",
    accentBadge: "bg-red-500/20 text-red-200 border-red-400/35",
  },
  {
    id: "venous-dvt",
    code: "CAT 04",
    shortLabel: "Venous & Urgent DVT (4)",
    title: "Venous, Varicose Reflux & Urgent DVT Scans",
    tagline: "Same-day clot exclusion & standing valvular reflux mapping",
    overview:
      "Targeted venous compression and augmentation studies ruling out life-threatening Deep Vein Thrombosis (DVT) urgently, alongside standing Valsalva reflux cartography for varicose veins, perforator incompetence, and chronic venous ulcers.",
    flowBadge: "Urgent DVT Triage • Reflux >0.5s",
    clinicalScope: [
      "Complete compressibility test from CFV / popliteal to calf veins",
      "Standing SFJ / SPJ reflux grading (>0.5s threshold) for laser/ablation",
      "Pre-surgical perforator marking & post-DVT recanalization check",
    ],
    bannerImage: DOPPLER_IMAGES.limbDvt,
    bannerAlt: "Specialist performing painless venous DVT Doppler examination",
    accentBadge: "bg-blue-500/20 text-blue-200 border-blue-400/35",
  },
  {
    id: "obstetric-doppler",
    code: "CAT 05",
    shortLabel: "Obstetric Doppler (6)",
    title: "Pregnancy, Obstetric, Uterine, Umbilical & MCA Dopplers",
    tagline: "Fetoplacental oxygenation, preeclampsia & fetal anemia velocimetry",
    overview:
      "ISUOG-aligned maternal-fetal Doppler velocimetry evaluating uterine arteries (preeclampsia risk), umbilical artery PI/RI, middle cerebral artery (MCA) PI & PSV, and cerebroplacental ratio (CPR) — strictly PCPNDT compliant and ALARA safe.",
    flowBadge: "ISUOG • PCPNDT Compliant",
    clinicalScope: [
      "Bilateral uterine artery PI & diastolic notching screening",
      "Umbilical artery forward/absent/reversed end-diastolic flow",
      "MCA-PSV anemia screen & CPR brain-sparing ratio tracking",
    ],
    bannerImage: DOPPLER_IMAGES.obstetricDoppler,
    bannerAlt: "Female MD radiologist performing third-trimester obstetric Color Doppler",
    accentBadge: "bg-pink-500/20 text-pink-200 border-pink-400/35",
  },
];

const DOPPLER_PILLAR_BY_SLUG: Record<string, string> = {
  "color-doppler": "color-doppler",
  "doppler-scan": "color-doppler",
  "vascular-doppler": "color-doppler",
  "vascular-color-doppler": "color-doppler",
  "carotid-doppler": "carotid-doppler",
  "carotid-artery-doppler": "carotid-doppler",
  "renal-doppler": "renal-doppler",
  "arterial-doppler": "arterial-peripheral-doppler",
  "peripheral-arterial-doppler": "arterial-peripheral-doppler",
  "lower-limb-doppler": "lower-limb-doppler",
  "upper-limb-doppler": "upper-limb-doppler",
  "deep-vein-thrombosis-scan": "deep-vein-thrombosis-scan",
  "dvt-doppler": "deep-vein-thrombosis-scan",
  "venous-doppler": "venous-doppler-insufficiency",
  "venous-insufficiency-scan": "venous-doppler-insufficiency",
  "pregnancy-doppler": "pregnancy-obstetric-doppler",
  "obstetric-doppler": "pregnancy-obstetric-doppler",
  "uterine-artery-doppler": "pregnancy-obstetric-doppler",
  "uterine-doppler": "pregnancy-obstetric-doppler",
  "umbilical-artery-doppler": "pregnancy-obstetric-doppler",
  "middle-cerebral-artery-doppler": "pregnancy-obstetric-doppler"
};

const makeDop = (
  item: Omit<DopplerServiceItem, 'id' | 'href' | 'canonicalUrl' | 'pillarSlug'>,
): DopplerServiceItem => {
  const pillarSlug = DOPPLER_PILLAR_BY_SLUG[item.slug] || 'color-doppler';
  const href = `/services/doppler-studies/${pillarSlug}`;
  return {
    ...item,
    id: item.slug,
    pillarSlug,
    href,
    canonicalUrl: `${DOPPLER_LIVE_SITE_ORIGIN}${href}`,
  };
};

// ALL 21 EXACT DOPPLER STUDIES & EXACT /services/<slug> PATHS
export const ALL_DOPPLER_SERVICES: DopplerServiceItem[] = [
  // ── CAT 01: CORE COLOR & VASCULAR DOPPLER STUDIES (4) ────────────────────
  makeDop({
    slug: "color-doppler",
    code: "DOP-01",
    name: "Color Doppler",
    categoryId: "core-doppler",
    vesselTerritory: "Systemic & Organ Vessels",
    dopplerMode: "Triplex Color + PW Spectral",
    tagline: "Real-time blood-flow direction, velocity & narrowing assessment",
    summary:
      "Contrast-free, radiation-free Color Doppler ultrasound visualizing blood movement inside arteries, veins, kidneys, carotids, limbs, scrotum, and placenta to detect clots, blockages, reflux, and abnormal vascularity.",
    clinicalDetail:
      "Color Doppler overlays red-and-blue directional flow encoding onto live high-resolution greyscale ultrasound while Spectral Pulsed-Wave (PW) Doppler plots crisp velocity curves in cm/sec. It is safe for patients with kidney disease or contrast allergies because zero dye or ionizing radiation is used.",
    clinicalThresholds:
      "Evaluates flow direction (antegrade vs reversed), PSV/EDV velocity step-ups (>2× ratio suggests significant focal stenosis), Resistive Index (RI), Pulsatility Index (PI), and complete vessel compressibility.",
    vesselsMapped: [
      "Arterial lumen & wall plaque",
      "Deep & superficial venous flow",
      "Carotid & vertebral neck arteries",
      "Renal & visceral organ perfusion",
      "Fetoplacental umbilical/MCA vessels",
    ],
    keyIndications: [
      "Suspected blood clot (DVT) or embolism",
      "Leg cramps, cold feet, or swelling",
      "Dizziness, stroke risk, or high BP",
      "High-risk pregnancy oxygenation check",
    ],
    transducer: "Multi-Freq Linear 5–12 MHz & Curvilinear 2–5 MHz Duplex",
    guidelineStandard: "AIUM / SRU Color Duplex Standard",
    prepTag: "No Prep Needed",
    prepInstructions:
      "Carotid, limb, and venous scans need NO fasting. Abdominal/Renal Doppler requires a 6–8 hour fast. Obstetric Doppler requires valid photo ID & OB/GYN slip (PCPNDT).",
    duration: "20–35 min",
    tat: "25–45 min",
    priceRange: "₹1,800 – ₹4,500",
    popular: true,
    imageUrl: DOPPLER_IMAGES.heroVascular,
    serviceFaqs: [
      {
        q: "Does Color Doppler require any injection or contrast dye?",
        a: "No. Color Doppler is completely non-invasive, uses zero IV dye and zero X-ray radiation, and is safe even for patients with elevated creatinine or kidney disease.",
      },
      {
        q: "What do the red and blue colors mean on a Color Doppler screen?",
        a: "Red and blue indicate blood flow direction relative to the ultrasound probe (toward vs away from the transducer) — not necessarily oxygenated vs deoxygenated blood.",
      },
      {
        q: "How fast will I get my Color Doppler report?",
        a: "MD-signed printed plates, velocity waveform graphs, and encrypted digital WhatsApp PDF reports are typically delivered within 25–45 minutes.",
      },
    ],
  }),
  makeDop({
    slug: "doppler-scan",
    code: "DOP-02",
    name: "Doppler Scan",
    categoryId: "core-doppler",
    vesselTerritory: "Multi-Region Hemodynamics",
    dopplerMode: "B-Mode + Color + Spectral PW",
    tagline: "Fast same-day vascular & organ blood-flow diagnostic scan",
    summary:
      "Targeted diagnostic Doppler Scan assessing blood velocity, vessel wall health, venous valve function, clots, and organ perfusion across limbs, neck, abdomen, scrotum, and pregnancy.",
    clinicalDetail:
      "Performed personally by senior MD Radiologists using calibrated duplex consoles, every Doppler Scan documents angle-corrected spectral waveforms (≤60° Doppler angle) for reproducible baseline comparisons with future vascular or surgical follow-ups.",
    clinicalThresholds:
      "Standardized PSV, EDV, S/D, RI, and PI indices recorded per vessel segment to distinguish mild wall plaque from hemodynamically significant narrowing.",
    vesselsMapped: [
      "Target arterial inflow & runoff",
      "Deep & superficial venous segments",
      "Vessel wall calcification & thrombus",
      "Organ parenchymal blood supply",
      "Collateral circulation pathways",
    ],
    keyIndications: [
      "Doctor referral for blood-flow check",
      "Swollen limb, pain, or skin color change",
      "Follow-up of prior stent, graft, or DVT",
      "Evaluating mass/nodule internal flow",
    ],
    transducer: "Broadband Linear & Curvilinear Duplex Platforms",
    guidelineStandard: "AIUM Vascular Practice Parameters",
    prepTag: "No Prep Needed",
    prepInstructions:
      "Confirm your target vessel during booking — limb & neck scans need no prep; renal/mesenteric abdominal Doppler requires a 6–8 hour fast. Bring prior vascular reports.",
    duration: "20–35 min",
    tat: "25–45 min",
    priceRange: "₹1,800 – ₹4,200",
    imageUrl: DOPPLER_IMAGES.arterialConsole,
    serviceFaqs: [
      {
        q: "Is a Doppler Scan painful?",
        a: "No — it feels just like a regular ultrasound with warmed acoustic gel. Mild brief probe pressure is used during venous clot compression checks.",
      },
      {
        q: "Can I book a Doppler Scan on the same day?",
        a: "Yes — call 08879327184 for same-day slots and immediate priority triage for acute leg swelling or suspected DVT.",
      },
      {
        q: "Should I stop blood thinners or BP tablets before a Doppler Scan?",
        a: "Never stop prescribed medications before a non-invasive Doppler Scan; take them normally as directed by your physician.",
      },
    ],
  }),
  makeDop({
    slug: "vascular-doppler",
    code: "DOP-03",
    name: "Vascular Doppler",
    categoryId: "core-doppler",
    vesselTerritory: "Peripheral & Cervical Vessels",
    dopplerMode: "Comprehensive Duplex Mapping",
    tagline: "Diagnostic mapping of arterial stenosis, plaques & venous clots",
    summary:
      "Specialist Vascular Doppler combining anatomical plaque imaging with multi-segment spectral waveform tracing across neck carotids, renal arteries, arms, and legs for vascular surgery and cardiology planning.",
    clinicalDetail:
      "Our Vascular Doppler protocol produces clear diagrammatic segment-by-segment reports specifying exact narrowing percentages, plaque echogenicity (calcified vs soft), occlusion length, and venous reflux durations—saving many patients invasive diagnostic angiography.",
    clinicalThresholds:
      "Triphasic normal arterial pattern vs dampened biphasic/monophasic post-stenotic waveforms; venous reflux defined as reverse flow >0.5s (superficial) or >1.0s (deep).",
    vesselsMapped: [
      "Common, internal & external carotids",
      "Upper/lower limb arterial trees",
      "Deep & superficial venous trunks",
      "Bypass grafts & dialysis AV fistulas",
      "Focal aneurysms & pseudoaneurysms",
    ],
    keyIndications: [
      "Pre-surgical vascular / bypass mapping",
      "Diabetes, smoking, or cholesterol check",
      "Non-healing leg/foot ulcers or gangrene",
      "Post-stent or AV fistula surveillance",
    ],
    transducer: "High-Res Linear 5–12 MHz + Low-Freq Curvilinear 2–5 MHz",
    guidelineStandard: "SRU / ESVS Vascular Duplex",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting required for limb/carotid vascular studies. Avoid smoking, nicotine, or caffeine 2 hours before arterial exams to prevent transient vasoconstriction.",
    duration: "25–40 min",
    tat: "30–45 min",
    priceRange: "₹2,400 – ₹4,800",
    imageUrl: DOPPLER_IMAGES.specialistReview,
    serviceFaqs: [
      {
        q: "Can Vascular Doppler detect blockages without CT Angiography?",
        a: "Yes — it accurately screens and grades significant arterial narrowing and venous clots with zero dye, often determining whether CT/MR angiography is even needed.",
      },
      {
        q: "Is Vascular Doppler helpful for AV fistula evaluation before dialysis?",
        a: "Yes — we map radial/brachial artery and cephalic/basilic vein calibers, depth, and flow velocity (mL/min) pre- and post-fistula creation.",
      },
      {
        q: "How should I dress for a Vascular Doppler?",
        a: "Wear loose, comfortable clothing (shorts or wide pants for legs, open-collar shirt for neck, sleeveless/loose sleeves for arms).",
      },
    ],
  }),
  makeDop({
    slug: "vascular-color-doppler",
    code: "DOP-04",
    name: "Vascular Color Doppler",
    categoryId: "core-doppler",
    vesselTerritory: "Full Arterial & Venous Trees",
    dopplerMode: "High-Sensitivity Color + Power Duplex",
    tagline: "Dual-channel arterial & venous color flow hemodynamic study",
    summary:
      "High-definition Vascular Color Doppler evaluating both arterial inflow and venous outflow in one coordinated visit—capturing plaques, stenosis, AV shunts, varicose reflux, and thrombus formation cleanly.",
    clinicalDetail:
      "By combining ultra-sensitive Power Doppler (ideal for slow capillary or nearly-occluded trickling flow) with Spectral velocity ratios, Vascular Color Doppler gives vascular surgeons, cardiologists, and diabetologists actionable clarity for medical vs interventional treatment.",
    clinicalThresholds:
      "Documents PSV ratios (≥2.0 suggests >50% stenosis; ≥4.0 suggests >70% stenosis), aliasing turbulence, echogenic thrombus age (acute vs chronic), and perforator diameters.",
    vesselsMapped: [
      "Complete arterial & venous paired trunks",
      "Soft vs calcified atherosclerotic plaques",
      "Slow-flow distal pedal/palmar arches",
      "Varicose junctions & perforator valves",
      "Vascular malformations & pseudoaneurysms",
    ],
    keyIndications: [
      "Combined leg pain + swelling triage",
      "Diabetic peripheral vascular screening",
      "Pre-op vein/artery conduit mapping",
      "Suspected vascular malformation/AVM",
    ],
    transducer: "High-Sensitivity Triplex Color / Power Doppler Array",
    guidelineStandard: "AIUM / ESVS Triplex Protocol",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting needed for limb or neck Color Doppler. Carry prior angioplasty/stent summaries, HbA1c/lipid labs, or previous duplex reports.",
    duration: "30–45 min",
    tat: "30–45 min",
    priceRange: "₹2,800 – ₹5,200",
    popular: true,
    imageUrl: DOPPLER_IMAGES.heroVascular,
    serviceFaqs: [
      {
        q: "What is the advantage of combined arterial + venous Color Doppler?",
        a: "Patients with leg swelling, ulcers, or diabetes often have mixed arterial narrowing and venous reflux; scanning both in one visit avoids missing a co-existing factor.",
      },
      {
        q: "Can it tell the difference between an acute and chronic clot?",
        a: "Yes — acute thrombus typically expands the vein and appears hypoechoic/compressible-resistant, while chronic thrombus is bright, fibrotic, and wall-adherent.",
      },
      {
        q: "Will I receive waveform images for my vascular surgeon?",
        a: "Yes, every MD-signed report includes crisp annotated Color Doppler and spectral waveform printouts plus digital WhatsApp PDF.",
      },
    ],
  }),

  // ── CAT 02: ARTERIAL, CAROTID & RENAL ORGAN DOPPLERS (4) ─────────────────
  makeDop({
    slug: "arterial-doppler",
    code: "DOP-05",
    name: "Arterial Doppler",
    categoryId: "arterial-organ",
    vesselTerritory: "Systemic Arterial Tree",
    dopplerMode: "Spectral Triphasic Duplex",
    tagline: "Arterial inflow, plaque & stenosis velocity evaluation",
    summary:
      "Precision Arterial Doppler assessing oxygenated blood delivery through neck, abdominal, renal, arm, or leg arteries—detecting atherosclerotic plaques, blockages, narrowing, and reduced distal perfusion.",
    clinicalDetail:
      "Healthy peripheral arteries exhibit crisp triphasic waveforms with high diastolic resistance. Progressive narrowing dampens this pattern into biphasic or tardus-parvus monophasic flow, allowing MD Radiologists to pinpoint exact stenosis levels and collateral bypass routes non-invasively.",
    clinicalThresholds:
      "Triphasic = normal; Biphasic = mild–moderate plaque/loss of elasticity; Monophasic dampened = severe proximal stenosis/occlusion; PSV ratio ≥2.0 = ≥50% stenosis.",
    vesselsMapped: [
      "Target arterial trunk segments",
      "Intima-media thickness (IMT) & plaque",
      "Focal PSV step-up & turbulence sites",
      "Distal runoff vessel patency",
      "Collateral arterial compensation",
    ],
    keyIndications: [
      "Calf/thigh pain when walking (claudication)",
      "Cold, pale, or numb hands or feet",
      "Diabetes or smoking vascular check",
      "Follow-up after angioplasty / bypass",
    ],
    transducer: "Linear 5–12 MHz & Curvilinear 2–5 MHz Duplex",
    guidelineStandard: "SVU / SRU Arterial Duplex",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting required for neck/limb arteries (6–8h fast if renal/abdominal). Avoid caffeine and smoking 2 hours before the test.",
    duration: "25–35 min",
    tat: "30–45 min",
    priceRange: "₹2,200 – ₹3,800",
    imageUrl: DOPPLER_IMAGES.arterialConsole,
    serviceFaqs: [
      {
        q: "How is Arterial Doppler different from Venous Doppler?",
        a: "Arterial Doppler checks oxygenated blood flowing FROM the heart for plaque, narrowing, or blockages. Venous Doppler checks blood returning TO the heart for clots (DVT) or leaky varicose valves.",
      },
      {
        q: "Why should I avoid coffee or smoking before an Arterial Doppler?",
        a: "Both caffeine and nicotine temporarily constrict small arteries and can alter baseline velocity readings.",
      },
      {
        q: "Does Arterial Doppler require contrast dye?",
        a: "Zero contrast dye needed — completely safe for diabetic and CKD patients.",
      },
    ],
  }),
  makeDop({
    slug: "carotid-doppler",
    code: "DOP-06",
    name: "Carotid Doppler",
    categoryId: "arterial-organ",
    vesselTerritory: "Cervical Neck Arteries",
    dopplerMode: "Bilateral Triplex Neck Duplex",
    tagline: "Stroke-risk screening, plaque characterization & IMT grading",
    summary:
      "Painless bilateral ultrasound of the neck carotid and vertebral arteries measuring intima-media thickness (IMT), detecting atherosclerotic plaque, grading stenosis via NASCET/SRU thresholds, and checking brain blood flow.",
    clinicalDetail:
      "Carotid Doppler is a cornerstone preventive scan for stroke evaluation—ideal after dizziness, transient ischemic attack (TIA), blurred vision, hypertension, diabetes, high LDL cholesterol, or prior cardiac disease. Both vertebral arteries are routinely checked for antegrade vs subclavian-steal reversal.",
    clinicalThresholds:
      "SRU/NASCET grading: ICA PSV <125 cm/s (<50% stenosis); 125–230 cm/s (50–69% stenosis); >230 cm/s (≥70% stenosis). Normal IMT <0.8 mm.",
    vesselsMapped: [
      "Right & left Common Carotid (CCA)",
      "Carotid bulb & bifurcation plaque",
      "Internal Carotid Artery (ICA) PSV/EDV",
      "External Carotid Artery (ECA)",
      "Bilateral Vertebral Arteries (flow dir.)",
    ],
    keyIndications: [
      "Dizziness, vertigo, TIA, or mini-stroke",
      "High BP, diabetes, or high cholesterol",
      "Pre-CABG / heart surgery clearance",
      "Carotid bruit heard on stethoscope",
    ],
    transducer: "High-Frequency Linear 5–12 MHz Spectral Duplex",
    guidelineStandard: "SRU / IAC Carotid Consensus",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting needed. Wear an open-collar shirt/top and remove necklaces or chains before scanning. Avoid caffeine 2 hours prior.",
    duration: "20–30 min",
    tat: "25–45 min",
    priceRange: "₹2,200 – ₹3,400",
    popular: true,
    imageUrl: DOPPLER_IMAGES.heroVascular,
    serviceFaqs: [
      {
        q: "Who should get a screening Carotid Doppler?",
        a: "Adults with hypertension, diabetes, high cholesterol, smoking history, heart disease, prior stroke/TIA, dizziness, or a neck bruit detected by a doctor.",
      },
      {
        q: "What is Carotid IMT (Intima-Media Thickness)?",
        a: "IMT measures the thickness of the inner arterial wall layers in millimeters — early thickening signals cardiovascular atherosclerosis risk even before a blockage forms.",
      },
      {
        q: "Does Carotid Doppler also check the vertebral arteries?",
        a: "Yes — both vertebral arteries are scanned routinely to confirm normal upward (antegrade) flow to the posterior brain.",
      },
    ],
  }),
  makeDop({
    slug: "carotid-artery-doppler",
    code: "DOP-07",
    name: "Carotid Artery Doppler",
    categoryId: "arterial-organ",
    vesselTerritory: "ICA / CCA / ECA / Vertebral",
    dopplerMode: "NASCET Quantitative Duplex",
    tagline: "Quantitative carotid plaque stability & stenosis percentage study",
    summary:
      "Detailed Carotid Artery Doppler quantifying ICA/CCA peak systolic velocity ratios, ulcerated vs calcified plaque morphology, bilateral vertebral flow direction, and post-stent/endarterectomy patency.",
    clinicalDetail:
      "Our MD Radiologists follow strict SRU angle-corrected (≤60°) velocity sampling across proximal, mid, and distal segments of both internal carotid arteries—giving neurologists and cardiologists exact NASCET-aligned stenosis bands to guide statin, antiplatelet, or carotid stenting decisions.",
    clinicalThresholds:
      "ICA/CCA PSV Ratio <2.0 (<50%); 2.0–4.0 (50–69%); >4.0 (≥70% stenosis). Plaque categorized as homogeneous calcified, lipid-rich hypoechoic, or irregular/ulcerated.",
    vesselsMapped: [
      "Proximal / mid / distal CCA & IMT",
      "Proximal / mid / distal ICA velocities",
      "ICA / CCA peak systolic ratio",
      "External carotid arterial branches",
      "Vertebral arteries & subclavian check",
    ],
    keyIndications: [
      "Stroke/TIA follow-up & neurologist referral",
      "Pre-operative cardiac/vascular risk audit",
      "Monitoring known 50–69% carotid plaque",
      "Post carotid stent / CEA surveillance",
    ],
    transducer: "High-Res Linear 7–12 MHz + Color / PW Duplex",
    guidelineStandard: "IAC / SRU NASCET Criteria",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting needed. Remove neck jewelry and wear a loose open-neck shirt. Bring prior Carotid Doppler, CT/MR angiogram, or ECG/Echo notes.",
    duration: "25–30 min",
    tat: "25–45 min",
    priceRange: "₹2,200 – ₹3,500",
    imageUrl: DOPPLER_IMAGES.specialistReview,
    serviceFaqs: [
      {
        q: "How often should a 50–69% carotid narrowing be re-scanned?",
        a: "Neurologists and vascular specialists typically recheck every 6–12 months using Carotid Artery Doppler to track plaque stability and stenosis velocity.",
      },
      {
        q: "Can it evaluate a carotid stent placed earlier?",
        a: "Yes — Doppler is the preferred radiation-free tool for monitoring in-stent restenosis using tailored velocity thresholds.",
      },
      {
        q: "How long does the scan take?",
        a: "Roughly 20–30 minutes, with same-day printed waveform graphs and digital WhatsApp PDF.",
      },
    ],
  }),
  makeDop({
    slug: "renal-doppler",
    code: "DOP-08",
    name: "Renal Doppler",
    categoryId: "arterial-organ",
    vesselTerritory: "Bilateral Renal Arteries & Veins",
    dopplerMode: "Curvilinear Abdominal Duplex",
    tagline: "Secondary hypertension, kidney stenosis & resistive index study",
    summary:
      "Specialized contrast-free ultrasound assessing bilateral main renal arteries, intrarenal segmental waveforms, Resistive Index (RI), Renal-to-Aortic Ratio (RAR), and renal veins — vital for uncontrolled BP and CKD.",
    clinicalDetail:
      "Because iodinated CT contrast can harm compromised kidneys, Renal Doppler is the safest first-line diagnostic test for renovascular hypertension, sudden creatinine rise, asymmetric kidney size, or transplanted kidney perfusion checks. Fasting reduces bowel gas for razor-sharp aortic-origin views.",
    clinicalThresholds:
      "Normal renal PSV <180 cm/s; RAR <3.5 (≥3.5 suggests ≥60% stenosis); normal intrarenal RI 0.55–0.70; Tardus-parvus waveform (AT >0.07s) signals downstream stenosis.",
    vesselsMapped: [
      "Abdominal aorta PSV baseline",
      "Right & left main renal artery ostia",
      "Renal-to-Aortic Ratio (RAR)",
      "Upper/mid/lower intrarenal RI & AT",
      "Bilateral renal vein patency & cortex",
    ],
    keyIndications: [
      "Young-onset or resistant hypertension",
      "Sudden creatinine spike on ACEi/ARB",
      "Asymmetric kidney size on KUB scan",
      "Suspected renal vein thrombosis / CKD",
    ],
    transducer: "Curvilinear 2–5 MHz Harmonic Duplex + Slow-Flow Power",
    guidelineStandard: "AIUM / SRU Renal Artery Criteria",
    prepTag: "6–8h Fast",
    prepInstructions:
      "Fast strictly for 6–8 hours prior (morning slot recommended!) to clear bowel gas overlying the renal arteries. Take regular BP medications with a small sip of plain water.",
    duration: "30–40 min",
    tat: "30–45 min",
    priceRange: "₹2,800 – ₹4,200",
    popular: true,
    imageUrl: DOPPLER_IMAGES.arterialConsole,
    serviceFaqs: [
      {
        q: "Why is fasting so important for Renal Doppler?",
        a: "The renal arteries lie deep behind the stomach and intestines. An overnight 6–8 hour fast dramatically reduces bowel gas so your radiologist can sample the exact arterial origins clearly.",
      },
      {
        q: "Is Renal Doppler safe if my creatinine is high?",
        a: "100% safe. Zero contrast dye is injected — it is explicitly preferred over CT angiography in chronic kidney disease.",
      },
      {
        q: "What does a high Resistive Index (RI >0.75) mean?",
        a: "Elevated intrarenal RI can reflect chronic medical renal parenchymal disease, stiffness from long-standing hypertension/diabetes, or urinary obstruction.",
      },
    ],
  }),

  // ── CAT 03: LOWER LIMB, UPPER LIMB & PERIPHERAL ARTERIAL DOPPLERS (3) ────
  makeDop({
    slug: "lower-limb-doppler",
    code: "DOP-09",
    name: "Lower Limb Doppler",
    categoryId: "limb-peripheral",
    vesselTerritory: "Hip-to-Ankle Leg Vessels",
    dopplerMode: "Bilateral / Unilateral Duplex",
    tagline: "Complete leg arterial inflow, venous clot & reflux mapping",
    summary:
      "Comprehensive leg ultrasound mapping femoral, popliteal, tibial, and pedal arteries alongside deep/superficial veins—pinpointing PAD narrowing, DVT clots, varicose vein reflux, and diabetic circulation.",
    clinicalDetail:
      "Leg pain, heaviness, swelling, discoloration, or slow-healing foot wounds can arise from either blocked arteries or faulty veins. Our Lower Limb Doppler evaluates the requested arterial, venous, or combined tree methodically from groin crease to ankle in one comfortable visit.",
    clinicalThresholds:
      "Arterial: triphasic vs monophasic & PSV ratio ≥2.0 (≥50% stenosis). Venous: full CFV/FV/PV compressibility (DVT exclusion) & standing reflux <0.5s.",
    vesselsMapped: [
      "CFA, SFA, Profunda & Popliteal arteries",
      "ATA, PTA, Peroneal & Dorsalis Pedis",
      "Common femoral, femoral & popliteal veins",
      "Great & Small Saphenous Veins (GSV/SSV)",
      "Perforators & Baker's cyst / edema check",
    ],
    keyIndications: [
      "Leg swelling, calf pain, or redness",
      "Walking cramps / diabetic foot check",
      "Varicose veins or ankle discoloration",
      "Unilateral vs bilateral vascular audit",
    ],
    transducer: "High-Res Linear 5–12 MHz + Curvilinear 2–5 MHz",
    guidelineStandard: "SVU / ESVS Lower Extremity",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting required. Wear loose shorts or wide-leg trousers for easy groin-to-ankle access. Venous reflux checks may include brief standing views.",
    duration: "25–45 min",
    tat: "30–45 min",
    priceRange: "₹2,200 – ₹4,500",
    popular: true,
    imageUrl: DOPPLER_IMAGES.limbDvt,
    serviceFaqs: [
      {
        q: "Should I book unilateral (one leg) or bilateral (both legs) Doppler?",
        a: "Follow your doctor's prescription. Unilateral focuses on one symptomatic leg; bilateral compares both legs side-by-side (especially helpful in PAD, diabetes, and varicose veins).",
      },
      {
        q: "Can Lower Limb Doppler spot a Baker's cyst behind the knee?",
        a: "Yes — soft-tissue mimics of calf swelling such as a ruptured Baker's cyst, hematoma, or cellulitis are routinely noted when seen.",
      },
      {
        q: "Do I need to fast before Lower Limb Doppler?",
        a: "No fasting needed. Drink water normally and avoid applying heavy lotions on your legs before scanning.",
      },
    ],
  }),
  makeDop({
    slug: "upper-limb-doppler",
    code: "DOP-10",
    name: "Upper Limb Doppler",
    categoryId: "limb-peripheral",
    vesselTerritory: "Shoulder-to-Wrist Arm Vessels",
    dopplerMode: "Arterial / Venous Duplex",
    tagline: "Arm clot, subclavian steal, Raynaud's & AV fistula mapping",
    summary:
      "High-frequency duplex imaging of subclavian, axillary, brachial, radial, and ulnar arteries and deep/superficial arm veins—essential for arm swelling, PICC-line clots, dialysis fistula planning, and numbness.",
    clinicalDetail:
      "Upper Limb Doppler diagnoses post-catheter/PICC venous thrombosis, thoracic outlet arterial compression (with dynamic arm abduction views), brachial/radial stenosis, and provides millimeter-accurate pre-surgical vein/artery caliber mapping for hemodialysis AV fistula creation.",
    clinicalThresholds:
      "Arterial triphasic velocities & dynamic TOS compression check; venous compressibility & respiratory phasicity; pre-AVF minimum radial/cephalic diameter ≥2.0–2.5 mm.",
    vesselsMapped: [
      "Subclavian, axillary & brachial arteries",
      "Radial & ulnar forearm arteries",
      "IJV, subclavian, axillary & brachial veins",
      "Cephalic & basilic superficial veins",
      "AV fistula maturation & flow (mL/min)",
    ],
    keyIndications: [
      "Sudden arm swelling or PICC/port clot",
      "Cold fingers, numbness, or weak pulse",
      "Pre-dialysis AV fistula vessel mapping",
      "Suspected thoracic outlet compression",
    ],
    transducer: "High-Frequency Linear 7–15 MHz Duplex Array",
    guidelineStandard: "AIUM / SVU Upper Extremity",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting required. Wear a sleeveless or loose-sleeved top. Bring dialysis/nephrology mapping orders if evaluating an AV fistula.",
    duration: "25–35 min",
    tat: "30–45 min",
    priceRange: "₹2,200 – ₹3,800",
    imageUrl: DOPPLER_IMAGES.arterialConsole,
    serviceFaqs: [
      {
        q: "Can Upper Limb Doppler check if my dialysis AV fistula is working?",
        a: "Yes — we measure brachial artery volume flow (mL/min), draining vein depth and diameter, and rule out focal stenosis or thrombosis.",
      },
      {
        q: "Can it detect arm clots after an IV drip or chemo port?",
        a: "Yes — upper-limb venous Doppler accurately detects catheter-associated thrombosis in the subclavian, axillary, brachial, and basilic veins.",
      },
      {
        q: "Is Upper Limb Doppler painful?",
        a: "No, it is painless and radiation-free; gentle probe gliding maps the arm from collarbone to wrist.",
      },
    ],
  }),
  makeDop({
    slug: "peripheral-arterial-doppler",
    code: "DOP-11",
    name: "Peripheral Arterial Doppler",
    categoryId: "limb-peripheral",
    vesselTerritory: "Aorto-Iliac to Pedal Arteries",
    dopplerMode: "Segmental Spectral PAD Study",
    tagline: "PAD grading, diabetic foot ischemia & pre-angioplasty mapping",
    summary:
      "Targeted arterial hemodynamics detecting Peripheral Arterial Disease (PAD), atherosclerotic blockages, critical limb ischemia, and poor pedal circulation to prevent diabetic foot ulcers and guide revascularization.",
    clinicalDetail:
      "Diabetic and hypertensive patients often develop heavy tibial calcification where ankle-brachial pressure cuffs read falsely normal. Peripheral Arterial Doppler directly visualizes lumen flow, calculates focal PSV ratios, and distinguishes treatable focal stenosis from long-segment occlusion.",
    clinicalThresholds:
      "Normal triphasic PSV (CFA 90–120, SFA 70–100, Tibials 40–60 cm/s). PSV ratio ≥2.0 (50–74% stenosis); ≥4.0 (≥75% critical narrowing); monophasic low-velocity = severe ischemia.",
    vesselsMapped: [
      "Common femoral & profunda origin",
      "Proximal, mid & distal SFA / popliteal",
      "Anterior & posterior tibial arteries",
      "Peroneal artery & dorsalis pedis",
      "Atherosclerotic plaque & collateral flow",
    ],
    keyIndications: [
      "Calf pain on walking (intermittent claudication)",
      "Diabetic foot ulcer or slow-healing sore",
      "Rest pain in toes, pallor, or cold foot",
      "Pre-stent / bypass surgical planning",
    ],
    transducer: "Linear 5–12 MHz + Slow-Flow Power Doppler Pedal Check",
    guidelineStandard: "SVU / TASC II PAD Criteria",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting needed for leg arteries. Avoid smoking/nicotine & caffeine 2 hours prior. Bring diabetes/HbA1c labs and any foot wound notes.",
    duration: "30–40 min",
    tat: "30–45 min",
    priceRange: "₹2,400 – ₹4,200",
    imageUrl: DOPPLER_IMAGES.limbDvt,
    serviceFaqs: [
      {
        q: "Why is Peripheral Arterial Doppler preferred for diabetic feet?",
        a: "Diabetic patients often have stiff, calcified ankle arteries that skew standard blood-pressure cuffs. Direct Color Doppler visualizes exact blood flow right down to the foot.",
      },
      {
        q: "Can it determine whether I need medicine or angioplasty?",
        a: "Yes — mapping exact blockage length and runoff vessels helps your vascular surgeon choose between exercise/medication therapy, stenting, or bypass.",
      },
      {
        q: "How quickly is the report ready?",
        a: "Detailed segmental waveform diagram and MD-signed report delivered within 30–45 minutes.",
      },
    ],
  }),

  // ── CAT 04: VENOUS, VARICOSE REFLUX & URGENT DVT SCANS (4) ───────────────
  makeDop({
    slug: "venous-doppler",
    code: "DOP-12",
    name: "Venous Doppler",
    categoryId: "venous-dvt",
    vesselTerritory: "Deep & Superficial Veins",
    dopplerMode: "Compression + Reflux Duplex",
    tagline: "Painless blood-clot exclusion, valve reflux & varicose mapping",
    summary:
      "Real-time venous ultrasound evaluating deep veins for thrombosis (DVT), superficial veins (GSV/SSV) for faulty valves, perforators, phlebitis, and venous flow augmentation toward the heart.",
    clinicalDetail:
      "Using sequential gentle probe compression every 2 cm alongside Color Doppler calf-squeeze augmentation and standing Valsalva reflux checks, Venous Doppler answers both urgent clot questions and chronic varicose-vein treatment mapping cleanly.",
    clinicalThresholds:
      "Complete wall-to-wall vein collapse = no DVT. Pathologic reflux defined as reversed flow lasting >0.5s (superficial GSV/SSV) or >1.0s (deep femoral/popliteal).",
    vesselsMapped: [
      "Common femoral, femoral & popliteal veins",
      "Paired calf tibial & peroneal veins",
      "Great & Small Saphenous Veins (GSV/SSV)",
      "Saphenofemoral (SFJ) & SPJ junctions",
      "Incompetent thigh/calf perforators",
    ],
    keyIndications: [
      "Leg swelling, heaviness, or aching",
      "Visible bulging varicose veins",
      "Suspected superficial thrombophlebitis",
      "Pre-flight or post-surgery clot screen",
    ],
    transducer: "High-Res Linear 5–12 MHz Compression Duplex",
    guidelineStandard: "ESVS / SRU Venous Consensus",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting needed. Wear loose shorts or easily rolled trousers. Inform our desk immediately if you have sudden painful swelling or shortness of breath.",
    duration: "20–35 min",
    tat: "25–45 min",
    priceRange: "₹2,000 – ₹3,800",
    imageUrl: DOPPLER_IMAGES.limbDvt,
    serviceFaqs: [
      {
        q: "Does Venous Doppler detect both DVT and varicose veins?",
        a: "Yes — compression checks rule out deep vein clots (DVT), while standing Valsalva maneuvers map leaky superficial valves behind varicose veins.",
      },
      {
        q: "Can I get a Venous Doppler immediately if my calf is swollen?",
        a: "Yes — call 08879327184 for priority urgent DVT triage slots and rapid MD report release.",
      },
      {
        q: "Should I remove compression stockings before the scan?",
        a: "Yes, wear comfortable loose clothing so stockings can be easily removed for direct probe contact.",
      },
    ],
  }),
  makeDop({
    slug: "venous-insufficiency-scan",
    code: "DOP-13",
    name: "Venous Insufficiency Scan",
    categoryId: "venous-dvt",
    vesselTerritory: "Superficial / Deep Reflux Map",
    dopplerMode: "Standing Valsalva Reflux Study",
    tagline: "Road-mapping varicose veins & perforators prior to laser/RFA",
    summary:
      "Comprehensive chronic venous insufficiency (CVI) mapping performed upright/standing to pinpoint SFJ/SPJ valve failure, measure GSV/SSV diameters, time reflux durations, and mark incompetent perforators.",
    clinicalDetail:
      "Varicose vein treatments (EVLA laser, RFA, glue, or sclerotherapy) succeed only when every reflux source is mapped precisely. Our standing protocol accurately measures exact diameters (cm/mm) at thigh/knee/calf levels and documents perforator heights from the heel.",
    clinicalThresholds:
      "Superficial reflux >0.5s; Perforator reflux >0.35s & diameter ≥3.5 mm; Deep venous reflux >1.0s. Exact SFJ/SPJ/GSV/SSV millimeter diameters charted.",
    vesselsMapped: [
      "Saphenofemoral (SFJ) & SPJ reflux time",
      "GSV diameter (groin, mid-thigh, knee, calf)",
      "SSV course & Giacomini extension",
      "Perforator location (cm above sole)",
      "Deep vein patency (rules out post-DVT)",
    ],
    keyIndications: [
      "Pre-EVLA / RFA / glue varicose planning",
      "Brownish ankle skin staining or itching",
      "Non-healing venous stasis leg ulcer",
      "Evening ankle edema & restless heaviness",
    ],
    transducer: "High-Freq Linear 7–12 MHz (Standing Protocol)",
    guidelineStandard: "ESVS / UIP Varicose Mapping",
    prepTag: "No Prep Needed",
    prepInstructions:
      "No fasting required. Wear loose shorts if possible. Let our team know if you feel lightheaded standing for several minutes so we can pace breaks comfortably.",
    duration: "30–45 min",
    tat: "30–45 min",
    priceRange: "₹2,600 – ₹4,400",
    imageUrl: DOPPLER_IMAGES.limbDvt,
    serviceFaqs: [
      {
        q: "Why is a Venous Insufficiency Scan performed while standing?",
        a: "Gravity exposes leaky valves. Scanning lying flat can miss mild or moderate reflux that visibly reverses when you stand upright.",
      },
      {
        q: "Is this report accepted by vascular surgeons for laser/RFA planning?",
        a: "Yes — it includes exact GSV/SSV diameters, junction reflux times, and perforator distances ready for EVLA, RFA, or VenaSeal planning.",
      },
      {
        q: "Can both legs be mapped in one visit?",
        a: "Yes, bilateral reflux mapping is commonly ordered and cleanly tabulated side-by-side.",
      },
    ],
  }),
  makeDop({
    slug: "deep-vein-thrombosis-scan",
    code: "DOP-14",
    name: "Deep Vein Thrombosis Scan",
    categoryId: "venous-dvt",
    vesselTerritory: "Deep Venous Clot Exclusion",
    dopplerMode: "Priority Compression Duplex",
    tagline: "Urgent same-day DVT clot exclusion & pulmonary embolism prevention",
    summary:
      "Fast-track, priority Deep Vein Thrombosis (DVT) compression Doppler ruling out acute blood clots across proximal and calf deep veins after surgery, immobility, long flights, cancer therapy, or sudden swelling.",
    clinicalDetail:
      "Undiagnosed DVT carries a serious risk of pulmonary embolism. We prioritize suspected DVT referrals with immediate slots, rapid MD Radiologist review, and direct physician notification whenever acute thrombus is detected—documenting exact proximal extent (e.g., iliac, CFV, femoral, or popliteal).",
    clinicalThresholds:
      "Normal = 100% vein compressibility with spontaneous phasic flow. Non-compressible lumen + absent Color flow = acute/subacute DVT; proximal extent charted immediately.",
    vesselsMapped: [
      "External iliac / Common femoral vein",
      "Proximal, mid & distal femoral vein",
      "Popliteal vein & trifurcation",
      "Gastrocnemius, soleal & tibial veins",
      "Proximal GSV (rules out close SVT)",
    ],
    keyIndications: [
      "Sudden one-sided calf swelling or pain",
      "Warmth, redness, or tenderness in leg",
      "Post-surgery, fracture, or long-haul flight",
      "Elevated D-dimer blood test correlation",
    ],
    transducer: "High-Res Linear 5–12 MHz Compression + Augmentation",
    guidelineStandard: "SRU Whole-Leg DVT Consensus",
    prepTag: "Urgent Same-Day",
    prepInstructions:
      "URGENT PRIORITY: Call 08879327184 directly for an immediate slot. No fasting needed. Do NOT massage a suspected swollen calf before scanning.",
    duration: "15–25 min",
    tat: "Urgent: 15–30 min",
    priceRange: "₹2,000 – ₹3,500",
    popular: true,
    imageUrl: DOPPLER_IMAGES.limbDvt,
    serviceFaqs: [
      {
        q: "How fast can I get results for a suspected DVT?",
        a: "Urgent DVT scans are prioritized immediately — verbal reassurance or physician alert happens on the spot, with signed print + WhatsApp PDF in 15–30 minutes.",
      },
      {
        q: "Should I massage my swollen painful leg before coming in?",
        a: "No! Never rub or massage a limb suspected of having a DVT, as forceful pressure could dislodge a loose clot.",
      },
      {
        q: "If D-dimer is high, do I still need a Deep Vein Thrombosis Scan?",
        a: "Yes — D-dimer is sensitive but non-specific. Ultrasound directly confirms or excludes a clot accurately.",
      },
    ],
  }),
  makeDop({
    slug: "dvt-doppler",
    code: "DOP-15",
    name: "Dvt Doppler",
    categoryId: "venous-dvt",
    vesselTerritory: "Whole-Leg / Arm Deep Veins",
    dopplerMode: "Urgent Whole-Limb Duplex",
    tagline: "Rapid clot-screening DVT Doppler with direct doctor alert",
    summary:
      "Streamlined, high-accuracy DVT Doppler confirming vein patency from groin/axilla through distal calf/forearm veins—also supporting post-treatment recanalization tracking for patients on anticoagulants.",
    clinicalDetail:
      "Whether ordered urgently for acute swelling or routinely to check clot resolution after 3–6 months of blood thinners, our DVT Doppler classifies thrombus precisely (acute vs chronic wall-thickening, occlusive vs non-occlusive) so physicians adjust anticoagulation safely.",
    clinicalThresholds:
      "Wall-to-wall compression test; spontaneous + phasic respiration flow; acute (hypoechoic/expanded) vs chronic (echogenic/recanalized synechiae).",
    vesselsMapped: [
      "Common femoral & deep femoral confluence",
      "Femoral & popliteal deep trunks",
      "Soleal & posterior tibial calf veins",
      "Superficial saphenous junction proximity",
      "Residual clot burden (follow-up scans)",
    ],
    keyIndications: [
      "Acute calf pain, pitting edema, or redness",
      "Elevated D-dimer or cancer-related risk",
      "Follow-up on blood thinners (Eliquis/Warfarin)",
      "Bedridden or post-orthopedic screening",
    ],
    transducer: "Linear 5–12 MHz Compression & Color Duplex",
    guidelineStandard: "SRU / ASH DVT Imaging Guide",
    prepTag: "Urgent Same-Day",
    prepInstructions:
      "No fasting needed. Call 08879327184 for priority urgent same-day slots. Bring any D-dimer result or prior DVT scan for clot comparison.",
    duration: "15–25 min",
    tat: "Urgent: 15–30 min",
    priceRange: "₹2,000 – ₹3,500",
    imageUrl: DOPPLER_IMAGES.specialistReview,
    serviceFaqs: [
      {
        q: "Can DVT Doppler be used to check if an old clot has cleared?",
        a: "Yes — follow-up DVT Doppler maps residual wall thickening vs full recanalization so your physician knows whether to continue or stop blood thinners.",
      },
      {
        q: "Can a single DVT Doppler check the whole leg including calf veins?",
        a: "Yes — our whole-leg protocol inspects both proximal thigh/popliteal veins and paired deep calf veins.",
      },
      {
        q: "If I experience sudden chest pain or breathlessness, should I wait for a scan?",
        a: "No — sudden chest pain or severe shortness of breath requires immediate emergency hospital evaluation (ER) to rule out pulmonary embolism.",
      },
    ],
  }),

  // ── CAT 05: PREGNANCY & OBSTETRIC DOPPLERS (6) ───────────────────────────
  makeDop({
    slug: "pregnancy-doppler",
    code: "DOP-16",
    name: "Pregnancy Doppler",
    categoryId: "obstetric-doppler",
    vesselTerritory: "Maternal-Fetal Circulation",
    dopplerMode: "ALARA-Safe Obstetric Duplex",
    tagline: "Placental perfusion, oxygenation & growth-restriction check",
    summary:
      "Radiation-free, ALARA-compliant Pregnancy Doppler measuring blood flow across uterine, umbilical, and fetal middle cerebral arteries—safeguarding high-risk, hypertensive, diabetic, or growth-restricted pregnancies.",
    clinicalDetail:
      "When an obstetrician monitors high blood pressure, gestational diabetes, reduced movements, or a smaller-than-expected baby, Pregnancy Doppler reveals in real time whether the placenta is nourishing the fetus smoothly—delivering crisp PI, RI, S/D, and CPR metrics within 30–45 minutes.",
    clinicalThresholds:
      "Normal forward diastolic flow in UA (low PI); high-resistance normal MCA (PI > UA PI → CPR >1.0–1.1); normal mean Uterine Artery PI without diastolic notching.",
    vesselsMapped: [
      "Bilateral maternal uterine arteries (PI)",
      "Umbilical artery (PI, RI, S/D)",
      "Fetal Middle Cerebral Artery (MCA-PI/PSV)",
      "Cerebroplacental Ratio (CPR)",
      "Growth biometry & AFI correlation",
    ],
    keyIndications: [
      "High BP / preeclampsia or GDM in pregnancy",
      "Small-for-dates baby (FGR / IUGR)",
      "Low amniotic fluid (oligohydramnios)",
      "Twin or post-term (>40w) surveillance",
    ],
    transducer: "Curvilinear 2–5 MHz Obstetric Spectral Duplex",
    guidelineStandard: "ISUOG / PCPNDT Compliant",
    prepTag: "PCPNDT Photo ID",
    prepInstructions:
      "No fasting or full bladder needed after 16 weeks. Mandatory under PCPNDT Act: bring original valid government photo ID, signed OB/GYN prescription, and prior growth scans.",
    duration: "25–35 min",
    tat: "25–45 min",
    priceRange: "₹2,200 – ₹3,600",
    popular: true,
    imageUrl: DOPPLER_IMAGES.obstetricDoppler,
    serviceFaqs: [
      {
        q: "Is Pregnancy Doppler safe for my baby?",
        a: "Yes. Our MD Radiologists strictly enforce ALARA obstetric power limits, keeping Doppler sampling brief and well within ISUOG/AIUM thermal safety thresholds.",
      },
      {
        q: "Do I need a full bladder or fasting for Pregnancy Doppler?",
        a: "Neither — eat normally and stay comfortably hydrated. Just remember your valid government photo ID and OB/GYN prescription (PCPNDT).",
      },
      {
        q: "Is sex determination performed during Pregnancy Doppler?",
        a: "Never. Fetal sex determination is illegal under the PCPNDT Act and is strictly not performed at Henotic Diagnostics.",
      },
    ],
  }),
  makeDop({
    slug: "obstetric-doppler",
    code: "DOP-17",
    name: "Obstetric Doppler",
    categoryId: "obstetric-doppler",
    vesselTerritory: "Complete Fetoplacental Unit",
    dopplerMode: "Multi-Vessel Spectral + CPR",
    tagline: "Multi-vessel fetoplacental study ready for OB/GYN decision-making",
    summary:
      "Clinician-focused Obstetric Doppler profiling maternal uterine arteries, umbilical artery, MCA, CPR brain-sparing ratio, and ductus venosus (when indicated) alongside amniotic fluid and fetal growth.",
    clinicalDetail:
      "Formatted explicitly for trend comparison across serial antenatal visits, Obstetric Doppler alerts maternity teams early to placental insufficiency, preeclampsia stress, or fetal anemia so delivery timing is safely individualized.",
    clinicalThresholds:
      "Tracks interval shifts in UA PI, absent/reversed end-diastolic velocity (AEDV/REDV), MCA-PSV MoM (>1.5 MoM flags anemia risk), and DV positive vs reversed a-wave.",
    vesselsMapped: [
      "Maternal uterine arteries (UtA-PI)",
      "Umbilical artery free-loop waveforms",
      "Fetal MCA PI & angle-corrected PSV",
      "Cerebroplacental Ratio (CPR)",
      "Ductus venosus (when FGR indicated)",
    ],
    keyIndications: [
      "Serial high-risk antenatal surveillance",
      "Rh-negative fetal anemia screening",
      "Monochorionic twin selective FGR",
      "Prior stillbirth or severe preeclampsia",
    ],
    transducer: "High-Sensitivity Obstetric Spectral Color Suite",
    guidelineStandard: "ISUOG Multi-Vessel Obstetric",
    prepTag: "PCPNDT Photo ID",
    prepInstructions:
      "No fasting needed. Mandatory: carry original valid government photo ID, signed OB/GYN prescription, and all earlier Doppler trend reports.",
    duration: "25–35 min",
    tat: "25–45 min",
    priceRange: "₹2,400 – ₹3,800",
    imageUrl: DOPPLER_IMAGES.obstetricDoppler,
    serviceFaqs: [
      {
        q: "Can Obstetric Doppler be combined with Growth Scan & BPP?",
        a: "Yes — combining Growth + Obstetric Doppler + BPP (8/8) in a single appointment gives the most complete third-trimester wellbeing dossier.",
      },
      {
        q: "How often is Obstetric Doppler repeated in FGR?",
        a: "Depending on waveform severity, obstetricians typically repeat every 1–2 weeks for mild changes, or twice weekly for closer surveillance.",
      },
      {
        q: "Are female radiologists available?",
        a: "Yes — mention your preference when booking at 08879327184 or on WhatsApp.",
      },
    ],
  }),
  makeDop({
    slug: "uterine-artery-doppler",
    code: "DOP-18",
    name: "Uterine Artery Doppler",
    categoryId: "obstetric-doppler",
    vesselTerritory: "Bilateral Maternal Uterine Arteries",
    dopplerMode: "Pulsed-Wave Placental Screen",
    tagline: "Preeclampsia & early placental-resistance screening (11–24w)",
    summary:
      "Targeted Doppler measuring bilateral maternal uterine artery Pulsatility Index (PI) and early diastolic notching—screening for early-onset preeclampsia, FGR risk, and impaired placental spiral-artery remodeling.",
    clinicalDetail:
      "As the placenta implants in the first and early second trimesters, maternal uterine arteries normally widen into low-resistance conduits. Persistently elevated PI or diastolic notching identifies pregnancies that may benefit from preventive OB/GYN care (e.g., low-dose aspirin initiated early).",
    clinicalThresholds:
      "Mean UtA-PI benchmarked to gestational-age centiles (11–13+6w & 18–24w); presence or absence of unilateral/bilateral early diastolic notch clearly reported.",
    vesselsMapped: [
      "Right uterine artery (at iliac crossover)",
      "Left uterine artery (at iliac crossover)",
      "Mean Uterine Artery PI & centile",
      "Early diastolic notching status",
      "Optional pelvic fibroid / adenomyosis flow",
    ],
    keyIndications: [
      "Combined with 11–13+6w NT screening",
      "Combined with 18–22w Level 2 Anomaly",
      "Prior preeclampsia or pregnancy loss",
      "Fertility / recurrent implantation workup",
    ],
    transducer: "Curvilinear 2–5 MHz (or TVS in early screening)",
    guidelineStandard: "FMF UK / ISUOG UtA Protocol",
    prepTag: "PCPNDT Photo ID",
    prepInstructions:
      "No fasting required. For pregnancy scans, original government photo ID & OB/GYN prescription are mandatory under the PCPNDT Act.",
    duration: "15–20 min",
    tat: "25–40 min",
    priceRange: "₹1,800 – ₹2,800",
    imageUrl: DOPPLER_IMAGES.obstetricDoppler,
    serviceFaqs: [
      {
        q: "When is Uterine Artery Doppler usually performed?",
        a: "Most commonly alongside the NT Scan (11–13+6 weeks) for early preeclampsia prediction and/or the Level 2 Anomaly Scan (18–22 weeks).",
      },
      {
        q: "What does a diastolic notch mean?",
        a: "A mild early diastolic notch indicates higher uterine vascular resistance. If seen early, your OB/GYN correlates it with BP, medical history, and follow-up scans.",
      },
      {
        q: "Can Uterine Artery Doppler also be done before pregnancy for fertility?",
        a: "Yes — fertility specialists sometimes assess uterine/endometrial blood flow before embryo transfer (IVF).",
      },
    ],
  }),
  makeDop({
    slug: "uterine-doppler",
    code: "DOP-19",
    name: "Uterine Doppler",
    categoryId: "obstetric-doppler",
    vesselTerritory: "Uterine & Endometrial Flow",
    dopplerMode: "Color & Spectral Perfusion",
    tagline: "Uterine arterial resistance & maternal placental adaptation scan",
    summary:
      "Focused Uterine Doppler evaluating bilateral uterine artery waveforms, PI/RI indices, and notching—supporting both antenatal preeclampsia screening and gynecological/fertility uterine perfusion checks.",
    clinicalDetail:
      "Performed smoothly via transabdominal (pregnancy) or high-resolution transvaginal (non-pregnant fertility) presets, Uterine Doppler measures vascular compliance across both uterine walls in 15–20 minutes with zero radiation.",
    clinicalThresholds:
      "Gestational-age-adjusted Mean UtA-PI; unilateral/bilateral notching flag; endometrial/subendometrial zone vascularity (in fertility studies).",
    vesselsMapped: [
      "Bilateral main uterine arteries",
      "Mean PI, RI & S/D ratios",
      "Diastolic notch evaluation",
      "Placental bed vascularity (if pregnant)",
      "Subendometrial perfusion (if fertility)",
    ],
    keyIndications: [
      "High-risk pregnancy BP screening",
      "IVF / frozen embryo transfer prep",
      "Recurrent miscarriage workup",
      "Suspected uterine AVM or fibroid flow",
    ],
    transducer: "Curvilinear 2–5 MHz / Endocavitary 5–9 MHz TVS",
    guidelineStandard: "FMF UK / ISUOG UtA Standard",
    prepTag: "PCPNDT Photo ID",
    prepInstructions:
      "For obstetric scans bring original photo ID & OB/GYN prescription (PCPNDT). For fertility TVS uterine Doppler, empty your bladder right before scanning.",
    duration: "15–20 min",
    tat: "25–40 min",
    priceRange: "₹1,800 – ₹2,800",
    imageUrl: DOPPLER_IMAGES.arterialConsole,
    serviceFaqs: [
      {
        q: "Is Uterine Doppler the same as Uterine Artery Doppler?",
        a: "Yes — both terms describe measuring blood-flow resistance and notching in the right and left uterine arteries.",
      },
      {
        q: "Why do IVF doctors order Uterine Doppler?",
        a: "Adequate uterine and subendometrial blood flow helps assess endometrial receptivity prior to embryo transfer.",
      },
      {
        q: "Is fasting needed?",
        a: "No fasting is required for either obstetric or fertility Uterine Doppler.",
      },
    ],
  }),
  makeDop({
    slug: "umbilical-artery-doppler",
    code: "DOP-20",
    name: "Umbilical Artery Doppler",
    categoryId: "obstetric-doppler",
    vesselTerritory: "Fetoplacental Cord Loop",
    dopplerMode: "Free-Loop Spectral Duplex",
    tagline: "Primary placental resistance & fetal nourishment indicator",
    summary:
      "Cornerstone obstetric Doppler sampling the umbilical artery inside a free cord loop—quantifying PI, RI, and S/D ratio to verify healthy low-resistance oxygen and nutrient exchange between placenta and baby.",
    clinicalDetail:
      "As pregnancy progresses from 20 to 40 weeks, normal umbilical artery resistance steadily falls, allowing generous continuous forward flow even between heartbeats (diastole). Rising PI, absent (AEDV), or reversed (REDV) end-diastolic flow gives obstetricians critical early warning to protect fetal safety.",
    clinicalThresholds:
      "Normal = continuous forward diastolic flow with PI <95th centile for GA. Flagged tiers: elevated PI (>95th), Absent EDV (AEDV), Reversed EDV (REDV — urgent OB alert).",
    vesselsMapped: [
      "Umbilical artery (free floating loop)",
      "Pulsatility Index (PI) & centile",
      "Resistive Index (RI) & S/D ratio",
      "End-diastolic flow status (forward/AEDV/REDV)",
      "3-vessel cord confirmation (2A + 1V)",
    ],
    keyIndications: [
      "Small-for-gestational-age / FGR check",
      "Maternal hypertension / preeclampsia",
      "Gestational diabetes or low AFI",
      "Twin growth-discordance surveillance",
    ],
    transducer: "Curvilinear 2–5 MHz Obstetric Spectral Probe",
    guidelineStandard: "ISUOG / RCOG UA Doppler",
    prepTag: "PCPNDT Photo ID",
    prepInstructions:
      "No fasting or full bladder needed. Mandatory PCPNDT rule: bring original valid government photo ID, OB/GYN prescription, and prior growth reports.",
    duration: "15–25 min",
    tat: "20–35 min",
    priceRange: "₹1,800 – ₹2,800",
    imageUrl: DOPPLER_IMAGES.obstetricDoppler,
    serviceFaqs: [
      {
        q: "Where is the Umbilical Artery Doppler measured?",
        a: "Typically in a free-floating mid-loop of the umbilical cord during fetal quiescence (no breathing/movement) for reproducible accuracy.",
      },
      {
        q: "What if Absent or Reversed End-Diastolic Flow is found?",
        a: "Our radiologist immediately notifies your obstetrician the same day so timely hospital monitoring or delivery planning can take place.",
      },
      {
        q: "Can Umbilical Artery Doppler be paired with MCA Doppler?",
        a: "Yes — pairing both lets us calculate the Cerebroplacental Ratio (CPR), the most sensitive marker of mild late-onset placental stress.",
      },
    ],
  }),
  makeDop({
    slug: "middle-cerebral-artery-doppler",
    code: "DOP-21",
    name: "Middle Cerebral Artery Doppler",
    categoryId: "obstetric-doppler",
    vesselTerritory: "Fetal Circle of Willis (MCA)",
    dopplerMode: "Angle-Corrected PSV & PI",
    tagline: "Brain-sparing CPR oxygenation & non-invasive fetal anemia screen",
    summary:
      "Precision fetal cranial Doppler measuring Middle Cerebral Artery (MCA) Pulsatility Index for brain-sparing stress detection in FGR, plus angle-corrected Peak Systolic Velocity (PSV) to screen non-invasively for fetal anemia.",
    clinicalDetail:
      "When a placenta underperforms, the fetus protects its brain by dilating cerebral vessels—lowering MCA PI (the 'brain-sparing effect') and depressing the CPR ratio. Separately, in Rh-isoimmunization or twin anemia (TAPS), angle-corrected (≈0°) MCA-PSV >1.5 MoM reliably flags moderate-to-severe fetal anemia without risky amniocentesis.",
    clinicalThresholds:
      "Normal high-resistance MCA-PI (>5th centile); CPR (MCA-PI ÷ UA-PI) >1.0–1.1 reassuring; Anemia alert threshold: MCA-PSV >1.5 MoM for gestational age.",
    vesselsMapped: [
      "Circle of Willis axial plane",
      "Proximal MCA (within 2 mm of ICA)",
      "MCA-PI (brain-sparing screen)",
      "Angle-corrected MCA-PSV (cm/s & MoM)",
      "Paired Cerebroplacental Ratio (CPR)",
    ],
    keyIndications: [
      "Rh-negative / alloimmunized pregnancy",
      "Late-onset FGR & CPR ratio tracking",
      "Monochorionic twins (TAPS screening)",
      "Suspected fetal parvovirus / anemia",
    ],
    transducer: "High-Res Curvilinear 2–5 MHz (0° Angle Preset)",
    guidelineStandard: "ISUOG / Mari MCA-PSV Protocol",
    prepTag: "PCPNDT Photo ID",
    prepInstructions:
      "No fasting or full bladder needed. Mandatory PCPNDT rule: bring original valid government photo ID, OB/GYN prescription, and prior blood antibody/scan reports.",
    duration: "20–30 min",
    tat: "25–45 min",
    priceRange: "₹2,200 – ₹3,400",
    imageUrl: DOPPLER_IMAGES.obstetricDoppler,
    serviceFaqs: [
      {
        q: "What is the 'brain-sparing effect' on MCA Doppler?",
        a: "When oxygen supply dips, the baby naturally widens brain arteries so the developing brain receives priority blood flow — seen as a lower-than-normal MCA-PI and CPR ratio.",
      },
      {
        q: "How does MCA-PSV detect fetal anemia?",
        a: "Anemic blood is thinner and flows faster. Measuring exact peak systolic velocity (with near-zero Doppler angle) and converting to MoM safely screens for anemia without needles.",
      },
      {
        q: "Does MCA Doppler require any extra radiation?",
        a: "Zero radiation — performed briefly under strict ALARA safety guidelines alongside standard fetal wellbeing checks.",
      },
    ],
  }),
];

// ── 5 INTERACTIVE VASCULAR TERRITORIES ───────────────────────────────────────
export const VASCULAR_TERRITORY_ZONES: VascularTerritoryZone[] = [
  {
    id: "zone-neck",
    label: "Neck & Brain",
    sub: "Carotid & Vertebral",
    metric: "NASCET / IMT",
    desc: "Stroke prevention, plaque stability, dizziness/TIA & vertebral antegrade flow.",
    slugs: ["carotid-doppler", "carotid-artery-doppler"],
  },
  {
    id: "zone-renal",
    label: "Kidneys & Aorta",
    sub: "Renal Duplex",
    metric: "RAR <3.5 • RI",
    desc: "Contrast-free hypertension, creatinine spike & renal artery stenosis workup.",
    slugs: ["renal-doppler", "color-doppler"],
  },
  {
    id: "zone-upper",
    label: "Upper Limbs",
    sub: "Arms & AV Fistula",
    metric: "Tos / AVF Flow",
    desc: "Arm swelling, PICC-line clots, cold fingers & pre-dialysis vessel mapping.",
    slugs: ["upper-limb-doppler", "arterial-doppler"],
  },
  {
    id: "zone-lower",
    label: "Lower Limbs & DVT",
    sub: "PAD, Reflux & Clots",
    metric: "Reflux >0.5s",
    desc: "Urgent DVT clot exclusion, diabetic foot PAD & standing varicose reflux mapping.",
    slugs: ["lower-limb-doppler", "peripheral-arterial-doppler", "venous-insufficiency-scan", "deep-vein-thrombosis-scan", "dvt-doppler"],
  },
  {
    id: "zone-obstetric",
    label: "Obstetric / Fetal",
    sub: "UtA, UA & MCA",
    metric: "CPR • PSV MoM",
    desc: "Preeclampsia screening, placental oxygenation, FGR & fetal anemia monitoring.",
    slugs: ["pregnancy-doppler", "obstetric-doppler", "uterine-artery-doppler", "umbilical-artery-doppler", "middle-cerebral-artery-doppler"],
  },
];

// ── 4 FEATURED DOPPLER PACKAGES ──────────────────────────────────────────────
export const FEATURED_DOPPLER_PACKAGES: DopplerFeaturedPackage[] = [
  {
    id: "pkg-urgent-dvt",
    code: "DOP-PKG-DVT",
    offerPrice: 2200,
    mrpPrice: 3200,
    savingsPercent: 31,
    topPillLabel: "Priority Urgent Triage",
    title: "Lower Limb Venous / DVT Doppler",
    subtitle:
      "Rapid same-day whole-leg deep vein clot exclusion & standing SFJ/GSV reflux check with direct physician alert.",
    price: "2,200",
    mrp: "3,200",
    savings: "1,000",
    discountBadge: "31% OFF",
    tat: "Urgent: 15–30 min",
    tags: ["DVT", "NO FAST", "COMPRESSION"],
    imageUrl: DOPPLER_IMAGES.limbDvt,
    imageAlt: "Lower Limb Venous and Urgent DVT Doppler Examination",
    highlights: [
      "Complete groin-to-calf deep vein compression",
      "Standing SFJ/SPJ reflux timing (>0.5s threshold)",
      "Differentiates acute vs chronic thrombus",
      "MD signed print + instant WhatsApp PDF",
    ],
    bookingName: "Deep Vein Thrombosis Scan",
  },
  {
    id: "pkg-carotid-duplex",
    code: "DOP-PKG-CAROTID",
    offerPrice: 2200,
    mrpPrice: 3400,
    savingsPercent: 35,
    topPillLabel: "Stroke Risk Screening",
    title: "Carotid & Vertebral Color Doppler",
    subtitle:
      "Bilateral neck duplex measuring IMT, plaque vulnerability, NASCET stenosis percentages & vertebral flow direction.",
    price: "2,200",
    mrp: "3,400",
    savings: "1,200",
    discountBadge: "35% OFF",
    tat: "Report in 25–45 min",
    popular: true,
    tags: ["NASCET", "IMT", "NO CONTRAST"],
    imageUrl: DOPPLER_IMAGES.heroVascular,
    imageAlt: "Carotid and Vertebral Artery Color Doppler",
    highlights: [
      "CCA, ICA, ECA & bilateral vertebral waveforms",
      "SRU / NASCET angle-corrected PSV/EDV ratios",
      "Soft vs calcified plaque characterization",
      "Zero dye & zero radiation — cardiac safe",
    ],
    bookingName: "Carotid Doppler",
  },
  {
    id: "pkg-renal-duplex",
    code: "DOP-PKG-RENAL",
    offerPrice: 2800,
    mrpPrice: 4200,
    savingsPercent: 33,
    topPillLabel: "6–8h Fast • Morning Slot",
    title: "Bilateral Renal Artery Doppler",
    subtitle:
      "Contrast-free kidney artery & vein study quantifying PSV, RAR, intrarenal RI & tardus-parvus patterns for high BP.",
    price: "2,800",
    mrp: "4,200",
    savings: "1,400",
    discountBadge: "33% OFF",
    tat: "Report in 30–45 min",
    tags: ["RAR <3.5", "CKD SAFE", "HYPERTENSION"],
    imageUrl: DOPPLER_IMAGES.arterialConsole,
    imageAlt: "Renal Artery Color Doppler Console",
    highlights: [
      "Aortic-to-renal origin PSV & RAR calculation",
      "Upper/mid/lower intrarenal RI & acceleration time",
      "100% contrast-free — safe with raised creatinine",
      "Includes baseline bilateral renal size & cortex",
    ],
    bookingName: "Renal Doppler",
  },
  {
    id: "pkg-ob-doppler",
    code: "DOP-PKG-OB",
    offerPrice: 2400,
    mrpPrice: 3600,
    savingsPercent: 33,
    topPillLabel: "PCPNDT Compliant",
    title: "Obstetric Multi-Vessel Doppler",
    subtitle:
      "Complete ISUOG fetoplacental study profiling Uterine, Umbilical & MCA arteries plus Cerebroplacental Ratio (CPR).",
    price: "2,400",
    mrp: "3,600",
    savings: "1,200",
    discountBadge: "33% OFF",
    tat: "Report in 25–45 min",
    tags: ["UtA / UA", "MCA-PSV", "CPR"],
    imageUrl: DOPPLER_IMAGES.obstetricDoppler,
    imageAlt: "Obstetric Multi-Vessel Color Doppler",
    highlights: [
      "Bilateral uterine artery PI & notching check",
      "UA forward/absent/reversed diastolic waveform",
      "MCA-PI brain-sparing & PSV anemia screen",
      "ALARA fetal safety • Female MD available",
    ],
    bookingName: "Pregnancy Doppler",
  },
];

// ── INTERACTIVE SYMPTOM-TO-DOPPLER MATCHER (6 SCENARIOS) ─────────────────────
export const DOPPLER_SCENARIO_MATCHER: DopplerScenarioItem[] = [
  {
    id: "urgent-swelling",
    code: "V01",
    tag: "Urgent Triage",
    title: "Sudden Calf Swelling, Pain, Warmth or High D-Dimer",
    desc: "One-sided leg swelling post-surgery, flight, or immobility requiring fast clot exclusion.",
    matchHint: "Priority Urgent DVT & Venous Doppler",
    recommendedSlugs: ["deep-vein-thrombosis-scan", "dvt-doppler", "venous-doppler"],
    prepTip: "No fasting needed. Call 08879327184 directly. Do NOT massage the swollen calf.",
  },
  {
    id: "varicose-heaviness",
    code: "V02",
    tag: "Venous Reflux",
    title: "Visible Varicose Veins, Ankle Darkening or Leg Ulcer",
    desc: "Chronic evening heaviness, spider/bulging veins, or pre-EVLA / RFA surgical mapping.",
    matchHint: "Maps to Venous Insufficiency & Lower Limb",
    recommendedSlugs: ["venous-insufficiency-scan", "venous-doppler", "lower-limb-doppler"],
    prepTip: "Wear loose shorts for standing reflux & perforator height measurements.",
  },
  {
    id: "walking-pain-dm",
    code: "V03",
    tag: "Arterial / PAD",
    title: "Calf Cramps Walking, Cold Feet or Diabetic Foot Ulcer",
    desc: "Suspected arterial blockage, reduced pulse, or non-healing toe/heel wound.",
    matchHint: "Maps to Peripheral Arterial & Limb Doppler",
    recommendedSlugs: ["peripheral-arterial-doppler", "lower-limb-doppler", "arterial-doppler"],
    prepTip: "No fasting needed. Avoid smoking and caffeine 2 hours before scanning.",
  },
  {
    id: "dizziness-stroke",
    code: "V04",
    tag: "Neck / Stroke",
    title: "Dizziness, TIA, High Cholesterol or Heart Surgery Prep",
    desc: "Screening neck carotid plaque, narrowing (NASCET), IMT, or vertebral flow.",
    matchHint: "Maps to Carotid & Vascular Color Doppler",
    recommendedSlugs: ["carotid-doppler", "carotid-artery-doppler", "vascular-color-doppler"],
    prepTip: "Wear an open-collar shirt and remove neck chains. No fasting needed.",
  },
  {
    id: "high-bp-ckd",
    code: "V05",
    tag: "Renal / Arm",
    title: "Uncontrolled High BP, Raised Creatinine or Arm/AVF Check",
    desc: "Contrast-free kidney artery stenosis workup or upper-limb swelling / fistula mapping.",
    matchHint: "Maps to Renal & Upper Limb Doppler",
    recommendedSlugs: ["renal-doppler", "upper-limb-doppler", "vascular-doppler"],
    prepTip: "6–8 hour fast for Renal Doppler (morning slot best). Zero prep for Upper Limb.",
  },
  {
    id: "pregnancy-flow",
    code: "V06",
    tag: "Obstetric Flow",
    title: "High-Risk Pregnancy, Small Baby, BP/Diabetes or Rh Check",
    desc: "Uterine, Umbilical, MCA-PSV anemia & CPR placental oxygenation studies.",
    matchHint: "Maps to Pregnancy, UtA, UA & MCA Doppler",
    recommendedSlugs: ["pregnancy-doppler", "uterine-artery-doppler", "umbilical-artery-doppler", "middle-cerebral-artery-doppler"],
    prepTip: "No fasting needed. Original government photo ID + OB/GYN slip mandatory (PCPNDT).",
  },
];

// ── 10-ROW DOPPLER MODALITY COMPARISON MATRIX ────────────────────────────────
export const DOPPLER_COMPARISON_ROWS: DopplerComparisonRow[] = [
  {
    parameter: "Primary Vessel Territory",
    carotid: "CCA / ICA / Vert.",
    renal: "Renal Art. & Vein",
    pad: "Femoral → Pedal",
    dvt: "Deep & Sup. Veins",
    ob: "UtA / UA / MCA",
  },
  {
    parameter: "Primary Probe Frequency",
    carotid: "5–12 MHz Linear",
    renal: "2–5 MHz Curvilin.",
    pad: "5–12 MHz Linear",
    dvt: "5–12 MHz Linear",
    ob: "2–5 MHz Curvilin.",
  },
  {
    parameter: "Contrast Dye / Radiation",
    carotid: "Zero (100% Safe)",
    renal: "Zero (CKD Safe)",
    pad: "Zero (DM Safe)",
    dvt: "Zero (100% Safe)",
    ob: "Zero (ALARA Safe)",
  },
  {
    parameter: "Color + Spectral PW",
    carotid: "included",
    renal: "included",
    pad: "included",
    dvt: "included",
    ob: "included",
  },
  {
    parameter: "Key Clinical Metric",
    carotid: "PSV / NASCET %",
    renal: "RAR <3.5 • RI",
    pad: "Triphasic / PSV",
    dvt: "Collapse / >0.5s",
    ob: "PI / CPR / MoM",
  },
  {
    parameter: "Fasting Requirement",
    carotid: "None",
    renal: "6–8 Hours",
    pad: "None",
    dvt: "None",
    ob: "None",
  },
  {
    parameter: "Special Maneuver / ID",
    carotid: "Open Collar",
    renal: "Morning Slot Best",
    pad: "No Caffeine 2h",
    dvt: "Standing / Squeeze",
    ob: "PCPNDT Photo ID",
  },
  {
    parameter: "Typical Scan Duration",
    carotid: "20–30 min",
    renal: "30–40 min",
    pad: "30–40 min",
    dvt: "15–35 min",
    ob: "20–35 min",
  },
  {
    parameter: "MD Report Turnaround",
    carotid: "25–45 min",
    renal: "30–45 min",
    pad: "30–45 min",
    dvt: "15–30 min (Urgent)",
    ob: "25–45 min",
  },
  {
    parameter: "Indicative Starting Tariff",
    carotid: "₹2,200+",
    renal: "₹2,800+",
    pad: "₹2,200+",
    dvt: "₹2,000+",
    ob: "₹1,800+",
  },
];

// ── 8-STEP VASCULAR DIAGNOSTIC WORKFLOW ──────────────────────────────────────
export const DOPPLER_WORKFLOW_STEPS: DopplerWorkflowStep[] = [
  {
    code: "01",
    phase: "Triage",
    title: "Slot & Priority Screening",
    desc: "Routine same-day booking or immediate urgent DVT fast-track via 08879327184 / WhatsApp.",
    metric: "Urgent DVT Ready",
    iconKey: "calendar",
  },
  {
    code: "02",
    phase: "Prep",
    title: "Targeted Pre-Scan Check",
    desc: "6–8h fast for Renal Doppler, no caffeine/smoke 2h for arterial, photo ID for obstetric Doppler.",
    metric: "Zero Dye Needed",
    iconKey: "shield",
  },
  {
    code: "03",
    phase: "Baseline",
    title: "History & Prior Reports",
    desc: "Reviews prior stents, D-dimer, creatinine, BP/diabetes history, or earlier growth/Doppler charts.",
    metric: "Trend Synced",
    iconKey: "clipboard",
  },
  {
    code: "04",
    phase: "B-Mode",
    title: "Vessel Wall & Plaque Audit",
    desc: "High-res greyscale scan inspects vessel walls, soft vs calcified plaque, IMT, or clot echogenicity.",
    metric: "Sub-mm Detail",
    iconKey: "target",
  },
  {
    code: "05",
    phase: "Color",
    title: "Dual-Channel Flow Map",
    desc: "Real-time arterial (crimson) and venous (blue) flow direction confirms patency & turbulence.",
    metric: "Color + Power",
    iconKey: "radio",
  },
  {
    code: "06",
    phase: "Spectral",
    title: "Angle-Corrected Velocities",
    desc: "PW Doppler samples PSV, EDV, RAR, RI, PI, CPR & reflux seconds at calibrated ≤60° angles.",
    metric: "Calibrated ≤60°",
    iconKey: "activity",
  },
  {
    code: "07",
    phase: "Sign-Off",
    title: "MD Radiologist Grading",
    desc: "Structured SRU/NASCET, ESVS, or ISUOG report signed off with direct urgent alert if critical.",
    metric: "MD Verified",
    iconKey: "stethoscope",
  },
  {
    code: "08",
    phase: "Delivery",
    title: "Waveforms + Digital PDF",
    desc: "Annotated color plate printouts + encrypted WhatsApp PDF delivered in 15–45 minutes.",
    metric: "15–45 Min TAT",
    iconKey: "file",
  },
];

// ── PREPARATION PROTOCOLS & CHECKLIST ────────────────────────────────────────
export const DOPPLER_PREP_PROTOCOLS: DopplerPrepProtocol[] = [
  {
    group: "6–8 Hours Fasting",
    scans: "Renal Doppler (Morning Slot Recommended)",
    rule: "No food, milk, or juice for 6–8 hours prior to minimize bowel gas over the renal artery origins. Take regular BP medicines with plain water.",
    badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
  },
  {
    group: "Urgent Same-Day Triage",
    scans: "Deep Vein Thrombosis Scan & DVT Doppler",
    rule: "No fasting needed. Call 08879327184 directly for immediate slot priority. Never massage a painful, swollen calf prior to scanning.",
    badgeClass: "bg-rose-50 text-rose-900 border-rose-200",
  },
  {
    group: "No Caffeine / Smoking (2h)",
    scans: "Arterial, Carotid, Upper/Lower Limb & PAD Doppler",
    rule: "Avoid coffee, tea, energy drinks, and nicotine 2 hours prior so arteries remain in their natural resting tone during velocity measurements.",
    badgeClass: "bg-red-50 text-red-900 border-red-200",
  },
  {
    group: "Standing / Loose Attire",
    scans: "Venous Insufficiency & Lower/Upper Limb Doppler",
    rule: "Wear loose shorts, wide-leg trousers, or open-collar tops (for Carotid). Standing reflux views map exact varicose junction & perforator sizes.",
    badgeClass: "bg-blue-50 text-blue-900 border-blue-200",
  },
  {
    group: "Mandatory PCPNDT ID",
    scans: "Pregnancy, Obstetric, UtA, UA & MCA Doppler",
    rule: "Bring original government photo ID (Aadhaar/Passport/PAN) and signed OB/GYN prescription with registration number for statutory Form F.",
    badgeClass: "bg-pink-50 text-pink-900 border-pink-200",
  },
];

export const DOPPLER_PRE_SCAN_CHECKLIST: DopplerChecklistItem[] = [
  {
    id: "dop-rx",
    badge: "Documents",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    title: "Doctor Prescription / Side Specified (Left/Right/Bilateral)",
    desc: "Confirms exact vascular territory (arterial vs venous vs combined, unilateral vs bilateral).",
  },
  {
    id: "dop-prior",
    badge: "Comparison",
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
    title: "Prior Doppler, Stent, Angio, D-Dimer or Creatinine Reports",
    desc: "Crucial for measuring interval plaque change, clot resolution, or renal RI trends.",
  },
  {
    id: "dop-fast",
    badge: "Renal Only",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    title: "6–8h Fast Completed (If Booked for Renal Doppler)",
    desc: "Skip fasting for Carotid, Limb, PAD, Venous, DVT & Obstetric Dopplers.",
  },
  {
    id: "dop-stim",
    badge: "Arterial",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    title: "Avoided Caffeine & Nicotine 2 Hours Prior",
    desc: "Ensures accurate resting arterial peak systolic velocities and waveforms.",
  },
  {
    id: "dop-clothes",
    badge: "Access",
    badgeClass: "bg-blue-50 text-blue-800 border-blue-200",
    title: "Loose Clothing / Open Collar / Remove Chains",
    desc: "Shorts or wide pants for leg scans; open-neck shirt for Carotid; remove compression stockings.",
  },
  {
    id: "dop-id",
    badge: "Obstetric Only",
    badgeClass: "bg-pink-50 text-pink-800 border-pink-200",
    title: "Original Government Photo ID (If Pregnancy Doppler)",
    desc: "Required by law under the PCPNDT Act for all obstetric ultrasound & Doppler scans.",
  },
];

// ── HEMODYNAMIC GRADING STANDARDS & SAMPLE REPORTS ───────────────────────────
export const HEMODYNAMIC_GRADING_STANDARDS: HemodynamicGradingStandard[] = [
  {
    code: "01",
    tag: "Carotid",
    title: "SRU / NASCET Stenosis",
    desc: "Angle-corrected ICA PSV (<125, 125–230, >230 cm/s), ICA/CCA ratios, IMT & plaque echogenicity stratification.",
    footer: "Stroke Prevention",
  },
  {
    code: "02",
    tag: "Renal",
    title: "RAR <3.5 & Intrarenal RI",
    desc: "Aortic-to-renal peak velocity ratio, segmental RI (0.55–0.70 normal) & tardus-parvus acceleration time.",
    footer: "CKD / Contrast-Free",
  },
  {
    code: "03",
    tag: "Venous / DVT",
    title: "Collapse & >0.5s Reflux",
    desc: "Sequential compression testing for DVT clots alongside upright Valsalva junction & perforator sizing.",
    footer: "Urgent & Pre-Laser",
  },
  {
    code: "04",
    tag: "Obstetric",
    title: "ISUOG UtA / UA / MCA",
    desc: "Mean uterine PI, umbilical forward/AEDV/REDV, MCA-PSV MoM anemia screen & CPR brain-sparing ratio.",
    footer: "ALARA Fetal Safe",
  },
];

export const SAMPLE_DOPPLER_REPORTS: SampleDopplerReport[] = [
  {
    id: "rpt-carotid",
    tabLabel: "Carotid & Vertebral",
    code: "SAMPLE • DOP-06 / DOP-07",
    modality: "Bilateral Carotid & Vertebral Artery Color Doppler",
    indication: "Dizziness & hypertension stroke-risk evaluation",
    findings: [
      {
        label: "Right Carotid System",
        text: "CCA IMT 0.72 mm (normal). Tiny calcified plaque at bulb causing <20% diameter reduction. ICA PSV 74 cm/s, EDV 24 cm/s (ICA/CCA ratio 1.02 — normal).",
      },
      {
        label: "Left Carotid System",
        text: "CCA IMT 0.76 mm. Smooth focal plaque at proximal ICA causing 30–35% stenosis (not hemodynamically significant). ICA PSV 92 cm/s, EDV 29 cm/s (ratio 1.18).",
      },
      {
        label: "Vertebral Arteries",
        text: "Bilateral vertebral arteries normal in caliber with brisk antegrade systolic/diastolic flow. No subclavian steal phenomenon.",
      },
    ],
    impression:
      "Mild non-stenotic left proximal ICA plaque (<50% NASCET). No hemodynamically significant stenosis in either carotid or vertebral artery.",
    signedBy: "Dr. Prathibha Patil • MBBS, MD, DNB (MMC 61719)",
  },
  {
    id: "rpt-dvt",
    tabLabel: "Venous / DVT & Reflux",
    code: "SAMPLE • DOP-13 / DOP-14",
    modality: "Right Lower Limb Venous Duplex (DVT + Reflux Mapping)",
    indication: "Calf heaviness & visible medial varicose veins (rule out DVT)",
    findings: [
      {
        label: "Deep Venous System",
        text: "Common femoral, femoral, popliteal, posterior tibial, peroneal & soleal veins show 100% wall-to-wall compressibility and normal phasic flow. NO deep vein thrombus (DVT).",
      },
      {
        label: "SFJ & GSV Reflux",
        text: "Saphenofemoral junction (SFJ) measures 7.8 mm with significant Valsalva reflux of 2.4 seconds (>0.5s abnormal). GSV dilated (6.2 mm mid-thigh) with incompetent calf perforator at 16 cm above heel.",
      },
      {
        label: "SPJ & SSV System",
        text: "Small saphenous vein (SSV) patent and competent without thrombus or reflux.",
      },
    ],
    impression:
      "Negative for acute or chronic DVT. Significant right SFJ/GSV superficial venous insufficiency with incompetent perforator — mapped for vascular surgery review.",
    signedBy: "Dr. Prathibha Patil • MBBS, MD, DNB (MMC 61719)",
  },
  {
    id: "rpt-ob-dop",
    tabLabel: "Obstetric UtA/UA/MCA",
    code: "SAMPLE • DOP-16 / DOP-20 / DOP-21",
    modality: "Obstetric Multi-Vessel Color Doppler (33w 2d)",
    indication: "Maternal mild hypertension; fetal oxygenation surveillance",
    findings: [
      {
        label: "Uterine Arteries",
        text: "Right UtA-PI 0.88 • Left UtA-PI 0.94 (Mean 0.91 — normal for GA). No persistent early diastolic notching.",
      },
      {
        label: "Umbilical Artery",
        text: "Free cord loop sampling: PI 0.92 • RI 0.59 • S/D 2.44. Normal continuous low-resistance forward end-diastolic flow.",
      },
      {
        label: "MCA & CPR Ratio",
        text: "MCA-PI 1.78 • MCA-PSV 44.2 cm/s (<1.5 MoM — no anemia sign). Cerebroplacental Ratio (CPR): 1.93 (normal — no brain sparing).",
      },
    ],
    impression:
      "Normal multi-vessel fetoplacental Doppler profile at 33w 2d with healthy forward umbilical flow, normal MCA-PSV, and reassuring CPR (1.93).",
    signedBy: "Dr. Prathibha Patil • MBBS, MD, DNB (MMC 61719)",
  },
];

// ── 5-STATION VASCULAR SUITE WALKTHROUGH ─────────────────────────────────────
export const VASCULAR_SUITE_STAGES: VascularSuiteStage[] = [
  {
    step: "01",
    tag: "Carotid / Neck",
    title: "High-Resolution Cervical & Vascular Suite",
    subtitle:
      "Precision bilateral carotid, vertebral, and superficial vascular duplex examinations with zero contrast dye.",
    image: DOPPLER_IMAGES.heroVascular,
  },
  {
    step: "02",
    tag: "Spectral Console",
    title: "Calibrated Triplex Color & PW Workstations",
    subtitle:
      "Angle-corrected spectral velocity sampling displaying crisp crimson-and-blue hemodynamic flow mapping.",
    image: DOPPLER_IMAGES.arterialConsole,
  },
  {
    step: "03",
    tag: "Limb & DVT",
    title: "Lower/Upper Limb PAD & Urgent DVT Rooms",
    subtitle:
      "Comfortable groin-to-ankle compression and standing Valsalva reflux cartography in spotless private suites.",
    image: DOPPLER_IMAGES.limbDvt,
  },
  {
    step: "04",
    tag: "Obstetric Doppler",
    title: "ALARA-Safe Maternal-Fetal Doppler Suite",
    subtitle:
      "Dedicated obstetric presets for uterine, umbilical, MCA-PSV & CPR checks under strict PCPNDT compliance.",
    image: DOPPLER_IMAGES.obstetricDoppler,
  },
  {
    step: "05",
    tag: "MD Review",
    title: "Senior Radiologist Hemodynamic Review",
    subtitle:
      "Direct urgent alerts for DVT/AEDV and clinician-ready waveform plates delivered in 15–45 minutes.",
    image: DOPPLER_IMAGES.specialistReview,
  },
];

// ── SENIOR MEDICAL SPECIALISTS ───────────────────────────────────────────────
export const VASCULAR_DOCTORS = [
  {
    id: "dr-prathibha-patil",
    name: "Dr. Prathibha Patil",
    role: "Senior Consulting Radiologist & Vascular Doppler Lead",
    degrees: "MBBS, MD, DNB – Radiodiagnosis & Clinical Governance",
    registration: "61719 Maharashtra Medical Council, 1989",
    experience: "30+ Years Clinical Experience",
    locationBadge: "Kharghar & Navi Mumbai",
    quote:
      "Accurate angle-corrected spectral waveforms turn complex vascular questions—stroke risk, renal hypertension, clots, and placental reserve—into clear, actionable decisions without dye or radiation.",
    bio: "With over 30 years of clinical leadership across MGM Hospitals, Apollo, and Medicover, Dr. Prathibha Patil oversees vascular duplex accuracy, urgent DVT triage protocols, and ALARA obstetric Doppler safety at Henotic Diagnostics.",
    image: "https://cdn.henoticdiagnostics.com/Leadership/dr-pratibha-patil-radiologist.webp",
    focus: [
      "Carotid & Renal Duplex",
      "PAD & Urgent DVT",
      "Varicose Reflux Mapping",
      "Obstetric UtA/UA/MCA",
    ],
  },
  {
    id: "dr-amulya-patil",
    name: "Dr. Amulya Patil",
    role: "Consultant Pathologist — Vascular & Coagulation Lab Lead",
    degrees: "MBBS, MD, DNB – Pathology",
    registration: "2010/01/0129 Maharashtra Medical Council, 2010",
    experience: "15+ Years Clinical Experience",
    locationBadge: "Kharghar & Navi Mumbai",
    quote:
      "Pairing Color Doppler findings with D-dimer, PT-INR, HbA1c, lipid profiles, and renal panels gives clinicians a unified vascular risk picture for faster, safer treatment.",
    bio: "Dr. Amulya Patil leads pathology quality assurance and clinical correlation for coagulation studies, D-dimer triage, metabolic risk panels, and kidney-function profiles alongside Henotic Diagnostics' vascular radiology suite.",
    image: "https://cdn.henoticdiagnostics.com/Leadership/dr.amulya-patil.webp",
    focus: [
      "D-Dimer & Coagulation",
      "Renal & KFT Correlation",
      "Lipid & HbA1c Risk",
      "ISO 15189 Lab QA",
    ],
  },
];

// ── VERIFIED PATIENT TESTIMONIALS ────────────────────────────────────────────
export const DOPPLER_TESTIMONIALS: DopplerTestimonial[] = [
  {
    id: 1,
    name: "Suresh Iyer",
    service: "Urgent DVT / Lower Limb Venous Doppler",
    quote:
      "My calf swelled suddenly after a long international flight. Henotic gave me an urgent DVT Doppler slot immediately, ruled out a clot cleanly within 20 minutes, and sent the report straight to my physician.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-annual-health-checkup-testimonial-suresh-iyer.webp",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Mehta",
    service: "Carotid & Vertebral Artery Doppler",
    quote:
      "My cardiologist ordered a Carotid Doppler before deciding on statin intensity. Detailed NASCET ratios, IMT numbers, and crisp waveform printouts ready on WhatsApp in 35 minutes — spotless center in Kharghar.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-comprehensive-health-checkup-testimonial-rahul-mehta.webp",
    rating: 5,
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    service: "Bilateral Renal Artery Doppler",
    quote:
      "Because my father's creatinine was borderline high, our nephrologist preferred Renal Doppler over CT angio. Morning fasting slot had zero wait, zero contrast dye, and crystal-clear RAR/RI reporting.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-preventive-health-checkup-testimonial-amit-deshmukh.webp",
    rating: 5,
  },
  {
    id: 4,
    name: "Priya Sharma",
    service: "Pregnancy / Umbilical & MCA Doppler (34w)",
    quote:
      "Calm, reassuring female radiologist checked uterine, umbilical, and MCA blood flow during my high-BP pregnancy. Seeing normal forward flow and CPR ratio gave us tremendous peace of mind.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-checkup-testimonial-priya-sharma.webp",
    rating: 5,
  },
  {
    id: 5,
    name: "Neha Kulkarni",
    service: "Venous Insufficiency Varicose Mapping",
    quote:
      "Before my mother's laser varicose treatment, the surgeon requested standing reflux mapping. Henotic documented every SFJ/GSV diameter and perforator height so clearly the surgeon praised the report.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-complete-body-checkup-testimonial-neha-kulkarni.webp",
    rating: 5,
  },
  {
    id: 6,
    name: "Sneha Patil",
    service: "Lower Limb Peripheral Arterial Doppler",
    quote:
      "Quick, painless, zero dye — mapped my grandfather's diabetic foot arterial flow right down to the pedal vessels so his vascular surgeon could plan care safely.",
    image:
      "https://cdn.henoticdiagnostics.com/Testimonials/henotic-diagnostics-full-body-health-checkup-testimonial-sneha-patil.webp",
    rating: 5,
  },
];

// ── 12 COMPREHENSIVE DOPPLER FAQS ────────────────────────────────────────────
export const DOPPLER_FAQS = [
  {
    q: "What is a Color Doppler / Doppler Scan and how does it differ from a regular ultrasound?",
    a: "While standard greyscale ultrasound displays organ and vessel structure, Color & Spectral Doppler adds real-time visualization of blood-flow direction, speed (cm/sec), turbulence, clots, narrowing, and valve reflux — all without contrast dye or X-ray radiation.",
  },
  {
    q: "Is contrast dye or radiation used in Vascular Color Doppler?",
    a: "Zero contrast dye and zero ionizing radiation. Doppler Studies are 100% safe for patients with kidney disease (high creatinine), contrast allergies, diabetes, elderly patients, and expectant mothers.",
  },
  {
    q: "What is the difference between Arterial Doppler and Venous Doppler?",
    a: "Arterial Doppler tracks oxygenated blood flowing away from the heart to detect plaque, stenosis, diabetic PAD, and blockages (e.g., Carotid, Renal, Peripheral Arterial). Venous Doppler checks blood returning toward the heart to detect blood clots (DVT) and faulty varicose-vein valves.",
  },
  {
    q: "How fast can I get an urgent Deep Vein Thrombosis (DVT) Doppler scan?",
    a: "Call 08879327184 directly for priority urgent DVT triage. We offer same-day slots with verbal confirmation / physician alert immediately after the exam and MD-signed report PDF within 15–30 minutes. Never massage a painful swollen calf before scanning.",
  },
  {
    q: "How should I prepare for Renal Doppler vs Carotid vs Limb Doppler?",
    a: "Renal Doppler requires a strict 6–8 hour fast (morning slots work best to reduce bowel gas). Carotid, Upper Limb, Lower Limb, PAD, Venous, and DVT Dopplers require NO fasting — simply avoid smoking and caffeine 2 hours before arterial exams and wear loose clothing.",
  },
  {
    q: "What do NASCET percentages and IMT mean on a Carotid Artery Doppler report?",
    a: "IMT (Intima-Media Thickness) measures inner arterial wall thickness (<0.8 mm typical normal) as an early marker of atherosclerosis. NASCET/SRU stenosis grades (<50%, 50–69%, ≥70%) quantify internal carotid narrowing using angle-corrected peak systolic velocities to guide stroke prevention.",
  },
  {
    q: "Why do vascular surgeons ask for a standing Venous Insufficiency Scan?",
    a: "Standing upright lets gravity test vein valves naturally. It precisely measures saphenofemoral/saphenopopliteal reflux duration (>0.5s abnormal), GSV/SSV diameters, and perforator locations needed prior to EVLA laser, RFA, glue, or sclerotherapy.",
  },
  {
    q: "What does Peripheral Arterial Doppler detect in diabetes?",
    a: "Diabetes can stiffen ankle arteries and skew standard cuff readings. Peripheral Arterial Doppler directly measures femoral, popliteal, tibial, and pedal blood-flow waveforms (triphasic vs biphasic/monophasic) to detect PAD early and help prevent ulcers.",
  },
  {
    q: "Can Upper Limb Doppler map veins for dialysis AV fistula creation?",
    a: "Yes — it accurately measures radial/brachial artery and cephalic/basilic vein calibers, depth, and post-fistula flow volume (mL/min), as well as detecting PICC-line clots or thoracic outlet compression.",
  },
  {
    q: "What do Uterine, Umbilical, and MCA Dopplers check in pregnancy?",
    a: "Uterine Artery Doppler evaluates maternal placental resistance (preeclampsia risk). Umbilical Artery Doppler checks low-resistance forward oxygenation flow to the baby. Middle Cerebral Artery (MCA) Doppler screens for brain-sparing stress (via CPR ratio) and fetal anemia (MCA-PSV MoM).",
  },
  {
    q: "Are Pregnancy / Obstetric Dopplers safe and PCPNDT compliant?",
    a: "Yes — all obstetric Dopplers follow strict ALARA fetal safety power limits. Original valid government photo ID and a signed OB/GYN prescription are legally mandatory for Form F, and sex determination is strictly never performed.",
  },
  {
    q: "What is the cost range and report turnaround for Doppler Studies?",
    a: "Diagnostic Doppler scans start from ₹1,800–₹2,200 (Carotid, DVT/Venous, Umbilical/Uterine) and range up to ₹2,800–₹4,800 for Renal, bilateral PAD, standing Venous Reflux, or combined Arterial+Venous scans. Reports arrive in print + encrypted WhatsApp PDF within 15–45 minutes.",
  },
];

// ── AUTHORITATIVE VASCULAR GUIDELINES ────────────────────────────────────────
export const VASCULAR_REFERENCES: DopplerReference[] = [
  {
    code: "REF 01",
    org: "SRU — Society of Radiologists in Ultrasound",
    title: "Carotid Stenosis, Renal & Whole-Leg DVT Duplex Consensus",
    url: "https://www.sru.org/",
  },
  {
    code: "REF 02",
    org: "ESVS — European Society for Vascular Surgery",
    title: "Chronic Venous Disease & PAD Clinical Practice Guidelines",
    url: "https://www.esvs.org/guidelines/",
  },
  {
    code: "REF 03",
    org: "ISUOG — Obstetric Doppler Standards",
    title: "Practice Guidelines for UtA, Umbilical, MCA & CPR Velocimetry",
    url: "https://www.isuog.org/clinical-resources/isuog-guidelines.html",
  },
  {
    code: "REF 04",
    org: "MoHFW India — PCPNDT Act",
    title: "Mandatory Form F & Compliance for Obstetric Doppler Scans",
    url: "https://pcpndt.mohfw.gov.in/",
  },
];

