import type { MriPageContent } from './types';
import { MRI_IMAGES } from './data';

export const MRI_HERO_SERP_IMAGE = MRI_IMAGES.heroWideBanner;

const BASE_PREP = [
  'Carry the referring doctor’s prescription, photo ID, and any previous MRI/CT/X-ray reports and films.',
  'Remove watches, jewellery, hairpins, belts, coins, hearing aids, and metallic accessories before entering Zone IV.',
  'Disclose pacemakers, cochlear implants, aneurysm clips, orthopaedic screws, stents, or metal fragments during pre-scan screening.',
  'For contrast MRI or abdominal/MRCP exams, follow any fasting or recent serum creatinine/eGFR instructions confirmed at booking.',
];

const BASE_LAST_REVIEWED = '2026-12-24';

export const STATIC_MRI_PAGES: MriPageContent[] = [
  // 1. PRIMARY PILLAR (ONLY pillar with L4 Macro-Hubs & 349 localities)
  {
    slug: 'mri-scan',
    keyword: 'MRI Scan',
    secondaryKeywords: [
      '3T MRI Scan',
      'Contrast MRI',
      'Wide Bore MRI',
      'MRI Scan Cost',
      'MRI Scan Near Me',
      'Non-Ionising Magnetic Resonance Imaging',
    ],
    metaTitle: 'MRI Scan (3T Wide-Bore) — 92 Scans & Rates | Henotic',
    metaDescription:
      'Book 3.0 Tesla wide-bore MRI Scan from ₹7,700 (MRP ₹10,000 · 23% OFF). Plain & contrast MRI across Brain, Spine, Joints & Body with MD/FRCR reporting.',
    h1: '3.0 Tesla Wide-Bore MRI Scan — Types, Official Rates & Booking',
    heroSubtitle:
      'Non-ionising magnetic resonance imaging across Brain & Head, Spine, Joints & MSK, and Abdomen & Pelvis — transparent 92-scan official tariff directory with mandatory implant safety screening.',
    eyebrow: '3.0 Tesla Wide-Bore MRI · 0 mSv Radiation · 92 Official Scans',
    intro:
      'Henotic Diagnostics coordinates wide-bore 3.0 Tesla MRI examinations across Mumbai, Navi Mumbai, Thane, Pune, and Raigad. Standard single-region plain scans begin at ₹7,700 (indicative MRP ₹10,000, 23% OFF), with intravenous gadolinium contrast added strictly when clinically requested and cleared for renal safety.',
    quickAnswer:
      'An MRI Scan (Magnetic Resonance Imaging) uses a strong magnetic field and radiofrequency waves (0 mSv radiation) to produce detailed multi-planar images of soft tissues, brain, spine, joints, and organs. Standard plain MRI scans start at ₹7,700 (MRP ₹10,000 · 23% OFF), contrast add-on is ₹3,000, and Whole Body MRI is ₹27,000.',
    primaryImage: {
      url: MRI_IMAGES.heroWideBanner,
      alt: '3.0 Tesla wide-bore MRI scanner suite at Henotic Diagnostics',
      caption: 'Wide-bore 3.0 Tesla non-ionising MRI suite with ambient comfort lighting.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹7,700',
    defaultCategoryFilter: 'All',
    defaultQuickScan: 'MRI Brain Plain',
    highlightedScanNames: [
      'MRI Brain Plain',
      'MRI Brain with Contrast',
      'MRI Lumbosacral Spine',
      'MRI Right Knee Plain',
      'MRI MRCP',
      'MRI Multiparametric Prostate with Contrast',
      'MRI Cardiac',
      'Whole Body MRI Plain',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients prescribed plain or contrast MRI by a neurologist, orthopaedician, physician, or surgeon.',
      'Individuals needing 0 mSv soft-tissue evaluation without CT or X-ray radiation exposure.',
      'Patients seeking wide-bore comfort options, acoustic cushions, and verified pre-scan implant clearance.',
      'Families comparing transparent official rates across 92 Brain, Spine, Joint, and Body MRI protocols.',
    ],
    sections: [
      {
        heading: 'Plain MRI vs Contrast MRI Protocols',
        body: 'Most diagnostic questions — routine headache, slip disc, ACL/meniscus injury, and simple joint pain — are answered completely with a Plain MRI (from ₹7,700). Intravenous gadolinium contrast (+₹3,000 add-on, e.g., Brain Contrast ₹10,700) is administered only when clinically indicated to evaluate tumours, infection, demyelination, post-operative scarring, or multiparametric prostate enhancement after renal safety verification.',
      },
      {
        heading: '92-Examination Official MRI Tariff Transparency',
        body: 'Single-region plain studies across Brain, Spine, Joints, and Abdomen/Pelvis start at ₹7,700 (indicative MRP ₹10,000). Bundled and advanced protocols include LS Spine + Whole Spine Screening (₹10,200), Both Hip Plain (₹13,500), MP Prostate with Contrast (₹11,500), Whole Spine Dedicated (₹23,100), Cardiac MRI (₹25,000), and Whole Body MRI Plain (₹27,000).',
      },
      {
        heading: 'ACR 2024 MR Safety & FRCR/MD Clinical Reporting',
        body: 'Every patient completes mandatory pre-scan implant, metal, pregnancy, and kidney-safety screening prior to entering Zone IV. Multi-planar sequences are supervised continuously by qualified technologists and reported by senior consultant radiologists Dr. Prathibha Patil (FRCR UK, MD, DNB) and Dr. Amulya Patil (MD, DNB).',
      },
    ],
    preparation: BASE_PREP,
    faqs: [
      {
        question: 'What is the starting cost of a 3.0T MRI Scan?',
        answer:
          'Standard single-region plain MRI examinations start at ₹7,700 (indicative MRP ₹10,000, 23% OFF). Intravenous contrast add-on is ₹3,000, making most contrast single-region exams ₹10,700.',
      },
      {
        question: 'When is Contrast MRI required instead of Plain MRI?',
        answer:
          'Contrast MRI is ordered when your doctor needs sharper differentiation of blood-supply patterns — such as tumours, infections, inflammatory plaques, post-op scar vs disc recurrence, or multiparametric prostate staging.',
      },
      {
        question: 'Is MRI available as a home service?',
        answer:
          'No. High-field MRI scanners require magnetically shielded Zone IV suites, controlled cryogenic infrastructure, and continuous technologist monitoring. All MRI scans are strictly in-center.',
      },
      {
        question: 'How long does an average MRI appointment take?',
        answer:
          'Most plain single-region MRI scans take 15–30 minutes on the table. Allow 45–60 minutes total for check-in, implant safety screening, changing, and positioning.',
      },
      {
        question: 'Can claustrophobic patients comfortably complete a wide-bore MRI?',
        answer:
          'Yes — wider 70 cm gantry geometry, ambient lighting, ergonomic cushions, acoustic protection, and two-way intercom supervision noticeably ease anxiety. Tell the desk ahead of time if you experience claustrophobia.',
      },
      {
        question: 'What happens if I have a pacemaker or metallic implant?',
        answer:
          'Bring the exact implant card or surgical summary before booking. MRI-safe and MRI-conditional implants can often proceed under strict protocols; older non-conditional devices require alternate imaging such as CT or ultrasound.',
      },
    ],
    relatedSlugs: ['mri-brain', 'mri-spine', 'mri-knee', 'mri-mrcp', 'mri-prostate', 'whole-body-mri'],
    lastReviewed: BASE_LAST_REVIEWED,
  },

  // 2. MRI BRAIN & HEAD
  {
    slug: 'mri-brain',
    keyword: 'MRI Brain',
    secondaryKeywords: ['Brain MRI', 'MRI Brain Screening', 'MRI Brain Plain', 'MRI Brain Contrast', 'Epilepsy MRI', 'Stroke Protocol MRI'],
    metaTitle: 'MRI Brain (Plain, Contrast & Screening) | Henotic',
    metaDescription:
      'High-resolution 3.0T MRI Brain Plain (₹7,700), Contrast (₹10,700), Stroke Protocol (₹9,000) & Brain Screening (₹5,500) with FRCR neuroradiologist review.',
    h1: 'MRI Brain — Plain, Contrast, Stroke & Epilepsy Protocols',
    heroSubtitle:
      'Zero-radiation 3.0 Tesla neuroimaging mapping cerebral parenchyma, ventricles, posterior fossa, diffusion restriction, and intracranial vessels with sub-millimetre clarity.',
    eyebrow: 'Neuroradiology · 0 mSv Radiation · Plain & Contrast',
    intro:
      'MRI Brain is the gold-standard non-ionising diagnostic examination for persistent headaches, vertigo, seizures, suspected stroke, memory decline, trauma follow-up, and intracranial lesions. Tailored sequences span quick Brain Screening (₹5,500), diagnostic MRI Brain Plain (₹7,700), dedicated Stroke/Epilepsy protocols, and dynamic Contrast studies (₹10,700).',
    quickAnswer:
      'MRI Brain Plain costs ₹7,700 (MRP ₹10,000 · 23% OFF), MRI Brain with Contrast costs ₹10,700, Stroke Protocol is ₹9,000, and limited MRI Brain Screening is ₹5,500. High-field 3T imaging detects early ischemia, demyelination, micro-bleeds, and tumours clearly with zero X-ray radiation.',
    primaryImage: {
      url: MRI_IMAGES.brainAnatomy,
      alt: '3.0 Tesla MRI Brain and head diagnostic imaging anatomy',
      caption: 'High-field multi-planar brain MRI highlighting cortex, white matter, and brainstem.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹5,500',
    defaultCategoryFilter: 'Brain & Head',
    defaultQuickScan: 'MRI Brain Plain',
    highlightedScanNames: [
      'MRI Brain Plain',
      'MRI Brain with Contrast',
      'MRI Brain Stroke Protocol',
      'MRI Brain Epilepsy Protocol',
      'MRI Brain Screening',
      'MRI Brain with Angiography',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients experiencing new-onset severe headache, persistent vertigo, diplopia, or unexplained fainting.',
      'Suspected acute stroke, TIA, numbness, facial droop, or slurred speech requiring DWI/ADC mapping.',
      'Seizure or epilepsy workups needing thin-section hippocampal coronal FLAIR and 3D T1 imaging.',
      'Follow-up evaluation of known brain lesions, demyelinating plaques, or post-neurosurgical sites.',
    ],
    sections: [
      {
        heading: 'Choosing Between Brain Screening, Plain & Contrast MRI',
        body: 'MRI Brain Screening (₹5,500) provides a rapid baseline T2/FLAIR/DWI overview. Diagnostic MRI Brain Plain (₹7,700) adds comprehensive multi-planar sequences for full neurological assessment. Contrast MRI (₹10,700) is chosen when evaluating infection, metastasis, pituitary microadenoma, or active MS plaques.',
      },
      {
        heading: 'Dedicated Stroke, Epilepsy & Spectroscopy Sequences',
        body: 'Beyond routine neuro-scans, 3.0T protocols include rapid acute Stroke DWI/SWI/MRA (₹9,000), Epilepsy Hippocampal Mapping (₹9,200), CSF Flow Study (₹9,800), and MR Spectroscopy (₹12,000) to analyse metabolic ratios inside focal brain lesions non-invasively.',
      },
      {
        heading: 'Neuroradiologist Reporting & Head-Coil Comfort',
        body: 'Lightweight open head coils allow unobstructed breathing and clear mirror/intercom sightlines while minimising motion artefacts. All neuro studies undergo structured interpretation under Dr. Prathibha Patil (MBBS, MD, DNB, FRCR UK).',
      },
    ],
    preparation: BASE_PREP,
    faqs: [
      {
        question: 'What is the price of MRI Brain Plain vs Contrast?',
        answer:
          'MRI Brain Plain is ₹7,700 (indicative MRP ₹10,000), MRI Brain with Contrast is ₹10,700, MRI Brain Stroke Protocol is ₹9,000, and limited MRI Brain Screening is ₹5,500.',
      },
      {
        question: 'Is fasting needed for a plain Brain MRI?',
        answer:
          'No fasting is required for a plain MRI Brain. If contrast is ordered, a light fast of 3–4 hours and a recent serum creatinine report may be advised.',
      },
      {
        question: 'Can MRI Brain detect a migraine cause or small stroke?',
        answer:
          'Diffusion-weighted MRI (DWI) detects acute ischemic stroke within minutes of onset and rules out secondary causes of severe migraine such as lesions, venous thrombosis, or aneurysms.',
      },
      {
        question: 'Are dental braces or fillings safe for Brain MRI?',
        answer:
          'Routine modern fillings and fixed retainers are generally MRI-safe though braces can create local image distortion near the mouth/sinuses. Inform the technologist during check-in.',
      },
      {
        question: 'How long does an MRI Brain scan take?',
        answer:
          'A standard plain MRI Brain takes approximately 15–20 minutes. Adding MRA, MRV, spectroscopy, or IV contrast extends total scanner time to 25–40 minutes.',
      },
      {
        question: 'When will I receive my Brain MRI report?',
        answer:
          'Digital film links and structured radiologist PDF reports are typically shared the same day, with priority relay for urgent acute stroke requests.',
      },
    ],
    relatedSlugs: ['mri-scan', 'mri-head-neck-ent', 'mri-angiography', 'mri-spine'],
    lastReviewed: BASE_LAST_REVIEWED,
  },

  // 3. MRI SPINE
  {
    slug: 'mri-spine',
    keyword: 'MRI Spine',
    secondaryKeywords: ['Spine MRI', 'Cervical Spine MRI', 'Lumbar Spine MRI', 'Whole Spine MRI', 'Sciatica MRI', 'Slip Disc Scan'],
    metaTitle: 'MRI Spine — Cervical, Lumbar & Whole Spine | Henotic',
    metaDescription:
      'Book 3.0T MRI Cervical, Dorsal, Lumbosacral (₹7,700), LS + Whole Spine Screening (₹10,200) or Dedicated Whole Spine MRI (₹23,100) with MD reporting.',
    h1: 'MRI Spine — Cervical, Dorsal, Lumbar & Whole Spine',
    heroSubtitle:
      'High-definition vertebral, intervertebral disc, spinal cord, and nerve-root mapping for neck pain, sciatica, slip disc, canal stenosis, and myelopathy — zero X-ray radiation.',
    eyebrow: 'Spinal Imaging · Disc & Nerve Root Clarity · 0 mSv',
    intro:
      'MRI Spine delivers unmatched soft-tissue contrast across cervical (C1–C7), dorsal/thoracic (D1–D12), and lumbosacral (L1–S1) levels without exposing the spine to ionising radiation. Choose focused single-region studies (₹7,700), LS Spine with Whole Spine Screening (₹10,200), or full dedicated Whole Spine MRI (₹23,100).',
    quickAnswer:
      'Single-region MRI Cervical, Dorsal, or Lumbosacral Spine Plain costs ₹7,700 (MRP ₹10,000 · 23% OFF). Adding Whole Spine Screening costs ₹2,500 (₹10,200 total), while Dedicated Whole Spine MRI costs ₹23,100.',
    primaryImage: {
      url: MRI_IMAGES.spineAnatomy,
      alt: '3.0 Tesla MRI Spine vertebral column cervical dorsal lumbar anatomy',
      caption: 'Multi-level sagittal and axial MRI evaluating discs, spinal cord, and neural foramina.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹7,700',
    defaultCategoryFilter: 'Spine',
    defaultQuickScan: 'MRI Lumbosacral Spine',
    highlightedScanNames: [
      'MRI Lumbosacral Spine',
      'MRI Lumbosacral Spine with Whole Spine Screening',
      'MRI Cervical Spine Plain',
      'MRI Dorsal Spine Plain',
      'MRI Whole Spine Dedicated',
      'Whole Spine Screening (Add-On)',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients with radiating lower back pain, sciatica, numbness, or leg weakness.',
      'Neck stiffness radiating down the shoulders or arms suggesting cervical disc bulge.',
      'Persistent mid-back pain, suspected vertebral compression, TB spine, or ankylosing spondylitis.',
      'Oncology or neurological patients requiring Whole Spine Screening or dedicated three-region evaluation.',
    ],
    sections: [
      {
        heading: 'Cervical vs Dorsal vs Lumbosacral Spine MRI',
        body: 'Cervical Spine MRI evaluates neck pain, arm tingling, and cord compression (C1–C7). Dorsal Spine MRI covers mid-back thoracic compression or myelitis (D1–D12). Lumbosacral Spine MRI investigates lower back pain, slip disc (L4–L5 / L5–S1), sciatica, and canal stenosis.',
      },
      {
        heading: 'Whole Spine Screening Add-On vs Dedicated Whole Spine',
        body: 'The ₹2,500 Whole Spine Screening add-on provides rapid sagittal overview images of remaining segments alongside a primary spine MRI (total ₹10,200). Dedicated Whole Spine MRI (₹23,100) acquires full high-resolution sagittal AND axial slices across all three spinal zones.',
      },
      {
        heading: 'Post-Operative & Implant Clearance',
        body: 'If you have titanium rods, cages, or pedicle screws, share your surgical discharge card prior to booking. Titanium orthopaedic hardware is generally MRI-conditional; contrast sequences help separate recurrent disc herniation from epidural scarring.',
      },
    ],
    preparation: BASE_PREP,
    faqs: [
      {
        question: 'How much does a Lumbar or Cervical Spine MRI cost?',
        answer:
          'MRI Cervical Spine Plain, Dorsal Spine Plain, and Lumbosacral Spine Plain are ₹7,700 each (indicative MRP ₹10,000, 23% OFF).',
      },
      {
        question: 'What is the difference between Whole Spine Screening and Dedicated Whole Spine?',
        answer:
          'Whole Spine Screening (₹2,500 add-on) is a rapid sagittal survey added to one primary spine scan (₹10,200 total). Dedicated Whole Spine MRI (₹23,100) performs full axial and sagittal diagnostic imaging across cervical, dorsal, and lumbar segments.',
      },
      {
        question: 'Can I undergo a Spine MRI with titanium screws or plates?',
        answer:
          'Most modern titanium spinal implants are MRI-conditional, though metallic susceptibility can cause mild local artefact. Always bring your surgical record or implant card for pre-scan verification.',
      },
      {
        question: 'Does MRI show pinched nerves and slip discs better than X-ray?',
        answer:
          'Yes — X-rays visualize bony alignment only. MRI directly displays intervertebral discs, herniations, spinal cord oedema, and compressed nerve roots without radiation.',
      },
      {
        question: 'How long does an LS Spine MRI take?',
        answer:
          'A plain single-region spine scan takes roughly 15–20 minutes. Dedicated Whole Spine MRI takes 35–45 minutes.',
      },
      {
        question: 'Do I need contrast for a routine slip disc MRI?',
        answer:
          'No. Uncomplicated slip disc and sciatica are evaluated fully with plain MRI. Contrast is usually reserved for post-operative scar differentiation, infection, or suspected tumours.',
      },
    ],
    relatedSlugs: ['mri-scan', 'mri-joints-msk', 'mri-brain', 'whole-body-mri'],
    lastReviewed: BASE_LAST_REVIEWED,
  },

  // 4. MRI HEAD, NECK & ENT
  {
    slug: 'mri-head-neck-ent',
    keyword: 'MRI Pituitary, Orbit, Sinus & Neck',
    secondaryKeywords: ['MRI Neck', 'MRI Pituitary', 'MRI Orbit', 'MRI Face', 'MRI Paranasal Sinus', 'MRI ENT'],
    metaTitle: 'MRI Pituitary, Orbit, PNS, Face & Neck | Henotic',
    metaDescription:
      'High-resolution 3.0T MRI Pituitary (₹8,500), Orbit, Paranasal Sinus (PNS), Face & Soft Tissue Neck (₹7,700) — thin-slice ENT & neuro-endocrine imaging.',
    h1: 'MRI Pituitary, Orbit, Paranasal Sinus, Face & Neck',
    heroSubtitle:
      'Dedicated thin-section 3.0T imaging for optic nerves, pituitary microadenomas, sinonasal masses, salivary glands, inner ear cranial nerves, and cervical lymph nodes.',
    eyebrow: 'ENT & Neuro-Endocrine MRI · Thin-Slice 3.0T',
    intro:
      'Complex skull-base, orbital, sinonasal, and deep-neck anatomy demands sub-millimetre soft-tissue contrast that X-ray or routine brain MRI cannot resolve. Our dedicated ENT and neuro-endocrine protocols cover Pituitary, Orbit, PNS, Face/Neck, TMJ, Inner Ear/IAM, and Brachial Plexus.',
    quickAnswer:
      'Dedicated MRI Orbit, Paranasal Sinus (PNS), and Face/Soft Tissue Neck Plain cost ₹7,700 each (contrast ₹10,700). High-resolution MRI Pituitary Protocol Plain costs ₹8,500 (dynamic contrast ₹11,500), and bilateral TMJ costs ₹9,000.',
    primaryImage: {
      url: MRI_IMAGES.brainAnatomy,
      alt: 'High-resolution 3.0T MRI head neck pituitary orbit and sinus imaging',
      caption: 'Thin-section skull-base and neck MRI evaluating pituitary, orbits, sinuses, and glands.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹7,700',
    defaultCategoryFilter: 'Brain & Head',
    defaultQuickScan: 'MRI Brain with Pituitary Protocol Plain',
    highlightedScanNames: [
      'MRI Brain with Pituitary Protocol Plain',
      'MRI Brain with Pituitary Protocol Contrast',
      'MRI Orbit Plain',
      'MRI Paranasal Sinus (PNS) Plain',
      'MRI Face / Soft Tissue Neck Plain',
      'MRI Brain with Inner Ear / IAM Plain',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Elevated prolactin, hormone imbalance, or visual field defects requiring sellar/pituitary mapping.',
      'Vision pain, optic neuritis, proptosis, or suspected orbital mass needing fat-suppressed orbit MRI.',
      'Chronic sinusitis, suspected fungal sinus disease, or skull-base extension needing PNS MRI.',
      'Parotid, salivary gland, tongue, pharynx, or deep-neck lumps needing soft-tissue neck staging.',
    ],
    sections: [
      {
        heading: 'Dynamic Contrast Pituitary & Sellar Protocol',
        body: 'Microadenomas measuring only 2–4 mm require thin 2 mm dynamic coronal sequences acquired immediately after gadolinium injection. Our pituitary protocol (₹8,500 plain / ₹11,500 dynamic contrast) maps the gland, infundibulum, optic chiasm, and cavernous sinuses accurately.',
      },
      {
        heading: 'Orbit, Sinus (PNS) & Cranial Nerve IAM Imaging',
        body: 'Fat-suppressed orbital MRI distinguishes thyroid eye disease, optic neuritis, and tumours with zero eye-lens radiation. PNS MRI clarifies soft-tissue vs fluid retention inside sinuses, while 3D FIESTA/CISS IAM sequences trace the 7th and 8th cranial nerves for tinnitus or asymmetric hearing loss.',
      },
      {
        heading: 'Head & Neck Soft-Tissue & Parotid Evaluation',
        body: 'Dedicated multi-channel surface coils delineate parotid, submandibular, thyroid, pharyngeal, and nodal planes for surgical and oncology planning — plus bilateral dynamic open/closed TMJ sequences for jaw clicking or locking.',
      },
    ],
    preparation: BASE_PREP,
    faqs: [
      {
        question: 'Why does MRI Pituitary cost slightly more than a plain Brain MRI?',
        answer:
          'Pituitary MRI uses ultra-thin sellar sequences in addition to a survey brain screen. Plain is ₹8,500 and dynamic post-contrast is ₹11,500.',
      },
      {
        question: 'Should I remove eye makeup before an MRI Orbit?',
        answer:
          'Yes — metallic pigments in mascara, eyeliner, or eyeshadow can cause orbital image distortion or slight warmth. Remove all facial/eye makeup prior to arrival.',
      },
      {
        question: 'Is MRI better than CT for Paranasal Sinus (PNS)?',
        answer:
          'CT PNS is better for fine bony sinus walls prior to routine FESS surgery. MRI PNS excels when assessing soft-tissue masses, fungal invasion, mucoceles, or orbital/brain extension without radiation.',
      },
      {
        question: 'What does MRI Neck cover?',
        answer:
          'MRI Soft Tissue Neck evaluates the nasopharynx, oropharynx, larynx, parotid/submandibular salivary glands, deep neck spaces, and cervical lymph nodes.',
      },
      {
        question: 'Do I need to swallow still during a Neck MRI?',
        answer:
          'Technologists give short gentle breathing instructions between image blocks so swallowing motion is minimised for crisp diagnostic frames.',
      },
      {
        question: 'Is TMJ MRI performed with mouth open and closed?',
        answer:
          'Yes — bilateral TMJ MRI (₹9,000) acquires both closed-mouth and graded open-mouth dynamic views to assess articular disc reduction and condylar glide.',
      },
    ],
    relatedSlugs: ['mri-brain', 'mri-scan', 'mri-angiography', 'mri-spine'],
    lastReviewed: BASE_LAST_REVIEWED,
  },

  // 5. MRI KNEE
  {
    slug: 'mri-knee',
    keyword: 'MRI Knee',
    secondaryKeywords: ['Knee MRI', 'ACL Tear MRI', 'Meniscus Tear MRI', 'Sports Injury Knee Scan', 'Both Knees MRI'],
    metaTitle: 'MRI Knee (ACL, Meniscus & Cartilage) | Henotic',
    metaDescription:
      'Dedicated 3.0T coil MRI Right/Left Knee Plain (₹7,700) or Both Knees (₹13,500). High-clarity ACL, PCL, meniscus, MCL/LCL & articular cartilage evaluation.',
    h1: 'MRI Knee — ACL, Meniscus, Ligament & Cartilage Imaging',
    heroSubtitle:
      'Dedicated phased-array knee coil 3.0T MRI resolving partial vs complete ACL/PCL tears, meniscal bucket-handle injuries, marrow bruising, and early osteoarthritis with 0 mSv radiation.',
    eyebrow: 'Sports & Ortho MRI · Dedicated Knee Coil · 0 mSv',
    intro:
      'A twisting sports injury, persistent knee locking, swelling, or unexplained joint pain requires high-resolution ligament and cartilage imaging. Dedicated 3.0T knee coils produce razor-sharp sagittal, coronal, and axial slices in 15–20 minutes with zero radiation exposure.',
    quickAnswer:
      'MRI Right Knee Plain or Left Knee Plain costs ₹7,700 (MRP ₹10,000 · 23% OFF), MRI Both Knees Plain costs ₹13,500, and contrast-enhanced knee MRI is ₹10,700. It accurately detects ACL, PCL, meniscal, MCL/LCL tears, and bone marrow oedema.',
    primaryImage: {
      url: MRI_IMAGES.jointsAnatomy,
      alt: '3.0 Tesla MRI Knee joint ligaments meniscus and cartilage imaging',
      caption: 'Dedicated high-field musculoskeletal coil MRI assessing knee ligaments and meniscus.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹7,700',
    defaultCategoryFilter: 'Joints',
    defaultQuickScan: 'MRI Right Knee Plain',
    highlightedScanNames: [
      'MRI Right Knee Plain',
      'MRI Left Knee Plain',
      'MRI Both Knees Plain',
      'MRI Right Knee with Contrast',
      'MRI Leg / Calf Plain',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Athletes and active adults after twisting, pivoting, or impact sports injuries.',
      'Patients experiencing knee instability, giving way, catching, or mechanical locking.',
      'Persistent joint swelling, Baker’s cyst, patellar tracking pain, or occult fracture suspicion.',
      'Pre-operative arthroscopy planning or post-ACL reconstruction integrity check.',
    ],
    sections: [
      {
        heading: 'Ligament, Meniscus & Cartilage Precision at 3.0T',
        body: 'Dedicated knee coils visualise the anterior and posterior cruciate ligaments (ACL/PCL), medial/lateral menisci, collateral ligaments, quadriceps/patellar tendons, and full-thickness articular cartilage — helping orthopaedic surgeons decide clearly between physiotherapy and arthroscopic repair.',
      },
      {
        heading: 'Single Knee vs Both Knees Tariff',
        body: 'Unilateral MRI Right Knee or Left Knee Plain is ₹7,700 (MRP ₹10,000 · 23% OFF). Bilateral MRI Both Knees Plain is priced at ₹13,500 in a single streamlined visit when bilateral osteoarthritis or comparative ligament imaging is prescribed.',
      },
      {
        heading: 'Comfortable Feet-First Positioning',
        body: 'For most patients, knee MRI is performed feet-first so your head and upper body remain outside or at the edge of the wide-bore gantry — markedly reducing claustrophobia.',
      },
    ],
    preparation: BASE_PREP,
    faqs: [
      {
        question: 'Does my head go inside the tunnel during a Knee MRI?',
        answer:
          'No for most adults — Knee MRI is performed feet-first, keeping your head near the open end or completely outside the wide-bore gantry.',
      },
      {
        question: 'What is the cost of MRI Knee for one vs both knees?',
        answer:
          'One knee (Right or Left Plain) costs ₹7,700 (indicative MRP ₹10,000). Both knees in a single appointment cost ₹13,500.',
      },
      {
        question: 'Can MRI Knee confirm a meniscus tear vs ligament sprain?',
        answer:
          'Yes — 3.0T MRI reliably grades meniscal tears (Grade 1–3) and differentiates partial vs complete ACL/PCL/MCL/LCL tears plus associated bone bruises.',
      },
      {
        question: 'Do I need contrast for a routine ACL or sports knee injury?',
        answer:
          'No. Sports injuries, meniscus tears, and cartilage checks are performed completely as Plain MRI without injections.',
      },
      {
        question: 'How long does a Knee MRI take?',
        answer:
          'Approximately 15–20 minutes for one knee, or 30–35 minutes when scanning both knees.',
      },
      {
        question: 'Should I remove knee braces or metallic supports?',
        answer:
          'Yes — hinged braces, copper sleeves, and metallic straps must be removed before scanning. Soft cushioned positioning pads hold the knee comfortably still.',
      },
    ],
    relatedSlugs: ['mri-shoulder', 'mri-joints-msk', 'mri-spine', 'mri-scan'],
    lastReviewed: BASE_LAST_REVIEWED,
  },

  // 6. MRI SHOULDER
  {
    slug: 'mri-shoulder',
    keyword: 'MRI Shoulder',
    secondaryKeywords: ['Shoulder MRI', 'Rotator Cuff MRI', 'Labral Tear MRI', 'Shoulder MR Arthrogram', 'Frozen Shoulder MRI'],
    metaTitle: 'MRI Shoulder (Rotator Cuff & Labrum) | Henotic',
    metaDescription:
      'Dedicated 3.0T MRI Right/Left Shoulder Plain (₹7,700), Both Shoulders (₹13,500) & MR Arthrogram (₹12,500) — rotator cuff, SLAP & impingement clarity.',
    h1: 'MRI Shoulder — Rotator Cuff, Labrum & Arthrogram',
    heroSubtitle:
      'High-resolution shoulder coil MRI mapping supraspinatus tears, biceps tendinopathy, glenoid labrum instability, adhesive capsulitis, and acromioclavicular impingement.',
    eyebrow: 'Upper-Limb Ortho MRI · Rotator Cuff & SLAP · 0 mSv',
    intro:
      'Overhead pain, night aching, weakness lifting the arm, or recurrent shoulder dislocation requires multi-planar tendon and labral resolution. Our 3.0T shoulder studies cover unilateral plain MRI (₹7,700), bilateral shoulders (₹13,500), and specialist MR Arthrogram (₹12,500) for subtle instability.',
    quickAnswer:
      'MRI Right Shoulder Plain or Left Shoulder Plain costs ₹7,700 (MRP ₹10,000 · 23% OFF). Both Shoulders Plain costs ₹13,500, and Shoulder MR Arthrogram costs ₹12,500 for subtle labral or SLAP tear mapping.',
    primaryImage: {
      url: MRI_IMAGES.jointsAnatomy,
      alt: '3.0 Tesla MRI Shoulder rotator cuff tendons and labrum imaging',
      caption: 'High-resolution shoulder coil imaging evaluating cuff tendons, labrum, and bursa.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹7,700',
    defaultCategoryFilter: 'Joints',
    defaultQuickScan: 'MRI Right Shoulder Plain',
    highlightedScanNames: [
      'MRI Right Shoulder Plain',
      'MRI Left Shoulder Plain',
      'MRI Both Shoulders Plain',
      'MRI Shoulder MR Arthrogram',
      'MRI Brachial Plexus Plain',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Pain lifting the arm overhead or sleeping on the affected shoulder (suspected rotator cuff tear).',
      'Young athletes with recurrent shoulder dislocation or throwing-sport SLAP/Bankart injury.',
      'Stiff, restricted range of motion indicating frozen shoulder (adhesive capsulitis) or bursitis.',
      'Persistent pain following fall on outstretched arm with normal X-ray films.',
    ],
    sections: [
      {
        heading: 'Plain Shoulder MRI vs MR Arthrogram',
        body: 'Plain 3.0T Shoulder MRI (₹7,700) accurately diagnoses full-thickness and most partial rotator cuff tears, impingement, and bursitis. When subtle labral detachment or SLAP lesions are suspected after dislocation, MR Arthrogram (₹12,500) gently distends the capsule for maximal labral edge separation.',
      },
      {
        heading: 'Ergonomic Cushioning to Reduce Motion',
        body: 'Lying motionless with a painful shoulder can be challenging. Dedicated foam wedges and arm cradles stabilise your arm comfortably inside the wide-bore 70 cm suite, preventing motion blur and repeat sequences.',
      },
      {
        heading: 'Specialist MSK Radiologist Reporting',
        body: 'Reports explicitly grade tear thickness, tendon retraction in centimetres, Goutallier muscle fatty infiltration, labral quadrant position, and AC joint arthritis to support surgical repair decisions.',
      },
    ],
    preparation: BASE_PREP,
    faqs: [
      {
        question: 'How much does a Shoulder MRI cost?',
        answer:
          'MRI Right or Left Shoulder Plain costs ₹7,700 (indicative MRP ₹10,000, 23% OFF). Both Shoulders Plain is ₹13,500, and MR Arthrogram is ₹12,500.',
      },
      {
        question: 'Can MRI detect a frozen shoulder vs rotator cuff tear?',
        answer:
          'Yes — MRI differentiates thickened inflamed capsule (adhesive capsulitis / frozen shoulder) from partial or complete rotator cuff tendon tears and calcium deposits.',
      },
      {
        question: 'When is a Shoulder MR Arthrogram recommended?',
        answer:
          'Orthopaedic shoulder specialists request an MR Arthrogram when looking for subtle Bankart, SLAP, or labral tears following dislocations or throwing injuries.',
      },
      {
        question: 'Is fasting needed for a Plain Shoulder MRI?',
        answer:
          'No fasting is needed for a plain shoulder scan. Wear a loose metal-free top or use the clinic gown provided.',
      },
      {
        question: 'How long does the scan take?',
        answer:
          'Typically 15–20 minutes on the table once positioned comfortably in the shoulder coil.',
      },
      {
        question: 'Can I scan my shoulder if I have metal suture anchors from prior repair?',
        answer:
          'Modern bioabsorbable and titanium suture anchors are generally MRI-conditional. Share your previous operative notes before booking.',
      },
    ],
    relatedSlugs: ['mri-knee', 'mri-joints-msk', 'mri-spine', 'mri-scan'],
    lastReviewed: BASE_LAST_REVIEWED,
  },

  // 7. MRI JOINTS & MSK
  {
    slug: 'mri-joints-msk',
    keyword: 'MRI Joints & Musculoskeletal',
    secondaryKeywords: ['MRI Hip', 'MRI Ankle', 'MRI Wrist', 'MRI Elbow', 'MRI Hand', 'MRI Foot', 'MRI Thigh', 'MRI Joint'],
    metaTitle: 'MRI Hip, Ankle, Wrist, Elbow, Hand & Foot | Henotic',
    metaDescription:
      'Dedicated 3.0T MSK MRI for Hip (₹7,700 / Both ₹13,500), Ankle, Foot, Elbow, Wrist, Hand & Thigh. Soft tissue, AVN, TFCC, ligament & stress fracture clarity.',
    h1: 'MRI Hip, Ankle, Wrist, Elbow, Hand, Foot & Thigh',
    heroSubtitle:
      'Focused high-resolution coils for every upper- and lower-limb joint — diagnosing early hip AVN, ankle ligaments, wrist TFCC tears, elbow tendons, and soft-tissue masses.',
    eyebrow: 'Musculoskeletal MRI · Extremity Coils · 0 mSv',
    intro:
      'Beyond the knee and shoulder, small joints and long-bone compartments demand dedicated extremity coils for crisp tendon, ligament, pulley, and marrow detail. Explore single-joint plain MRI (₹7,700), bilateral Hip MRI for AVN staging (₹13,500), and contrast soft-tissue evaluations (₹10,700).',
    quickAnswer:
      'Dedicated MRI Hip, Ankle, Foot, Elbow, Wrist, Hand, or Thigh Plain costs ₹7,700 each (MRP ₹10,000 · 23% OFF). Bilateral Both Hip Plain (ideal for early AVN screening) costs ₹13,500, and contrast extremity MRI is ₹10,700.',
    primaryImage: {
      url: MRI_IMAGES.jointsAnatomy,
      alt: '3.0 Tesla musculoskeletal MRI for hip ankle wrist elbow hand and foot',
      caption: 'Dedicated extremity coils for fine ligament, cartilage, and bone marrow oedema mapping.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹7,700',
    defaultCategoryFilter: 'Joints',
    defaultQuickScan: 'MRI Both Hip Plain',
    highlightedScanNames: [
      'MRI Both Hip Plain',
      'MRI Right Hip Plain',
      'MRI Right Ankle Plain',
      'MRI Right Wrist Plain',
      'MRI Right Elbow Plain',
      'MRI Right Hand Plain',
      'MRI Right Foot Plain',
      'MRI Right Thigh Plain',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Patients with groin/hip pain needing early Avascular Necrosis (AVN) or labral screening.',
      'Recurrent ankle sprains, Achilles tendonitis, plantar fascia tears, or midfoot Lisfranc injury.',
      'Wrist pain after a fall needing TFCC tear, scaphoid occult fracture, or carpal tunnel assessment.',
      'Tennis/golfer’s elbow, finger pulley injury, soft-tissue lumps, or diabetic foot osteomyelitis checks.',
    ],
    sections: [
      {
        heading: 'Early Hip AVN & Bilateral Hip Screening',
        body: 'X-rays miss early-stage Avascular Necrosis (AVN) of the femoral head. Bilateral Both Hip Plain MRI (₹13,500) detects silent early marrow oedema on both sides in a single visit so joint-preserving therapy can begin promptly.',
      },
      {
        heading: 'Small-Joint Wrist, Hand, Ankle & Foot Detail',
        body: 'Fine 2 mm slices resolve triangular fibrocartilage (TFCC) tears in the wrist, finger flexor pulleys, peroneal/ATFL ankle ligaments, and plantar neuromas in the foot — eliminating guesswork before splinting or surgery.',
      },
      {
        heading: 'Long-Bone, Muscle & Soft-Tissue Mass Evaluation',
        body: 'Thigh, calf, arm, and forearm MRI map hamstring/quadriceps muscle grades, stress fractures, and soft-tissue lumps (with IV contrast ₹10,700 when tumour or infection workup is indicated).',
      },
    ],
    preparation: BASE_PREP,
    faqs: [
      {
        question: 'Why do doctors order Both Hips MRI instead of one side?',
        answer:
          'Avascular necrosis (AVN) and inflammatory arthropathy frequently affect both hips silently. MRI Both Hip Plain (₹13,500) compares both femoral heads simultaneously.',
      },
      {
        question: 'Can MRI detect a hairline scaphoid or foot stress fracture?',
        answer:
          'Yes — MRI is the most sensitive test for occult fractures invisible on X-ray because it highlights bone marrow oedema immediately after injury.',
      },
      {
        question: 'How much do MRI Ankle, Wrist, Elbow, Hand, or Foot cost?',
        answer:
          'Each unilateral extremity joint Plain MRI costs ₹7,700 (indicative MRP ₹10,000, 23% OFF). Contrast add-on when clinically requested is ₹3,000.',
      },
      {
        question: 'Is my head outside the scanner for Ankle and Foot MRI?',
        answer:
          'Yes — Ankle, Foot, and Lower Leg scans are done feet-first so your upper body stays comfortably near the open front of the wide-bore scanner.',
      },
      {
        question: 'Can MRI check for diabetic foot infection (osteomyelitis)?',
        answer:
          'Yes — MRI clearly separates soft-tissue cellulitis or abscess from deeper cortical bone infection (osteomyelitis), guiding antibiotic or surgical care.',
      },
      {
        question: 'Are metal splints or rings allowed?',
        answer:
          'No — all rings, watches, bracelets, and metallic splints must be removed before entering the MRI suite.',
      },
    ],
    relatedSlugs: ['mri-knee', 'mri-shoulder', 'mri-spine', 'mri-scan'],
    lastReviewed: BASE_LAST_REVIEWED,
  },

  // 8. MRI ABDOMEN & PELVIS
  {
    slug: 'mri-abdomen-pelvis',
    keyword: 'MRI Abdomen & Pelvis',
    secondaryKeywords: ['Abdominal MRI', 'MRI Whole Abdomen', 'Pelvis MRI', 'MRI Enterography', 'MRI Fistulogram', 'Endometriosis MRI'],
    metaTitle: 'MRI Abdomen, Whole Abdomen, Pelvis & Enterography | Henotic',
    metaDescription:
      'High-field 3.0T MRI Abdomen or Pelvis Plain (₹7,700), Whole Abdomen (₹12,500), Enterography (₹12,500) & Fistulogram (₹9,200) with organ-specific protocols.',
    h1: 'MRI Abdomen, Whole Abdomen, Pelvis & Enterography',
    heroSubtitle:
      'Radiation-free organ-specific imaging for liver lesions, pancreas, kidneys, uterus/endometriosis, Crohn’s bowel enterography, perianal fistulas, and rectal staging.',
    eyebrow: 'Body MRI · Organ-Specific Protocols · 0 mSv',
    intro:
      'Abdominal and pelvic soft-tissue organs benefit profoundly from MRI’s superior contrast resolution without exposing sensitive reproductive or digestive organs to CT radiation. Tailored studies span Abdomen Plain (₹7,700), Pelvis Plain (₹7,700), Whole Abdomen (₹12,500), Fistulogram (₹9,200), Endometriosis Protocol (₹9,800), and MR Enterography (₹12,500).',
    quickAnswer:
      'MRI Abdomen Plain or MRI Pelvis Plain costs ₹7,700 (contrast ₹10,700). Combined MRI Whole Abdomen Plain costs ₹12,500 (contrast ₹15,500), MRI Fistulogram is ₹9,200, and MR Enterography is ₹12,500.',
    primaryImage: {
      url: MRI_IMAGES.abdomenAnatomy,
      alt: '3.0 Tesla MRI Abdomen Pelvis and MR Enterography body imaging',
      caption: 'High-field body MRI mapping liver, pancreas, bowel, and pelvic soft tissues.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹7,700',
    defaultCategoryFilter: 'Abdomen & Pelvis',
    defaultQuickScan: 'MRI Abdomen Plain',
    highlightedScanNames: [
      'MRI Abdomen Plain',
      'MRI Abdomen with Contrast',
      'MRI Whole Abdomen Plain',
      'MRI Pelvis Plain',
      'MRI Fistulogram (Perianal Fistula)',
      'MRI Enterography (Small Bowel)',
      'MRI Female Pelvis (Endometriosis Protocol)',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Liver lesion characterization (haemangioma, FNH, metastasis) or fatty liver iron/fat quantification.',
      'Chronic pelvic pain, fibroid mapping, adenomyosis, or deep infiltrating endometriosis.',
      'Suspected Crohn’s disease or small-bowel inflammation requiring oral-prep MR Enterography.',
      'Complex perianal fistula tract mapping (MRI Fistulogram) or high-res rectal staging.',
    ],
    sections: [
      {
        heading: 'Dynamic Contrast Upper Abdomen & Liver Quantification',
        body: 'Triphasic dynamic gadolinium sequences distinguish benign liver haemangiomas or cysts from suspicious lesions with minimal radiation. Specialized Dixon & R2* quantification (₹11,000) measures liver fat and iron load non-invasively.',
      },
      {
        heading: 'MR Enterography & Perianal Fistulogram Precision',
        body: 'MR Enterography (₹12,500) combines safe oral fluid distension with breath-hold sequences to evaluate Crohn’s bowel wall thickening and strictures repeatedly without cumulative X-ray dose. MRI Fistulogram (₹9,200) classifies Parks/St. James anal tracts for curative surgery.',
      },
      {
        heading: 'Female Pelvis & Endometriosis Mapping',
        body: 'Dedicated pelvic protocols delineate fibroid blood supply, endometrial thickness, ovarian endometriomas, and deep rectovaginal implants without ionizing radiation — safe for reproductive-age women.',
      },
    ],
    preparation: [
      'Fast for 4–6 hours before Upper Abdomen, MRCP, Enterography, or Contrast studies (confirm exact window at booking).',
      'For MR Enterography, arrive 45–60 minutes early to drink the oral distension fluid gradually.',
      'Carry a recent serum creatinine/eGFR report (within 30 days) if intravenous contrast is prescribed.',
      ...BASE_PREP.slice(0, 3),
    ],
    faqs: [
      {
        question: 'Do I need to fast before an MRI Abdomen or Whole Abdomen?',
        answer:
          'Yes — 4–6 hours of light fasting is generally recommended for upper abdomen, MRCP, and contrast body MRI to keep the gallbladder distended and reduce bowel motion.',
      },
      {
        question: 'What is the difference between Abdomen Plain and Whole Abdomen MRI?',
        answer:
          'Abdomen Plain (₹7,700) covers upper solid organs (liver, spleen, pancreas, kidneys). Whole Abdomen (₹12,500 plain / ₹15,500 contrast) covers both upper abdomen and the entire pelvis in one sitting.',
      },
      {
        question: 'Is MRI Enterography painful?',
        answer:
          'No — you drink a gentle non-absorbable fluid to expand the small bowel before scanning; no scoping tube or radiation is used.',
      },
      {
        question: 'Why is MRI preferred for perianal fistula?',
        answer:
          'MRI Fistulogram (₹9,200) maps internal sphincter involvement, branching tracks, and hidden abscesses accurately before surgery, helping lower recurrence rates.',
      },
      {
        question: 'Can MRI Pelvis evaluate endometriosis and fibroids?',
        answer:
          'Yes — MRI accurately sizes uterine fibroids, distinguishes adenomyosis, and detects deep infiltrating endometriosis invisible on routine ultrasound.',
      },
      {
        question: 'Is MRI safe for repeated Crohn’s follow-up?',
        answer:
          'Yes — because MRI uses zero X-ray radiation, young adults needing serial bowel checks avoid cumulative CT radiation dose.',
      },
    ],
    relatedSlugs: ['mri-mrcp', 'mri-prostate', 'mri-scan', 'whole-body-mri'],
    lastReviewed: BASE_LAST_REVIEWED,
  },

  // 9. MRI MRCP
  {
    slug: 'mri-mrcp',
    keyword: 'MRI MRCP',
    secondaryKeywords: ['MRCP Scan', 'Magnetic Resonance Cholangiopancreatography', 'Bile Duct MRI', 'CBD Stone Scan'],
    metaTitle: 'MRI MRCP Scan (Bile & Pancreatic Ducts) | Henotic',
    metaDescription:
      'Non-invasive 3.0T MRI MRCP (₹9,000) & Abdomen + MRCP Contrast (₹12,800) mapping bile ducts, CBD stones, strictures & pancreatic anatomy with zero radiation.',
    h1: 'MRI MRCP Scan — Non-Invasive Bile & Pancreatic Duct Mapping',
    heroSubtitle:
      'High-field heavy T2 hydrographic MRCP visualising intrahepatic bile ducts, CBD stones, gallbladder, and pancreatic ductal tree — no endoscope, no dye, zero radiation.',
    eyebrow: 'Hepatobiliary MRI · Non-Invasive ERCP Alternative',
    intro:
      'Magnetic Resonance Cholangiopancreatography (MRCP) provides surgical-grade 3D maps of the biliary and pancreatic ducts completely non-invasively. Ideal for suspected common bile duct (CBD) stones, obstructive jaundice, pancreatitis follow-up, and biliary strictures.',
    quickAnswer:
      'MRI MRCP Plain costs ₹9,000, and combined MRI Abdomen with MRCP Contrast costs ₹12,800. Performed non-invasively after a 4–6 hour fast, MRCP detects CBD stones, strictures, cysts, and pancreatic duct dilatation without endoscopy or X-ray radiation.',
    primaryImage: {
      url: MRI_IMAGES.abdomenAnatomy,
      alt: '3.0 Tesla MRI MRCP bile duct and pancreatic duct imaging',
      caption: 'Heavy T2 hydrographic MRI MRCP clearly outlining biliary and pancreatic duct trees.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹9,000',
    defaultCategoryFilter: 'Abdomen & Pelvis',
    defaultQuickScan: 'MRI MRCP',
    highlightedScanNames: [
      'MRI MRCP',
      'MRI Abdomen with MRCP Contrast',
      'MRI Abdomen Plain',
      'MRI Abdomen with Contrast',
      'MRI Liver Iron / Fat Quantification',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Gallbladder stone patients with elevated bilirubin, alkaline phosphatase, or suspected CBD stones.',
      'Recurrent or chronic pancreatitis requiring pancreatic duct anatomy and pseudocyst mapping.',
      'Unexplained right-upper-quadrant pain or biliary dilatation seen on abdominal ultrasound.',
      'Pre-operative laparoscopic cholecystectomy roadmapping or suspected biliary stricture evaluation.',
    ],
    sections: [
      {
        heading: 'How MRCP Replaces Diagnostic ERCP Safely',
        body: 'Unlike invasive endoscopic ERCP which carries pancreatitis and sedation risks, MRCP requires zero endoscope and zero iodinated dye — exploiting natural fluid inside bile and pancreatic ducts to generate crisp 3D MIP reconstructions.',
      },
      {
        heading: 'Plain MRCP vs Dynamic Abdomen + MRCP Contrast',
        body: 'Plain MRCP (₹9,000) answers stone, stricture, and duct dilatation questions cleanly. Adding dynamic IV contrast upper-abdomen MRI (₹12,800) is recommended when evaluating focal liver/pancreatic masses, cholangiocarcinoma, or autoimmune pancreatitis.',
      },
      {
        heading: 'Fasting Preparation for Sharpest Duct Detail',
        body: 'A 4–6 hour fast empties the stomach and duodenum while keeping the gallbladder naturally distended, eliminating overlapping fluid signals so even tiny 2–3 mm CBD stones stand out crisply.',
      },
    ],
    preparation: [
      'Fast strictly for 4–6 hours before MRCP (small sips of plain water only if taking essential medicines).',
      'Carry recent LFT (bilirubin, ALP, GGT), amylase/lipase, and prior ultrasound reports.',
      'Provide a recent creatinine/eGFR report if Abdomen + MRCP Contrast is ordered.',
      ...BASE_PREP.slice(1, 3),
    ],
    faqs: [
      {
        question: 'What is the cost of an MRCP Scan?',
        answer:
          'Plain MRI MRCP costs ₹9,000, and combined MRI Abdomen with MRCP Contrast costs ₹12,800.',
      },
      {
        question: 'How long must I fast before an MRCP scan?',
        answer:
          'Fast for 4–6 hours prior to the exam so stomach fluid clears and the gallbladder remains comfortably distended for crisp biliary imaging.',
      },
      {
        question: 'Is MRCP painful or invasive like ERCP?',
        answer:
          'No — MRCP is completely painless and external, requiring no endoscope, sedation, or X-ray dye.',
      },
      {
        question: 'Can MRCP detect tiny common bile duct stones?',
        answer:
          'Yes — heavy T2 thin-slice MRCP detects CBD stones as small as 2–3 mm with high diagnostic accuracy.',
      },
      {
        question: 'How long does an MRCP appointment take?',
        answer:
          'Scanner time is roughly 20–25 minutes with comfortable guided breath-holds.',
      },
      {
        question: 'Can pregnant patients undergo Plain MRCP?',
        answer:
          'Yes — because MRCP uses zero ionising radiation and no dye, plain MRCP is frequently preferred over CT or ERCP during pregnancy when clinically indicated.',
      },
    ],
    relatedSlugs: ['mri-abdomen-pelvis', 'mri-scan', 'mri-angiography', 'whole-body-mri'],
    lastReviewed: BASE_LAST_REVIEWED,
  },

  // 10. MRI ANGIOGRAPHY (MRA)
  {
    slug: 'mri-angiography',
    keyword: 'MRI Angiography (MRA)',
    secondaryKeywords: ['MR Angiography', 'MRA Brain', 'MRA Neck Carotid', 'MR Venography', 'Renal MRA'],
    metaTitle: 'MRI Angiography (MRA Brain, Neck & Renal) | Henotic',
    metaDescription:
      'Radiation-free 3.0T MR Angiography (MRA) — Brain + MRA (₹9,500), Neck Carotid MRA (₹8,500), Brain + Neck MRA (₹12,500) & Renal MRA (₹10,800).',
    h1: 'MRI Angiography (MRA) & MR Venography (MRV)',
    heroSubtitle:
      'Non-invasive 3D vascular roadmapping of intracranial Circle of Willis, carotid/vertebral neck vessels, dural venous sinuses, aorta, and renal arteries.',
    eyebrow: 'Vascular MRI · Zero Catheter · 0 mSv Radiation',
    intro:
      'Magnetic Resonance Angiography (MRA) evaluates arteries and veins throughout the brain, neck, and abdomen without arterial catheters or X-ray radiation. Non-contrast Time-of-Flight (TOF) sequences suit patients with kidney caution or contrast allergies.',
    quickAnswer:
      'MRI Brain with Angiography (MRA) costs ₹9,500, Brain with Venography (MRV) costs ₹9,500, combined Brain MRA + MRV costs ₹11,200, Neck Vessels MRA costs ₹8,500, Brain + Neck MRA costs ₹12,500, and Renal MRA costs ₹10,800.',
    primaryImage: {
      url: MRI_IMAGES.brainAnatomy,
      alt: '3.0 Tesla MR Angiography intracranial and carotid vessel mapping',
      caption: 'High-field 3D TOF MR Angiography depicting intracranial arterial branching.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹8,500',
    defaultCategoryFilter: 'Brain & Head',
    defaultQuickScan: 'MRI Brain with Angiography',
    highlightedScanNames: [
      'MRI Brain with Angiography',
      'MRI Brain with Venography',
      'MRI Brain with Angiography & Venography',
      'MR Angiography (MRA) Neck Vessels',
      'MR Angiography (MRA) Brain + Neck',
      'MR Angiography (MRA) Renal / Abdomen',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Stroke, TIA, or transient vision-loss patients needing Circle of Willis & carotid stenosis screening.',
      'Family history of brain aneurysm or unexplained pulsatile tinnitus.',
      'Severe headache with suspected cerebral venous sinus thrombosis (MRV).',
      'Young or resistant hypertension patients evaluated for renal artery stenosis (Renal MRA).',
    ],
    sections: [
      {
        heading: 'Non-Contrast 3D TOF Intracranial MRA vs MRV',
        body: '3.0T Time-of-Flight MRA maps cerebral arteries purely from flowing blood signals — zero IV needle required. MR Venography (MRV) targets slower venous return inside the superior sagittal and transverse sinuses to rule out blood clots in young adults or post-partum headaches.',
      },
      {
        heading: 'Combined Brain + Neck Neurovascular Workup',
        body: 'Bundling intracranial and extracranial carotid/vertebral MRA (₹12,500) evaluates the entire arterial pathway from aortic arch to cortex in one coordinated session, helping neurologists assess stroke risk swiftly.',
      },
      {
        heading: 'Renal & Abdominal Aortic MRA',
        body: 'Renal MRA (₹10,800) detects renovascular narrowing, accessory vessels, and aortic aneurysms without iodinated CT dye or ionising radiation.',
      },
    ],
    preparation: BASE_PREP,
    faqs: [
      {
        question: 'Does MR Angiography require a catheter or IV dye?',
        answer:
          'No catheter is ever used. Many intracranial and neck MRA/MRV protocols are performed completely without IV dye using non-contrast flow-sensitive sequences.',
      },
      {
        question: 'What is the cost of Brain MRA vs Brain + Neck MRA?',
        answer:
          'MRI Brain with Angiography is ₹9,500, MRA Neck Vessels is ₹8,500, and combined MRA Brain + Neck is ₹12,500.',
      },
      {
        question: 'Can MRA detect a brain aneurysm?',
        answer:
          'Yes — 3.0T 3D TOF MRA reliably screens for intracranial aneurysms typically ≥ 3 mm without radiation or arterial puncture.',
      },
      {
        question: 'What is the difference between MRA and MRV?',
        answer:
          'MRA visualizes arterial blood flow (stroke, aneurysm, stenosis), while MRV visualizes venous sinuses (headache, clot/thrombosis). Both can be bundled for ₹11,200.',
      },
      {
        question: 'Is Renal MRA safe for borderline kidney function?',
        answer:
          'Non-contrast renal MRA protocols avoid iodinated CT dye entirely. If gadolinium is considered, your radiologist checks recent eGFR first.',
      },
      {
        question: 'How long does an MRA scan take?',
        answer:
          'Expect 20–30 minutes for Brain MRA/MRV, or ~35 minutes when bundling Brain and Neck vessels.',
      },
    ],
    relatedSlugs: ['mri-brain', 'cardiac-mri', 'mri-scan', 'mri-abdomen-pelvis'],
    lastReviewed: BASE_LAST_REVIEWED,
  },

  // 11. CARDIAC MRI
  {
    slug: 'cardiac-mri',
    keyword: 'Cardiac MRI',
    secondaryKeywords: ['Heart MRI', 'CMR Scan', 'Myocardial Viability MRI', 'Myocarditis MRI', 'Cardiomyopathy Scan'],
    metaTitle: 'Cardiac MRI (Heart CMR & Viability) | Henotic',
    metaDescription:
      'ECG-gated Cardiac MRI (₹25,000) evaluating heart function, ejection fraction, myocardial viability (LGE), myocarditis & cardiomyopathy with zero radiation.',
    h1: 'Cardiac MRI (CMR) — Function, Viability & Myocarditis',
    heroSubtitle:
      'Gold-standard ECG-gated magnetic resonance imaging of heart chambers, valve flow, ventricular wall motion, T1/T2 tissue mapping, and Late Gadolinium Enhancement (LGE).',
    eyebrow: 'Cardiovascular MRI · ECG-Gated · 0 mSv Radiation',
    intro:
      'Cardiac MRI (CMR) is the benchmark non-invasive imaging study for cardiomyopathies, suspected myocarditis, myocardial viability before bypass/angioplasty, congenital defects, and unexplained heart failure — capturing beating-heart 3D cine movies with zero X-ray radiation.',
    quickAnswer:
      'Cardiac MRI (CMR) costs ₹25,000 at Henotic Diagnostics. Performed with ECG gating and dedicated breath-hold sequences, it quantifies exact left/right ejection fraction, scar/viability (Late Gadolinium Enhancement), myocarditis oedema, and complex valve/congenital anatomy.',
    primaryImage: {
      url: MRI_IMAGES.wideBoreScanner,
      alt: 'ECG-gated Cardiac MRI wide-bore scanner suite at Henotic Diagnostics',
      caption: 'Advanced wide-bore Cardiac MRI suite supporting ECG-gated cine and LGE viability.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹25,000',
    defaultCategoryFilter: 'Abdomen & Pelvis',
    defaultQuickScan: 'MRI Cardiac',
    highlightedScanNames: [
      'MRI Cardiac',
      'MR Angiography (MRA) Renal / Abdomen',
      'MRI Brain with Angiography',
      'Whole Body MRI Plain',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Post-heart-attack patients assessing viable heart muscle before stenting or CABG bypass.',
      'Suspected myocarditis (post-viral chest pain with elevated troponin and normal angiogram).',
      'Hypertrophic, dilated, restrictive, or arrhythmogenic cardiomyopathy phenotyping.',
      'Iron overload monitoring (thalassemia T2*) or congenital heart chamber/flow quantification.',
    ],
    sections: [
      {
        heading: 'Late Gadolinium Enhancement (LGE) & Viability Mapping',
        body: 'LGE distinguishes permanently scarred myocardium from hibernating, recoverable muscle with millimetre precision — helping interventional cardiologists predict which vessels will genuinely benefit from revascularisation.',
      },
      {
        heading: 'T1/T2 Tissue Characterisation & Exact Ejection Fraction',
        body: 'Unlike 2D Echo which relies on geometric assumptions, CMR volumetrically measures left and right ventricular ejection fractions, cardiac mass, and microscopic fibrosis/oedema for amyloidosis, sarcoidosis, and myocarditis.',
      },
      {
        heading: 'Coordinated Cardiologist–Radiologist Protocol Prep',
        body: 'Bring recent ECG, 2D Echo, troponin/NT-proBNP, angiography reports, and a current serum creatinine/eGFR test. Avoid caffeine for 12–24 hours if stress perfusion is requested.',
      },
    ],
    preparation: [
      'Carry recent ECG, 2D Echo, coronary angiogram, and serum creatinine/eGFR (within 30 days).',
      'Avoid tea, coffee, chocolate, and energy drinks for 12 hours prior if stress CMR is ordered.',
      'Disclose cardiac pacemakers, ICDs, stents, or mechanical valves with manufacturer model cards.',
      ...BASE_PREP.slice(1, 2),
    ],
    faqs: [
      {
        question: 'How much does a Cardiac MRI cost?',
        answer:
          'Comprehensive ECG-gated Cardiac MRI (cine + viability/LGE protocol) costs ₹25,000.',
      },
      {
        question: 'Can I undergo Cardiac MRI if I have a coronary stent?',
        answer:
          'Most modern coronary stents are MRI-conditional; share your angioplasty discharge summary and stent model card before scheduling.',
      },
      {
        question: 'How long does a Cardiac MRI take?',
        answer:
          'Plan for 45–60 minutes on the scanner table due to ECG gating, multi-axis cine loops, gentle breath-holds, and delayed LGE sequences.',
      },
      {
        question: 'Is Cardiac MRI the same as CT Coronary Angiography?',
        answer:
          'No — CT Coronary Angiography maps coronary artery blockages quickly using X-rays. Cardiac MRI evaluates heart muscle function, scarring/viability, inflammation, and valve flow with zero radiation.',
      },
      {
        question: 'Do I need a kidney function test before Cardiac MRI?',
        answer:
          'Yes — a recent serum creatinine/eGFR test is checked before administering macrocyclic gadolinium contrast for LGE viability.',
      },
      {
        question: 'Who reports the Cardiac MRI?',
        answer:
          'Studies follow structured SCMR-aligned measurements under specialist cross-sectional radiologist review with quantitative EF tables and cine key frames.',
      },
    ],
    relatedSlugs: ['mri-angiography', 'mri-scan', 'whole-body-mri', 'mri-abdomen-pelvis'],
    lastReviewed: BASE_LAST_REVIEWED,
  },

  // 12. MRI PROSTATE (MULTIPARAMETRIC)
  {
    slug: 'mri-prostate',
    keyword: 'MRI Prostate (Multiparametric)',
    secondaryKeywords: ['Multiparametric Prostate MRI', 'PI-RADS v2.1 MRI', 'mpMRI Prostate', 'PSA MRI'],
    metaTitle: 'MRI Prostate (Multiparametric PI-RADS v2.1) | Henotic',
    metaDescription:
      '3.0T Multiparametric Prostate MRI with Contrast (₹11,500) & Plain Biparametric Prostate MRI (₹8,500). PI-RADS v2.1 scoring for elevated PSA & biopsy guidance.',
    h1: 'Multiparametric Prostate MRI — PI-RADS v2.1 Protocol',
    heroSubtitle:
      'High-field 3.0 Tesla T2, high-b-value DWI/ADC, and dynamic contrast-enhanced (DCE) prostate imaging — zero endorectal coil discomfort, accurate lesion localisation.',
    eyebrow: 'Uro-Oncology MRI · PI-RADS v2.1 · Surface Coil',
    intro:
      'When PSA rises or clinical exam raises concern, Multiparametric Prostate MRI (mpMRI) maps clinically significant prostate lesions BEFORE biopsy — reducing unnecessary biopsies and guiding targeted fusion sampling accurately.',
    quickAnswer:
      'MRI Multiparametric Prostate with Contrast (PI-RADS v2.1) costs ₹11,500, and Plain Biparametric Prostate MRI costs ₹8,500. Performed comfortably with an external pelvic phased-array coil on 3.0T — no endorectal coil needed.',
    primaryImage: {
      url: MRI_IMAGES.abdomenAnatomy,
      alt: '3.0 Tesla Multiparametric Prostate MRI PI-RADS v2.1 imaging',
      caption: 'High-field multiparametric prostate MRI combining T2, DWI/ADC, and DCE sequences.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹8,500',
    defaultCategoryFilter: 'Abdomen & Pelvis',
    defaultQuickScan: 'MRI Multiparametric Prostate with Contrast',
    highlightedScanNames: [
      'MRI Multiparametric Prostate with Contrast',
      'MRI Prostate Plain (Biparametric)',
      'MRI Pelvis Plain',
      'MRI Pelvis with Contrast',
      'MRI Whole Abdomen with Contrast',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Men with persistently elevated or rising PSA requiring pre-biopsy PI-RADS v2.1 risk stratification.',
      'Patients with a prior negative TRUS biopsy but ongoing clinical suspicion.',
      'Active surveillance patients monitoring low-grade prostate lesions non-invasively.',
      'Local staging evaluating capsule integrity, seminal vesicles, and pelvic lymph nodes.',
    ],
    sections: [
      {
        heading: 'External 3.0T Coil Comfort — No Endorectal Probe',
        body: 'High-field 3.0 Tesla signal strength eliminates the need for uncomfortable internal endorectal coils for routine multiparametric prostate exams while delivering crystal-clear peripheral and transition zone resolution.',
      },
      {
        heading: 'Structured PI-RADS v2.1 Lesion Scoring',
        body: 'Each suspicious focus is assigned a standardized PI-RADS score (1–5), exact zonal coordinates, lesion size, and capsular relation — ready for urologist review or MRI-ultrasound fusion biopsy targeting.',
      },
      {
        heading: 'Multiparametric Contrast vs Biparametric Plain',
        body: 'Standard Multiparametric Contrast mpMRI (₹11,500) adds Dynamic Contrast Enhancement (DCE) per ACR PI-RADS v2.1 guidelines. Plain Biparametric Prostate MRI (₹8,500) offers a dye-free option when gadolinium is contraindicated.',
      },
    ],
    preparation: [
      'Empty your bowel (or use a gentle pre-scan laxative if advised) to minimise rectal gas distortion.',
      'Carry recent PSA values, urology notes, biopsy history, and serum creatinine/eGFR report.',
      'Abstain from ejaculation for 48–72 hours before the scan to preserve seminal vesicle clarity.',
      ...BASE_PREP.slice(1, 3),
    ],
    faqs: [
      {
        question: 'How much does Multiparametric Prostate MRI cost?',
        answer:
          'MRI Multiparametric Prostate with Contrast costs ₹11,500. Plain Biparametric Prostate MRI (without contrast) costs ₹8,500.',
      },
      {
        question: 'Is an internal endorectal coil required?',
        answer:
          'No — 3.0T wide-bore imaging achieves diagnostic PI-RADS v2.1 clarity using a comfortable external surface coil placed over the pelvis.',
      },
      {
        question: 'Why should I avoid ejaculation before a Prostate MRI?',
        answer:
          'Abstaining for 48–72 hours keeps the seminal vesicles naturally distended and clears transient signal changes that could mimic abnormalities.',
      },
      {
        question: 'How soon after a prostate biopsy can I do mpMRI?',
        answer:
          'Urologists typically wait 6–8 weeks post-biopsy so biopsy-related haemorrhage settles and does not obscure interpretation.',
      },
      {
        question: 'Does PI-RADS v2.1 MRI replace a biopsy?',
        answer:
          'A negative (PI-RADS 1–2) scan may help avoid unnecessary biopsy when PSA density is reassuring, while PI-RADS 4–5 findings guide highly accurate targeted biopsy.',
      },
      {
        question: 'How long does the scan take?',
        answer:
          'Typically 25–30 minutes including T2, diffusion, and dynamic contrast acquisition.',
      },
    ],
    relatedSlugs: ['mri-abdomen-pelvis', 'mri-scan', 'whole-body-mri', 'mri-mrcp'],
    lastReviewed: BASE_LAST_REVIEWED,
  },

  // 13. BREAST MRI
  {
    slug: 'breast-mri',
    keyword: 'Breast MRI',
    secondaryKeywords: ['Bilateral Breast MRI', 'Breast Implant MRI', 'High-Risk Breast Screening MRI', 'BRCA Breast MRI'],
    metaTitle: 'Breast MRI (Contrast & Implant Integrity) | Henotic',
    metaDescription:
      'Dedicated bilateral coil Breast MRI with Contrast (₹14,500) & Silicone Implant Integrity Plain (₹10,500). Zero radiation, BI-RADS scoring & high-risk screening.',
    h1: 'Breast MRI — High-Risk Screening & Implant Integrity',
    heroSubtitle:
      'Dedicated bilateral breast coil 3.0T imaging for BRCA/high-risk screening, problem-solving dense breasts, cancer extent staging, and silicone implant rupture checks.',
    eyebrow: 'Women’s Breast MRI · Dedicated Bilateral Coil · 0 mSv',
    intro:
      'Breast MRI is the most sensitive radiation-free breast imaging modality, complementing 3D mammography and sonomammography in high-risk women, dense breast tissue, neo-adjuvant therapy monitoring, and silicone implant integrity evaluation.',
    quickAnswer:
      'MRI Bilateral Breast with Contrast costs ₹14,500, and non-contrast Breast Implant Integrity MRI costs ₹10,500. Zero X-ray radiation, prone bilateral coil positioning, and standardized ACR BI-RADS reporting.',
    primaryImage: {
      url: MRI_IMAGES.suiteInterior,
      alt: 'Private modern wide-bore 3.0T Breast MRI suite at Henotic Diagnostics',
      caption: 'Dedicated private imaging environment supporting bilateral breast MRI protocols.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹10,500',
    defaultCategoryFilter: 'Abdomen & Pelvis',
    defaultQuickScan: 'MRI Bilateral Breast with Contrast',
    highlightedScanNames: [
      'MRI Bilateral Breast with Contrast',
      'MRI Breast Implant Integrity (Plain)',
      'Whole Body MRI Plain',
      'MRI Abdomen with Contrast',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'High-risk women (BRCA1/2 mutation or strong family history) recommended annual adjunct MRI.',
      'Patients evaluating inconclusive mammogram or sonomammography findings in dense breasts.',
      'Newly diagnosed breast cancer staging, multifocality, or chemotherapy response checks.',
      'Women with silicone breast implants assessing suspected intracapsular or extracapsular rupture.',
    ],
    sections: [
      {
        heading: 'Optimal Menstrual Cycle Timing (Days 7–14)',
        body: 'For premenopausal women undergoing Contrast Breast MRI, scheduling between Cycle Days 7 and 14 minimises normal hormonal background parenchymal enhancement — sharply improving diagnostic specificity and reducing false positives.',
      },
      {
        heading: 'Silicone Implant Integrity (Non-Contrast)',
        body: 'Implant rupture checks (₹10,500) require zero contrast dye, using silicone-only and water-suppressed sequences to detect subtle linguine signs or free silicone outside the capsule cleanly.',
      },
      {
        heading: 'Coordinated Breast Ecosystem with 3D Mammo',
        body: 'All Breast MRI findings are correlated alongside prior mammography, 3D tomosynthesis, or sonomammography films using standardized ACR BI-RADS grading.',
      },
    ],
    preparation: [
      'For contrast screening, premenopausal patients ideally book during Cycle Days 7–14.',
      'Carry ALL prior mammograms, sonomammography reports, ultrasound films, and biopsy notes.',
      'Provide a recent serum creatinine/eGFR report for contrast Breast MRI.',
      ...BASE_PREP.slice(1, 3),
    ],
    faqs: [
      {
        question: 'What is the cost of Breast MRI vs Implant Integrity MRI?',
        answer:
          'MRI Bilateral Breast with Contrast costs ₹14,500. Non-contrast Silicone Implant Integrity MRI costs ₹10,500.',
      },
      {
        question: 'Does Breast MRI replace mammography?',
        answer:
          'No — mammography excels at microcalcifications. Breast MRI is an adjunct for high-risk screening, dense tissue clarification, cancer staging, and implants.',
      },
      {
        question: 'Why should premenopausal women time Breast MRI on Days 7–14?',
        answer:
          'Hormone-driven normal tissue enhancement is lowest during the second week of the cycle, preventing benign tissue changes from mimicking suspicious lesions.',
      },
      {
        question: 'Is the breast compressed during MRI like a mammogram?',
        answer:
          'No painful compression paddles are used. You lie comfortably face-down on a padded bilateral breast coil.',
      },
      {
        question: 'Can Breast MRI check both breasts at once?',
        answer:
          'Yes — bilateral coil imaging evaluates both breasts and axillary lymph nodes simultaneously in ~25–30 minutes.',
      },
      {
        question: 'Do I need contrast to check for silicone implant leaks?',
        answer:
          'No — implant integrity is evaluated accurately without IV contrast using silicone-selective sequences.',
      },
    ],
    relatedSlugs: ['mri-scan', 'whole-body-mri', 'mri-abdomen-pelvis', 'cardiac-mri'],
    lastReviewed: BASE_LAST_REVIEWED,
  },

  // 14. WHOLE BODY MRI
  {
    slug: 'whole-body-mri',
    keyword: 'Whole Body MRI',
    secondaryKeywords: ['Full Body MRI Scan', 'DWIBS MRI', 'Preventive Whole Body MRI', 'Radiation-Free Cancer Screening MRI'],
    metaTitle: 'Whole Body MRI Scan (DWIBS · 0 mSv) | Henotic',
    metaDescription:
      'Radiation-free Whole Body MRI Plain (₹27,000) covering head-to-thigh diffusion-weighted imaging (DWIBS) for preventive & oncology survey screening.',
    h1: 'Whole Body MRI Scan — Head-to-Thigh DWIBS Screening',
    heroSubtitle:
      'Comprehensive non-invasive, zero-radiation diffusion-weighted MRI survey spanning brain, neck, chest, abdomen, pelvis, spine, and proximal long bones in one session.',
    eyebrow: 'Preventive & Oncology Survey · DWIBS · 0 mSv',
    intro:
      'Whole Body MRI combines rapid anatomical imaging with whole-body diffusion-weighted background suppression (DWIBS) from skull vertex to mid-thigh — delivering a radiation-free survey for oncology surveillance, myeloma/metastasis workup, and executive preventive screening.',
    quickAnswer:
      'Whole Body MRI Plain costs ₹27,000 at Henotic Diagnostics. Using zero ionising radiation and no routine dye, it surveys the brain, spine, chest, liver, kidneys, pelvis, lymph nodes, and marrow in a single ~45–60 minute appointment.',
    primaryImage: {
      url: MRI_IMAGES.hero3tMachine,
      alt: '3.0 Tesla wide-bore Whole Body MRI scanner at Henotic Diagnostics',
      caption: 'Full-table wide-bore 3.0 Tesla MRI built for seamless head-to-thigh DWIBS screening.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹27,000',
    defaultCategoryFilter: 'Abdomen & Pelvis',
    defaultQuickScan: 'Whole Body MRI Plain',
    highlightedScanNames: [
      'Whole Body MRI Plain',
      'MRI Whole Spine Dedicated',
      'MRI Whole Abdomen Plain',
      'MRI Brain Plain',
      'MRI Cardiac',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Oncology patients under specialist surveillance (multiple myeloma, Li-Fraumeni, or follow-up staging).',
      'Health-conscious adults seeking radiation-free whole-body preventive imaging alongside blood markers.',
      'Patients with unexplained weight loss, fever of unknown origin, or widespread bone pain.',
      'Individuals looking for a comprehensive baseline survey without PET-CT or CT radiation dose.',
    ],
    sections: [
      {
        heading: 'What Whole Body MRI Covers vs Focused Diagnostic MRI',
        body: 'Whole Body MRI surveys broad anatomical stations efficiently to flag focal abnormalities requiring closer attention. If a dedicated concern exists (for example an ACL tear, subtle pituitary lesion, or focal coronary narrowing), a targeted dedicated MRI or cardiac test provides higher sub-millimetre detail.',
      },
      {
        heading: 'Zero Radiation vs Whole-Body PET-CT',
        body: 'PET-CT maps metabolic FDG avidity using a radiotracer and CT dose (~10–25 mSv), ideal for active oncology staging. Whole Body MRI (0 mSv) uses zero radiotracer and zero X-rays — making it safer for repeated preventive surveillance.',
      },
      {
        heading: 'Integrated Specialist Review',
        body: 'Multi-station stitched sagittal and axial diffusion datasets are reviewed systematically across neuro, spine, chest/abdomen, pelvis, and marrow compartments by consultant radiologists.',
      },
    ],
    preparation: [
      'Fast lightly for 3–4 hours before the scan to minimise abdominal bowel motion.',
      'Carry any prior oncology, PET-CT, ultrasound, or full-body checkup reports for side-by-side comparison.',
      'Plan for ~60–75 minutes total visit time including pre-scan safety screening and station breaks.',
      ...BASE_PREP.slice(1, 3),
    ],
    faqs: [
      {
        question: 'How much does a Whole Body MRI cost?',
        answer:
          'Whole Body MRI Plain (head-to-thigh DWIBS survey) costs ₹27,000.',
      },
      {
        question: 'Is IV contrast dye or radiation used for Whole Body MRI?',
        answer:
          'No. Whole Body MRI Plain uses zero X-ray radiation, zero radiotracer, and no routine IV contrast dye.',
      },
      {
        question: 'How long does a Whole Body MRI scan take?',
        answer:
          'Actual table acquisition typically spans 45–60 minutes across stitched anatomical stations, with brief pauses to confirm comfort.',
      },
      {
        question: 'Does Whole Body MRI detect heart blockages or tiny lung nodules?',
        answer:
          'It is a broad soft-tissue and marrow survey. Coronary artery blockages require CT Coronary Angiography, and fine lung nodules are better assessed on low-dose HRCT Chest.',
      },
      {
        question: 'Who should consider Whole Body MRI?',
        answer:
          'High-risk preventive screening patients, genetic cancer-predisposition carriers, myeloma/metastasis surveillance patients, and adults wishing to avoid repeated CT/PET radiation.',
      },
      {
        question: 'Will I receive a comprehensive structured report?',
        answer:
          'Yes — reports organise findings cleanly by organ region (Brain, Spine, Thorax, Abdomen, Pelvis, Marrow) alongside digital stitched images.',
      },
    ],
    relatedSlugs: ['mri-scan', 'mri-spine', 'mri-abdomen-pelvis', 'mri-brain'],
    lastReviewed: BASE_LAST_REVIEWED,
  },
];

export const MRI_CORE_PILLAR_LINKS = STATIC_MRI_PAGES.map((p) => ({
  slug: p.slug,
  keyword: p.keyword,
  href: `/services/mri-services/${p.slug}`,
  startingPriceLabel: p.startingPriceLabel,
  defaultCategoryFilter: p.defaultCategoryFilter,
  shortDesc: p.quickAnswer.slice(0, 120) + (p.quickAnswer.length > 120 ? '…' : ''),
}));
