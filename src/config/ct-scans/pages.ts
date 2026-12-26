import { CT_IMAGES } from './data';
import type { CtCategoryKey, CtPageContent } from './types';

export const CT_HERO_SERP_IMAGE = CT_IMAGES.heroWideBanner;

const IMG_HERO = CT_IMAGES.heroWideBanner;
const IMG_BRAIN = CT_IMAGES.heroBrainBanner;
const IMG_BRAIN_ENT = CT_IMAGES.brainEntAnatomy;
const IMG_CHEST = CT_IMAGES.chestHrctAnatomy;
const IMG_ABD = CT_IMAGES.abdomenKubAnatomy;
const IMG_SPINE = CT_IMAGES.spineAngioAnatomy;
const IMG_ROOM = CT_IMAGES.ctMachineRoom;
const IMG_GANTRY = CT_IMAGES.ctOpenGantry;
const IMG_CONSOLE = CT_IMAGES.ctControlConsole;
const IMG_REVIEW = CT_IMAGES.ctImageReview;

const REVIEWED = '2026-12-26';

/**
 * All 27 unique canonical CT Scan clinical pillar pages under `/services/ct-scans/[ctSlug]`.
 * Zero thin pages, zero duplicate boilerplate, pairwise Jaccard similarity < 0.55.
 * Note: `brain-ct-scan` -> `ct-brain` and `ct-coronary-angiography` -> `coronary-ct-angiography`
 * are 301 aliases so all 29 user-listed URLs map cleanly without cannibalization.
 */
export const STATIC_CT_PAGES: CtPageContent[] = [
  // 1. Primary Flagship Pillar
  {
    slug: 'ct-scan',
    keyword: 'CT Scan',
    secondaryKeywords: ['128-slice CT scan', 'low-dose MDCT', 'CT scan cost', 'diagnostic CT centre'],
    metaTitle: '128-Slice CT Scan — Rates From ₹2,500 | Henotic Diagnostics',
    metaDescription:
      'Book AERB-aligned 128-slice low-dose CT Scan from ₹2,500 across Brain, HRCT Chest, Abdomen, KUB, Spine, Angio & Biopsy. 89 official rates & same-day 3D reports.',
    h1: '128-Slice Low-Dose CT Scan — Official Rates & Booking',
    heroSubtitle:
      'Ultra-fast multi-detector CT across 89 official NCCT, CECT, HRCT, Angiography & 3D examinations from ₹2,500 — open wide-ring gantry, ALARA dose safety, and FRCR/MD radiologist reporting.',
    eyebrow: '128-Slice MDCT · AERB ALARA Low-Dose · 89 Official Rates',
    intro:
      'Henotic Diagnostics delivers full-spectrum 128-slice computed tomography covering neurology, ENT, lungs, cardiac arteries, abdominal viscera, renal stones, musculoskeletal trauma, and image-guided biopsies inside lead-shielded open-ring suites.',
    quickAnswer:
      'A 128-slice CT Scan at Henotic Diagnostics starts at ₹2,500 for CT Brain Plain (NCCT) or CT Orbit Limited, ₹4,000 for Low-Dose Lung Screening, ₹4,250 for Abdomen/Spine Plain, and ₹4,500 for HRCT Chest. Scans finish in 10–30 seconds of X-ray acquisition with ALARA dose modulation and same-day 3D DICOM and MD radiologist PDF reports.',
    primaryImage: {
      url: IMG_HERO,
      alt: '128-slice low-dose CT scan machine suite at Henotic Diagnostics',
      caption: '128-Slice Low-Dose Multi-Detector CT Suite at Henotic Diagnostics',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,500',
    defaultCategoryFilter: 'All',
    defaultQuickScan: 'CT Brain Plain (NCCT)',
    highlightedScanNames: [
      'CT Brain Plain (NCCT)',
      'HRCT Chest / Thorax Plain',
      'CT Whole Abdomen Plain',
      'CT KUB Plain',
      'CT Lumbosacral (LS) Spine Plain',
      'CT Coronary Angiography',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients prescribed plain NCCT or contrast-enhanced CECT imaging of the head, chest, abdomen, pelvis, or spine.',
      'Acute symptoms needing rapid triage such as sudden severe headache, trauma, flank colic, or suspected pulmonary clots.',
      'Claustrophobic patients or individuals with pacemakers, cardiac stents, or metal orthopaedic implants unsuitable for MRI.',
      'Oncology, cardiac, and surgical patients needing staging CAP surveys, 3D bone models, or vascular CT angiography.',
    ],
    sections: [
      {
        heading: '89 Official Plain, Contrast, HRCT & 3D CT Protocols',
        body: 'From ₹2,500 cranial NCCT and ₹4,500 sub-millimetre HRCT chest to ₹9,700 single-region angiography and ₹18,000 ECG-gated coronary CTA, every study uses transparent fixed tariffs with zero hidden film surcharges and physician-verified protocol selection.',
      },
      {
        heading: 'ALARA Low-Dose Modulation & Open-Ring Comfort',
        body: 'Automated tube-current modulation adapts radiation exposure to each patient body habitus in real time, lowering dose while keeping crisp cortical bone and lung parenchyma clarity. Unlike tunnel MRI scanners, the wide open gantry keeps head and chest comfortable.',
      },
      {
        heading: 'Structured FRCR & MD Radiologist 3D Reporting',
        body: 'Thin isotropic slices are reconstructed into axial, coronal, sagittal, MIP, and volume-rendered 3D views on dedicated diagnostic workstations, with urgent trauma/stroke reads prioritized within 2–4 hours and routine reports delivered the same day.',
      },
    ],
    preparation: [
      'Bring your physician prescription, valid photo ID, and any prior CT, X-ray, MRI, or ultrasound films.',
      'Plain NCCT, HRCT Chest, PNS, and KUB stone protocols require no fasting and no blood work.',
      'For contrast CECT, Triple-Phase, CTU, or Angiography, fast 4–6 hours from solids and carry a recent Serum Creatinine/eGFR report.',
      'Disclose possible pregnancy, prior iodinated dye allergies, severe asthma, thyroid disorders, or Metformin use prior to entering the suite.',
    ],
    faqs: [
      {
        question: 'How fast is an actual 128-slice CT scan sweep?',
        answer: 'The rotational X-ray sweep itself typically completes in 10 to 30 seconds during a brief breath-hold, with total room time around 2 to 15 minutes depending on IV contrast or oral preparation.',
      },
      {
        question: 'Are metal implants and pacemakers safe inside a CT scanner?',
        answer: 'Yes. CT relies on X-rays rather than magnetic fields, so cardiac pacemakers, coronary stents, cochlear implants, and titanium orthopaedic plates are safe inside the gantry.',
      },
      {
        question: 'Do I receive both digital DICOM links and PDF reports?',
        answer: 'Yes. Every completed CT examination includes secure digital DICOM images for your surgeon or physician plus a signed structured PDF report.',
      },
      {
        question: 'Can walk-in patients book same-day CT appointments?',
        answer: 'Same-day plain CT slots are usually available. Contrast studies can also be booked same-day once your recent Serum Creatinine/eGFR report and fasting window are verified.',
      },
    ],
    relatedSlugs: ['hrct-chest', 'ct-brain', 'ct-kub', 'abdomen-ct-scan', 'coronary-ct-angiography'],
    lastReviewed: REVIEWED,
  },

  // 2. HRCT Scan
  {
    slug: 'hrct-scan',
    keyword: 'HRCT Scan',
    secondaryKeywords: ['high resolution CT scan', 'HRCT lungs ear sinus', 'thin slice HRCT'],
    metaTitle: 'HRCT Scan (Chest, Temporal Bone & PNS) — ₹4,500 | Henotic',
    metaDescription:
      'Sub-millimetre High-Resolution CT (HRCT) for lung parenchyma, temporal bone ear ossicles & paranasal sinuses. No contrast needed for plain HRCT. From ₹4,500.',
    h1: 'High-Resolution CT (HRCT) Scan — Sub-Millimetre Detail',
    heroSubtitle:
      'Sharp isotropic 0.625 mm bone- and lung-window reconstructions for chest parenchyma, middle-ear ossicles, and complex skull-base sinuses without routine IV contrast.',
    eyebrow: 'High-Resolution CT · 0.625 mm Slices · No Contrast for Plain',
    intro:
      'High-Resolution Computed Tomography (HRCT) employs ultra-thin detector collimation and sharp spatial-frequency reconstruction kernels to resolve tiny airways, interlobular septa, ossicular chains, and cribriform sinus walls invisible to conventional CT or plain X-rays.',
    quickAnswer:
      'An HRCT Scan captures sub-millimetre cross-sectional slices of high-contrast tissues such as aerated lungs, middle-ear bones, and paranasal sinuses. At Henotic Diagnostics, HRCT Chest Plain is ₹4,500, HRCT Temporal Bone Plain is ₹5,250, and HRCT PNS Plain is ₹5,250 — requiring zero fasting and zero creatinine blood tests.',
    primaryImage: {
      url: IMG_CHEST,
      alt: 'Sub-millimetre HRCT scan visualization for lungs and thoracic airways',
      caption: 'Sub-Millimetre High-Resolution CT (HRCT) Kernel Reconstruction',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹4,500',
    defaultCategoryFilter: 'Chest, HRCT & Torso',
    defaultQuickScan: 'HRCT Chest / Thorax Plain',
    highlightedScanNames: [
      'HRCT Chest / Thorax Plain',
      'HRCT Temporal Bone Plain',
      'HRCT PNS Plain',
      'CT Chest Contrast with HRCT',
      'HRCT Temporal Bone Plain + C',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Pulmonology patients evaluated for chronic cough, interstitial lung disease (ILD), fibrosis, or bronchiectasis.',
      'ENT patients with persistent ear discharge, hearing loss, suspected cholesteatoma, or mastoiditis needing ossicle mapping.',
      'Sinus surgery (FESS) candidates needing fine bony landmarks around the optic canal and anterior skull base.',
      'Post-infection follow-up patients requiring objective lung recovery comparison against previous scans.',
    ],
    sections: [
      {
        heading: 'Three Dedicated High-Resolution Kernels Under One Roof',
        body: 'HRCT is not one-size-fits-all: chest parenchyma uses high-spatial lung algorithms with breath-hold inspiration/expiration series, temporal bone uses bone-edge ultra-thin 0.5–0.6 mm axial/coronal cuts across cochlea and semicircular canals, and HRCT PNS maps ostiomeatal drainage units.',
      },
      {
        heading: 'Zero Contrast Delay for Plain HRCT Studies',
        body: 'Because air, dense cortical bone, and soft tissue naturally exhibit strong X-ray attenuation contrast, routine HRCT Chest, Temporal Bone, and PNS require no IV dye, no fasting, and no renal panel — letting you finish in under 8 minutes.',
      },
      {
        heading: 'Upgrade Path When Soft-Tissue Enhancement Is Needed',
        body: 'If your pulmonologist or ENT surgeon suspects mediastinal lymphadenopathy, intracranial ear extension, or invasive fungal sinusitis, paired Plain + Contrast HRCT protocols are available immediately after eGFR verification.',
      },
    ],
    preparation: [
      'Remove metallic earrings, nose pins, spectacles, hearing aids, and neck chains before temporal bone or PNS HRCT.',
      'No fasting is needed for plain HRCT; eat and hydrate normally prior to arrival.',
      'Practice taking a calm deep breath and holding still for 6–10 seconds for HRCT Chest.',
      'Carry old HRCT films or CDs so our radiologist can measure subtle interval changes side by side.',
    ],
    faqs: [
      {
        question: 'How does HRCT differ from a standard CT scan?',
        answer: 'HRCT uses much thinner slice collimation (sub-millimetre) and sharper edge-enhancing kernels specifically calibrated for tiny lung air sacs, bronchioles, inner-ear ossicles, and fine sinus walls.',
      },
      {
        question: 'Do I need contrast dye for an HRCT scan?',
        answer: 'Standard HRCT Chest, HRCT Temporal Bone, and HRCT PNS are performed plain without dye. Contrast is added only when a mass, lymph node, or complicated infection needs enhancement.',
      },
      {
        question: 'Which HRCT exams are offered at Henotic Diagnostics?',
        answer: 'We perform HRCT Chest/Thorax (Plain ₹4,500, with Contrast ₹7,700), HRCT Temporal Bone (Plain ₹5,250, P+C ₹7,700), and HRCT PNS Plain (₹5,250).',
      },
      {
        question: 'Can HRCT Chest detect early TB or interstitial fibrosis?',
        answer: 'Yes. HRCT vividly demonstrates tree-in-bud nodules, cavitation, honeycombing, ground-glass opacities, and traction bronchiectasis far earlier than standard chest radiographs.',
      },
    ],
    relatedSlugs: ['hrct-chest', 'ct-temporal-bone', 'ct-pns', 'chest-ct-scan', 'low-dose-ct'],
    lastReviewed: REVIEWED,
  },

  // 3. HRCT Chest
  {
    slug: 'hrct-chest',
    keyword: 'HRCT Chest',
    secondaryKeywords: ['HRCT thorax', 'HRCT lungs cost', 'ILD CT scan', 'lung fibrosis scan'],
    metaTitle: 'HRCT Chest (Thorax) Plain — ₹4,500 | Henotic Diagnostics',
    metaDescription:
      'High-resolution HRCT Chest / Thorax Plain for ₹4,500 (MRP ₹6,500 · 31% OFF). Detects ILD, fibrosis, bronchiectasis, pneumonia, TB & nodules in a 10-sec breath-hold.',
    h1: 'HRCT Chest / Thorax Scan — Lung Parenchyma Precision',
    heroSubtitle:
      '128-slice thin-section thoracic HRCT mapping alveoli, small airways, pleura, and nodules at ₹4,500 plain (₹7,700 with IV contrast) with structured pulmonology scoring.',
    eyebrow: 'Thoracic Imaging · 10-Second Breath-Hold · 31% OFF MRP',
    intro:
      'HRCT Chest is the definitive non-invasive imaging tool for unexplained breathlessness, persistent cough, interstitial lung disease (ILD), post-infectious scarring, occupational dust exposure, and cystic/bronchiectatic airway disorders.',
    quickAnswer:
      'HRCT Chest Plain costs ₹4,500 (MRP ₹6,500, 31% OFF) at Henotic Diagnostics. The scan requires no fasting, no injection, and no creatinine test — just a single 10-second breath-hold inside an open-ring 128-slice scanner. Contrast-enhanced HRCT Chest is ₹7,700 when lymph nodes or masses require dye.',
    primaryImage: {
      url: IMG_ROOM,
      alt: '128-slice MDCT scanner suite used for HRCT Chest lung imaging',
      caption: 'High-Speed Thoracic HRCT Acquisition Room — 10-Second Breath-Hold',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹4,500',
    defaultCategoryFilter: 'Chest, HRCT & Torso',
    defaultQuickScan: 'HRCT Chest / Thorax Plain',
    highlightedScanNames: [
      'HRCT Chest / Thorax Plain',
      'CT Chest Contrast with HRCT',
      'CT Lung Cancer Screening (Low-Dose Chest CT)',
      'CT Chest Plain',
      'CT Pulmonary Angiography (CTPA)',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients experiencing chronic dry cough, exertional breathlessness, low SpO2, or crackles on chest auscultation.',
      'Individuals with suspected ILD, idiopathic pulmonary fibrosis (IPF), hypersensitivity pneumonitis, or connective-tissue lung involvement.',
      'Follow-up evaluation of pulmonary tuberculosis, bronchiectasis, fungal pneumonia, or unresolved chest X-ray shadows.',
      'Asthma, COPD, or small-airway disease patients needing inspiratory-expiratory air-trapping assessment.',
    ],
    sections: [
      {
        heading: 'Detailed Alveolar, Interstitial & Airway Mapping',
        body: 'Dedicated high-resolution algorithms separate ground-glass haze, mosaic attenuation, reticulation, traction bronchiectasis, subpleural sparing, and micronodules — providing pulmonologists with clear UIP/NSIP pattern classification.',
      },
      {
        heading: 'Single-Breath-Hold Acquisition for Breathless Patients',
        body: 'A 128-slice detector array spans the full apex-to-diaphragm thorax in a single rapid pass (under 10 seconds), dramatically cutting respiratory motion blur even in elderly or dyspnoeic patients.',
      },
      {
        heading: 'Prone & Expiratory Views When Clinically Requested',
        body: 'When evaluating dependent early interstitial changes or small-airway air trapping, additional low-dose prone or end-expiratory acquisitions are seamlessly tailored per your pulmonologist protocol.',
      },
    ],
    preparation: [
      'No fasting or blood test is needed for plain HRCT Chest.',
      'Change into a clean buttonless gown and remove bra hooks, chains, and chest ECG pads if safe to avoid streak artefact.',
      'Inform the technologist if you use oxygen supplementation or have trouble lying flat or holding your breath.',
      'Bring prior chest X-rays, spirometry (PFT) summaries, and earlier HRCT CDs for comparison.',
    ],
    faqs: [
      {
        question: 'How long do I have to hold my breath during HRCT Chest?',
        answer: 'Most adults only need one comfortable breath-hold lasting roughly 6 to 10 seconds while the wide open gantry glides over the chest.',
      },
      {
        question: 'Should I choose HRCT Chest Plain or CT Chest with Contrast?',
        answer: 'Choose HRCT Chest Plain (₹4,500) for lung tissue disorders like ILD, fibrosis, cough, pneumonia, or TB. Choose CECT Chest (₹6,700) or HRCT+C (₹7,700) when mediastinal nodes, tumours, or pleural thickening need vascular contrast.',
      },
      {
        question: 'What is the difference between HRCT Chest and LDCT Lung Screening?',
        answer: 'HRCT delivers maximum diagnostic parenchymal sharpness for symptomatic patients; LDCT (₹4,000) uses ultra-low radiation (~1–1.5 mSv) for routine annual nodule screening in asymptomatic smokers.',
      },
      {
        question: 'Can HRCT Chest evaluate COVID or viral pneumonia scarring?',
        answer: 'Yes. HRCT accurately tracks residual ground-glass opacities, organizing pneumonia, fibrotic bands, and airway dilatation over sequential recovery scans.',
      },
    ],
    relatedSlugs: ['hrct-scan', 'chest-ct-scan', 'lung-cancer-screening-ct', 'low-dose-ct', 'ct-pulmonary-angiography'],
    lastReviewed: REVIEWED,
  },

  // 4. CT Brain
  {
    slug: 'ct-brain',
    keyword: 'CT Brain',
    secondaryKeywords: ['brain CT scan', 'NCCT head', 'CT head plain', 'CECT brain cost'],
    metaTitle: 'CT Brain (NCCT & CECT) — From ₹2,500 | Henotic Diagnostics',
    metaDescription:
      'Fast 128-slice CT Brain Plain (NCCT) for ₹2,500 & Contrast (CECT) for ₹4,250. Rules out stroke bleed, head injury, tumour & calcifications in 3 minutes.',
    h1: 'CT Brain (NCCT & CECT) — Rapid Neuro & Stroke Imaging',
    heroSubtitle:
      '3-minute open-ring cranial CT starting at ₹2,500 plain NCCT (₹4,250 CECT) for acute headache, head trauma, haemorrhage triage, stroke, and lesion assessment.',
    eyebrow: 'Neuro CT · 3-Minute Acquisition · From ₹2,500',
    intro:
      'Cranial CT is the frontline rapid diagnostic exam for acute neurological symptoms — capturing high-contrast slices of brain parenchyma, ventricles, sulci, cisterns, and skull calvarium in under three minutes inside a calm, non-claustrophobic gantry.',
    quickAnswer:
      'CT Brain Plain (NCCT) costs ₹2,500 (MRP ₹3,500, 29% OFF) and CT Brain Plain & Contrast (CECT) costs ₹4,250 (MRP ₹6,000) at Henotic Diagnostics. Plain head CT requires zero fasting, zero needles, and finishes in 2–5 minutes with urgent bleed/stroke reports prioritized within 2–4 hours.',
    primaryImage: {
      url: IMG_BRAIN,
      alt: '128-slice CT Brain NCCT and CECT imaging at Henotic Diagnostics',
      caption: 'Rapid Non-Contrast & Contrast-Enhanced 128-Slice Cranial CT',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,500',
    defaultCategoryFilter: 'Brain, Head & ENT',
    defaultQuickScan: 'CT Brain Plain (NCCT)',
    highlightedScanNames: [
      'CT Brain Plain (NCCT)',
      'CT Brain Plain & Contrast (CECT)',
      'CT Brain Sella / Pituitary P + C',
      'CT Brain Angiography',
      'CT Brain Venography (CTV)',
      'CT Brain Perfusion',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients with sudden severe thunderclap headache, head trauma, loss of consciousness, vomiting, or scalp/skull swelling.',
      'Suspected acute stroke requiring immediate exclusion of intracranial haemorrhage before blood-thinner or clot-busting therapy.',
      'Elderly or dizzy patients needing hydrocephalus, cerebral atrophy, subdural haematoma, or calcification screening.',
      'Neurology patients prescribed CECT Brain, Pituitary P+C, Brain Angio, CTV, or Perfusion protocols.',
    ],
    sections: [
      {
        heading: 'Acute Haemorrhage, Hydrocephalus & Skull Fracture Clarity',
        body: 'Fresh intracranial blood, skull vault fractures, pneumocephalus, and midline shift appear immediately unmistakable on NCCT Brain. Bone-window reformats examine temporal, occipital, and orbital roof integrity simultaneously.',
      },
      {
        heading: 'Contrast CECT, Pituitary, Venography & Perfusion Upgrades',
        body: 'When infection, ring-enhancing lesions, meningitis, metastasis, or venous sinus thrombosis is suspected, dedicated CECT Brain (₹4,250), Sella/Pituitary P+C (₹5,200), CTV (₹9,700), CTA (₹9,700), and Perfusion CT (₹9,700) map blood-brain barrier breakdown and vessel patency.',
      },
      {
        heading: 'Ideal Alternative When Brain MRI Is Contraindicated',
        body: 'For patients with non-MRI-conditional pacemakers, ferromagnetic aneurysm clips, orbital shrapnel, or severe claustrophobia, 128-slice Brain CT provides safe, rapid, artifact-controlled intracranial evaluation.',
      },
    ],
    preparation: [
      'Remove hairpins, earrings, glasses, metallic hair clips, and removable dentures before positioning on the cushioned head cradle.',
      'No fasting or blood test is needed for plain NCCT Brain.',
      'For CECT Brain, CTA, or CTV, fast 4 hours from solid food and bring a recent Serum Creatinine/eGFR report.',
      'Share details of any fall, anticoagulant tablets, seizure history, or previous head CT/MRI scans.',
    ],
    faqs: [
      {
        question: 'How long does a CT Brain Plain (NCCT) scan take?',
        answer: 'Positioning takes roughly 2 minutes and the X-ray sweep finishes in under 15 seconds. Most patients leave the room in under 5 minutes.',
      },
      {
        question: 'When does a doctor order CT Brain instead of MRI Brain?',
        answer: 'CT Brain is preferred first for head injuries, sudden thunderclap headaches, suspected bleeding, skull fractures, and acute stroke triage because it detects fresh blood instantaneously. MRI Brain is preferred for soft-tissue detail, epilepsy, and small brainstem infarcts.',
      },
      {
        question: 'Is CECT Brain safe if I take Metformin for diabetes?',
        answer: 'Yes with proper screening. Our radiology desk checks your Serum Creatinine/eGFR report before contrast and advises whether a brief 48-hour post-contrast Metformin pause applies.',
      },
      {
        question: 'Can children or seniors undergo Head CT safely?',
        answer: 'Yes. Pediatric and low-dose ALARA cranial settings adjust mA automatically to minimise dose while keeping ventricular and bone anatomy crisp.',
      },
    ],
    relatedSlugs: ['ct-scan', 'ct-angiography', 'ct-orbit', 'ct-pns', 'ct-face'],
    lastReviewed: REVIEWED,
  },

  // 5. CT Neck
  {
    slug: 'ct-neck',
    keyword: 'CT Neck',
    secondaryKeywords: ['CECT neck cost', 'CT pharynx larynx', 'cervical lymph node CT', 'neck soft tissue CT'],
    metaTitle: 'CT Neck (Pharynx, Larynx & Nodes) — ₹4,250 | Henotic',
    metaDescription:
      'Book 128-slice CT Neck Plain (₹4,250) or Contrast CECT Neck (₹6,700) for cervical lymph nodes, thyroid, salivary glands, throat & deep neck space infections.',
    h1: 'CT Neck (Plain & Contrast) — Airway & Cervical Space Mapping',
    heroSubtitle:
      'Thin-slice helical imaging from skull base to thoracic inlet evaluating lymph nodes, larynx, pharynx, thyroid extension, salivary glands, and deep neck abscesses.',
    eyebrow: 'ENT & Head-Neck CT · Plain ₹4,250 · CECT ₹6,700',
    intro:
      'CT Neck defines complex deep cervical fascial spaces — carotid, parapharyngeal, retropharyngeal, masticator, and visceral compartments — delivering razor-sharp roadmaps for ENT surgeons, head-and-neck oncologists, and voice specialists.',
    quickAnswer:
      'CT Neck Plain costs ₹4,250 and CT Neck Plain & Contrast (CECT) costs ₹6,700 at Henotic Diagnostics. Contrast neck CT is preferred for palpable neck lumps, lymphadenopathy, thyroid nodules, hoarseness, and deep throat abscesses, requiring a 4-hour fast and Serum Creatinine/eGFR check.',
    primaryImage: {
      url: IMG_BRAIN_ENT,
      alt: '3D CT Neck, larynx, pharynx and cervical lymph node imaging illustration',
      caption: 'Deep Cervical Space, Airway & Lymph Node Multi-Planar CT',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹4,250',
    defaultCategoryFilter: 'Brain, Head & ENT',
    defaultQuickScan: 'CT Neck P + C',
    highlightedScanNames: [
      'CT Neck P + C',
      'CT Neck / Pharynx / Larynx Plain',
      'CT Salivary Glands (Plain 3D)',
      'CT PNS + Neck P + C',
      'CT Neck + Chest P + C',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients with persistent neck swelling, enlarged cervical lymph nodes, or unexplained throat pain/difficulty swallowing.',
      'Voice-change, hoarseness, or stridor cases needing laryngeal cartilage and vocal cord airway assessment.',
      'Suspected deep neck abscess, tonsillar/parapharyngeal collection, or salivary gland stones (sialolithiasis).',
      'Thyroid goitre extending into the chest (retrosternal extension) or head-and-neck oncology staging.',
    ],
    sections: [
      {
        heading: 'Dynamic Airway & Vocal Cord Evaluation',
        body: 'Dedicated sub-millimetre laryngeal planes map pyriform sinuses, paraglottic spaces, aryepiglottic folds, and thyroid/cricoid cartilages — helping ENT teams assess subtle vocal-cord paresis or subglottic narrowing cleanly.',
      },
      {
        heading: 'Contrast-Enhanced Nodal & Vascular Distinction',
        body: 'Non-ionic IV contrast clearly distinguishes tortuous carotid/jugular vessels from necrotic, metastatic, or tubercular lymph nodes and outlines drainable abscesses before surgical incision.',
      },
      {
        heading: 'Combined ENT & Thoracic Staging Options',
        body: 'Seamless continuous scans including CT PNS + Neck (₹7,900 P+C) and CT Neck + Chest (₹9,100 P+C) evaluate head-neck primaries and mediastinal spread in a single visit.',
      },
    ],
    preparation: [
      'Avoid swallowing or coughing during the 8–12 second acquisition for crisp laryngeal clarity.',
      'Remove necklaces, earrings, dental partial plates, and shirt collar pins.',
      'Fast 4–6 hours before CECT Neck and carry a recent Serum Creatinine/eGFR blood report.',
      'Bring prior neck ultrasound/FNAC reports or laryngoscopy notes for precise correlation.',
    ],
    faqs: [
      {
        question: 'Should I book Plain CT Neck or Contrast CECT Neck?',
        answer: 'Plain CT Neck (₹4,250) suffices for salivary stones or bony airway checks, whereas CECT Neck (₹6,700) is strongly recommended for neck lumps, lymph nodes, thyroid masses, and infections.',
      },
      {
        question: 'Does CT Neck check thyroid nodules better than ultrasound?',
        answer: 'Ultrasound is best for small thyroid nodule biopsy guidance, while CT Neck excels at retrosternal extension into the chest, tracheal compression, and deep lymph-node staging.',
      },
      {
        question: 'Will I have to lie completely flat for a long time?',
        answer: 'No. The head-and-neck helical pass takes under 15 seconds once your shoulders are comfortably lowered and positioned.',
      },
      {
        question: 'Can CT Neck detect fish bones or foreign bodies in the throat?',
        answer: 'Yes. Non-contrast CT Neck vividly detects radiopaque foreign bodies like fish/chicken bones lodged in the pharynx or upper oesophagus.',
      },
    ],
    relatedSlugs: ['ct-pns', 'ct-face', 'ct-temporal-bone', 'contrast-ct-scan', 'chest-ct-scan'],
    lastReviewed: REVIEWED,
  },

  // 6. CT Face
  {
    slug: 'ct-face',
    keyword: 'CT Face',
    secondaryKeywords: ['CT facial bones', 'maxillofacial CT 3D', 'jaw fracture CT', 'CT mandible maxilla'],
    metaTitle: 'CT Face & 3D Maxillofacial Scan — ₹4,250 | Henotic',
    metaDescription:
      'High-detail 3D CT Face & maxillofacial bone scan for ₹4,250 plain (₹6,700 P+C). Evaluates zygoma, jaw, maxilla, orbital rim fractures & surgical planning.',
    h1: 'CT Face & Maxillofacial 3D Reconstruction Scan',
    heroSubtitle:
      'Isotropic 3D facial bone mapping for trauma fractures, jaw alignment, zygomatic arch displacement, and reconstructive dental/maxillofacial surgical planning.',
    eyebrow: 'Maxillofacial 3D CT · Trauma & Surgical · ₹4,250',
    intro:
      'Complex mid-face trauma involves overlapping paper-thin bones that routine skull X-rays cannot separate. CT Face creates distortion-free 3D volume models and multiplanar bone cuts spanning frontal bone down to mandibular symphysis.',
    quickAnswer:
      'CT Face Plain costs ₹4,250 and includes isotropic 3D maxillofacial reconstructions showing nasal, orbital, zygomatic, maxillary, and mandibular fractures clearly. Contrast-enhanced CT Face (₹6,700) is performed when deep soft-tissue abscesses, cellulitis, or craniofacial masses require evaluation.',
    primaryImage: {
      url: IMG_GANTRY,
      alt: 'Open-ring CT gantry for comfortable maxillofacial and CT Face scanning',
      caption: 'Isotropic 3D Facial Bone & Maxillofacial CT Reconstruction',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹4,250',
    defaultCategoryFilter: 'Brain, Head & ENT',
    defaultQuickScan: 'CT Face Plain',
    highlightedScanNames: [
      'CT Face Plain',
      'CT Face Plain + C',
      'Dental CT',
      'CT Orbit Plain',
      'CT Salivary Glands (Plain 3D)',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Road-traffic, sports, or assault trauma patients with facial swelling, malocclusion, cheek flattening, or double vision.',
      'Oral-maxillofacial surgery candidates preparing for plate fixation, orthognathic jaw correction, or TMJ evaluation.',
      'Dental implant patients referred for cross-sectional Dental CT / Dentascan (₹6,700) nerve-canal mapping.',
      'Patients with deep facial swelling, suspected odontogenic abscess, or craniofacial bone lesions.',
    ],
    sections: [
      {
        heading: 'Le Fort, Zygomaticomaxillary & Mandibular Fracture Mapping',
        body: 'Dedicated 3D surface-shaded rendering and 0.6 mm axial/coronal cuts identify tripod zygomatic fractures, naso-orbito-ethmoid collapse, mandibular condyle dislocation, and tooth-root involvement with exact millimetre displacement.',
      },
      {
        heading: 'Soft-Tissue & Dental Nerve Canal Precision',
        body: 'Soft-tissue windows spot orbital fat herniation, trapped extraocular muscles, and sinus haemosinus alongside Dental CT cross-sections tracing the inferior alveolar nerve and maxillary sinus floor.',
      },
      {
        heading: 'Fast Trauma-Friendly Open-Gantry Positioning',
        body: 'Supine non-rotated acquisition minimizes discomfort in bruised or collared trauma patients and can be bundled effortlessly with NCCT Brain or Cervical Spine.',
      },
    ],
    preparation: [
      'Remove glasses, nose studs, earrings, orthodontic elastic wires if removable, and dentures.',
      'Plain CT Face requires no fasting; CECT Face requires 4 hours fasting plus Serum Creatinine/eGFR.',
      'Avoid moving the jaw or swallowing during the short 10-second facial acquisition.',
      'Bring ER notes or dental referral sketches specifying the region of interest.',
    ],
    faqs: [
      {
        question: 'Does CT Face include 3D skull and jaw views?',
        answer: 'Yes. Isotropic volume-rendered 3D reconstructions from front, oblique, and lateral angles are standard for maxillofacial trauma and surgical planning.',
      },
      {
        question: 'What is the difference between CT Face and Dental CT?',
        answer: 'CT Face (₹4,250) covers all facial bones from brow to chin for trauma/masses. Dental CT (₹6,700) generates calibrated 1:1 cross-sectional jaw slices for dental implant sizing and nerve localization.',
      },
      {
        question: 'Can CT Face be combined with CT Brain after a head injury?',
        answer: 'Yes. Both regions can be acquired sequentially in a single short visit so the patient is positioned only once.',
      },
      {
        question: 'Will existing dental crowns or fillings ruin the scan?',
        answer: 'Fixed fillings can create minor local streaks; iterative metal-artefact reduction algorithms minimize distortion around adjacent jawbone.',
      },
    ],
    relatedSlugs: ['ct-orbit', 'ct-pns', 'ct-brain', 'ct-neck', 'ct-temporal-bone'],
    lastReviewed: REVIEWED,
  },

  // 7. CT Orbit
  {
    slug: 'ct-orbit',
    keyword: 'CT Orbit',
    secondaryKeywords: ['eye socket CT scan', 'orbital fracture CT', 'CT orbit cost', 'proptosis scan'],
    metaTitle: 'CT Orbit (Eye Socket & Optic Nerve) — ₹2,500 | Henotic',
    metaDescription:
      'Thin-slice CT Orbit Limited (₹2,500), Plain (₹4,250) & Contrast (₹6,700). Rapidly detects orbital fractures, eye foreign bodies, proptosis & optic nerve lesions.',
    h1: 'CT Orbit Scan — Precision Eye Socket & Trauma Imaging',
    heroSubtitle:
      'Sub-millimetre orbital wall, extraocular muscle, and foreign-body imaging starting at ₹2,500 limited / ₹4,250 plain — safe before MRI when metallic injury is suspected.',
    eyebrow: 'Ophthalmic & Orbital CT · Foreign-Body Safe · From ₹2,500',
    intro:
      'CT Orbit produces razor-sharp coronal, axial, and sagittal slices through the bony eye socket, globe, lacrimal gland, optic canal, and extraocular muscles — indispensable for ophthalmic trauma, thyroid eye disease, and unexplained eye bulging.',
    quickAnswer:
      'CT Orbit Limited costs ₹2,500, CT Orbit Plain costs ₹4,250, and CT Orbit Plain + Contrast costs ₹6,700 at Henotic Diagnostics. Plain orbital CT safely checks for metallic eye foreign bodies and orbital blowout fractures in under 5 minutes without fasting or contrast dye.',
    primaryImage: {
      url: IMG_BRAIN_ENT,
      alt: 'High-resolution CT Orbit imaging of eye socket bones and optic nerves',
      caption: 'Sub-Millimetre Bony Orbital Wall & Soft-Tissue Globe Mapping',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,500',
    defaultCategoryFilter: 'Brain, Head & ENT',
    defaultQuickScan: 'CT Orbit Plain',
    highlightedScanNames: [
      'CT Orbit Limited',
      'CT Orbit Plain',
      'CT Orbit Plain + Contrast',
      'CT ONS with Contrast',
      'CT Face Plain',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Eye trauma patients needing orbital floor blowout fracture, entrapment, or retrobulbar haematoma evaluation.',
      'Welding or workshop workers requiring safe metallic intraocular foreign-body exclusion prior to MRI or surgery.',
      'Ophthalmology patients with proptosis (bulging eye), diplopia, thyroid eye disease, or orbital cellulitis.',
      'Suspected orbital pseudotumour, lacrimal gland swelling, or optic nerve sheath calcification.',
    ],
    sections: [
      {
        heading: 'Safe Pre-MRI Metallic Foreign-Body Screening',
        body: 'Even microscopic metallic fragments inside the eye can cause injury inside an MRI magnet. Low-dose CT Orbit detects tiny radiopaque splinters down to sub-millimetre size immediately and safely.',
      },
      {
        heading: 'Thin Coronal Blowout Fracture & Muscle Entrapment Views',
        body: 'Direct multiplanar reformats along the optic nerve plane expose medial lamina papyracea and inferior floor fractures, inferior rectus herniation, and orbital emphysema clearly for oculoplastic repair.',
      },
      {
        heading: 'Contrast Orbital & ONS Protocols for Infection or Masses',
        body: 'When preseptal vs postseptal orbital cellulitis, optic neuritis mass, or fungal sinus-to-orbit extension is suspected, CT Orbit P+C (₹6,700) or CT ONS Contrast (₹6,700) clarifies enhancement and abscess pockets.',
      },
    ],
    preparation: [
      'Look gently straight ahead and keep eyes steady (closed or fixed on a ceiling point) for 8 seconds during acquisition.',
      'Remove spectacles, contact lenses if uncomfortable, and any face jewellery.',
      'No fasting needed for Plain or Limited CT Orbit; fast 4 hours with Serum Creatinine for Contrast CT Orbit.',
      'Share prior ophthalmology visual-field notes or thyroid blood reports if available.',
    ],
    faqs: [
      {
        question: 'Can CT Orbit detect glass, wood, or metal splinters in the eye?',
        answer: 'CT easily detects metal, stone, and most glass splinters immediately. Fresh wood can occasionally appear air-like, which our radiologist evaluates carefully using wide-window settings.',
      },
      {
        question: 'What is the difference between CT Orbit Limited and Full Plain?',
        answer: 'CT Orbit Limited (₹2,500) provides targeted low-dose screening such as foreign-body clearance. CT Orbit Plain (₹4,250) delivers full bilateral multiplanar bone and soft-tissue orbit mapping.',
      },
      {
        question: 'When should I ask about MRI Orbit instead of CT Orbit?',
        answer: 'CT is best for fractures, calcifications, thyroid muscle enlargement, and foreign bodies. MRI Orbit is preferred for subtle optic nerve demyelination or fine intraconal soft-tissue tumours.',
      },
      {
        question: 'Is the eye exposed to excessive radiation during CT Orbit?',
        answer: 'No. Low-dose eye-lens sparing ALARA modulation limits ocular exposure while keeping bony walls and extraocular muscles clearly defined.',
      },
    ],
    relatedSlugs: ['ct-face', 'ct-pns', 'ct-brain', 'ct-temporal-bone', 'low-dose-ct'],
    lastReviewed: REVIEWED,
  },

  // 8. CT PNS
  {
    slug: 'ct-pns',
    keyword: 'CT PNS',
    secondaryKeywords: ['CT paranasal sinuses', 'CT PNS cost', 'sinusitis CT scan', 'FESS CT PNS'],
    metaTitle: 'CT PNS (Sinus Limited & Full) — From ₹3,000 | Henotic',
    metaDescription:
      'Low-dose CT PNS Limited (₹3,000), Full Plain (₹4,500) & HRCT PNS (₹5,250). Crisp coronal sinus mapping for chronic sinusitis, DNS, polyps & FESS surgery planning.',
    h1: 'CT PNS Scan — Paranasal Sinus & FESS Surgical Mapping',
    heroSubtitle:
      'Coronal, axial, and sagittal sinus anatomy detailing ostiomeatal complexes, deviated nasal septum, polyps, and skull-base safety landmarks from ₹3,000.',
    eyebrow: 'ENT Sinus CT · Limited ₹3,000 · Full ₹4,500',
    intro:
      'CT Paranasal Sinuses (PNS) is the gold-standard imaging study for stubborn sinusitis, facial pressure, nasal blockage, recurrent polyps, and pre-operative Endoscopic Sinus Surgery (FESS) roadmapping.',
    quickAnswer:
      'CT PNS Limited costs ₹3,000, CT PNS Full Plain costs ₹4,500, and HRCT PNS Plain costs ₹5,250 at Henotic Diagnostics. Plain sinus CT requires zero fasting, zero needles, and completes in 3–5 minutes inside a wide open-ring scanner.',
    primaryImage: {
      url: IMG_BRAIN_ENT,
      alt: 'Multiplanar coronal CT PNS paranasal sinus mapping',
      caption: 'Coronal & Sagittal Ostiomeatal Complex Mapping for ENT & FESS',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹3,000',
    defaultCategoryFilter: 'Brain, Head & ENT',
    defaultQuickScan: 'CT PNS Plain (Full Paranasal Sinuses)',
    highlightedScanNames: [
      'CT PNS Limited',
      'CT PNS Plain (Full Paranasal Sinuses)',
      'HRCT PNS Plain',
      'CT PNS P + C',
      'CT PNS + Neck P + C',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients with chronic sinus congestion, post-nasal drip, facial heaviness, or loss of smell unresponsive to medication.',
      'ENT patients diagnosed with deviated nasal septum (DNS), turbinate hypertrophy, or antrochoanal/ethmoidal polyps.',
      'FESS (Functional Endoscopic Sinus Surgery) candidates needing Keros cribriform depth and optic-canal safety mapping.',
      'Diabetic or immunocompromised patients evaluated for acute or invasive fungal sinusitis (with contrast).',
    ],
    sections: [
      {
        heading: 'Complete Ostiomeatal Unit & Anatomical Variant Checklist',
        body: 'Structured ENT reporting documents frontal, ethmoid, maxillary, and sphenoid aeration alongside Haller cells, Onodi cells, agger nasi, septal spurs, concha bullosa, and carotid/optic canal dehiscence.',
      },
      {
        heading: 'Limited Screening vs Full Pre-Surgical HRCT PNS',
        body: 'CT PNS Limited (₹3,000) gives a rapid low-dose check of mucosal thickening and sinus blockage. CT PNS Full (₹4,500) and HRCT PNS (₹5,250) supply complete tri-planar sub-millimetre surgical navigation data.',
      },
      {
        heading: 'Zero Fasting, Open Gantry & Fast ENT Turnaround',
        body: 'Patients remain relaxed supine with a brief comfortable head rest — no uncomfortable prone neck hyperextension needed on our modern isotropic 128-slice MDCT scanner.',
      },
    ],
    preparation: [
      'Gently blow your nose beforehand if comfortable and remove spectacles, earrings, and nose piercings.',
      'No fasting or creatinine report is needed for Limited, Full Plain, or HRCT PNS.',
      'For CT PNS P+C (₹5,500) or CT ONS Contrast (₹6,700), fast 4 hours and bring a recent Serum Creatinine/eGFR test.',
      'If treating an active cold, ask your ENT whether to complete antibiotics/decongestants first for baseline surgical mapping.',
    ],
    faqs: [
      {
        question: 'Why do ENT surgeons ask for CT PNS instead of X-ray PNS?',
        answer: 'Plain sinus X-rays overlap multiple air cells and hide ethmoid/sphenoid sinuses and fine drainage channels. CT PNS reveals every sinus cavity and critical bone landmark clearly.',
      },
      {
        question: 'What is the difference between CT PNS Limited and Full?',
        answer: 'Limited (₹3,000) uses fewer targeted slices to screen for routine sinusitis or fluid levels. Full (₹4,500) scans every sinus cavity completely in thin isotropic planes ready for FESS surgical planning.',
      },
      {
        question: 'Do I have to lie on my stomach with my neck bent back?',
        answer: 'No. Modern 128-slice scanners acquire supine axial volume data and reconstruct crisp coronal and sagittal views digitally without neck strain.',
      },
      {
        question: 'Can CT PNS detect fungal sinusitis?',
        answer: 'Yes. High-density intrasinus calcifications/material on plain CT PNS strongly suggest fungal balls; contrast is added when invasive fungal spread beyond bone is suspected.',
      },
    ],
    relatedSlugs: ['hrct-scan', 'ct-temporal-bone', 'ct-orbit', 'ct-face', 'ct-neck'],
    lastReviewed: REVIEWED,
  },

  // 9. CT Temporal Bone
  {
    slug: 'ct-temporal-bone',
    keyword: 'CT Temporal Bone',
    secondaryKeywords: ['HRCT temporal bone', 'ear mastoid CT scan', 'cholesteatoma CT', 'hearing loss CT'],
    metaTitle: 'HRCT Temporal Bone (Ear & Mastoid) — ₹5,250 | Henotic',
    metaDescription:
      'Ultra-thin 0.5 mm HRCT Temporal Bone Plain (₹5,250) & P+C (₹7,700) evaluating hearing loss, CSOM, cholesteatoma, ear ossicles & mastoid air cells.',
    h1: 'HRCT Temporal Bone — Ultra-Thin Ear & Mastoid Imaging',
    heroSubtitle:
      'Sub-millimetre bone-window CT detailing malleus, incus, stapes, facial nerve canal, cochlea, and mastoid cells from ₹5,250 plain.',
    eyebrow: 'Otology HRCT · 0.5–0.6 mm Cuts · From ₹5,250',
    intro:
      'The temporal bone houses the smallest bones and most delicate sensory channels in the human body. Dedicated bilateral HRCT Temporal Bone delivers microscopic axial, coronal, Stenvers, and Poschl reformats vital for ENT otologists.',
    quickAnswer:
      'HRCT Temporal Bone Plain costs ₹5,250 (MRP ₹7,300, 28% OFF) and Plain + Contrast costs ₹7,700 at Henotic Diagnostics. The non-contrast scan requires zero fasting, takes roughly 5 minutes, and visualizes ear ossicles, mastoid disease, and cholesteatoma erosion clearly.',
    primaryImage: {
      url: IMG_REVIEW,
      alt: 'MD radiologist reviewing ultra-thin HRCT Temporal Bone ear reconstructions',
      caption: 'Microscopic Ossicular Chain, Cochlea & Mastoid Air-Cell Review',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹5,250',
    defaultCategoryFilter: 'Brain, Head & ENT',
    defaultQuickScan: 'HRCT Temporal Bone Plain',
    highlightedScanNames: [
      'HRCT Temporal Bone Plain',
      'HRCT Temporal Bone Plain + C',
      'HRCT PNS Plain',
      'CT Brain Plain (NCCT)',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients with chronic suppurative otitis media (CSOM), persistent foul ear discharge, or suspected cholesteatoma.',
      'Conductive or congenital hearing-loss cases needing ossicular integrity or otosclerosis evaluation.',
      'Vertigo/tinnitus workups checking semicircular canal dehiscence, jugular bulb variants, or acoustic canal narrowing.',
      'Pre-cochlear implant or mastoidectomy surgical candidates requiring facial nerve canal localization.',
    ],
    sections: [
      {
        heading: 'Sub-Millimetre Bilateral Ossicle & Inner-Ear Clarity',
        body: 'Dedicated high-frequency bone kernels separate malleus, incus, stapes, oval window, scutum, vestibule, and all 2.5 turns of the cochlea simultaneously across both ears for effortless left-right comparison.',
      },
      {
        heading: 'Facial Nerve, Tegmen Tympani & Mastoid Safety Mapping',
        body: 'Reports explicitly detail tegmen tympani integrity, sigmoid sinus plate positioning, labyrinthine fistula, and tympanic/mastoid facial nerve canal covering so ENT surgeons operate with maximum anatomical safety.',
      },
      {
        heading: 'Contrast Option for Complicated Mastoid or Brain Extension',
        body: 'When mastoid abscess, venous sinus thrombosis, or intracranial extension of ear infection is feared, HRCT Temporal Bone Plain + Contrast (₹7,700) maps enhancing dural or intracranial involvement accurately.',
      },
    ],
    preparation: [
      'Remove hearing aids, earrings, hairpins, and spectacles before entering the CT room.',
      'No fasting or blood test is needed for plain HRCT Temporal Bone.',
      'For P+C temporal bone, fast 4 hours and carry a recent Serum Creatinine/eGFR report.',
      'Hold your head completely motionless for ~10 seconds so microscopic ear structures stay razor sharp.',
    ],
    faqs: [
      {
        question: 'Does HRCT Temporal Bone scan both ears together?',
        answer: 'Yes. One acquisition captures both left and right temporal bones simultaneously, allowing exact side-by-side comparison of ossicles and mastoid air cells.',
      },
      {
        question: 'Is HRCT safe if I already wear a cochlear implant?',
        answer: 'Yes — unlike MRI, CT carries no magnetic risk and is routinely used to verify cochlear implant electrode placement inside the inner ear.',
      },
      {
        question: 'When is MRI IAM preferred over HRCT Temporal Bone?',
        answer: 'HRCT is superior for bone, ossicles, cholesteatoma erosion, and mastoid air cells. MRI IAM is superior for acoustic neuroma (vestibular schwannoma) and inner-ear nerves.',
      },
      {
        question: 'How much does HRCT Temporal Bone cost?',
        answer: 'HRCT Temporal Bone Plain is ₹5,250 (MRP ₹7,300) and Plain + Contrast is ₹7,700 (MRP ₹10,700).',
      },
    ],
    relatedSlugs: ['hrct-scan', 'ct-pns', 'ct-brain', 'ct-neck', 'ct-orbit'],
    lastReviewed: REVIEWED,
  },

  // 10. CT Spine
  {
    slug: 'ct-spine',
    keyword: 'CT Spine',
    secondaryKeywords: ['CT cervical spine', 'CT lumbar spine', 'CT dorsal spine', 'whole spine CT cost'],
    metaTitle: 'CT Spine (Cervical, Lumbar & Whole) — From ₹4,250 | Henotic',
    metaDescription:
      'High-detail bony CT Spine: Cervical, Dorsal, LS Lumbar & CV Junction ₹4,250 plain; Whole Spine (3 regions) ₹9,700. Ideal for fractures, screws & fusion.',
    h1: 'CT Spine — Cervical, Dorsal, Lumbar & Whole Spine Imaging',
    heroSubtitle:
      'Precision vertebral bone-window CT starting at ₹4,250 per region (₹9,700 Whole Spine) for trauma fractures, spondylolisthesis, pars defects, and fusion hardware checks.',
    eyebrow: 'Spinal Bone CT · Single Region ₹4,250 · Whole ₹9,700',
    intro:
      'While MRI visualizes soft spinal discs and nerves, CT Spine delivers unmatched bony cortical clarity across cervical, thoracic/dorsal, and lumbosacral vertebrae — critical for trauma fractures, screw-rod hardware loosening, ossified ligaments (OPLL), and CV-junction instability.',
    quickAnswer:
      'Single-region CT Spine Plain (Cervical, Dorsal/Thoracic, Lumbosacral LS Spine, or CV Junction Neutral) costs ₹4,250 at Henotic Diagnostics. Two-region plain spine is ₹7,250 and complete Whole Spine Plain (all three regions) is ₹9,700 — safe with titanium screws, rods, and cages.',
    primaryImage: {
      url: IMG_SPINE,
      alt: '3D CT Spine vertebral reconstruction covering cervical, dorsal and lumbar regions',
      caption: 'Isotropic Cortical Bone, Hardware & CV-Junction Multiplanar CT',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹4,250',
    defaultCategoryFilter: 'Spine, Joints & Angio',
    defaultQuickScan: 'CT Lumbosacral (LS) Spine Plain',
    highlightedScanNames: [
      'CT Cervical Spine Plain',
      'CT Dorsal / Thoracic Spine Plain',
      'CT Lumbosacral (LS) Spine Plain',
      'CT Spine CV Junction (Neutral Position)',
      'CT Whole Spine Plain (Three Regions)',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Injury or fall patients needing rapid exclusion of vertebral compression, burst, odontoid, or facet fractures.',
      'Post-operative spine patients verifying pedicle screw position, cage fusion, or bone-graft healing without MRI metal artefact.',
      'Back-pain patients evaluated for spondylolysis (pars defects), calcified disc prolapse, OPLL, or spinal canal bony stenosis.',
      'Complex scoliosis or atlanto-axial craniovertebral (C0–C2) junction surgical planning cases.',
    ],
    sections: [
      {
        heading: 'Artifact-Reduced Post-Surgical Implant & Hardware Views',
        body: 'Titanium rods, interbody cages, and stainless plates degrade MRI images heavily. CT bone kernels plus metal-artefact reduction cleanly verify screw trajectory, cortical breach, halo loosening, and solid bony fusion.',
      },
      {
        heading: 'Dynamic CV Junction & Whole-Spine 3D Reformats',
        body: 'Dedicated C0–C2 neutral (₹4,250) and dynamic flexion-extension (₹8,500) protocols detect atlanto-axial instability; Whole Spine Plain (₹9,700) maps C1 through S1 continuously in one rapid helical scan.',
      },
      {
        heading: 'Contrast Options for Pott Spine & Discitis',
        body: 'When paraspinal abscesses, tuberculous spondylitis (Pott spine), or epidural infection require enhancement, CT Spine P+C protocols (₹6,700 single region) outline soft-tissue involvement accurately.',
      },
    ],
    preparation: [
      'Remove back braces (only if cleared by your doctor), belts, chains, and metal garment buttons.',
      'Plain single- or multi-region CT Spine requires no fasting and no creatinine blood test.',
      'Contrast Spine CECT requires 4 hours fasting and a recent Serum Creatinine/eGFR report.',
      'Bring prior spine X-rays, surgery discharge summaries, and earlier MRI/CT films.',
    ],
    faqs: [
      {
        question: 'Should I get CT Spine or MRI Spine for slip disc pain?',
        answer: 'MRI Spine is best for soft intervertebral discs, nerve roots, and spinal cord compression. CT Spine is best for bone fractures, pars defects, calcified osteophytes, and post-surgery metal screw/cage verification.',
      },
      {
        question: 'Is CT safe if I have steel rods and screws in my spine?',
        answer: 'Yes. CT uses X-rays with metal-artefact reduction algorithms and poses zero safety risk with spinal rods, cages, or plates.',
      },
      {
        question: 'What is the cost of CT Cervical or Lumbar Spine Plain?',
        answer: 'CT Cervical Spine Plain, CT Dorsal/Thoracic Spine Plain, and CT LS Lumbar Spine Plain are each ₹4,250 (MRP ₹6,000, 29% OFF).',
      },
      {
        question: 'Can trauma patients stay in a cervical collar during CT?',
        answer: 'Yes. Rigid radiolucent trauma collars remain securely in place during rapid supine helical imaging.',
      },
    ],
    relatedSlugs: ['ct-scan', 'whole-body-ct-scan', 'ct-face', 'ct-brain', 'low-dose-ct'],
    lastReviewed: REVIEWED,
  },

  // 11. Chest CT Scan
  {
    slug: 'chest-ct-scan',
    keyword: 'Chest CT Scan',
    secondaryKeywords: ['CT thorax', 'CECT chest cost', 'mediastinal CT scan', 'pleural effusion CT'],
    metaTitle: 'Chest CT Scan (Plain & CECT Thorax) — ₹4,250 | Henotic',
    metaDescription:
      '128-slice Chest CT / Thorax Plain (₹4,250), CECT Contrast (₹6,700) & HRCT+C (₹7,700). Evaluates lung masses, mediastinal lymph nodes, pleura & rib trauma.',
    h1: 'Chest CT Scan (Thorax Plain & CECT Contrast)',
    heroSubtitle:
      'Rapid thoracic cross-sectional CT evaluating mediastinal lymph nodes, pleural effusions, lung masses, chest-wall trauma, and oesophageal lesions from ₹4,250.',
    eyebrow: 'Thoracic CT · Plain ₹4,250 · CECT ₹6,700',
    intro:
      'While HRCT emphasizes fine air-sac texture, standard Chest CT / CECT Thorax illuminates soft-tissue mediastinum, hilar lymph nodes, pericardium, pleura, chest wall muscles, and pulmonary vasculature for comprehensive thoracic diagnosis.',
    quickAnswer:
      'CT Chest Plain costs ₹4,250, CECT Chest (with IV Contrast) costs ₹6,700, and combined CT Chest Contrast + HRCT costs ₹7,700 at Henotic Diagnostics. Plain scans require zero fasting; contrast thoracic studies require 4 hours fasting and a recent Serum Creatinine/eGFR check.',
    primaryImage: {
      url: IMG_CHEST,
      alt: '128-slice Chest CT and thoracic soft-tissue mediastinal imaging',
      caption: 'Thoracic Soft-Tissue, Mediastinal Node & Pleural Multi-Phase CT',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹4,250',
    defaultCategoryFilter: 'Chest, HRCT & Torso',
    defaultQuickScan: 'CT Chest / Thorax with Contrast (CECT)',
    highlightedScanNames: [
      'CT Chest Plain',
      'CT Chest / Thorax with Contrast (CECT)',
      'CT Chest Contrast with HRCT',
      'CT Neck + Chest P + C',
      'CT Chest + Upper Abdomen P + IV Contrast',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients with mediastinal widening, suspected lymphoma, hilar lymph nodes, or lung mass staging.',
      'Pleural effusion, empyema, pneumothorax, or persistent chest-wall pain following blunt trauma.',
      'Oncology follow-up patients assessing treatment response across thoracic organs and upper abdomen.',
      'Combined neck-chest or chest-upper-abdomen staging referrals requiring contrast enhancement.',
    ],
    sections: [
      {
        heading: 'Mediastinal, Hilar & Vascular Soft-Tissue Resolution',
        body: 'Power-injected non-ionic contrast separates enlarged paratracheal/subcarinal lymph nodes cleanly from aorta, vena cava, and pulmonary arteries, pinpointing invasion or mass compression accurately.',
      },
      {
        heading: 'Integrated Lung, Bone & Soft-Tissue Viewing Windows',
        body: 'Every Chest CT automatically renders lung, mediastinal soft-tissue, and rib/vertebral bone windows from a single acquisition — catching rib fractures, sternal lesions, and incidental adrenal findings simultaneously.',
      },
      {
        heading: 'Multi-Region Oncology Extension When Prescribed',
        body: 'Upgrade smoothly to CT Chest + Upper Abdomen P+C (₹10,900), CT Neck + Chest P+C (₹9,100), or full CT CAP Staging (₹13,300) without repeating positioning.',
      },
    ],
    preparation: [
      'No fasting is needed for CT Chest Plain (₹4,250).',
      'For CECT Chest (₹6,700) or HRCT+C (₹7,700), fast 4–6 hours from solids and carry a recent Serum Creatinine/eGFR report.',
      'Wear loose metal-free clothing and remove chest chains, watches, and badges.',
      'Notify staff about asthma, iodinated dye reactions, or Metformin therapy before IV cannulation.',
    ],
    faqs: [
      {
        question: 'When should I book Chest CT vs HRCT Chest?',
        answer: 'Book HRCT Chest for diffuse lung disease (ILD, fibrosis, COVID recovery, bronchiectasis). Book Chest CT Plain/CECT for masses, lymph nodes, fluid collections, ribs, and oncology staging.',
      },
      {
        question: 'Can both HRCT and Contrast be done together?',
        answer: 'Yes. CT Chest Contrast with HRCT (₹7,700) combines high-resolution lung parenchyma mapping with contrast-enhanced mediastinal and vascular review in one visit.',
      },
      {
        question: 'How long is the contrast injection wait?',
        answer: 'IV line placement and test checks take about 5–10 minutes; the actual contrast-timed thoracic sweep finishes in under 15 seconds.',
      },
      {
        question: 'Does Chest CT hurt or trigger claustrophobia?',
        answer: 'No. You may feel a brief 10-second warm flush if IV contrast is used, and the open ring gantry keeps your face and arms open.',
      },
    ],
    relatedSlugs: ['hrct-chest', 'ct-pulmonary-angiography', 'lung-cancer-screening-ct', 'whole-body-ct-scan', 'contrast-ct-scan'],
    lastReviewed: REVIEWED,
  },

  // 12. Abdomen CT Scan
  {
    slug: 'abdomen-ct-scan',
    keyword: 'Abdomen CT Scan',
    secondaryKeywords: ['CT whole abdomen cost', 'CECT abdomen', 'triple phase liver CT', 'abdominal CT'],
    metaTitle: 'Abdomen CT Scan (Plain, CECT & Triple Phase) — ₹4,250 | Henotic',
    metaDescription:
      'Book 128-slice CT Whole Abdomen Plain (₹4,250), Contrast CECT (₹7,300) & Triple Phase Liver/Pancreas (₹9,700). Fast reporting for liver, gallbladder & pain.',
    h1: 'CT Whole Abdomen — Plain, CECT & Triple-Phase Imaging',
    heroSubtitle:
      'Multi-phase abdominal CT starting at ₹4,250 plain (₹7,300 CECT · ₹9,700 Triple-Phase) mapping liver, pancreas, gallbladder, spleen, kidneys, and bowel loops.',
    eyebrow: 'Abdominal CT · Plain ₹4,250 · Triple Phase ₹9,700',
    intro:
      'Abdominal CT penetrates bowel gas and deep fat planes that obscure ultrasound, giving gastroenterologists, surgeons, and oncologists crisp organ-level answers for acute abdominal pain, liver lesions, pancreatitis, and retroperitoneal pathology.',
    quickAnswer:
      'CT Whole Abdomen Plain costs ₹4,250, CT Whole Abdomen with Contrast (CECT) costs ₹7,300, and dynamic Triple-Phase Liver/Pancreas CT costs ₹9,700 at Henotic Diagnostics. Contrast abdominal CT requires 4–6 hours fasting, oral/water distension when advised, and a recent Serum Creatinine/eGFR check.',
    primaryImage: {
      url: IMG_ABD,
      alt: '3D CT Whole Abdomen imaging showing liver, pancreas, kidneys and bowel',
      caption: 'Multi-Phase Dynamic Hepatic, Pancreatic & Whole-Abdomen CT',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹4,250',
    defaultCategoryFilter: 'Abdomen, Pelvis & KUB',
    defaultQuickScan: 'CT Whole Abdomen with Contrast',
    highlightedScanNames: [
      'CT Whole Abdomen Plain',
      'CT Whole Abdomen with Contrast',
      'CT Triple Phase Abdomen',
      'CT Upper Abdomen Volumetry',
      'CT Abdomen + Pelvis Plain',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Unexplained severe or recurring upper/lower abdominal pain, fever, weight loss, or abnormal liver enzymes (LFT).',
      'Characterization of focal liver haemangioma, HCC, metastases, or pancreatic cysts/tumours via Triple-Phase CT.',
      'Acute or chronic pancreatitis, gallbladder/biliary obstruction, splenomegaly, or adrenal mass evaluation.',
      'Pre-transplant or hepatic-resection candidates prescribed 3D CT Upper Abdomen Volumetry (₹6,700).',
    ],
    sections: [
      {
        heading: 'Dynamic Arterial, Portal Venous & Delayed Liver Phases',
        body: 'Triple-Phase Abdomen CT (₹9,700) synchronizes bolus-triggered arterial, portal venous, and equilibrium scans so radiologists distinguish benign haemangiomas and FNH from hepatocellular carcinoma or pancreatic adenocarcinoma reliably.',
      },
      {
        heading: 'Tailored Oral Distension & Solid-Organ Contrast',
        body: 'Depending on the diagnostic question, plain water or neutral/positive oral contrast opacifies stomach and bowel loops cleanly so mural thickening, lymph nodes, and mesenteric vessels stand apart sharply.',
      },
      {
        heading: '3D Liver Volumetry & Transplant Mapping',
        body: 'Specialized post-processing calculates total liver volume, future liver remnant, and arterial/portal/hepatic venous branching for hepatobiliary surgical planning.',
      },
    ],
    preparation: [
      'Fast 4–6 hours from solid foods before contrast CECT or Triple-Phase Abdomen (sips of plain water are allowed).',
      'Carry a recent Serum Creatinine/eGFR blood report dated within the last 30 days (within 7 days if diabetic/renal history).',
      'Arrive 45–60 minutes early when oral contrast bowel preparation is scheduled.',
      'Bring prior ultrasound, LFT, CA 19-9, AFP, or endoscopy summaries.',
    ],
    faqs: [
      {
        question: 'Why does Triple-Phase Abdomen CT cost more than routine CECT?',
        answer: 'Triple-Phase CT acquires three timed post-contrast vascular passes (arterial, portal venous, delayed) plus dynamic workstation characterization, essential for liver and pancreas lesions.',
      },
      {
        question: 'Do I have to drink contrast fluid before Abdomen CT?',
        answer: 'For many CECT Abdomen protocols, sipping diluted oral contrast or water over 45 minutes expands bowel loops cleanly so subtle masses and wall thickening are easy to detect.',
      },
      {
        question: 'Can Abdomen CT detect gallstones and kidney stones?',
        answer: 'Yes — CT detects virtually all kidney stones and calcified gallstones, though Ultrasound remains the best initial check for non-calcified cholesterol gallstones.',
      },
      {
        question: 'When can I eat after a contrast Abdomen CT?',
        answer: 'Most patients resume regular meals immediately after the scan and are advised to drink extra plain water over the next 24 hours to flush iodinated dye through the kidneys.',
      },
    ],
    relatedSlugs: ['ct-abdomen-pelvis', 'ct-kub', 'ct-enterography', 'ct-colonography', 'contrast-ct-scan'],
    lastReviewed: REVIEWED,
  },

  // 13. CT Abdomen Pelvis
  {
    slug: 'ct-abdomen-pelvis',
    keyword: 'CT Abdomen Pelvis',
    secondaryKeywords: ['CT abdomen and pelvis contrast', 'appendicitis CT scan', 'CECT abd pelvis cost'],
    metaTitle: 'CT Abdomen & Pelvis (Plain & CECT) — ₹6,700 | Henotic',
    metaDescription:
      'Continuous 128-slice CT Abdomen & Pelvis Plain (₹6,700) or IV+Oral Contrast (₹9,100). Rapid diagnosis for appendicitis, colitis, hernia & pelvic staging.',
    h1: 'CT Abdomen & Pelvis — Continuous GI & Pelvic Imaging',
    heroSubtitle:
      'Seamless diaphragm-to-pubic-symphysis scanning at ₹6,700 plain (₹9,100 IV + oral contrast) for appendicitis, diverticulitis, bowel obstruction, and pelvic staging.',
    eyebrow: 'Abdominopelvic CT · Plain ₹6,700 · IV+Oral ₹9,100',
    intro:
      'Many abdominal complaints extend directly into the lower pelvis — appendicitis, diverticular inflammation, pelvic abscesses, inguinal hernias, and GI malignancies. Continuous CT Abdomen & Pelvis maps both compartments together in a single uninterrupted breath-hold.',
    quickAnswer:
      'CT Abdomen + Pelvis Plain costs ₹6,700 and CECT Abdomen & Pelvis with IV + Oral Contrast costs ₹9,100 at Henotic Diagnostics. The complete scan spans liver dome through pelvic floor in ~15 seconds, helping surgeons diagnose appendicitis, obstruction, perforation, and pelvic masses swiftly.',
    primaryImage: {
      url: IMG_ABD,
      alt: 'Continuous CT Abdomen and Pelvis multiplanar scan visualization',
      caption: 'Continuous Diaphragm-to-Pelvic-Floor Dual-Contrast MDCT',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹6,700',
    defaultCategoryFilter: 'Abdomen, Pelvis & KUB',
    defaultQuickScan: 'CT Abdomen & Pelvis with Contrast',
    highlightedScanNames: [
      'CT Abdomen + Pelvis Plain',
      'CT Abdomen & Pelvis with Contrast',
      'CT Pelvis Plain',
      'CT Pelvis Plain + IV Contrast',
      'CT Pelvis Plain + IV Contrast + Oral',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Acute right/left lower quadrant pain evaluating appendicitis, epiploic appendagitis, diverticulitis, or tubo-ovarian mass.',
      'Suspected small/large bowel obstruction, volvulus, perforated ulcer (free air), or incarcerated hernia.',
      'Staging and surveillance of colorectal, ovarian, uterine, bladder, or retroperitoneal malignancies.',
      'Unexplained fever of unknown origin (FUO), pelvic fluid collections, or post-operative leak checks.',
    ],
    sections: [
      {
        heading: 'Dual-Contrast Bowel & Solid-Organ Clarity',
        body: 'Pairing IV iodinated contrast with carefully timed oral contrast opacifies caecum, appendix, terminal ileum, sigmoid colon, and deep pelvic recesses — distinguishing loops of bowel cleanly from abscesses or lymph nodes.',
      },
      {
        heading: 'Pelvic Bone, Bladder & Vascular Review Included',
        body: 'Every abdominopelvic scan automatically assesses iliac lymph chains, urinary bladder contour, sacroiliac joints, and pelvic ring integrity alongside abdominal solid organs.',
      },
      {
        heading: 'Seamless Oncology Extension to Chest (CAP)',
        body: 'If thoracic staging is also prescribed, upgrade to CT Chest, Abdomen & Pelvis Plain (₹10,900) or Contrast (₹13,300) in one single coordinated visit.',
      },
    ],
    preparation: [
      'Fast 4–6 hours from solid meals prior to contrast CT Abdomen & Pelvis.',
      'Carry a recent Serum Creatinine/eGFR blood report before IV contrast administration.',
      'Allow 45–60 minutes at the centre before scanning when oral contrast intake is required.',
      'Inform the team of any pelvic surgery, hysterectomy, appendectomy, or pregnancy possibility.',
    ],
    faqs: [
      {
        question: 'Is CT Abdomen & Pelvis the best test for appendicitis?',
        answer: 'Yes. In adults, contrast CT Abdomen & Pelvis has over 95% diagnostic sensitivity for acute appendicitis and simultaneously identifies alternative causes like ureteric stones or diverticulitis.',
      },
      {
        question: 'Why combine Abdomen and Pelvis instead of scanning only Abdomen?',
        answer: 'The lower bowel, appendix, bladder, reproductive organs, distal ureters, and iliac nodes lie inside the pelvis — combining both regions ensures zero missed lower-compartment disease.',
      },
      {
        question: 'Can CT Abdomen & Pelvis be done without IV dye?',
        answer: 'Yes. CT Abdomen + Pelvis Plain (₹6,700) evaluates free air, calcifications, gross bowel obstruction, and stones without dye when contrast is contraindicated.',
      },
      {
        question: 'Will a female patient need rectal contrast?',
        answer: 'Rarely — most studies use oral + IV contrast only. Rectal contrast is reserved for specific post-op fistula or colonic anastomosis leak protocols requested by a surgeon.',
      },
    ],
    relatedSlugs: ['abdomen-ct-scan', 'ct-kub', 'ct-urology', 'whole-body-ct-scan', 'ct-enterography'],
    lastReviewed: REVIEWED,
  },

  // 14. CT KUB
  {
    slug: 'ct-kub',
    keyword: 'CT KUB',
    secondaryKeywords: ['CT KUB plain cost', 'kidney stone CT scan', 'renal calculi CT', 'non contrast KUB'],
    metaTitle: 'CT KUB Plain (Kidney Stone Scan) — ₹6,050 | Henotic',
    metaDescription:
      'Gold-standard low-dose CT KUB Plain for ₹6,050 (MRP ₹8,500 · 29% OFF). Pinpoints 1–2 mm kidney, ureter & bladder stones in 3 min — no dye, no fasting.',
    h1: 'CT KUB Scan — Low-Dose Kidney, Ureter & Bladder Stone CT',
    heroSubtitle:
      'Gold-standard non-contrast stone protocol at ₹6,050 plain (₹8,500 P+C) detecting virtually 100% of renal, ureteric, and VUJ calculi down to 1–2 mm in seconds.',
    eyebrow: 'Renal Stone Protocol · No Dye / No Fasting · ₹6,050',
    intro:
      'When severe flank pain radiates toward the groin, ultrasound frequently misses tiny stones trapped inside the mid-ureter. Non-contrast CT KUB visualizes both kidneys, entire ureters, and urinary bladder cleanly in a single 10-second sweep — reporting exact stone size, HU density, and hydronephrosis.',
    quickAnswer:
      'CT KUB Plain costs ₹6,050 (MRP ₹8,500, 29% OFF) and CT KUB Plain & Contrast costs ₹8,500 at Henotic Diagnostics. Plain CT KUB is the clinical gold standard for kidney stones — requiring zero fasting, zero IV contrast dye, and zero creatinine blood test.',
    primaryImage: {
      url: IMG_ABD,
      alt: 'Low-dose CT KUB scan mapping kidneys, ureters and urinary bladder stones',
      caption: 'Sub-Millimetre Stone Size, HU Hardness & Obstruction Mapping',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹6,050',
    defaultCategoryFilter: 'Abdomen, Pelvis & KUB',
    defaultQuickScan: 'CT KUB Plain',
    highlightedScanNames: [
      'CT KUB Plain',
      'CT KUB Plain & Contrast',
      'CT Urography (CTU)',
      'CT Pelvis Plain',
      'CT Whole Abdomen Plain',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients with sudden sharp loin-to-groin renal colic, nausea, burning urination, or microscopic/gross blood in urine.',
      'Urology patients needing exact stone dimensions, skin-to-stone distance, and Hounsfield Unit (HU) hardness prior to ESWL, RIRS, or PCNL.',
      'Patients whose ultrasound showed hydronephrosis without clearly identifying the obstructing ureteric stone.',
      'Follow-up check after lithotripsy, stenting, or medical stone-passage therapy.',
    ],
    sections: [
      {
        heading: 'Hounsfield Unit (HU) Hardness & Surgical Planning Data',
        body: 'Reports explicitly measure maximum stone diameter, exact anatomical level (calyx, PUJ, upper/mid/lower ureter, VUJ), hydronephrosis grading, perinephric stranding, and HU density so urologists pick shockwave vs laser lithotripsy accurately.',
      },
      {
        heading: 'No Dye, No Creatinine Delay & Low-Dose Stone Modulation',
        body: 'Low-dose stone-protocol modulation slashes radiation exposure compared to standard abdominal CT while maintaining 100% visibility of calcium, uric acid, and cystine stones — zero fasting required.',
      },
      {
        heading: 'When to Upgrade to CT KUB Contrast or CT Urography',
        body: 'If blood in urine persists without stones, or if renal cysts/masses or pyelonephritis are suspected, CT KUB P+C (₹8,500) or multi-phase CT Urography (₹9,700) evaluates parenchyma and collecting-system lining.',
      },
    ],
    preparation: [
      'Drink 2–3 glasses of plain water about 30–45 minutes beforehand for comfortable mild bladder distension (avoid discomfort).',
      'Zero fasting and zero Serum Creatinine test needed for plain CT KUB.',
      'For CT KUB P+C (₹8,500), fast 4 hours and carry a recent Serum Creatinine/eGFR report.',
      'Share prior KUB ultrasound, urine routine, or previous stone-analysis results.',
    ],
    faqs: [
      {
        question: 'Does CT KUB detect uric acid stones that X-rays miss?',
        answer: 'Yes. Even radiolucent uric acid and radiolucent drug stones missed on plain KUB X-rays appear brightly distinct on non-contrast CT KUB.',
      },
      {
        question: 'Is CT KUB better than Ultrasound KUB for ureteric stones?',
        answer: 'Yes for accuracy — ultrasound misses up to 30–40% of mid-ureteric stones hidden by bowel gas, whereas CT KUB detects over 97% of stones down to 1–2 mm.',
      },
      {
        question: 'Should I hold urine until the bladder is bursting?',
        answer: 'No. Moderate comfortable fullness is sufficient to display the vesicoureteric junction (VUJ) clearly without pain.',
      },
      {
        question: 'Can CT KUB be done safely during pregnancy?',
        answer: 'Avoided whenever possible because of ionising radiation; pregnant women with flank pain should undergo radiation-free Ultrasound KUB first unless urgent specialist clearance states otherwise.',
      },
    ],
    relatedSlugs: ['ct-urology', 'abdomen-ct-scan', 'ct-abdomen-pelvis', 'low-dose-ct', 'ct-scan'],
    lastReviewed: REVIEWED,
  },

  // 15. Cardiac CT Scan
  {
    slug: 'cardiac-ct-scan',
    keyword: 'Cardiac CT Scan',
    secondaryKeywords: ['CT coronary calcium score', 'Agatston score test', 'heart CT scan cost', 'preventive heart CT'],
    metaTitle: 'Cardiac CT & Calcium Score — From ₹7,000 | Henotic',
    metaDescription:
      'ECG-gated Cardiac CT Coronary Calcium Score (₹7,000) & Coronary CT Angiography (₹18,000). Quantifies Agatston plaque risk & heart vessels non-invasively.',
    h1: 'Cardiac CT Scan — Coronary Calcium Score & Heart Imaging',
    heroSubtitle:
      'ECG-gated 128-slice heart CT starting at ₹7,000 (Agatston Calcium Score — zero dye, zero fasting) up to ₹18,000 Coronary CT Angiography for non-invasive vessel mapping.',
    eyebrow: 'ECG-Gated Cardiac CT · Calcium Score ₹7,000 · CTA ₹18,000',
    intro:
      'Preventive cardiac risk often hides silently decades before symptoms strike. ECG-gated Cardiac CT freezes heart motion to quantify calcified coronary plaque (Agatston score) with zero contrast dye — empowering cardiologists to calibrate statin and lifestyle prevention objectively.',
    quickAnswer:
      'CT Coronary Calcium Score costs ₹7,000 at Henotic Diagnostics — an ECG-gated low-dose non-contrast cardiac CT taking ~5 minutes with zero needles and zero dye. When detailed vessel stenosis mapping is needed, full ECG-gated CT Coronary Angiography costs ₹18,000.',
    primaryImage: {
      url: IMG_CONSOLE,
      alt: 'ECG-gated 128-slice Cardiac CT console monitoring coronary acquisition',
      caption: 'ECG-Gated Low-Dose Cardiac CT & Agatston Plaque Quantification',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹7,000',
    defaultCategoryFilter: 'Chest, HRCT & Torso',
    defaultQuickScan: 'CT Coronary Calcium Score',
    highlightedScanNames: [
      'CT Coronary Calcium Score',
      'CT Coronary Angiography',
      'CT Pulmonary Angiography (CTPA)',
      'CT Aortogram',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Adults aged 40+ with borderline cholesterol, family history of early heart attack, diabetes, hypertension, or smoking history.',
      'Patients with intermediate ASCVD risk deciding alongside their cardiologist whether to start preventive statin therapy.',
      'Chest discomfort cases seeking non-invasive anatomical plaque assessment before considering catheter angiography.',
      'Follow-up evaluation of pericardial calcification, cardiac chamber dimensions, or aortic root diameter.',
    ],
    sections: [
      {
        heading: 'Agatston Score: Zero Dye, Zero Needles, Instant Risk Tier',
        body: 'Coronary Calcium Scoring quantifies plaque across LAD, LCx, RCA, and Left Main arteries without IV contrast. A score of 0 signals very low 10-year cardiac event risk; elevated tiers guide timely cardiology prevention.',
      },
      {
        heading: 'Seamless Upgrade Path to Coronary CT Angiography',
        body: 'When symptomatic angina, equivocal TMT/stress echo, or soft non-calcified plaque requires lumen-level blockage percentages, ECG-gated Coronary CTA (₹18,000) maps every major coronary artery non-invasively.',
      },
      {
        heading: 'Low-Dose Prospective ECG Triggering',
        body: 'Prospective mid-diastolic triggering pulses X-rays only during the quietest millisecond of each heartbeat — cutting radiation exposure sharply while eliminating motion blur.',
      },
    ],
    preparation: [
      'Avoid caffeine (tea, coffee, energy drinks, cola) and nicotine for 12 hours before Cardiac CT to keep heart rate calm and steady.',
      'Coronary Calcium Score (₹7,000) requires no fasting and no blood test.',
      'Coronary CTA (₹18,000) requires 4 hours fasting, Serum Creatinine/eGFR, and resting heart-rate assessment.',
      'Bring recent ECG, 2D Echo, TMT, and lipid profile reports.',
    ],
    faqs: [
      {
        question: 'Does a Coronary Calcium Score use contrast dye?',
        answer: 'No. Calcium Scoring (₹7,000) is completely non-contrast and needle-free — electrodes sit gently on the chest while the scanner acquires images in one breath-hold.',
      },
      {
        question: 'What does a Calcium Score of 0 mean?',
        answer: 'A score of 0 indicates no detectable calcified plaque in the coronary arteries and correlates with a very low short-to-medium term risk of heart attack.',
      },
      {
        question: 'When is Coronary CTA needed instead of just a Calcium Score?',
        answer: 'Calcium Score checks asymptomatic plaque risk. If you have active chest pain, abnormal TMT, or known stents/bypass grafts, Coronary CTA visualizes actual artery narrowing and soft plaque.',
      },
      {
        question: 'Can patients with cardiac stents undergo Cardiac CT?',
        answer: 'Yes — CT is safe with stents and pacemakers. Notify our desk so high-definition stent-patency protocols can be prepared.',
      },
    ],
    relatedSlugs: ['coronary-ct-angiography', 'ct-angiography', 'ct-pulmonary-angiography', 'chest-ct-scan', 'low-dose-ct'],
    lastReviewed: REVIEWED,
  },

  // 16. CT Angiography
  {
    slug: 'ct-angiography',
    keyword: 'CT Angiography',
    secondaryKeywords: ['CTA scan cost', 'brain carotid renal angio', 'peripheral CT angiography', 'CT aortogram'],
    metaTitle: 'CT Angiography (Brain, Carotid, Renal & Limb) — ₹9,700 | Henotic',
    metaDescription:
      'High-resolution 128-slice 3D CT Angiography for Brain, Carotid, Renal, Abdomen & Peripheral Limbs at ₹9,700. Aortogram ₹14,500; Pan-Vascular CTA ₹24,000.',
    h1: 'CT Angiography (CTA) — 3D Vascular & Arterial Mapping',
    heroSubtitle:
      'Power-injected bolus-timed 3D CT angiography across cerebral, carotid, renal, abdominal, aortic, and peripheral limb arteries starting at ₹9,700 per region.',
    eyebrow: '3D Vascular CTA · Non-Invasive · From ₹9,700',
    intro:
      'CT Angiography replaces invasive catheter arteriograms for most diagnostic vascular questions — creating crystal-clear 3D rotating maps, maximum-intensity projections (MIP), and curved vessel centerlines to quantify plaque, stenosis, aneurysms, and dissections in minutes.',
    quickAnswer:
      'Single-region CT Angiography (Brain, Carotid, Pulmonary, Renal, Abdominal, or Peripheral Lower Limb) costs ₹9,700 (MRP ₹13,500, 28% OFF) at Henotic Diagnostics. Full CT Aortogram is ₹14,500 and comprehensive Carotid + Aorta + Renal + Lower Limb Pan-CTA is ₹24,000. All CTA studies require 4-hour fasting and recent Serum Creatinine/eGFR.',
    primaryImage: {
      url: IMG_SPINE,
      alt: '3D vascular CT angiography reconstruction mapping carotid, aortic and limb arteries',
      caption: 'Bolus-Tracked Sub-Millimetre 3D CT Angiography (MIP & Volume)',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹9,700',
    defaultCategoryFilter: 'Spine, Joints & Angio',
    defaultQuickScan: 'CT Angiography Lower Limb (Peripheral)',
    highlightedScanNames: [
      'CT Brain Angiography',
      'CT Angio Carotid',
      'CT Renal Angio',
      'CT Angio Abdomen',
      'CT Angiography Lower Limb (Peripheral)',
      'CT Aortogram',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Stroke/TIA patients needing Circle of Willis Brain CTA or Carotid stenosis quantification.',
      'Resistant hypertension or kidney-donor candidates referred for CT Renal Angiography.',
      'Claudication, diabetic foot, or non-healing leg ulcer patients needing Peripheral Lower-Limb run-off CTA.',
      'Thoracic/abdominal aortic aneurysm, dissection, or mesenteric ischemia evaluations.',
    ],
    sections: [
      {
        heading: 'Automated Bolus-Tracking & High-Flow Contrast Timing',
        body: 'Dual-syringe power injectors paired with real-time HU aortic monitoring trigger helical scanning at peak arterial opacification — capturing pure arterial frames with minimal venous overlap.',
      },
      {
        heading: 'NASCET Stenosis Grading & 3D Surgical Roadmaps',
        body: 'Workstation curved-planar reconstructions calculate exact percentage lumen narrowing, plaque ulceration, stent patency, collateral vessels, and landing zones for vascular surgery or endografting.',
      },
      {
        heading: 'Pan-Vascular Multi-Territory Coverage in One Sitting',
        body: 'Single-territory CTA (₹9,700), Thoracic/Abdominal Aortogram (₹14,500), and full Carotid-to-Toes Pan-Angiography (₹24,000) minimize repeat contrast loads.',
      },
    ],
    preparation: [
      'Fast 4–6 hours from solid foods; drink clear plain water steadily for kidney hydration before arrival.',
      'Mandatory recent Serum Creatinine/eGFR blood report prior to contrast injection.',
      'Disclose prior iodine/contrast allergy, asthma, thyroid hyperfunction, and Metformin tablets.',
      'Wear loose-sleeved clothes allowing easy antecubital IV cannula placement.',
    ],
    faqs: [
      {
        question: 'Is CT Angiography painful like catheter angiography?',
        answer: 'No. CTA uses only a small peripheral arm IV cannula — no groin puncture, no arterial catheter, and zero hospital admission or bed rest afterwards.',
      },
      {
        question: 'How long does a CT Angiogram take?',
        answer: 'IV setup and screening take 10–15 minutes; the actual arterial scan sweep takes 10–25 seconds.',
      },
      {
        question: 'What is the difference between CTA and MRA?',
        answer: 'CTA is faster, sharper for calcified plaque and stents, and safe with pacemakers, but uses X-rays and iodine dye. MRA is radiation-free and ideal when contrast/radiation must be avoided.',
      },
      {
        question: 'Can I drive home right after CT Angiography?',
        answer: 'Yes. After a brief 15-minute observation and cannula removal, most patients return home and resume normal activities right away.',
      },
    ],
    relatedSlugs: ['coronary-ct-angiography', 'ct-pulmonary-angiography', 'cardiac-ct-scan', 'contrast-ct-scan', 'ct-brain'],
    lastReviewed: REVIEWED,
  },

  // 17. Coronary CT Angiography
  {
    slug: 'coronary-ct-angiography',
    keyword: 'Coronary CT Angiography',
    secondaryKeywords: ['CT coronary angiography cost', 'non invasive heart angio', 'coronary CTA', 'CT CAG'],
    metaTitle: 'Coronary CT Angiography (Non-Invasive) — ₹18,000 | Henotic',
    metaDescription:
      'Book ECG-gated 128-slice Coronary CT Angiography (non-invasive CT CAG) for ₹18,000. Detects artery blockages, soft plaque & stents with zero catheterization.',
    h1: 'Coronary CT Angiography — Non-Invasive Heart Artery Mapping',
    heroSubtitle:
      'ECG-gated 128-slice CT CAG at ₹18,000 mapping LAD, LCx, RCA, soft/calcified plaque, bypass grafts, and stents through a simple arm IV — zero groin catheter.',
    eyebrow: 'Non-Invasive CT CAG · ECG-Gated 128-Slice · ₹18,000',
    intro:
      'Coronary CT Angiography (CCTA) is the premier non-invasive diagnostic alternative to invasive catheter angiography for low-to-intermediate-risk chest pain, inconclusive treadmill stress tests, and coronary anomaly or bypass-graft assessment.',
    quickAnswer:
      'ECG-gated 128-slice Coronary CT Angiography costs ₹18,000 (MRP ₹25,000, 28% OFF) at Henotic Diagnostics. Using only an arm IV line and a single breath-hold, it reveals both calcified and soft cholesterol plaques, luminal narrowing, coronary anomalies, and graft patency — with zero groin puncture or hospital stay.',
    primaryImage: {
      url: IMG_ROOM,
      alt: 'ECG-gated 128-slice CT scanner performing non-invasive Coronary CT Angiography',
      caption: '128-Slice ECG-Gated Non-Invasive Coronary CT Angiography (CT CAG)',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹18,000',
    defaultCategoryFilter: 'Chest, HRCT & Torso',
    defaultQuickScan: 'CT Coronary Angiography',
    highlightedScanNames: [
      'CT Coronary Angiography',
      'CT Coronary Calcium Score',
      'CT Pulmonary Angiography (CTPA)',
      'CT Aortogram',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients with atypical chest tightness, exertional breathlessness, or borderline/inconclusive TMT or stress-echo reports.',
      'Individuals with strong family history, diabetes, or high lipids seeking clear lumen-level exclusion of CAD.',
      'Post-CABG bypass patients or select stent patients needing non-invasive graft patency confirmation.',
      'Suspected congenital anomalous coronary artery origin or thoracic aortic root evaluation.',
    ],
    sections: [
      {
        heading: 'Soft Plaque & CAD-RADS Standardized Reporting',
        body: 'Unlike Calcium Score alone, Coronary CTA detects high-risk non-calcified soft plaques before they calcify and grades every coronary segment using international CAD-RADS 0–5 stenosis categories for clear cardiology action.',
      },
      {
        heading: 'Calm Heart-Rate Prep & Prospective Low-Dose Gating',
        body: 'Optimal images require a steady resting pulse (typically <65 bpm). Our team reviews heart rate and blood pressure prior to scanning so prospective ECG triggering yields crisp vessel borders at reduced radiation dose.',
      },
      {
        heading: 'No Groin Puncture, No Sedation & Same-Day Discharge',
        body: 'Walk in, complete screening, finish the ~10-second breath-hold scan via an arm IV line, rest briefly for 15–20 minutes, and head home immediately without radial/femoral bandaging.',
      },
    ],
    preparation: [
      'Fast 4–6 hours from solid foods; drink clear water so veins stay well-hydrated.',
      'Strictly avoid coffee, tea, green tea, energy drinks, chocolate, and smoking for 12 hours before your slot.',
      'Carry a mandatory recent Serum Creatinine/eGFR report plus prior ECG, 2D Echo, and TMT reports.',
      'Continue prescribed BP/heart medicines unless your cardiologist instructs otherwise; inform us about asthma or drug allergies.',
    ],
    faqs: [
      {
        question: 'Can Coronary CT Angiography completely replace traditional Angiography?',
        answer: 'For diagnosis and ruling out blockages, CCTA offers ~97–99% negative predictive value without catheter risks. If a severe >70% blockage is found, your cardiologist then plans targeted invasive angiography or stenting.',
      },
      {
        question: 'What if my heart rate is above 70 beats per minute?',
        answer: 'Do not worry — under physician guidance, our radiology desk reviews resting pulse and may coordinate mild rate-control instructions prior to the scan for razor-sharp vessel clarity.',
      },
      {
        question: 'Is Coronary Calcium Score included with Coronary CTA?',
        answer: 'A baseline non-contrast calcium check typically precedes contrast coronary angiography to assess heavy plaque burden before administering dye.',
      },
      {
        question: 'How soon are Coronary CTA reports ready?',
        answer: 'Curved multiplanar coronary reconstructions and CAD-RADS reporting are completed by senior radiologists/cardiac reviewers with digital DICOM films ready the same day.',
      },
    ],
    relatedSlugs: ['cardiac-ct-scan', 'ct-angiography', 'ct-pulmonary-angiography', 'chest-ct-scan', 'contrast-ct-scan'],
    lastReviewed: REVIEWED,
  },

  // 18. CT Pulmonary Angiography
  {
    slug: 'ct-pulmonary-angiography',
    keyword: 'CT Pulmonary Angiography',
    secondaryKeywords: ['CTPA scan cost', 'pulmonary embolism CT', 'lung blood clot scan', 'CTPA test'],
    metaTitle: 'CT Pulmonary Angiography (CTPA) — ₹9,700 | Henotic',
    metaDescription:
      'Urgent 128-slice CTPA (CT Pulmonary Angiography) for ₹9,700 (MRP ₹13,500 · 28% OFF). Rapidly detects pulmonary embolism (PE) clots in a 6-second breath-hold.',
    h1: 'CT Pulmonary Angiography (CTPA) — Rapid PE Clot Detection',
    heroSubtitle:
      'Priority pulmonary arterial contrast CT at ₹9,700 detecting central, lobar, segmental, and subsegmental blood clots (pulmonary embolism) in seconds.',
    eyebrow: 'Priority CTPA · Pulmonary Embolism · ₹9,700',
    intro:
      'Acute shortness of breath, pleuritic chest pain, low oxygen saturation, or elevated D-dimer demands immediate vascular clarity. CT Pulmonary Angiography (CTPA) is the emergency gold standard for confirming or excluding pulmonary embolism (PE).',
    quickAnswer:
      'CT Pulmonary Angiography (CTPA) costs ₹9,700 (MRP ₹13,500, 28% OFF) at Henotic Diagnostics. Using power-injected bolus tracking timed strictly to the main pulmonary trunk, it detects blood clots across all lung lobes within a 6-second breath-hold — with urgent preliminary physician reads prioritized.',
    primaryImage: {
      url: IMG_CHEST,
      alt: '128-slice CT Pulmonary Angiography detecting pulmonary embolism clots',
      caption: 'Peak Pulmonary-Trunk Bolus-Tracked 128-Slice CTPA',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹9,700',
    defaultCategoryFilter: 'Chest, HRCT & Torso',
    defaultQuickScan: 'CT Pulmonary Angiography (CTPA)',
    highlightedScanNames: [
      'CT Pulmonary Angiography (CTPA)',
      'CT Chest / Thorax with Contrast (CECT)',
      'HRCT Chest / Thorax Plain',
      'CT Aortogram',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients with sudden breathlessness, sharp chest pain on breathing, racing pulse, or elevated D-dimer blood test.',
      'Post-surgical, long-flight, immobilised, or oncology patients with suspected deep-vein thrombosis (DVT) migrating to lungs.',
      'Unexplained drop in SpO2 where chest X-ray appears normal or equivocal.',
      'Pulmonology patients needing chronic thromboembolic pulmonary hypertension (CTEPH) evaluation.',
    ],
    sections: [
      {
        heading: 'Subsegmental Clot Precision & Right-Heart Strain Metrics',
        body: 'High-flow pulmonary arterial timing sharply delineates filling defects down to subsegmental branches while automatically measuring RV/LV ventricular ratio, septal bowing, and main pulmonary artery diameter to grade clot severity.',
      },
      {
        heading: 'Alternate Causes Identified Simultaneously',
        body: 'If no PE clot is found, the same scan instantly evaluates pneumonia, pleural effusion, pneumothorax, pulmonary oedema, or aortic dissection in lung and soft-tissue windows.',
      },
      {
        heading: 'Fast Priority Workflow for Referring Physicians',
        body: 'Call ahead for urgent D-dimer or breathless cases so our IV contrast desk, technologist, and senior radiologist stand ready on arrival for immediate reporting.',
      },
    ],
    preparation: [
      'Bring recent Serum Creatinine/eGFR and D-dimer reports plus Wells-score/physician notes.',
      'Fast 4 hours from solids when clinically feasible; emergency cases are prioritized per physician clearance.',
      'Disclose contrast allergy, asthma, pregnancy possibility, or Metformin medication.',
      'Remain steady during a short shallow breath-hold (6–8 seconds) avoiding deep Valsalva strain.',
    ],
    faqs: [
      {
        question: 'Is CTPA safe if I feel slightly breathless?',
        answer: 'Yes. Because 128-slice CTPA finishes in roughly 5–8 seconds, even breathless patients tolerate it far better than longer imaging tests.',
      },
      {
        question: 'What if I am pregnant and have suspected pulmonary embolism?',
        answer: 'Notify your physician and our desk immediately — pregnancy cases require specialist risk-benefit review comparing low-dose shield-modified CTPA vs leg DVT Doppler and V/Q options.',
      },
      {
        question: 'Does a high D-dimer automatically mean I have a clot?',
        answer: 'No — D-dimer rises with infection, surgery, inflammation, and age. CTPA visually confirms or definitively rules out clots inside the lung arteries.',
      },
      {
        question: 'How quickly will my doctor get the CTPA result?',
        answer: 'Urgent PE findings are flagged and communicated rapidly within 1–2 hours alongside full structured PDF and DICOM links.',
      },
    ],
    relatedSlugs: ['chest-ct-scan', 'ct-angiography', 'coronary-ct-angiography', 'hrct-chest', 'contrast-ct-scan'],
    lastReviewed: REVIEWED,
  },

  // 19. CT Enterography
  {
    slug: 'ct-enterography',
    keyword: 'CT Enterography',
    secondaryKeywords: ['CTE scan cost', 'small bowel CT', 'Crohn disease CT', 'IBD enterography'],
    metaTitle: 'CT Enterography (Small Bowel & IBD) — ₹9,700 | Henotic',
    metaDescription:
      'Dedicated 128-slice CT Enterography (CTE) for ₹9,700. High-resolution small bowel distension mapping Crohn disease, strictures, fistulae & occult GI bleeding.',
    h1: 'CT Enterography (CTE) — Small Bowel & Crohn Mapping',
    heroSubtitle:
      'Neutral oral distension paired with dynamic IV contrast at ₹9,700 clearly exposing jejunal/ileal wall inflammation, strictures, fistulae, and bleeding sources.',
    eyebrow: 'GI Subspecialty CT · Small Bowel CTE · ₹9,700',
    intro:
      'Standard endoscopy sees the stomach and colon but leaves metres of small intestine unexamined. CT Enterography (CTE) fills small-bowel loops with large-volume neutral fluid so bright IV-enhanced mucosa pops starkly against dark water lumen.',
    quickAnswer:
      'CT Enterography (CTE) costs ₹9,700 (MRP ₹13,500, 28% OFF) at Henotic Diagnostics. Patients drink 1.2–1.5 litres of neutral osmotic fluid over 45–60 minutes before IV-contrast scanning — the gold-standard non-invasive map for Crohn disease, intestinal TB, strictures, and occult GI bleeding.',
    primaryImage: {
      url: IMG_PREP_PLACEHOLDER(),
      alt: 'Patient preparation bay for neutral oral distension CT Enterography',
      caption: 'Timed Neutral Oral Distension & Dynamic Small-Bowel CTE Suite',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹9,700',
    defaultCategoryFilter: 'Abdomen, Pelvis & KUB',
    defaultQuickScan: 'CT Enterography (CTE)',
    highlightedScanNames: [
      'CT Enterography (CTE)',
      'CT Abdomen & Pelvis with Contrast',
      'Virtual Colonoscopy',
      'CT Whole Abdomen with Contrast',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Known or suspected Crohn disease, ulcerative colitis, or abdominal tuberculosis assessing active wall inflammation.',
      'Patients with recurrent iron-deficiency anaemia or occult GI bleeding after normal gastroscopy and colonoscopy.',
      'Subacute small-bowel obstruction evaluating fibrotic vs inflammatory strictures or internal fistulae.',
      'Celiac disease, small-bowel tumours (GIST/neuroendocrine), or mesenteric ischemia workups.',
    ],
    sections: [
      {
        heading: 'Neutral Osmotic Distension Reveals Subtle Mucosa',
        body: 'Unlike opaque white barium dye that masks mucosal enhancement, neutral mannitol/PEG-water keeps bowel lumen dark — allowing radiologists to spot 2 mm mucosal hyperenhancement, comb-sign engorgement, and tiny ulcers cleanly.',
      },
      {
        heading: 'Active Inflammation vs Fibrotic Stricture Distinction',
        body: 'Accurate differentiation between swollen inflammatory narrowing (treated medically) and chronic scarred fibrotic strictures (requiring surgery) saves patients from unnecessary procedures.',
      },
      {
        heading: 'Zero Endoscope & Comfort-Focused Prep Bay',
        body: 'Patients sip chilled neutral fluid comfortably inside our quiet preparation lounge over 45–60 minutes; the actual CT sweep completes in under 15 seconds.',
      },
    ],
    preparation: [
      'Fast 4–6 hours from solid foods before your CT Enterography appointment.',
      'Plan to spend roughly 75–90 minutes total at the centre (45–60 min drinking neutral distension fluid + short scan).',
      'Carry a mandatory recent Serum Creatinine/eGFR report plus endoscopy/colonoscopy biopsy notes.',
      'Inform our desk if you have severe vomiting, acute complete obstruction, or kidney disease.',
    ],
    faqs: [
      {
        question: 'Does the neutral drinking fluid taste bad?',
        answer: 'No — it is typically mildly sweet chilled mannitol/electrolyte solution designed to be easy to sip steadily over 45 minutes.',
      },
      {
        question: 'What is the difference between CTE and routine CECT Abdomen?',
        answer: 'CTE uses large-volume timed neutral oral distension and enteric-phase IV contrast specifically to unfold and inspect every loop of the small intestine for subtle wall disease.',
      },
      {
        question: 'Is CT Enterography or MR Enterography better for young patients?',
        answer: 'CTE is faster and sharper for fine stricture/fistula detail; MR Enterography is radiation-free and often chosen for repeated lifelong Crohn follow-ups in younger adults.',
      },
      {
        question: 'Will I have loose motions after the mannitol drink?',
        answer: 'Mild transient loose stools or bloating can occur for a few hours afterward as the unabsorbed fluid passes naturally — plan rest accordingly.',
      },
    ],
    relatedSlugs: ['ct-abdomen-pelvis', 'ct-colonography', 'abdomen-ct-scan', 'contrast-ct-scan', 'ct-scan'],
    lastReviewed: REVIEWED,
  },

  // 20. CT Colonography
  {
    slug: 'ct-colonography',
    keyword: 'CT Colonography',
    secondaryKeywords: ['virtual colonoscopy cost', '3D colon CT scan', 'colon polyp screening CT', 'sedation free colonoscopy'],
    metaTitle: 'CT Colonography (Virtual Colonoscopy) — ₹7,250 | Henotic',
    metaDescription:
      'Sedation-free 3D CT Colonography (Virtual Colonoscopy) for ₹7,250 (MRP ₹10,100 · 28% OFF). Screens colon polyps & masses non-invasively in 15 minutes.',
    h1: 'CT Colonography (Virtual Colonoscopy) — 3D Colon Screening',
    heroSubtitle:
      'Non-invasive 3D fly-through large-bowel imaging at ₹7,250 (₹13,300 combined with Abdomen) — zero anaesthesia, zero endoscope, immediate return to daily life.',
    eyebrow: 'Virtual Colonoscopy · Sedation-Free 3D · ₹7,250',
    intro:
      'CT Colonography uses low-dose helical CT and advanced 3D virtual endoscopy software to fly through the entire cleansed colon in both directions — detecting significant polyps, tumours, and diverticular disease without anaesthesia or a flexible camera scope.',
    quickAnswer:
      'Virtual Colonoscopy (CT Colonography) costs ₹7,250 (MRP ₹10,100, 28% OFF) and combined CT Abdomen + Colonoscopy costs ₹13,300 at Henotic Diagnostics. No sedation is required — patients walk out immediately after a 15-minute supine/prone scan.',
    primaryImage: {
      url: IMG_REVIEW,
      alt: 'Radiologist navigating 3D virtual colonoscopy CT colonography reconstruction',
      caption: 'Interactive 3D Fly-Through Colon Polyp & Lumen Screening',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹7,250',
    defaultCategoryFilter: 'Abdomen, Pelvis & KUB',
    defaultQuickScan: 'Virtual Colonoscopy',
    highlightedScanNames: [
      'Virtual Colonoscopy',
      'CT Abdomen + Colonoscopy',
      'CT Abdomen & Pelvis with Contrast',
      'CT Enterography (CTE)',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Preventive colorectal screening adults aged 45–50+ preferring a sedation-free, non-invasive alternative.',
      'Patients with incomplete optical colonoscopy due to tight bends, adhesions, or obstructing colon narrowing.',
      'Elderly or cardiac/anticoagulant patients where anaesthesia or endoscopic perforation risk is elevated.',
      'Combined full-abdominal organ check + 3D colon screening (₹13,300) referrals.',
    ],
    sections: [
      {
        heading: 'Bi-Directional 3D Endoluminal Fly-Through & 2D Verification',
        body: 'Dedicated workstation software inspects both haustral folds from rectum to caecum and back in supine and prone acquisitions, cross-checking every suspected polyp in 2D density planes to exclude residual stool.',
      },
      {
        heading: 'Extracolonic Organ Screening Built In',
        body: 'Unlike optical endoscopy that views only inner lining, CT Colonography simultaneously surveys adjacent liver, kidneys, aorta, adrenal glands, and pelvic bones for incidental findings.',
      },
      {
        heading: 'Zero Anaesthesia, Immediate Driving & Work Return',
        body: 'Because no sedatives or IV narcotics are needed, you need no recovery-room stay and can safely drive home and return to work right after finishing.',
      },
    ],
    preparation: [
      'Follow the 24-hour clear-liquid diet, gentle laxative bowel prep, and stool-tagging instructions provided at booking.',
      'Take morning heart/BP medications with a small sip of water unless advised otherwise.',
      'Fast from solid foods on scan morning; notify staff if diabetic so insulin/tablets stay safe during prep.',
      'Share prior stool occult blood (FIT), CEA, or optical colonoscopy notes.',
    ],
    faqs: [
      {
        question: 'Is Virtual Colonoscopy painful?',
        answer: 'No sedation is needed. Gentle regulated air/CO2 insufflation via a tiny soft tip causes brief mild bloating sensation during the 10-minute scan, easing quickly afterwards.',
      },
      {
        question: 'What happens if a polyp is spotted during CT Colonography?',
        answer: 'Tiny polyps (<6 mm) are often monitored; larger polyps (>=6–10 mm) or masses are referred to a gastroenterologist for optical colonoscopy and biopsy/removal.',
      },
      {
        question: 'Does Virtual Colonoscopy require bowel cleansing prep?',
        answer: 'Yes — just like standard colonoscopy, clean colon walls ensure accurate polyp detection. Our desk sends clear written prep steps upon booking.',
      },
      {
        question: 'Do I need IV contrast dye for Virtual Colonoscopy?',
        answer: 'Routine screening CT Colonography is plain (no IV dye). IV contrast is added only when staging a known tumour or evaluating extracolonic organs in CT Abdomen + Colonoscopy.',
      },
    ],
    relatedSlugs: ['ct-enterography', 'abdomen-ct-scan', 'ct-abdomen-pelvis', 'low-dose-ct', 'ct-scan'],
    lastReviewed: REVIEWED,
  },

  // 21. CT Urology
  {
    slug: 'ct-urology',
    keyword: 'CT Urology',
    secondaryKeywords: ['CT urography cost', 'CTU scan', 'hematuria CT scan', 'renal ureter bladder contrast CT'],
    metaTitle: 'CT Urography / CTU (Haematuria & Renal) — ₹9,700 | Henotic',
    metaDescription:
      'Multi-phase excretory CT Urography (CTU) for ₹9,700 (MRP ₹13,500 · 28% OFF). Maps renal cortex, collecting system, ureters & bladder for blood in urine.',
    h1: 'CT Urography (CTU) — Multi-Phase Urinary Tract Imaging',
    heroSubtitle:
      'Non-contrast, nephrographic, and excretory CT mapping kidneys, calyces, ureters, and urinary bladder at ₹9,700 for haematuria, tumours, and congenital anomalies.',
    eyebrow: 'Urology Subspecialty CT · Excretory CTU · ₹9,700',
    intro:
      'Blood in urine (haematuria), complex renal cysts, or suspected transitional-cell carcinoma demands full evaluation of both solid kidney tissue AND the contrast-filled urinary drainage tree. Multi-phase CT Urography (CTU) accomplishes both cleanly in one study.',
    quickAnswer:
      'CT Urography (CTU) costs ₹9,700 (MRP ₹13,500, 28% OFF) at Henotic Diagnostics. Combining plain stone, nephrographic mass, and delayed excretory ureter-mapping phases, it is the definitive radiology workup for haematuria and upper-tract urothelial lesions — requiring 4-hour fasting and recent Serum Creatinine/eGFR.',
    primaryImage: {
      url: IMG_ABD,
      alt: 'Multi-phase excretory CT Urography mapping kidneys, ureters and bladder',
      caption: 'Split-Bolus / Multi-Phase Excretory CT Urography (CTU)',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹9,700',
    defaultCategoryFilter: 'Abdomen, Pelvis & KUB',
    defaultQuickScan: 'CT Urography (CTU)',
    highlightedScanNames: [
      'CT Urography (CTU)',
      'CT KUB Plain & Contrast',
      'CT KUB Plain',
      'CT Renal Angio',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients with visible (gross) or persistent microscopic blood in urine (haematuria) requiring complete tract clearance.',
      'Bosniak grading of complex renal cysts or staging of renal-cell / urothelial bladder tumours.',
      'Congenital ureteric anomalies, duplex collecting systems, PUJ obstruction, or unexplained hydronephrosis.',
      'Pre-operative urinary anatomy mapping prior to PCNL or urological reconstruction.',
    ],
    sections: [
      {
        heading: 'Three-Phase Stone, Parenchymal & Excretory Clarity',
        body: 'The non-contrast pass flags hidden stones, the nephrographic phase characterizes renal masses and Bosniak septations, and the delayed excretory phase fills pelvicalyceal systems, ureters, and bladder brightly to outline tiny lining lesions.',
      },
      {
        heading: '3D MIP Ureteric Tree Replacing Legacy IVP X-Rays',
        body: 'CTU supersedes older intravenous pyelography (IVP) completely, creating rotating 3D urinary drainage reconstructions free from bowel-gas overlap and revealing external compression simultaneously.',
      },
      {
        heading: 'Strict Hydration & Renal Safety Screening',
        body: 'Oral water loading ensures complete ureteric distension while mandatory eGFR verification protects kidney health under ACR 2024 contrast guidelines.',
      },
    ],
    preparation: [
      'Fast 4 hours from solid foods, but drink 500–750 ml plain water beforehand so ureters fill smoothly.',
      'Carry a mandatory recent Serum Creatinine/eGFR report dated within 30 days.',
      'Disclose iodine allergies, asthma, single kidney status, and Metformin use.',
      'Plan roughly 45–60 minutes at the centre to allow delayed excretory bladder opacification.',
    ],
    faqs: [
      {
        question: 'How does CT Urography differ from CT KUB Plain?',
        answer: 'CT KUB Plain (₹6,050) uses no dye and checks primarily for stones. CT Urography (₹9,700) adds timed IV contrast phases to inspect kidney tissue, tumours, ureter lining, and bladder walls.',
      },
      {
        question: 'Does CT Urography replace cystoscopy?',
        answer: 'CTU excels at kidneys and upper ureters; urologists often pair it with office cystoscopy for direct visual inspection of tiny flat bladder-wall changes.',
      },
      {
        question: 'What if my Serum Creatinine is elevated?',
        answer: 'Our radiologist reviews your eGFR first. When IV dye is unsafe, plain CT KUB combined with MR Urography or Ultrasound protects kidney function.',
      },
      {
        question: 'How long does the delayed phase take?',
        answer: 'After IV dye injection, a brief 8–12 minute pause allows kidneys to excrete bright contrast cleanly into the ureters and bladder before the final short sweep.',
      },
    ],
    relatedSlugs: ['ct-kub', 'ct-abdomen-pelvis', 'abdomen-ct-scan', 'contrast-ct-scan', 'ct-angiography'],
    lastReviewed: REVIEWED,
  },

  // 22. CT Guided Biopsy
  {
    slug: 'ct-guided-biopsy',
    keyword: 'CT Guided Biopsy',
    secondaryKeywords: ['CT guided lung biopsy', 'CT guided core biopsy', 'deep tissue biopsy CT', 'interventional CT biopsy'],
    metaTitle: 'CT-Guided Biopsy & Drainage — ₹26,000 | Henotic',
    metaDescription:
      'Precision CT-Guided Coaxial Core Biopsy & Drainage (₹26,000) for deep lung, liver, mediastinal, bone & retroperitoneal lesions under local anaesthesia.',
    h1: 'CT-Guided Biopsy — Precision Deep-Tissue Sampling',
    heroSubtitle:
      'Millimetre-accurate coaxial core needle biopsy and percutaneous drainage under live 128-slice CT guidance by senior interventional radiologists — minimally invasive, local anaesthesia.',
    eyebrow: 'Interventional Radiology · Coaxial Core Biopsy · ₹26,000',
    intro:
      'Deep lesions inside the lung, mediastinum, spine, pelvis, or retroperitoneum cannot be reached safely by surface ultrasound or endoscopy. Live CT guidance tracks the needle tip millimetre by millimetre away from vessels and pleura to retrieve intact tissue cores for histopathology and molecular NGS.',
    quickAnswer:
      'CT-Guided Biopsy / FNAC & Drainage / Aspiration costs ₹26,000 (MRP ₹36,000, 28% OFF) at Henotic Diagnostics. Performed under local anaesthesia using coaxial core needles to obtain multiple histology/NGS tissue cores safely through a single pinhole puncture — zero general anaesthesia or open surgical cut.',
    primaryImage: {
      url: IMG_PATIENT_PLACEHOLDER(),
      alt: 'Attentive radiology care team preparing patient for CT-guided biopsy procedure',
      caption: 'Dedicated Interventional Preparation, Coagulation Check & Care Team',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹26,000',
    defaultCategoryFilter: 'Spine, Joints & Angio',
    defaultQuickScan: 'CT-Guided Biopsy / FNAC & Drainage / Aspiration',
    highlightedScanNames: [
      'CT-Guided Biopsy / FNAC & Drainage / Aspiration',
      'CT Chest / Thorax with Contrast (CECT)',
      'CT Brain+Neck+Chest+Whole Abdomen P+C',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Oncology patients with deep peripheral lung nodules, mediastinal masses, liver tumours, or retroperitoneal nodes needing tissue diagnosis or NGS profiling.',
      'Orthopaedic/spinal cases with vertebral lytic lesions or suspected Pott spine requiring bone-core biopsy and TB culture.',
      'Deep abdominal, pelvic, or pleural abscesses/collections requiring image-guided percutaneous drainage.',
      'Patients whose prior bronchoscopy or blind biopsy yielded inconclusive tissue.',
    ],
    sections: [
      {
        heading: 'Coaxial Technique: Single Puncture, Multiple High-Yield Cores',
        body: 'Using one precision outer cannula, the interventional radiologist safely collects multiple core strips for histopathology, IHC, GeneXpert/TB PCR, and oncology NGS panels without repeatedly piercing organ capsules or pleura.',
      },
      {
        heading: 'Mandatory Coagulation & Pre-Procedure Safety Screening',
        body: 'Prior CBC/platelets, PT/INR, APTT, and blood-thinner review (Aspirin/Clopidogrel/DOAC hold clearance from your treating physician) minimize bleeding risk before skin-entry planning.',
      },
      {
        heading: 'Post-Biopsy Observation & Check Scan Protocol',
        body: 'Lung and deep-organ biopsy patients rest under vitals monitoring for 2–4 hours with a quick check scan where indicated to exclude pneumothorax or bleeding before going home with clear red-flag guidance.',
      },
    ],
    preparation: [
      'Bring recent CBC (Platelets), PT/INR, APTT, Serum Creatinine, and viral markers (if requested by the interventional desk).',
      'Confirm holding schedule for blood thinners (Aspirin, Clopidogrel, Warfarin, Apixaban, Rivaroxaban) with your prescribing doctor.',
      'Fast 4–6 hours prior to your scheduled procedure slot and arrange an accompanying family member to take you home.',
      'Carry all prior PET-CT, CT, and MRI CDs so the shortest safest needle trajectory is planned beforehand.',
    ],
    faqs: [
      {
        question: 'Is a CT-Guided Biopsy painful?',
        answer: 'The skin and deep track are thoroughly numbed with local anaesthetic. Most patients feel brief pressure rather than sharp pain and remain awake comfortably.',
      },
      {
        question: 'Does the ₹26,000 fee include lab histopathology processing?',
        answer: 'The interventional charge covers CT guidance, coaxial procedural planning, and sample harvesting. Histopathology, IHC, TB culture, or NGS molecular lab testing are billed separately per lab panel chosen.',
      },
      {
        question: 'How long will I need to stay at the centre?',
        answer: 'Total visit time is typically 3 to 5 hours including pre-procedure check, ~30-minute procedure, and post-biopsy observation.',
      },
      {
        question: 'What is the difference between CT-Guided Biopsy and FNAC?',
        answer: 'Biopsy removes intact tiny cylinders of solid tissue (required for architecture, IHC, and cancer NGS genetics). FNAC aspirates loose cells through a thinner needle for quick cytology screening.',
      },
    ],
    relatedSlugs: ['ct-guided-fnac', 'chest-ct-scan', 'whole-body-ct-scan', 'hrct-chest', 'ct-scan'],
    lastReviewed: REVIEWED,
  },

  // 23. CT Guided FNAC
  {
    slug: 'ct-guided-fnac',
    keyword: 'CT Guided FNAC',
    secondaryKeywords: ['CT FNAC cost', 'fine needle aspiration CT', 'deep node FNAC', 'lung lesion FNAC'],
    metaTitle: 'CT-Guided FNAC (Precision Cytology) — ₹26,000 | Henotic',
    metaDescription:
      'Targeted CT-Guided FNAC (Fine-Needle Aspiration Cytology) for ₹26,000 under live 128-slice CT guidance. Samples deep lung, lymph-node & bone lesions safely.',
    h1: 'CT-Guided FNAC — Targeted Deep-Lesion Aspiration Cytology',
    heroSubtitle:
      'Ultra-fine needle cellular sampling under live 128-slice CT visualization for hard-to-reach lung, mediastinal, abdominal, and para-spinal lesions with minimal recovery time.',
    eyebrow: 'Live CT Cytology · Fine-Needle Aspiration · ₹26,000',
    intro:
      'When a deep lesion lies snugly against major blood vessels or aerated lung where a wider cutting core feels high-risk, CT-Guided Fine-Needle Aspiration Cytology (FNAC) safely extracts diagnostic cells through a delicate 22–23G needle.',
    quickAnswer:
      'CT-Guided FNAC costs ₹26,000 (MRP ₹36,000, 28% OFF) at Henotic Diagnostics. Guided millimetre by millimetre using low-dose intermittent CT slices, it provides rapid cellular sampling for cytology, TB GeneXpert, AFB staining, and culture from deep lesions with minimal discomfort.',
    primaryImage: {
      url: IMG_PATIENT_PLACEHOLDER(),
      alt: 'Radiology specialist team guiding CT-Guided FNAC appointment safely',
      caption: 'Live Low-Dose Slice Tracking for Fine-Needle Cytology Sampling',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹26,000',
    defaultCategoryFilter: 'Spine, Joints & Angio',
    defaultQuickScan: 'CT-Guided Biopsy / FNAC & Drainage / Aspiration',
    highlightedScanNames: [
      'CT-Guided Biopsy / FNAC & Drainage / Aspiration',
      'CT Neck P + C',
      'CT Chest / Thorax with Contrast (CECT)',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Suspected deep tubercular, reactive, or malignant lymph nodes adjacent to major arteries or airways.',
      'Small deep lung nodules or pleural-based lesions needing rapid cytology or microbiological culture.',
      'Cystic or necrotic abdominal/pelvic pockets needing fluid aspiration for AFB, bacterial culture, or cytology.',
      'Patients seeking rapid minimally invasive diagnosis when wider core biopsy carries higher bleeding risk.',
    ],
    sections: [
      {
        heading: 'Delicate 22G Needle Safety Next to Critical Vessels',
        body: 'Fine-gauge needles drastically lower complication risk near the aorta, vena cava, trachea, and delicate lung pleura while intermittent ultra-low-dose check slices confirm exact intra-lesional tip placement.',
      },
      {
        heading: 'Dual Cytology & Microbiology Fluid Recovery',
        body: 'Aspirated material can be prepared directly onto glass smears for rapid cytology alongside sterile saline vials for GeneXpert MTB/RIF, fungal stain, and antibiotic sensitivity culture.',
      },
      {
        heading: 'Same-Day Outpatient Comfort & Clear Aftercare',
        body: 'A single adhesive bandage covers the tiny needle site; patients monitor vitals briefly and return home the same day accompanied by a relative.',
      },
    ],
    preparation: [
      'Carry recent CBC, PT/INR coagulation profile, and physician clearance if using blood thinners.',
      'Fast 4 hours before the procedure slot and arrive with an adult attendant.',
      'Bring prior CT, PET-CT, or chest X-ray CDs for exact trajectory comparison.',
      'Notify the desk of any local-anaesthetic allergy or severe uncontrolled cough.',
    ],
    faqs: [
      {
        question: 'When does a doctor pick CT-Guided FNAC over Biopsy?',
        answer: 'FNAC is favoured for suspected infection/TB fluid, cystic pockets, or lesions tightly hugging large vessels. Core biopsy is favoured when intact tissue architecture or cancer NGS markers are needed.',
      },
      {
        question: 'Does FNAC leave a scar or require stitches?',
        answer: 'No. The ultra-thin needle leaves only a tiny pinhole covered by a simple dressing strip that heals within a day.',
      },
      {
        question: 'Can CT-Guided FNAC diagnose tuberculosis (TB)?',
        answer: 'Yes. Sending aspirated fluid or cells for GeneXpert PCR, AFB smear, and mycobacterial culture rapidly confirms TB and drug resistance.',
      },
      {
        question: 'Can I eat after CT-Guided FNAC?',
        answer: 'Yes — once our observation period finishes and vitals remain stable, you may eat lightly and resume normal rest at home.',
      },
    ],
    relatedSlugs: ['ct-guided-biopsy', 'ct-neck', 'chest-ct-scan', 'abdomen-ct-scan', 'ct-scan'],
    lastReviewed: REVIEWED,
  },

  // 24. Whole Body CT Scan
  {
    slug: 'whole-body-ct-scan',
    keyword: 'Whole Body CT Scan',
    secondaryKeywords: ['CT CAP staging', 'Pan CT trauma', 'full body CT cost', 'neck chest abdomen pelvis CT'],
    metaTitle: 'Whole Body CT & Pan-CT Staging — From ₹10,900 | Henotic',
    metaDescription:
      'Multi-region Whole Body CT: CAP Plain ₹10,900, CAP Contrast ₹13,300, Neck-CAP ₹16,350, Brain-Neck-Chest-Abd P+C ₹18,150 & Trauma Pan-CT ₹26,000.',
    h1: 'Whole Body CT Scan & Multi-Region Oncology / Trauma Pan-CT',
    heroSubtitle:
      'Continuous multi-region staging from cranial vault through pelvis starting at ₹10,900 plain (₹13,300 CAP contrast · ₹18,150 4-region P+C · ₹26,000 Trauma Pan-CT).',
    eyebrow: 'Multi-Region Staging · CAP ₹10,900 · Pan-CT ₹26,000',
    intro:
      'When systemic cancer staging, fever of unknown origin, lymphoma surveillance, or severe road-traffic trauma demands evaluating multiple organ systems simultaneously, Whole Body MDCT bundles all regions into one fast helical pass with a single contrast load.',
    quickAnswer:
      'Whole Body CT rates at Henotic Diagnostics: CT Chest+Abdomen+Pelvis (CAP) Plain ₹10,900, Contrast CAP ₹13,300, Neck-CAP Plain ₹12,700 / Contrast ₹16,350, Brain+Neck+Chest+Whole Abdomen Plain ₹14,500 / P+C ₹18,150, and Emergency Whole Body Trauma (Pan-CT) ₹26,000.',
    primaryImage: {
      url: IMG_ROOM,
      alt: 'High-speed 128-slice MDCT scanner suite for Whole Body CT staging',
      caption: 'Single-Pass Head-to-Pelvis Oncology & Emergency Trauma Pan-CT',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹10,900',
    defaultCategoryFilter: 'Chest, HRCT & Torso',
    defaultQuickScan: 'CT Chest, Abdomen & Pelvis Plain & Contrast',
    highlightedScanNames: [
      'CT Chest, Abdomen & Pelvis Plain',
      'CT Chest, Abdomen & Pelvis Plain & Contrast',
      'CT Neck-Chest-Abdomen-Pelvis P + IV C',
      'CT Brain+Neck+Chest+Whole Abdomen Plain',
      'CT Brain+Neck+Chest+Whole Abdomen P+C',
      'CT Whole Body Trauma (Pan-CT)',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Oncology patients undergoing baseline TNM cancer staging or RECIST 1.1 chemotherapy response tracking.',
      'Patients with unexplained weight loss, persistent fever (FUO), or suspected hidden malignancy/lymphoma.',
      'High-energy polytrauma patients needing urgent single-pass head-to-pelvis bleeding and fracture clearance.',
      'Multi-system inflammatory, sarcoidosis, or vasculitis evaluations covering neck, chest, abdomen, and pelvis.',
    ],
    sections: [
      {
        heading: 'RECIST 1.1 Oncology Measurement & Single Contrast Bolus',
        body: 'Scanning Neck, Chest, Abdomen, and Pelvis in one carefully staged pass halves total contrast burden compared to separate visits and delivers reproducible target-lesion measurements tracked across therapy cycles.',
      },
      {
        heading: 'Dedicated Emergency Trauma Pan-CT Workflow',
        body: 'Rapid head-to-pelvis polytrauma Pan-CT (₹26,000) maps intracranial bleed, cervical fractures, haemothorax, liver/spleen lacerations, and pelvic ring breaks in under 60 seconds.',
      },
      {
        heading: 'When Whole Body MRI or PET-CT Is Preferred',
        body: 'For asymptomatic preventive screening in healthy individuals, radiation-free Whole Body MRI is safer; for metabolic cancer activity staging, FDG PET-CT complements anatomic Whole Body CT.',
      },
    ],
    preparation: [
      'Fast 4–6 hours before any contrast Whole Body CT / CAP staging scan.',
      'Carry a mandatory recent Serum Creatinine/eGFR report dated within 30 days.',
      'Bring prior oncology CT/PET-CT CDs and biopsy reports for exact RECIST interval comparison.',
      'Inform our desk of any contrast allergy, asthma, pregnancy possibility, or Metformin medication.',
    ],
    faqs: [
      {
        question: 'Is Whole Body CT recommended as a routine annual health checkup?',
        answer: 'No. Because multi-region CT uses ionising X-rays, medical societies recommend reserving Whole Body CT for clinical symptoms, oncology staging, or trauma — not asymptomatic wellness checks.',
      },
      {
        question: 'How long does a full CAP or 4-region CT take?',
        answer: 'Prep and IV placement take 15–30 minutes (longer if oral dye is needed); the continuous multi-region scan itself completes in roughly 20–30 seconds.',
      },
      {
        question: 'Do I pay separately for each organ region?',
        answer: 'No. Multi-region staging bundles (CAP ₹13,300, Neck-CAP ₹16,350, Brain+Neck+Chest+Abd ₹18,150) deliver major savings versus booking standalone scans.',
      },
      {
        question: 'Can Whole Body CT compare tumour shrinkage after chemo?',
        answer: 'Yes. Bring your previous scan CD so our radiologist measures identical target lesions side by side.',
      },
    ],
    relatedSlugs: ['chest-ct-scan', 'abdomen-ct-scan', 'ct-abdomen-pelvis', 'contrast-ct-scan', 'ct-scan'],
    lastReviewed: REVIEWED,
  },

  // 25. Contrast CT Scan
  {
    slug: 'contrast-ct-scan',
    keyword: 'Contrast CT Scan',
    secondaryKeywords: ['CECT scan cost', 'CT with IV contrast', 'non ionic contrast CT', 'contrast dye safety'],
    metaTitle: 'Contrast CT Scan (CECT Non-Ionic Dye) — ₹4,250 | Henotic',
    metaDescription:
      'Safe ACR 2024 non-ionic Contrast-Enhanced CT (CECT) from ₹4,250 (Brain P+C), ₹6,700 (Chest/Neck/One Part) & ₹7,300 (Abdomen). Creatinine/eGFR safety check.',
    h1: 'Contrast-Enhanced CT (CECT) — ACR 2024 Non-Ionic Dye Safety',
    heroSubtitle:
      'Low-osmolar non-ionic iodinated IV/oral contrast CT starting at ₹4,250 (Add-On dye ₹2,500) highlighting tumours, blood vessels, abscesses, and organ enhancement safely.',
    eyebrow: 'CECT Non-Ionic Dye · eGFR Verified · From ₹4,250',
    intro:
      'While plain NCCT visualizes bone, air, bleed, and stones vividly, subtle tumours, vascular clots, abscesses, and inflammatory bowel walls share similar gray shades. Contrast-Enhanced CT (CECT) uses safe low-osmolar non-ionic iodinated dye to illuminate blood-rich lesions dramatically.',
    quickAnswer:
      'Contrast CT (CECT) rates start at ₹4,250 for CT Brain P+C, ₹6,700 for Chest/Neck/One-Part/Orbit/Face P+C, ₹7,300 for Whole Abdomen CECT, and ₹9,100 for Abdomen + Pelvis IV+Oral Contrast. Non-ionic contrast add-on alone is ₹2,500. All CECT exams require 4–6 hour fasting and a recent Serum Creatinine/eGFR report.',
    primaryImage: {
      url: IMG_PREP_PLACEHOLDER(),
      alt: 'Private contrast CT preparation bay with hydration and renal screening desk',
      caption: 'ACR 2024 Iodinated Contrast Safety Screening & IV Prep Bay',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹4,250',
    defaultCategoryFilter: 'All',
    defaultQuickScan: 'CT Brain Plain & Contrast (CECT)',
    highlightedScanNames: [
      'CT Brain Plain & Contrast (CECT)',
      'CT Chest / Thorax with Contrast (CECT)',
      'CT Whole Abdomen with Contrast',
      'CT Abdomen & Pelvis with Contrast',
      'CT Neck P + C',
      'CT Contrast Charges (Non-Ionic Add-On)',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients prescribed CECT Brain, Neck, Chest, Abdomen, Pelvis, Spine, or One-Part Plain + Contrast.',
      'Suspected tumours, metastasis, abscesses, deep infections, pancreatitis, or vascular abnormalities.',
      'Patients needing dynamic dual-contrast (IV + oral) GI or multi-phase liver/kidney imaging.',
      'Individuals upgrading from plain NCCT upon radiologist/physician request (₹2,500 non-ionic add-on).',
    ],
    sections: [
      {
        heading: 'Low-Osmolar Non-Ionic Contrast Media Standards',
        body: 'We strictly use modern non-ionic low-osmolar iodinated contrast agents — far gentler on veins and kidneys and carrying substantially lower nausea or allergic-reaction rates than legacy ionic dyes.',
      },
      {
        heading: 'Serum Creatinine, eGFR & Metformin Governance',
        body: 'Following ACR 2024 Contrast Manual guidelines, every patient undergoes renal eGFR verification, asthma/allergy review, thyroid hyperfunction check, and Metformin post-contrast pause screening before cannula insertion.',
      },
      {
        heading: 'Brief Warm Flush & 15-Minute Post-Scan Hydration',
        body: 'Patients may notice a completely normal 10–15 second warm sensation or mild metallic taste during injection. Extra plain water intake afterwards helps kidneys flush contrast naturally over 24 hours.',
      },
    ],
    preparation: [
      'Fast 4–6 hours from solid foods before your contrast slot (continue sipping plain clear water unless instructed otherwise).',
      'Bring a recent Serum Creatinine/eGFR blood report (or get a rapid same-day blood test at our pathology desk).',
      'Inform staff immediately about any previous CT dye allergy, seafood/iodine sensitivity, asthma, thyroid disease, or Metformin tablets.',
      'Remain 15 minutes post-scan inside the lounge so our team checks cannula removal and comfort.',
    ],
    faqs: [
      {
        question: 'Is IV contrast dye safe for my kidneys?',
        answer: 'Yes in patients with normal kidney function (eGFR >= 45–60 mL/min). That is why a quick Serum Creatinine/eGFR check beforehand ensures complete renal safety.',
      },
      {
        question: 'What if I am allergic to CT contrast dye?',
        answer: 'Mild prior reactions may be managed with physician-prescribed steroid/antihistamine premedication or switching to plain CT / MRI. Severe anaphylaxis history requires specialist alternative imaging.',
      },
      {
        question: 'Why do I feel a sudden warm flush during contrast injection?',
        answer: 'That brief warm sensation in the chest, throat, or groin lasts roughly 15 seconds and is a normal harmless physiological response to iodinated dye entering the bloodstream.',
      },
      {
        question: 'Do breastfeeding mothers need to discard milk after CECT?',
        answer: 'Per ACR 2024 guidelines, less than 0.01% of iodinated IV contrast enters breast milk, so breastfeeding can generally continue safely without interruption.',
      },
    ],
    relatedSlugs: ['ct-scan', 'abdomen-ct-scan', 'ct-angiography', 'ct-urology', 'whole-body-ct-scan'],
    lastReviewed: REVIEWED,
  },

  // 26. Low Dose CT
  {
    slug: 'low-dose-ct',
    keyword: 'Low Dose CT',
    secondaryKeywords: ['ALARA CT scan', 'ultra low dose CT', 'low radiation CT cost', 'LDCT scan'],
    metaTitle: 'Low-Dose CT Scan (ALARA Reduced Radiation) — ₹3,050 | Henotic',
    metaDescription:
      'AERB-aligned Low-Dose CT Scan from ₹3,050 using automated mA modulation & iterative reconstruction. Cuts radiation exposure dramatically with crisp clarity.',
    h1: 'Low-Dose CT Scan — ALARA Radiation-Optimized Imaging',
    heroSubtitle:
      'Automated tube-current modulation and iterative reconstruction slashing X-ray dose substantially for lung screening (₹4,000), limited follow-ups (₹3,050), stones & ENT.',
    eyebrow: 'AERB ALARA Low-Dose · Iterative Recon · From ₹3,050',
    intro:
      'Radiation anxiety shouldn’t delay critical diagnosis. Modern 128-slice Low-Dose CT adapts X-ray beam intensity dynamically slice-by-slice to your exact body contour — preserving sharp diagnostic clarity for lungs, stones, sinuses, and follow-ups at a fraction of older scanner doses.',
    quickAnswer:
      'Low-Dose CT at Henotic Diagnostics starts at ₹3,050 for CT Limited / Extended Follow-Up Study, ₹3,000 for CT PNS Limited, ₹4,000 for Ultra-Low-Dose Lung Cancer Screening (LDCT), and ₹6,050 for Low-Dose CT KUB Stone Protocol — strictly aligned with AERB ALARA radiation safety standards.',
    primaryImage: {
      url: IMG_CONSOLE,
      alt: 'CT technologist calibrating ALARA low-dose tube modulation on shielded console',
      caption: 'Real-Time Automated ALARA Dose Modulation Control Console',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹3,050',
    defaultCategoryFilter: 'Chest, HRCT & Torso',
    defaultQuickScan: 'CT Lung Cancer Screening (Low-Dose Chest CT)',
    highlightedScanNames: [
      'CT Limited Scan / Extended Study',
      'CT PNS Limited',
      'CT Lung Cancer Screening (Low-Dose Chest CT)',
      'CT KUB Plain',
      'CT Scannogram (Orthopaedic Length)',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Preventive lung-screening adults aged 50–80 with smoking history requesting annual LDCT (₹4,000).',
      'Patients needing serial follow-up scans for known pulmonary nodules, kidney stones, or sinus healing.',
      'Younger adults or pediatric referrals requiring strictly minimized radiation exposure per ALARA.',
      'Orthopaedic alignment patients requiring ultra-low-dose CT Scannogram (₹1,500) leg-length measurement.',
    ],
    sections: [
      {
        heading: 'Automated 3D mA Modulation & Iterative Reconstruction',
        body: 'Instead of blasting uniform high X-rays through shoulders and thinner lungs alike, 3D modulation dials power down instantly across air-filled regions while statistical iterative reconstruction eliminates quantum noise digitally.',
      },
      {
        heading: 'Dose Comparison Across Common Low-Dose Studies',
        body: 'LDCT Chest screening typically averages ~1–1.5 mSv (comparable to months of natural background radiation), far below traditional 7 mSv chest CT protocols — balancing safety with confident sub-2 mm nodule sensitivity.',
      },
      {
        heading: 'When Standard-Dose or MRI Is More Appropriate',
        body: 'Deep solid-organ oncology staging requires higher photon flux for subtle liver contrast; conversely, pregnant women and young non-emergency soft-tissue complaints are routed to zero-radiation Ultrasound or 3.0T MRI.',
      },
    ],
    preparation: [
      'Low-dose plain CT scans require zero fasting and zero blood work.',
      'Bring prior CT/X-ray films so your scan covers only the exact target segment without unnecessary repeat coverage.',
      'Inform the technologist if there is any possibility of pregnancy.',
      'Remove dense metallic jewellery or coins inside the scan field so dose modulation is not artificially boosted.',
    ],
    faqs: [
      {
        question: 'Does Low-Dose CT sacrifice diagnostic accuracy?',
        answer: 'No for high-contrast targets like lung nodules, airways, kidney stones, sinuses, and bony follow-ups. Modern iterative reconstruction keeps crisp sharpness at drastically lower X-ray output.',
      },
      {
        question: 'Is every CT scan at Henotic Diagnostics ALARA optimized?',
        answer: 'Yes. All 89 CT protocols are calibrated to AERB-aligned ALARA (As Low As Reasonably Achievable) dose parameters customized by patient size and clinical question.',
      },
      {
        question: 'How safe is a Low-Dose Lung CT compared to natural radiation?',
        answer: 'An ultra-low-dose lung screening CT delivers roughly 1–1.5 mSv — roughly equivalent to 4 to 6 months of normal everyday ambient background radiation.',
      },
      {
        question: 'Do I get a radiation dose report with my scan?',
        answer: 'Yes. CTDIvol and DLP dose metrics are recorded automatically in every study header for transparent physician tracking.',
      },
    ],
    relatedSlugs: ['lung-cancer-screening-ct', 'hrct-chest', 'ct-kub', 'ct-pns', 'ct-scan'],
    lastReviewed: REVIEWED,
  },

  // 27. Lung Cancer Screening CT
  {
    slug: 'lung-cancer-screening-ct',
    keyword: 'Lung Cancer Screening CT',
    secondaryKeywords: ['LDCT lung screening cost', 'smoker lung cancer scan', 'early lung nodule CT', 'low dose chest CT'],
    metaTitle: 'Lung Cancer Screening CT (LDCT) — ₹4,000 | Henotic',
    metaDescription:
      'Preventive Ultra-Low-Dose CT (LDCT) Lung Cancer Screening for ₹4,000. Detects silent early-stage pulmonary nodules in 10 seconds — no dye, no fasting.',
    h1: 'Lung Cancer Screening CT (LDCT) — Early Nodule Detection',
    heroSubtitle:
      'Annual ultra-low-dose chest CT at ₹4,000 (~1–1.5 mSv, zero contrast, 10-second breath-hold) catching tiny treatable Stage-I lung nodules before symptoms appear.',
    eyebrow: 'Preventive LDCT · Ultra-Low Dose · ₹4,000',
    intro:
      'Early lung cancer rarely causes pain or cough until advanced stages, yet Stage-I nodules caught early are highly treatable. Preventive Ultra-Low-Dose CT (LDCT) screens both entire lungs in one breath-hold with Lung-RADS standardized reporting — no needles, no fasting, and minimal radiation.',
    quickAnswer:
      'Preventive Lung Cancer Screening CT (LDCT) costs ₹4,000 (MRP ₹5,600, 29% OFF) at Henotic Diagnostics. Using ultra-low-dose (~1–1.5 mSv) helical 128-slice acquisition without contrast dye, it identifies tiny 2–4 mm pulmonary nodules far earlier than routine chest X-rays, reported using structured ACR Lung-RADS categories.',
    primaryImage: {
      url: IMG_CHEST,
      alt: 'Ultra-low-dose LDCT Lung Cancer Screening thoracic scan visualization',
      caption: 'ACR Lung-RADS Ultra-Low-Dose Pulmonary Nodule Screening CT',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: '₹4,000',
    defaultCategoryFilter: 'Chest, HRCT & Torso',
    defaultQuickScan: 'CT Lung Cancer Screening (Low-Dose Chest CT)',
    highlightedScanNames: [
      'CT Lung Cancer Screening (Low-Dose Chest CT)',
      'HRCT Chest / Thorax Plain',
      'CT Chest Plain',
      'CT Coronary Calcium Score',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Current or former smokers (especially aged 50–80 with 20+ pack-year history, or quit within the last 15 years).',
      'Non-smokers with long-term passive smoke exposure, urban air-pollution risk, or occupational dust/asbestos exposure.',
      'Adults with strong family history of lung cancer seeking preventive baseline screening.',
      'Patients monitoring previously detected tiny benign lung nodules for annual stability.',
    ],
    sections: [
      {
        heading: 'Structured ACR Lung-RADS 1–4B Risk Categorization',
        body: 'Every screening LDCT assigns a clear Lung-RADS score tracking exact nodule size, solid vs ground-glass density, calcification pattern, and growth rate — eliminating vague wording and guiding next-step timing cleanly.',
      },
      {
        heading: 'Also Flags Silent Coronary Calcium & Emphysema',
        body: 'Without extra scan time or dye, the same chest dataset documents incidental coronary artery calcification, emphysema severity, and thoracic aortic enlargement — multiplying preventive value.',
      },
      {
        heading: 'Proven Early-Stage Survival Advantage Over X-Ray',
        body: 'Large international trials (NLST & NELSON) demonstrated 20–24% lower lung-cancer mortality with annual LDCT screening versus chest radiographs because tiny nodules hiding behind heart or ribs are never missed.',
      },
    ],
    preparation: [
      'No fasting, no IV line, and no blood test required before LDCT screening.',
      'Remove necklaces, chest chains, and metallic shirt buttons before entering the open gantry.',
      'Practice one calm deep breath-hold lasting roughly 8–10 seconds.',
      'Bring prior chest X-rays or old LDCT/HRCT CDs so nodule stability can be compared precisely.',
    ],
    faqs: [
      {
        question: 'How often should eligible adults take an LDCT Lung Screening scan?',
        answer: 'High-risk adults (such as long-term smokers aged 50–80) typically repeat LDCT once a year, or sooner if Lung-RADS notes a nodule needing 3- or 6-month stability check.',
      },
      {
        question: 'If LDCT finds a small nodule, does that mean cancer?',
        answer: 'No! Over 90% of tiny lung nodules found on screening are benign scars, granulomas, or old healed infections. Structured Lung-RADS follow-up safely distinguishes stable benign spots from growing ones.',
      },
      {
        question: 'Do I have to quit smoking before taking an LDCT?',
        answer: 'No — active smokers are actually among the highest-benefit candidates for screening. Our desk encourages combining screening with cessation support from your physician.',
      },
      {
        question: 'Can I bundle LDCT with a Coronary Calcium Score?',
        answer: 'Yes. Many preventive heart-and-lung checkups pair LDCT (₹4,000) with ECG-gated Coronary Calcium Score (₹7,000) during a single short visit.',
      },
    ],
    relatedSlugs: ['low-dose-ct', 'hrct-chest', 'chest-ct-scan', 'cardiac-ct-scan', 'ct-scan'],
    lastReviewed: REVIEWED,
  },
];

// Local helper expressions hoisted cleanly so TS sees literal CDN URLs
function IMG_PREP_PLACEHOLDER() {
  return CT_IMAGES.ctPrepRoom;
}
function IMG_PATIENT_PLACEHOLDER() {
  return CT_IMAGES.ctPatientAssistance;
}

export interface CtCorePillarLink {
  slug: string;
  keyword: string;
  href: string;
  startingPriceLabel: string;
  defaultCategoryFilter: 'All' | CtCategoryKey;
  shortDesc: string;
}

export const CT_CORE_PILLAR_LINKS: CtCorePillarLink[] = STATIC_CT_PAGES.map((p) => ({
  slug: p.slug,
  keyword: p.keyword,
  href: `/services/ct-scans/${p.slug}`,
  startingPriceLabel: p.startingPriceLabel,
  defaultCategoryFilter: p.defaultCategoryFilter,
  shortDesc: p.heroSubtitle,
}));
