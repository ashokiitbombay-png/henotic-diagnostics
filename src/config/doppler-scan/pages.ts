import type { DopplerPageContent } from './types';
import { DOPPLER_IMAGES } from './data';

/** Primary SERP & OG hero image for the Doppler Studies 4-level physical silo. */
export const DOPPLER_HERO_SERP_IMAGE = DOPPLER_IMAGES.heroVascular;

/** Canonical navigation strip linking all 9 non-cannibalizing Doppler Studies pillars. */
export const DOPPLER_CORE_PILLAR_LINKS: Array<{ slug: string; label: string; href: string }> = [
  {
    slug: 'color-doppler',
    label: 'Color Doppler',
    href: '/services/doppler-studies/color-doppler',
  },
  {
    slug: 'carotid-doppler',
    label: 'Carotid Doppler',
    href: '/services/doppler-studies/carotid-doppler',
  },
  {
    slug: 'renal-doppler',
    label: 'Renal Doppler',
    href: '/services/doppler-studies/renal-doppler',
  },
  {
    slug: 'arterial-peripheral-doppler',
    label: 'Arterial & PAD Doppler',
    href: '/services/doppler-studies/arterial-peripheral-doppler',
  },
  {
    slug: 'lower-limb-doppler',
    label: 'Lower Limb Doppler',
    href: '/services/doppler-studies/lower-limb-doppler',
  },
  {
    slug: 'upper-limb-doppler',
    label: 'Upper Limb Doppler',
    href: '/services/doppler-studies/upper-limb-doppler',
  },
  {
    slug: 'deep-vein-thrombosis-scan',
    label: 'DVT Doppler Scan',
    href: '/services/doppler-studies/deep-vein-thrombosis-scan',
  },
  {
    slug: 'venous-doppler-insufficiency',
    label: 'Venous & Reflux Doppler',
    href: '/services/doppler-studies/venous-doppler-insufficiency',
  },
  {
    slug: 'pregnancy-obstetric-doppler',
    label: 'Pregnancy & Obstetric Doppler',
    href: '/services/doppler-studies/pregnancy-obstetric-doppler',
  },
];

/**
 * 9 canonical non-cannibalizing Doppler Studies clinical pillars consolidating all 21
 * requested Doppler keywords. Each pillar has unique metaTitle (<=65), metaDescription
 * (110–175), H1, quickAnswer (30–80 words, includes primary keyword), >=3 editorial sections,
 * >=6 FAQs, and bespoke `/images/doppler/*.jpg` imagery.
 */
export const STATIC_DOPPLER_PAGES: DopplerPageContent[] = [
  // ── 1. PRIMARY PILLAR (L4 Macro-Hubs + 349 Localities) ───────────────────
  {
    slug: 'color-doppler',
    keyword: 'Color Doppler',
    secondaryKeywords: [
      'doppler scan',
      'vascular doppler',
      'vascular color doppler',
      'color doppler test cost',
      'triplex doppler ultrasound',
      'blood flow ultrasound',
    ],
    metaTitle: 'Color Doppler Scan & Vascular Duplex (21 Tests) | Henotic',
    metaDescription:
      'Contrast-free Color Doppler scan from ₹1,800. Carotid, Renal, PAD, Venous Reflux, Urgent DVT & Obstetric Doppler with angle-corrected waveforms & MD reports in 15–45 min.',
    h1: 'Color Doppler & Vascular Duplex Studies (21 Scans)',
    heroSubtitle:
      'Real-time B-mode, Color Flow, and angle-corrected Spectral Pulsed-Wave (PW) Doppler — zero contrast dye, zero ionizing radiation, MD-verified waveforms in 15–45 minutes.',
    eyebrow: 'Primary Pillar · 4 Consolidated Core Scans · Zero Contrast',
    intro:
      'Color Doppler ultrasound combines crisp anatomical greyscale imaging with directional red-and-blue flow mapping and calibrated Pulsed-Wave spectral velocity curves (cm/sec). Uniting Color Doppler, Doppler Scan, Vascular Doppler, and Vascular Color Doppler, this flagship pillar evaluates arterial stenosis, deep vein clots, valve reflux, renal hypertension, and placental blood flow safely — even in patients with high creatinine.',
    quickAnswer:
      'A Color Doppler scan at Henotic Diagnostics costs ₹1,800–₹4,800 and evaluates live blood-flow direction, velocity, clots, narrowing, and valve reflux using zero contrast dye and zero radiation. It is safe for kidney disease (CKD), diabetes, and pregnancy. Neck and limb Dopplers require no fasting (Renal Doppler needs 6–8 hours), with MD-signed reports delivered in 15–45 minutes.',
    primaryImage: {
      url: DOPPLER_IMAGES.heroVascular,
      alt: 'MD radiologist performing triplex Color Doppler vascular study at Henotic Diagnostics',
      caption: 'Real-time triplex B-mode, Color Flow & Spectral PW Doppler suite.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,800',
    defaultCategoryId: 'core-doppler',
    featuredPackageCodes: ['DOP-PKG-CAROTID', 'DOP-PKG-DVT', 'DOP-PKG-RENAL', 'DOP-PKG-OB'],
    highlightedServiceSlugs: [
      'color-doppler',
      'doppler-scan',
      'vascular-doppler',
      'vascular-color-doppler',
    ],
    whoShouldBook: [
      'Patients with sudden one-sided leg swelling, calf warmth, or elevated D-dimer needing DVT exclusion',
      'Adults with dizziness, TIA, hypertension, diabetes, or high cholesterol needing carotid or renal duplex',
      'Individuals with walking calf cramps (claudication), cold feet, or non-healing diabetic foot ulcers',
      'Varicose vein patients requiring standing reflux & perforator mapping before EVLA laser or RFA',
      'Expectant mothers referred for uterine, umbilical, or MCA fetoplacental Doppler under PCPNDT',
    ],
    sections: [
      {
        heading: 'How Triplex Color Doppler Measures Blood Flow Without Dye',
        body: 'Unlike CT or catheter angiography, Color Doppler uses harmless high-frequency sound waves (2–12 MHz) bouncing off moving red blood cells. Color overlay maps flow direction (crimson vs blue), while angle-corrected (≤60°) Spectral PW Doppler quantifies peak systolic velocity (PSV), end-diastolic velocity (EDV), Resistive Index (RI), and Pulsatility Index (PI).',
      },
      {
        heading: 'Safe First-Line Vascular Test for CKD, Diabetes & Pregnancy',
        body: 'Because zero iodinated contrast dye and zero X-ray radiation are used, Color Doppler is completely safe at any eGFR or creatinine level, in contrast-allergic patients, in elderly cardiac patients, and throughout pregnancy under strict ALARA presets.',
      },
      {
        heading: 'Standardized SRU, NASCET, ESVS & ISUOG Reporting',
        body: 'Every Henotic Diagnostics vascular report documents exact vessel diameters, plaque echogenicity, velocity ratios, compressibility, reflux seconds, and critical-finding alerts directly to your referring physician alongside printed color plates and an encrypted WhatsApp PDF.',
      },
    ],
    preparation: [
      'Carotid, Upper/Lower Limb, Arterial, Venous & DVT Dopplers require NO fasting.',
      'Renal / Abdominal Doppler requires a 6–8 hour fast (morning slots minimize bowel gas).',
      'Avoid caffeine and smoking for 2 hours prior to arterial velocity measurements.',
      'Obstetric Dopplers require original government photo ID and signed OB/GYN slip (PCPNDT Form F).',
    ],
    faqs: [
      {
        question: 'How much does a Color Doppler scan cost at Henotic Diagnostics?',
        answer:
          'Diagnostic Color Doppler scans start from ₹1,800 (single-territory obstetric/uterine/umbilical) and ₹2,000–₹2,200 (DVT/Venous/Carotid), up to ₹2,800–₹4,800 for Renal, bilateral PAD, standing Venous Reflux, or combined Arterial+Venous studies.',
      },
      {
        question: 'Is Color Doppler painful or does it use contrast dye?',
        answer:
          'No. It is completely painless, needle-free, dye-free, and radiation-free. Warmed gel is applied to the skin and a smooth transducer glides over the target vessels.',
      },
      {
        question: 'What is the difference between a regular ultrasound and a Color Doppler?',
        answer:
          'Standard greyscale ultrasound shows static organ and vessel walls. Color Doppler adds real-time directional blood-flow imaging and spectral speed curves to diagnose clots, blockages, stenosis, and valve leakage.',
      },
      {
        question: 'Can I walk in for an urgent DVT Color Doppler today?',
        answer:
          'Yes. Call 08879327184 directly for priority urgent DVT triage with MD-verified results in 15–30 minutes. Never massage a painful swollen calf before scanning.',
      },
      {
        question: 'Do I need to fast before a Color Doppler test?',
        answer:
          'No fasting is needed for neck, arm, leg, DVT, varicose, or pregnancy Dopplers. Only Renal / Abdominal Doppler requires a 6–8 hour fast.',
      },
      {
        question: 'How soon will I get my Color Doppler report?',
        answer:
          'Urgent DVT reports arrive in 15–30 minutes; standard vascular and obstetric Color Doppler reports are verified by an MD Radiologist and shared via print + WhatsApp PDF in 25–45 minutes.',
      },
    ],
    relatedSlugs: [
      'carotid-doppler',
      'renal-doppler',
      'deep-vein-thrombosis-scan',
      'pregnancy-obstetric-doppler',
    ],
    lastReviewed: '2026-12-24',
  },

  // ── 2. CAROTID & VERTEBRAL DOPPLER ───────────────────────────────────────
  {
    slug: 'carotid-doppler',
    keyword: 'Carotid Doppler',
    secondaryKeywords: [
      'carotid artery doppler',
      'vertebral artery doppler',
      'neck artery scan',
      'nascet carotid stenosis',
      'imt carotid scan',
      'stroke screening doppler',
    ],
    metaTitle: 'Carotid Doppler & Vertebral Duplex (NASCET, IMT) | Henotic',
    metaDescription:
      'Bilateral Carotid Doppler from ₹2,200 measuring CCA/ICA/ECA plaque, IMT thickness, SRU/NASCET stenosis % & vertebral flow. Zero dye, no fasting, MD reports in 25–45 min.',
    h1: 'Carotid Doppler & Vertebral Artery Duplex Scan',
    heroSubtitle:
      'High-frequency 5–12 MHz bilateral neck duplex quantifying Intima-Media Thickness (IMT), soft vs calcified plaque, SRU/NASCET stenosis grades, and vertebral antegrade flow.',
    eyebrow: 'Stroke Prevention · 2 Consolidated Scans · SRU / NASCET',
    intro:
      'The Carotid Doppler evaluates the main neck arteries supplying oxygenated blood to the brain. Consolidating Carotid Doppler and Carotid Artery Doppler, this painless zero-dye scan measures CCA, bulb, ICA, ECA, and vertebral velocities to quantify stroke risk, screen TIA/dizziness, monitor existing plaques, and clear patients before cardiac bypass surgery.',
    quickAnswer:
      'A Carotid Doppler at Henotic Diagnostics costs ₹2,200–₹3,500 and takes 20–30 minutes with zero fasting, zero needles, and zero radiation. Using SRU and NASCET criteria, our MD Radiologists measure Intima-Media Thickness (IMT), soft versus calcified plaque, ICA/CCA velocity ratios, and bilateral vertebral artery flow direction — delivering printed waveform plates and WhatsApp PDFs within 25–45 minutes.',
    primaryImage: {
      url: DOPPLER_IMAGES.heroVascular,
      alt: 'Radiologist performing bilateral Carotid Doppler neck artery scan at Henotic Diagnostics',
      caption: 'High-resolution 5–12 MHz bilateral Carotid & Vertebral duplex examination.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,200',
    defaultCategoryId: 'arterial-organ',
    featuredPackageCodes: ['DOP-PKG-CAROTID', 'DOP-PKG-RENAL', 'DOP-PKG-DVT', 'DOP-PKG-OB'],
    highlightedServiceSlugs: ['carotid-doppler', 'carotid-artery-doppler'],
    whoShouldBook: [
      'Patients with dizziness, vertigo, syncope, transient blurred vision, or prior TIA/stroke',
      'Adults aged 50+ with hypertension, diabetes, high LDL cholesterol, or smoking history',
      'Pre-operative clearance before CABG heart bypass or major vascular surgery',
      'Annual surveillance of previously detected carotid plaque or post-stent / endarterectomy follow-up',
      'Individuals with an audible neck bruit detected during routine physician auscultation',
    ],
    sections: [
      {
        heading: 'SRU / NASCET Velocity Grading & ICA/CCA Ratios',
        body: 'Angle-corrected (≤60°) Peak Systolic Velocity (PSV) in the Internal Carotid Artery classifies narrowing cleanly: <125 cm/s indicates <50% stenosis, 125–230 cm/s indicates 50–69% moderate stenosis, and >230 cm/s with elevated ICA/CCA ratio (>4.0) signals ≥70% severe stenosis requiring vascular/neurology review.',
      },
      {
        heading: 'IMT Measurement & Plaque Vulnerability Characterization',
        body: 'Beyond percentage narrowing, our radiologists document common carotid Intima-Media Thickness (IMT) and distinguish smooth calcified plaque from echolucent, lipid-rich, or ulcerated soft plaque that carries a higher embolic stroke risk.',
      },
      {
        heading: 'Bilateral Vertebral Flow & Subclavian Steal Screening',
        body: 'Every study automatically verifies brisk antegrade systolic flow in both vertebral arteries to rule out posterior-circulation insufficiency or reversed flow caused by proximal subclavian steal syndrome.',
      },
    ],
    preparation: [
      'No fasting required — eat normally and take all regular BP, statin, or blood-thinner medicines.',
      'Wear an open-collar shirt or top and remove neck chains before arriving.',
      'Avoid caffeine and nicotine for 2 hours prior to ensure resting arterial tone.',
      'Bring prior carotid Doppler, CT angio, MRI brain, or cardiac stent records for comparison.',
    ],
    faqs: [
      {
        question: 'What is a normal Carotid Doppler IMT reading?',
        answer:
          'A Common Carotid Intima-Media Thickness (IMT) below 0.8 mm is generally considered normal in healthy adults; values above 0.9–1.0 mm suggest early atherosclerotic wall thickening.',
      },
      {
        question: 'Does a Carotid Doppler require fasting or dye?',
        answer:
          'No. There is zero fasting, zero IV contrast dye, and zero radiation — it takes 20–30 minutes lying comfortably on your back.',
      },
      {
        question: 'What does <50% vs ≥70% NASCET stenosis mean?',
        answer:
          'Stenosis under 50% is typically managed medically with statins, BP control, and lifestyle care. Narrowing ≥70% is hemodynamically significant and prompts urgent vascular/neurology review for potential stenting or endarterectomy.',
      },
      {
        question: 'Are vertebral arteries included in a Carotid Doppler?',
        answer:
          'Yes — bilateral vertebral artery flow direction and velocity are routinely assessed to rule out vertebrobasilar insufficiency and subclavian steal.',
      },
      {
        question: 'What is the cost of a Carotid Artery Doppler?',
        answer:
          'Bilateral Carotid & Vertebral Color Doppler costs ₹2,200 (MRP ₹3,400) at Henotic Diagnostics, including NASCET ratios, plaque grading, and MD PDF in 25–45 minutes.',
      },
      {
        question: 'When should a doctor order CT Angiography after a Carotid Doppler?',
        answer:
          'If Carotid Doppler shows ≥50–70% stenosis, near-occlusion, or dense acoustic calcification, CTA/MRA may be added to map the aortic arch and intracranial circulation.',
      },
    ],
    relatedSlugs: ['color-doppler', 'renal-doppler', 'arterial-peripheral-doppler', 'upper-limb-doppler'],
    lastReviewed: '2026-12-24',
  },

  // ── 3. RENAL ARTERY DOPPLER ──────────────────────────────────────────────
  {
    slug: 'renal-doppler',
    keyword: 'Renal Doppler',
    secondaryKeywords: [
      'renal artery doppler',
      'kidney color doppler',
      'renovascular hypertension scan',
      'renal resistive index ri',
      'ckd safe kidney doppler',
      'rar renal aortic ratio',
    ],
    metaTitle: 'Renal Doppler Scan (CKD-Safe, RAR & RI) | Henotic',
    metaDescription:
      'Contrast-free Bilateral Renal Doppler from ₹2,800. Quantifies aortic-to-renal PSV, RAR (<3.5), intrarenal RI & tardus-parvus patterns for high BP. 6–8h fast; MD PDF in 30–45m.',
    h1: 'Renal Doppler & Bilateral Kidney Artery Duplex Scan',
    heroSubtitle:
      'Contrast-free renovascular hypertension and CKD-safe kidney perfusion study quantifying renal-to-aortic ratio (RAR), segmental RI, acceleration time, and renal vein patency.',
    eyebrow: 'Renovascular Hypertension · CKD-Safe · 6–8h Fast',
    intro:
      'A Renal Doppler evaluates blood flow from the abdominal aorta through both main renal arteries down to intrarenal interlobar vessels — without a single drop of nephrotoxic dye. It is the preferred first-line test for uncontrolled or young-onset hypertension, rising creatinine, asymmetric kidneys, and post-transplant kidney graft monitoring.',
    quickAnswer:
      'A Renal Doppler at Henotic Diagnostics costs ₹2,800–₹4,200 (package tariff ₹2,800) and requires a 6–8 hour fast (morning slot best to minimize bowel gas). Completely free of contrast dye and safe at any creatinine/eGFR, it measures renal-to-aortic velocity ratio (RAR <3.5 normal), intrarenal Resistive Index (RI 0.55–0.70), kidney size, and renal vein patency — with MD reports in 30–45 minutes.',
    primaryImage: {
      url: DOPPLER_IMAGES.arterialConsole,
      alt: 'Vascular duplex console displaying bilateral Renal Doppler waveforms at Henotic Diagnostics',
      caption: 'Curvilinear 2–5 MHz contrast-free bilateral Renal Artery & Vein duplex.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,800',
    defaultCategoryId: 'arterial-organ',
    featuredPackageCodes: ['DOP-PKG-RENAL', 'DOP-PKG-CAROTID', 'DOP-PKG-DVT', 'DOP-PKG-OB'],
    highlightedServiceSlugs: ['renal-doppler'],
    whoShouldBook: [
      'Patients with sudden, resistant (3+ drugs), or young-onset (<35 yrs) high blood pressure',
      'CKD or elevated creatinine patients where iodinated CT contrast dye is contraindicated',
      'Patients showing >1.5 cm kidney size asymmetry on routine KUB ultrasound',
      'Hypertensive patients whose creatinine spiked after starting ACE-inhibitor or ARB tablets',
      'Renal vein thrombosis screening or follow-up after renal artery stenting / transplant',
    ],
    sections: [
      {
        heading: 'Direct Criteria: Renal-to-Aortic Ratio (RAR) & Origin PSV',
        body: 'Angle-corrected peak systolic velocity is measured at the abdominal aorta and at the origin, mid, and distal segments of each renal artery. An RAR ≥3.5 or renal PSV ≥180–200 cm/s indicates hemodynamically significant (≥60%) renal artery stenosis.',
      },
      {
        heading: 'Indirect Intrarenal Clues: RI, Acceleration Time & Tardus-Parvus',
        body: 'Sampling upper, mid, and lower pole segmental arteries captures Resistive Index (0.55–0.70 typical normal), Acceleration Time (AT <70 ms normal), and Acceleration Index. Delayed damped waveforms ("tardus-parvus") reveal proximal narrowing even when bowel gas shadows the main origin.',
      },
      {
        heading: 'Baseline B-Mode Kidney Size, Cortex & Vein Patency',
        body: 'Every Bilateral Renal Doppler automatically documents kidney dimensions, cortical thickness, corticomedullary differentiation, hydronephrosis exclusion, and continuous renal vein outflow to exclude thrombosis.',
      },
    ],
    preparation: [
      'Strict 6–8 hour fast before the scan (no food, milk, tea, or carbonated drinks) to reduce bowel gas.',
      'Morning appointments (07:30–11:00 AM) give the clearest aortic-renal origin windows.',
      'Continue your regular blood-pressure tablets with a small sip of plain water.',
      'Carry your latest serum creatinine, KFT, urine protein, and prior KUB ultrasound reports.',
    ],
    faqs: [
      {
        question: 'Why is fasting mandatory for a Renal Doppler scan?',
        answer:
          'Digesting food creates stomach and colon gas right in front of the abdominal aorta and renal artery origins. A 6–8 hour fast keeps the acoustic window clear for accurate velocity curves.',
      },
      {
        question: 'Is Renal Doppler safe if my creatinine is high?',
        answer:
          'Yes — 100% safe at any creatinine or eGFR. Unlike CT Renal Angiography, Renal Doppler uses zero iodinated contrast dye and zero ionizing radiation.',
      },
      {
        question: 'What does an RAR <3.5 mean on my report?',
        answer:
          'The Renal-to-Aortic Ratio (RAR) compares renal artery peak velocity to aortic peak velocity. Values under 3.5 rule out significant (≥60%) main renal artery stenosis.',
      },
      {
        question: 'Can I take my morning blood-pressure tablets before fasting?',
        answer:
          'Yes — swallow essential morning BP medicines with plain water unless your nephrologist specifically instructs otherwise.',
      },
      {
        question: 'How long does a Bilateral Renal Artery Doppler take?',
        answer:
          'Typically 30–40 minutes with comfortable breath-hold positioning to capture crisp origin and segmental waveforms from both kidneys.',
      },
      {
        question: 'What is the cost of a Bilateral Renal Doppler at Henotic?',
        answer:
          'Our Bilateral Renal Artery Doppler package is ₹2,800 (MRP ₹4,200), including RAR, intrarenal RI, renal vein check, and MD-signed report in 30–45 minutes.',
      },
    ],
    relatedSlugs: ['color-doppler', 'carotid-doppler', 'arterial-peripheral-doppler', 'lower-limb-doppler'],
    lastReviewed: '2026-12-24',
  },

  // ── 4. ARTERIAL & PERIPHERAL ARTERIAL DOPPLER (PAD) ──────────────────────
  {
    slug: 'arterial-peripheral-doppler',
    keyword: 'Arterial & Peripheral Arterial Doppler',
    secondaryKeywords: [
      'arterial doppler',
      'peripheral arterial doppler',
      'pad doppler test',
      'claudication scan',
      'diabetic foot arterial scan',
      'triphasic waveform doppler',
    ],
    metaTitle: 'Arterial & Peripheral Arterial Doppler (PAD) | Henotic',
    metaDescription:
      'Contrast-free Arterial & Peripheral Arterial Doppler (PAD) from ₹2,200. Maps femoral to pedal waveforms, PSV ratios & plaque calcification for diabetic foot & claudication.',
    h1: 'Arterial & Peripheral Arterial Doppler (PAD Duplex)',
    heroSubtitle:
      'Segment-by-segment arterial duplex quantifying triphasic vs monophasic waveforms, PSV step-up ratios, calcified plaque, and distal collateral perfusion — zero dye.',
    eyebrow: 'PAD & Diabetic Foot · 2 Consolidated Scans · Segmental PSV',
    intro:
      'Consolidating Arterial Doppler and Peripheral Arterial Doppler, this contrast-free duplex maps oxygenated blood flowing away from the heart across iliac, femoral, popliteal, tibial, and pedal arteries. It pinpoints critical stenosis in smokers, diabetics, and elderly patients experiencing calf pain while walking, cold extremities, or slow-healing foot ulcers.',
    quickAnswer:
      'An Arterial & Peripheral Arterial Doppler at Henotic Diagnostics costs ₹2,200–₹4,200 and evaluates arterial blockages, calcified plaque, and collateral flow with zero contrast dye and zero radiation. Ideal for diabetic foot ulcers, intermittent claudication, and absent pedal pulses, it maps triphasic versus biphasic/monophasic spectral waveforms with no fasting needed and MD reports in 30–45 minutes.',
    primaryImage: {
      url: DOPPLER_IMAGES.limbDvt,
      alt: 'MD radiologist performing Arterial and Peripheral Arterial Doppler PAD scan',
      caption: 'Segmental femoral, popliteal, tibial & pedal arterial triplex mapping.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,200',
    defaultCategoryId: 'limb-peripheral',
    featuredPackageCodes: ['DOP-PKG-DVT', 'DOP-PKG-CAROTID', 'DOP-PKG-RENAL', 'DOP-PKG-OB'],
    highlightedServiceSlugs: ['arterial-doppler', 'peripheral-arterial-doppler'],
    whoShouldBook: [
      'Patients with calf, thigh, or buttock pain while walking that eases with rest (intermittent claudication)',
      'Diabetic patients with numbness, cold toes, loss of hair on shins, or non-healing foot ulcers',
      'Current or former smokers with diminished pedal pulses or abnormal ABI readings',
      'Follow-up surveillance after femoral/popliteal angioplasty, stenting, or bypass graft',
      'Sudden pale, cold, painful limb needing immediate arterial occlusion triage',
    ],
    sections: [
      {
        heading: 'Triphasic, Biphasic & Monophasic Spectral Waveforms',
        body: 'Healthy resting limb arteries exhibit crisp triphasic waveforms (sharp forward peak, early diastolic reversal, small late forward bounce). Downstream of stenosis, flow dampens progressively into biphasic and low-velocity monophasic ("tardus-parvus") patterns indicating reduced tissue perfusion.',
      },
      {
        heading: 'Why Duplex Beats Simple Ankle-Brachial Cuff Readings in Diabetes',
        body: 'In long-standing diabetes or CKD, calcified ankle arteries resist blood-pressure cuff compression and give falsely reassuring ABI values (>1.3). Direct Color & Spectral Doppler visualizes lumen narrowing and true pedal velocity regardless of wall stiffness.',
      },
      {
        heading: 'Velocity Ratio Mapping for Vascular Surgery Planning',
        body: 'A focal Peak Systolic Velocity (PSV) ratio >2.0 across a plaque signals ≥50% diameter reduction, while ratios >4.0 indicate severe >75% stenosis — giving vascular surgeons precise occlusion length and distal target vessel runoff data.',
      },
    ],
    preparation: [
      'No fasting required — eat normally before your arterial Doppler appointment.',
      'Avoid coffee, tea, energy drinks, and smoking for 2 hours prior so vessels remain at resting tone.',
      'Wear loose shorts or wide-leg trousers for easy groin-to-ankle scanning access.',
      'Bring prior angiograms, stent discharge summaries, HbA1c, and wound-care notes.',
    ],
    faqs: [
      {
        question: 'What is the difference between Arterial Doppler and Venous Doppler?',
        answer:
          'Arterial Doppler tracks oxygen-rich blood flowing outward to detect plaque, narrowing, and PAD blockages. Venous Doppler checks blood returning to the heart to detect DVT clots and varicose valve reflux.',
      },
      {
        question: 'Do I need to fast before a Peripheral Arterial Doppler?',
        answer:
          'No fasting is required. Just skip caffeine and nicotine for 2 hours before the scan so arteries are not artificially constricted.',
      },
      {
        question: 'Is it safe for diabetic patients with kidney impairment?',
        answer:
          'Yes — zero contrast dye and zero ionizing radiation make it 100% safe even with high creatinine or contrast allergy.',
      },
      {
        question: 'What does a monophasic waveform mean?',
        answer:
          'A monophasic waveform indicates dampened, reduced blood flow typically downstream of a significant upstream arterial blockage or severe PAD narrowing.',
      },
      {
        question: 'How long does the scan take?',
        answer:
          'Single-limb or bilateral arterial duplex takes 30–40 minutes with MD-signed waveform plates and WhatsApp PDF ready in 30–45 minutes.',
      },
      {
        question: 'What is the cost of Peripheral Arterial Doppler at Henotic?',
        answer:
          'Arterial and Peripheral Arterial Doppler scans range from ₹2,200 to ₹4,200 depending on single-limb vs bilateral mapping, saving up to 35% vs hospital tariffs.',
      },
    ],
    relatedSlugs: ['lower-limb-doppler', 'upper-limb-doppler', 'carotid-doppler', 'color-doppler'],
    lastReviewed: '2026-12-24',
  },

  // ── 5. LOWER LIMB DOPPLER ────────────────────────────────────────────────
  {
    slug: 'lower-limb-doppler',
    keyword: 'Lower Limb Doppler',
    secondaryKeywords: [
      'leg color doppler',
      'lower limb arterial venous doppler',
      'bilateral leg doppler cost',
      'leg swelling ultrasound',
      'diabetic leg doppler',
      'sfj gsv leg scan',
    ],
    metaTitle: 'Lower Limb Doppler (Arterial + Venous Leg Scan) | Henotic',
    metaDescription:
      'Lower Limb Doppler (unilateral/bilateral arterial, venous or combined) from ₹2,200. Maps femoral–pedal flow, DVT clots & varicose reflux. No fasting; MD PDF in 25–45 min.',
    h1: 'Lower Limb Doppler (Arterial & Venous Leg Duplex)',
    heroSubtitle:
      'Comprehensive groin-to-ankle leg vascular scan uniting arterial inflow (CFA to DPA/PTA), deep vein clot exclusion, and standing superficial varicose reflux mapping.',
    eyebrow: 'Dedicated Leg Duplex · Arterial, Venous & Combined',
    intro:
      'Lower Limb Doppler evaluates both inflow arteries and outflow veins from the groin crease down to the ankle and foot. Whether investigating unilateral leg swelling, chronic varicose heaviness, ankle skin darkening, diabetic foot ulcers, or walking calf cramps, our MD Radiologists tailor the study to arterial, venous, or combined duplex protocols.',
    quickAnswer:
      'A Lower Limb Doppler at Henotic Diagnostics costs ₹2,200–₹4,500 and checks blood flow from groin to ankle with zero contrast dye and zero fasting. It diagnoses deep vein clots (DVT), varicose vein valve reflux (>0.5s), diabetic foot narrowing, and arterial blockages across unilateral or bilateral legs — with MD-verified color plates and WhatsApp PDFs in 25–45 minutes.',
    primaryImage: {
      url: DOPPLER_IMAGES.limbDvt,
      alt: 'Radiologist performing Lower Limb Color Doppler arterial and venous leg scan',
      caption: 'Groin-to-ankle Lower Limb arterial & venous duplex suite.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,200',
    defaultCategoryId: 'limb-peripheral',
    featuredPackageCodes: ['DOP-PKG-DVT', 'DOP-PKG-CAROTID', 'DOP-PKG-RENAL', 'DOP-PKG-OB'],
    highlightedServiceSlugs: ['lower-limb-doppler'],
    whoShouldBook: [
      'Patients with swollen, heavy, aching, or restless legs worse after standing all day',
      'Diabetic or elderly patients with cold feet, calf cramps while walking, or foot wounds',
      'Pre-procedure evaluation for visible varicose veins, spider veins, or ankle ulcers',
      'Patients needing combined Arterial + Venous leg study before orthopedic or vascular surgery',
      'Post-flight or post-bedrest unilateral calf pain requiring clot rule-out',
    ],
    sections: [
      {
        heading: 'Three Configurable Protocols: Arterial, Venous, or Combined',
        body: 'Specify Right, Left, or Bilateral on your prescription. Arterial maps CFA, SFA, Popliteal, ATA, PTA, Peroneal & DPA; Venous audits deep compressibility plus standing SFJ/GSV/SPJ/SSV reflux and perforators; Combined covers both systems in one seamless visit.',
      },
      {
        heading: 'Standing Reflux & Perforator Mapping for Leg Ulcers',
        body: 'When evaluating chronic ankle pigmentation, eczema, or venous ulcers, scanning in an upright standing posture reveals exact incompetent perforator heights (cm above heel) so vascular specialists can plan precise EVLA/RFA or foam sclerotherapy.',
      },
      {
        heading: 'Zero Dye, Zero Radiation & Comfortable Private Suites',
        body: 'No IV cannula, no contrast dye, and no fasting needed — safe for elderly, diabetic, cardiac, and kidney-impaired patients requiring repeat interval surveillance.',
      },
    ],
    preparation: [
      'No fasting required — wear loose shorts or wide-leg trousers easily rolled above the knee/groin.',
      'Remove compression stockings just before entering the suite if worn.',
      'Avoid caffeine and smoking for 2 hours prior if an arterial leg Doppler is ordered.',
      'Never massage a tender, red, swollen calf before scanning.',
    ],
    faqs: [
      {
        question: 'Should I book Right, Left, or Bilateral Lower Limb Doppler?',
        answer:
          'Follow your doctor’s prescription — unilateral focuses on the symptomatic leg, while bilateral compares both legs side-by-side (common in PAD, diabetes, or bilateral varicose veins).',
      },
      {
        question: 'Does Lower Limb Doppler check both arteries and veins?',
        answer:
          'You can book Venous only, Arterial only, or Combined Arterial + Venous Lower Limb Doppler depending on your symptoms and doctor slip.',
      },
      {
        question: 'Is fasting needed for a leg Color Doppler?',
        answer:
          'No fasting needed. Simply wear loose clothing and skip caffeine/nicotine 2 hours prior for arterial scans.',
      },
      {
        question: 'How long does a Bilateral Lower Limb Doppler take?',
        answer:
          'Usually 25–40 minutes for bilateral venous or arterial mapping, and 40–50 minutes for combined studies.',
      },
      {
        question: 'What is the price of a Lower Limb Doppler at Henotic?',
        answer:
          'Lower Limb Color Doppler scans range from ₹2,200 to ₹4,500 (package tariff ₹2,200 for venous/DVT; ₹3,000 standard), with MD reports in 25–45 minutes.',
      },
      {
        question: 'Can it rule out DVT on the same day?',
        answer:
          'Yes — call 08879327184 for priority urgent same-day DVT triage with immediate verbal confirmation to your doctor.',
      },
    ],
    relatedSlugs: [
      'arterial-peripheral-doppler',
      'deep-vein-thrombosis-scan',
      'venous-doppler-insufficiency',
      'upper-limb-doppler',
    ],
    lastReviewed: '2026-12-24',
  },

  // ── 6. UPPER LIMB DOPPLER ────────────────────────────────────────────────
  {
    slug: 'upper-limb-doppler',
    keyword: 'Upper Limb Doppler',
    secondaryKeywords: [
      'arm color doppler',
      'av fistula mapping ultrasound',
      'picc line clot scan',
      'subclavian steal doppler',
      'thoracic outlet doppler',
      'upper extremity duplex',
    ],
    metaTitle: 'Upper Limb Doppler (Arm, AV Fistula & Clot) | Henotic',
    metaDescription:
      'Upper Limb Doppler from ₹2,200: arm arterial & venous duplex, dialysis AV fistula vein mapping, PICC-line clot check & thoracic outlet views. No fasting; MD PDF in 25–45 min.',
    h1: 'Upper Limb Doppler (Arm Vascular & AV Fistula Mapping)',
    heroSubtitle:
      'High-frequency arm duplex mapping subclavian, axillary, brachial, radial & ulnar arteries plus cephalic/basilic veins for dialysis AV fistula prep, PICC clots, and TOS.',
    eyebrow: 'Arm Duplex & AVF Mapping · Zero Prep · 5–12 MHz',
    intro:
      'Upper Limb Doppler provides crisp visualization of arm arteries and superficial/deep veins without contrast dye or radiation. It is indispensable for arm swelling after IV/PICC lines, cold/pale fingers (Raynaud’s or embolism), thoracic outlet compression maneuvers, and pre-dialysis arteriovenous (AV) fistula vein diameter & depth mapping.',
    quickAnswer:
      'An Upper Limb Doppler at Henotic Diagnostics costs ₹2,200–₹3,800 and requires zero fasting or contrast dye. Using a high-frequency 5–12 MHz probe, it evaluates subclavian, axillary, brachial, radial, and ulnar vessels alongside cephalic/basilic veins — ideal for arm clots, PICC lines, thoracic outlet syndrome, and pre-dialysis AV fistula mapping, with MD reports in 25–45 minutes.',
    primaryImage: {
      url: DOPPLER_IMAGES.limbDvt,
      alt: 'Radiologist performing Upper Limb arm arterial and venous Doppler ultrasound',
      caption: 'High-resolution arm duplex & pre-dialysis AV fistula vein mapping.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,200',
    defaultCategoryId: 'limb-peripheral',
    featuredPackageCodes: ['DOP-PKG-DVT', 'DOP-PKG-RENAL', 'DOP-PKG-CAROTID', 'DOP-PKG-OB'],
    highlightedServiceSlugs: ['upper-limb-doppler'],
    whoShouldBook: [
      'Dialysis patients needing pre-operative AV fistula mapping (radial/brachial & cephalic/basilic calibers)',
      'Existing AV fistula patients with poor dialysis flow, thrill loss, or suspected stenosis/thrombosis',
      'Patients with sudden arm swelling or pain after PICC line, port-a-cath, or IV cannulation',
      'Cold, numb, or pale fingers triggered by cold or arm elevation (Raynaud’s / thoracic outlet)',
      'Suspected subclavian steal syndrome or uneven blood-pressure readings between arms',
    ],
    sections: [
      {
        heading: 'Pre-Dialysis AV Fistula Mapping & Flow Volume Audit',
        body: 'Our radiologists record exact arterial diameters (≥2.0 mm radial ideal), superficial cephalic/basilic vein calibers with and without tourniquet (≥2.5 mm ideal), depth from skin, continuity, and post-fistula maturation flow volume (mL/min).',
      },
      {
        heading: 'PICC-Line, Port & Deep Vein Clot Exclusion',
        body: 'Sequential compression and spectral flow check internal jugular, subclavian, axillary, brachial, and basilic veins to diagnose catheter-related thrombosis quickly and safely without radiation.',
      },
      {
        heading: 'Dynamic Thoracic Outlet & Subclavian Steal Maneuvers',
        body: 'When numbness or heaviness triggers with overhead arm use, dynamic abduction/Adson views assess vascular compression across the scalene triangle and costoclavicular space.',
      },
    ],
    preparation: [
      'No fasting required — wear a sleeveless or loose short-sleeve top for easy shoulder-to-wrist access.',
      'Remove wristwatches, bangles, rings, and tight sleeves on the target arm.',
      'Avoid caffeine and smoking for 2 hours prior to arterial / Raynaud’s scans.',
      'Bring nephrology referral, prior AVF mapping chart, or dialysis flow records.',
    ],
    faqs: [
      {
        question: 'Does Upper Limb Doppler map veins for dialysis AV fistula creation?',
        answer:
          'Yes — we measure radial/brachial artery and cephalic/basilic vein diameters, skin depth, continuity, and tourniquet distensibility required by vascular surgeons.',
      },
      {
        question: 'Can it detect a clot around a PICC line or chemo port?',
        answer:
          'Yes. Upper limb venous duplex accurately inspects internal jugular, subclavian, axillary, and basilic veins for catheter-related thrombus with zero dye.',
      },
      {
        question: 'Is Upper Limb Doppler safe for CKD / dialysis patients?',
        answer:
          '100% safe — zero contrast dye and zero ionizing radiation protect remaining kidney function and preserve fistula veins.',
      },
      {
        question: 'How long does an Upper Limb Doppler take?',
        answer:
          'Typically 20–35 minutes per arm, with printed color plates and WhatsApp MD PDF delivered in 25–45 minutes.',
      },
      {
        question: 'Do I need to fast before an arm Doppler?',
        answer:
          'No fasting required. Just wear a loose short-sleeve top and avoid nicotine/caffeine 2 hours prior for arterial assessments.',
      },
      {
        question: 'What is the cost of Upper Limb Doppler at Henotic?',
        answer:
          'Upper Limb Color Doppler ranges from ₹2,200 to ₹3,800 depending on unilateral vs bilateral arterial, venous, or AV fistula mapping protocols.',
      },
    ],
    relatedSlugs: ['arterial-peripheral-doppler', 'lower-limb-doppler', 'deep-vein-thrombosis-scan', 'renal-doppler'],
    lastReviewed: '2026-12-24',
  },

  // ── 7. DEEP VEIN THROMBOSIS (DVT) SCAN ───────────────────────────────────
  {
    slug: 'deep-vein-thrombosis-scan',
    keyword: 'Deep Vein Thrombosis Scan',
    secondaryKeywords: [
      'dvt doppler',
      'urgent dvt scan',
      'blood clot leg scan',
      'dvt venous compression ultrasound',
      'calf swelling clot test',
      'same day dvt doppler',
    ],
    metaTitle: 'Deep Vein Thrombosis Scan & Urgent DVT Doppler | Henotic',
    metaDescription:
      'Urgent same-day Deep Vein Thrombosis Scan (DVT Doppler) from ₹2,000. Whole-leg compression clot exclusion, acute vs chronic grading & physician alert in 15–30 min. No fast.',
    h1: 'Deep Vein Thrombosis Scan (Urgent DVT Doppler)',
    heroSubtitle:
      'Priority same-day whole-leg venous compression duplex ruling out acute or chronic blood clots rapidly — zero contrast dye, direct MD alert if positive, PDF in 15–30 min.',
    eyebrow: 'Urgent Same-Day Triage · 2 Consolidated Scans · 15–30 Min TAT',
    intro:
      'Consolidating Deep Vein Thrombosis Scan and DVT Doppler, this urgent compression duplex is the gold-standard first-line test to rule out life-threatening deep vein clots before they travel to the lungs (pulmonary embolism). Our fast-track desk prioritizes swollen, painful, or high-D-dimer patients immediately.',
    quickAnswer:
      'A Deep Vein Thrombosis Scan (DVT Doppler) at Henotic Diagnostics costs ₹2,000–₹3,500 and is triaged urgently the same day with zero fasting and zero dye. Gentle groin-to-calf compression checks complete wall collapse of femoral, popliteal, and tibial veins — differentiating acute vs chronic clots with direct physician alert and MD-signed reports delivered in 15–30 minutes.',
    primaryImage: {
      url: DOPPLER_IMAGES.limbDvt,
      alt: 'Urgent Deep Vein Thrombosis Scan DVT compression Doppler at Henotic Diagnostics',
      caption: 'Priority same-day whole-leg DVT compression & phasic flow duplex.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,000',
    defaultCategoryId: 'venous-dvt',
    featuredPackageCodes: ['DOP-PKG-DVT', 'DOP-PKG-CAROTID', 'DOP-PKG-RENAL', 'DOP-PKG-OB'],
    highlightedServiceSlugs: ['deep-vein-thrombosis-scan', 'dvt-doppler'],
    whoShouldBook: [
      'Sudden one-sided calf or thigh swelling, throbbing pain, redness, or warmth',
      'Elevated D-dimer blood test needing rapid imaging confirmation or exclusion',
      'Recent long-haul flight, orthopedic surgery, plaster cast, pregnancy, or prolonged bed rest',
      'Cancer or post-hospital patients with unexplained limb edema or tenderness',
      'Follow-up recanalization audit during anticoagulant (blood-thinner) therapy',
    ],
    sections: [
      {
        heading: 'How Sequential Venous Compression Rules Out DVT',
        body: 'Normal deep veins collapse completely flat under gentle ultrasound probe pressure. Non-compressibility, visible intraluminal echoes, absent color flow, or loss of respiratory phasicity confirms thrombosis across the common femoral, femoral, popliteal, posterior tibial, peroneal, and soleal veins.',
      },
      {
        heading: 'Acute Soft Clot vs Chronic Scarred Thrombus',
        body: 'Echogenicity, vein distension, collateral channels, and recanalization channels distinguish fresh, urgent acute clots (needing immediate anticoagulation) from older chronic post-thrombotic thickening.',
      },
      {
        heading: 'Safety Warning: Never Massage a Suspected DVT Leg',
        body: 'If you have acute calf swelling or pain, avoid vigorous massage, heat packs, or heavy exercise before your scan. Call 08879327184 directly for priority triage; seek emergency care immediately if experiencing chest pain or shortness of breath.',
      },
    ],
    preparation: [
      'Zero fasting required — eat normally and come straight in on a priority slot.',
      'Call 08879327184 ahead so the vascular suite holds an urgent slot immediately.',
      'Do NOT massage a painful, red, or swollen calf before scanning.',
      'Wear loose shorts/trousers and bring D-dimer, discharge summaries, or anticoagulant records.',
    ],
    faqs: [
      {
        question: 'How fast can I get an urgent DVT Doppler report?',
        answer:
          'We prioritize suspected DVT immediately with verbal confirmation straight to your doctor and an MD-signed PDF delivered within 15–30 minutes.',
      },
      {
        question: 'How accurate is a Deep Vein Thrombosis Scan?',
        answer:
          'Whole-leg compression venous Color Doppler exceeds 95% sensitivity and specificity for proximal DVT without contrast dye or radiation.',
      },
      {
        question: 'Should I massage my swollen calf while waiting for the scan?',
        answer:
          'Never. Massaging a suspected clot could dislodge it. Rest comfortably, avoid heavy exertion, and proceed directly to your scan or emergency room if breathless.',
      },
      {
        question: 'Can DVT Doppler be performed safely during pregnancy?',
        answer:
          'Yes — zero ionizing radiation and zero dye make compression venous Doppler 100% safe throughout all trimesters of pregnancy.',
      },
      {
        question: 'Can this scan check both deep and superficial clots (SVT)?',
        answer:
          'Yes — we inspect both the deep venous system and superficial saphenous veins to differentiate DVT from superficial thrombophlebitis.',
      },
      {
        question: 'What is the cost of a DVT Doppler at Henotic Diagnostics?',
        answer:
          'Deep Vein Thrombosis Scan / DVT Doppler starts at ₹2,000 (lower limb venous/DVT bundle ₹2,200, MRP ₹3,200) with immediate urgent triage.',
      },
    ],
    relatedSlugs: [
      'venous-doppler-insufficiency',
      'lower-limb-doppler',
      'color-doppler',
      'upper-limb-doppler',
    ],
    lastReviewed: '2026-12-24',
  },

  // ── 8. VENOUS DOPPLER & VENOUS INSUFFICIENCY SCAN ────────────────────────
  {
    slug: 'venous-doppler-insufficiency',
    keyword: 'Venous Doppler & Insufficiency Scan',
    secondaryKeywords: [
      'venous doppler',
      'venous insufficiency scan',
      'varicose vein doppler',
      'standing reflux mapping',
      'evla pre surgery doppler',
      'perforator mapping ultrasound',
    ],
    metaTitle: 'Venous Doppler & Varicose Reflux Scan (>0.5s) | Henotic',
    metaDescription:
      'Standing Venous Doppler & Venous Insufficiency Scan from ₹2,000. Maps SFJ/SPJ reflux (>0.5s), GSV/SSV diameters & perforator heights for EVLA laser/RFA. No fasting; 25–45m.',
    h1: 'Venous Doppler & Insufficiency Scan (Varicose Reflux)',
    heroSubtitle:
      'Upright standing Valsalva reflux cartography mapping saphenofemoral (SFJ), saphenopopliteal (SPJ), GSV/SSV diameters, and incompetent perforators before EVLA, RFA, or glue.',
    eyebrow: 'Varicose Reflux & CVI · 2 Consolidated Scans · ESVS Standard',
    intro:
      'Consolidating Venous Doppler and Venous Insufficiency Scan, this ESVS-aligned study tests gravity-loaded vein valves while standing upright. Beyond excluding deep vein clots, it delivers a complete surgical blueprint of reflux durations (>0.5 seconds abnormal), vein diameters, and perforator heights required prior to laser, RFA, glue, or sclerotherapy.',
    quickAnswer:
      'A Venous Doppler & Insufficiency Scan at Henotic Diagnostics costs ₹2,000–₹4,400 with zero fasting and zero contrast dye. Performed supine for clot exclusion and upright standing for gravity valve testing, it measures SFJ/SPJ reflux duration (>0.5s abnormal), GSV/SSV calibers, and exact perforator heights for varicose laser/RFA planning — MD reports in 25–45 minutes.',
    primaryImage: {
      url: DOPPLER_IMAGES.limbDvt,
      alt: 'Specialist performing standing Venous Doppler and varicose insufficiency reflux scan',
      caption: 'Standing upright SFJ/SPJ reflux (>0.5s) & perforator mapping suite.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,000',
    defaultCategoryId: 'venous-dvt',
    featuredPackageCodes: ['DOP-PKG-DVT', 'DOP-PKG-CAROTID', 'DOP-PKG-RENAL', 'DOP-PKG-OB'],
    highlightedServiceSlugs: ['venous-doppler', 'venous-insufficiency-scan'],
    whoShouldBook: [
      'Patients with bulging varicose veins, spider clusters, evening heaviness, or aching calves',
      'Ankle brownish skin darkening (stasis dermatitis), itching, hardening, or venous ulcers',
      'Pre-procedure mapping required before EVLA laser, RFA, Venaseal glue, or sclerotherapy',
      'Post-ablation follow-up confirming closed saphenous trunks and absence of EHIT clots',
      'Chronic leg swelling needing differentiation of deep vs superficial venous incompetence',
    ],
    sections: [
      {
        heading: 'Why Standing Upright Testing Beats Supine-Only Scans',
        body: 'Lying flat collapses varicose veins and masks valve failure. Scanning upright with gentle calf squeeze-release or Valsalva uses natural gravity to time reverse flow accurately (>0.5s superficial / >1.0s deep abnormal).',
      },
      {
        heading: 'Complete Pre-EVLA / RFA Surgical Blueprint',
        body: 'Every report maps exact SFJ/SPJ junction diameters, Great Saphenous (GSV) and Small Saphenous (SSV) calibers across thigh/knee/calf, tortuosity, duplication, and incompetent perforator heights measured in cm above the medial malleolus/heel.',
      },
      {
        heading: 'Combined Deep Vein Safety Audit Included',
        body: 'Before approving superficial vein closure, our radiologists verify complete patency and compressibility of the deep femoral-popliteal system to rule out hidden deep obstruction or active DVT.',
      },
    ],
    preparation: [
      'No fasting required — wear loose shorts or wide trousers easily hiked up above the thigh.',
      'Remove compression stockings just before the scan so veins fill naturally.',
      'If standing makes you dizzy, tell our technician — we provide safe handrail support and seated pauses.',
      'Carry prior vascular surgery notes, ulcer photos, or earlier venous Doppler reports.',
    ],
    faqs: [
      {
        question: 'What does reflux >0.5 seconds mean on a Venous Insufficiency Scan?',
        answer:
          'When valves work properly, blood snaps upward and closes swiftly (<0.5s reversal). Reflux lasting longer than 0.5 seconds in superficial veins confirms valve incompetence causing varicose pooling.',
      },
      {
        question: 'Why must I stand during a varicose vein Doppler?',
        answer:
          'Gravity loads the leg veins in their real daily state, allowing precise timing of leaky SFJ/SPJ junctions and accurate measurement of GSV/SSV diameters before laser or RFA.',
      },
      {
        question: 'Is a DVT check automatically included?',
        answer:
          'Yes — deep femoral, popliteal, and calf veins are checked for patency and compressibility before mapping superficial reflux.',
      },
      {
        question: 'Should I wear compression stockings on the day of the scan?',
        answer:
          'You may travel in them, but remove them 15–30 minutes before scanning so varicose tributaries fill naturally.',
      },
      {
        question: 'How long does Venous Insufficiency mapping take?',
        answer:
          'Usually 25–40 minutes per leg (longer for bilateral pre-surgical mapping), with annotated venous diagram/table PDFs in 25–45 minutes.',
      },
      {
        question: 'What is the cost of Venous Doppler & Reflux mapping?',
        answer:
          'Venous Doppler starts at ₹2,000; full standing Venous Insufficiency reflux mapping ranges from ₹2,600 to ₹4,400 (single vs bilateral).',
      },
    ],
    relatedSlugs: [
      'deep-vein-thrombosis-scan',
      'lower-limb-doppler',
      'color-doppler',
      'arterial-peripheral-doppler',
    ],
    lastReviewed: '2026-12-24',
  },

  // ── 9. PREGNANCY & OBSTETRIC DOPPLER (6 CONSOLIDATED SLUGS) ───────────────
  {
    slug: 'pregnancy-obstetric-doppler',
    keyword: 'Pregnancy & Obstetric Doppler',
    secondaryKeywords: [
      'pregnancy doppler',
      'obstetric doppler',
      'uterine artery doppler',
      'uterine doppler',
      'umbilical artery doppler',
      'middle cerebral artery doppler',
    ],
    metaTitle: 'Pregnancy & Obstetric Doppler (UtA, UA & MCA) | Henotic',
    metaDescription:
      'PCPNDT-compliant Pregnancy & Obstetric Doppler from ₹1,800: Uterine Artery PI, Umbilical Artery, MCA-PSV anemia & CPR ratio. Zero radiation; Form F & photo ID required.',
    h1: 'Pregnancy & Obstetric Doppler (UtA, UA, MCA & CPR)',
    heroSubtitle:
      'ISUOG-aligned maternal-fetal velocimetry monitoring preeclampsia risk (UtA-PI), placental oxygenation (UA), brain-sparing CPR, and fetal anemia (MCA-PSV) — ALARA & PCPNDT safe.',
    eyebrow: 'Fetoplacental Velocimetry · 6 Consolidated Scans · PCPNDT',
    intro:
      'Consolidating Pregnancy Doppler, Obstetric Doppler, Uterine Artery Doppler, Uterine Doppler, Umbilical Artery Doppler, and Middle Cerebral Artery (MCA) Doppler, this specialist pillar tracks how effectively oxygen and nutrients reach your baby. All exams follow strict ALARA fetal safety limits and statutory PCPNDT Form F governance — zero fetal sex determination.',
    quickAnswer:
      'A Pregnancy & Obstetric Doppler at Henotic Diagnostics costs ₹1,800–₹3,800 (complete UtA/UA/MCA/CPR bundle ₹2,400). Following ISUOG standards under ALARA limits, it measures bilateral Uterine Artery PI (preeclampsia risk), Umbilical Artery forward flow, Middle Cerebral Artery (MCA) PSV for fetal anemia, and Cerebroplacental Ratio (CPR) — original photo ID and OB/GYN slip required for PCPNDT Form F; MD reports in 25–45 minutes.',
    primaryImage: {
      url: DOPPLER_IMAGES.obstetricDoppler,
      alt: 'Female MD radiologist performing Pregnancy and Obstetric Color Doppler study',
      caption: 'ISUOG-aligned ALARA maternal-fetal UtA, UA & MCA Doppler suite.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,800',
    defaultCategoryId: 'obstetric-doppler',
    featuredPackageCodes: ['DOP-PKG-OB', 'DOP-PKG-DVT', 'DOP-PKG-CAROTID', 'DOP-PKG-RENAL'],
    highlightedServiceSlugs: [
      'pregnancy-doppler',
      'obstetric-doppler',
      'uterine-artery-doppler',
      'uterine-doppler',
      'umbilical-artery-doppler',
      'middle-cerebral-artery-doppler',
    ],
    whoShouldBook: [
      'Pregnancies with gestational hypertension, preeclampsia, chronic high BP, or prior preterm birth',
      'Suspected fetal growth restriction (FGR / IUGR) or baby weight tracking below the 10th centile',
      'Gestational diabetes (GDM), autoimmune conditions (SLE/APLA), or maternal anemia',
      'Rh-negative / alloimmunized pregnancies or monochorionic twins needing MCA-PSV anemia screening',
      'First- or second-trimester preeclampsia screening using bilateral Uterine Artery PI & notching',
    ],
    sections: [
      {
        heading: 'Uterine Artery (UtA) & Umbilical Artery (UA) Placental Checks',
        body: 'Bilateral Uterine Artery PI and early diastolic notching assess maternal blood supply entering the placenta (early preeclampsia screening). Umbilical Artery PI/RI/S/D verifies healthy low-resistance forward end-diastolic flow and catches absent (AEDV) or reversed (REDV) flow early.',
      },
      {
        heading: 'Middle Cerebral Artery (MCA-PSV), Brain-Sparing & CPR Ratio',
        body: 'When oxygen reserve drops, fetal brain arteries dilate ("brain-sparing effect"), lowering MCA-PI and pushing the Cerebroplacental Ratio (CPR = MCA-PI ÷ UA-PI) below 1.0–1.1. In Rh-isoimmunization or twin TAPS, angle-corrected MCA-PSV >1.5 MoM screens non-invasively for fetal anemia.',
      },
      {
        heading: 'ALARA Fetal Safety & Mandatory PCPNDT Form F Compliance',
        body: 'Obstetric Doppler uses brief, low-power acoustic exposure strictly under ISUOG ALARA thresholds. Carry original valid government photo ID (Aadhaar/Passport/PAN) and a signed OB/GYN prescription. Fetal sex determination is strictly prohibited and never performed.',
      },
    ],
    preparation: [
      'No fasting required — eat a light normal meal 1–2 hours prior so baby stays relaxed and active.',
      'Bring original government photo ID (Aadhaar, Passport, PAN, or Voter ID) — legally mandatory for Form F.',
      'Carry your signed OB/GYN prescription with doctor registration number and prior growth/antibody reports.',
      'Female radiologists and comfortable private suites are available on request.',
    ],
    faqs: [
      {
        question: 'What is the difference between Uterine, Umbilical, and MCA Doppler?',
        answer:
          'Uterine Artery Doppler evaluates maternal blood supply into the placenta (preeclampsia risk). Umbilical Artery Doppler monitors placental-to-baby forward oxygenation. MCA Doppler tracks fetal brain-sparing stress (CPR) and non-invasive anemia risk (MCA-PSV MoM).',
      },
      {
        question: 'Are Pregnancy & Obstetric Dopplers safe for my baby?',
        answer:
          'Yes — performed briefly using dedicated ALARA fetal safety power presets with zero ionizing radiation and zero contrast dye.',
      },
      {
        question: 'What documents must I bring under the PCPNDT Act?',
        answer:
          'Original valid government photo ID of the expectant mother plus a signed OB/GYN prescription with registration number are legally required to complete Form F.',
      },
      {
        question: 'What does a reassuring CPR ratio mean?',
        answer:
          'The Cerebroplacental Ratio (MCA-PI divided by UA-PI) above 1.0–1.1 generally reassures obstetricians that there is no fetal brain-sparing redistribution.',
      },
      {
        question: 'Does Henotic Diagnostics disclose fetal sex during Doppler scans?',
        answer:
          'Never. Fetal sex determination and disclosure are strictly prohibited under India’s PCPNDT Act and are never performed.',
      },
      {
        question: 'How much does an Obstetric Multi-Vessel Doppler cost?',
        answer:
          'Single-vessel Uterine or Umbilical Doppler starts at ₹1,800; the complete Obstetric Multi-Vessel Doppler bundle (UtA + UA + MCA-PSV + CPR) is ₹2,400 (MRP ₹3,600) with MD reports in 25–45 minutes.',
      },
    ],
    relatedSlugs: ['color-doppler', 'deep-vein-thrombosis-scan', 'carotid-doppler', 'renal-doppler'],
    lastReviewed: '2026-12-24',
  },
];
