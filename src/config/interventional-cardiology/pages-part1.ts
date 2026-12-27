import { INTERVENTIONAL_IMAGES } from './data';
import type { InterventionalPageContent, InterventionalSerpImage } from './types';

function trio(
  a: [string, string, string, string],
  b: [string, string, string, string],
  c: [string, string, string, string],
): [InterventionalSerpImage, InterventionalSerpImage, InterventionalSerpImage] {
  return [
    { url: a[0], alt: a[1], title: a[2], caption: a[3], width: 1200, height: 750 },
    { url: b[0], alt: b[1], title: b[2], caption: b[3], width: 1200, height: 750 },
    { url: c[0], alt: c[1], title: c[2], caption: c[3], width: 1200, height: 750 },
  ];
}

const F = INTERVENTIONAL_IMAGES;
const REVIEWED = '2026-12-27';

/**
 * Suites 1 & 2 (13 unique, non-cannibalizing pillars):
 *   Coronary Angioplasty & Complex PCI (8) + Coronary Angiography, Physiology & IVUS/OCT (5)
 */
export const INTERVENTIONAL_PAGES_PART_1: InterventionalPageContent[] = [
  // 1. coronary-angioplasty (Primary Pillar)
  {
    slug: 'coronary-angioplasty',
    suiteId: 'coronary-pci',
    keyword: 'Coronary Angioplasty',
    secondaryKeywords: ['PTCA', 'balloon angioplasty', 'heart blockage angioplasty', 'transradial angioplasty'],
    metaTitle: 'Coronary Angioplasty (PTCA) — Cost & Booking | Henotic',
    metaDescription:
      'Transradial coronary angioplasty (PTCA) led by DM Cardiology FSCAI specialists. Transparent packages from ₹1,95,000, ALARA cath lab, 24 hr CCU care.',
    h1: 'Coronary Angioplasty (PTCA) — Procedure, Cost & Recovery',
    heroSubtitle:
      'Minimally invasive wrist-first balloon angioplasty restoring blocked coronary artery flow with low-dose flat-panel fluoroscopy and 24–48 hr monitored CCU care.',
    eyebrow: 'Suite 1 · Flagship Coronary Intervention · Transradial PTCA',
    intro:
      'Coronary angioplasty (percutaneous transluminal coronary angioplasty, PTCA) widens narrowed or obstructed heart arteries using a slender balloon catheter guided from the wrist (radial artery) or groin. Performed under local anaesthesia with mild conscious sedation, it rapidly relieves chest pain (angina), improves exercise capacity, and restores life-saving oxygen flow without open-heart surgery.',
    quickAnswer:
      'Coronary angioplasty (PTCA) opens blocked coronary arteries via a tiny wrist catheter under local numbing. Packages start from ₹1,95,000 with NPPA-aligned stent guidance, 45–75 minute lab duration, and 24–48 hour monitored CCU recovery — avoiding open-heart sternotomy.',
    startingPriceLabel: 'From ₹1,95,000',
    startingPriceInr: 195000,
    shortDesc: 'Wrist-first balloon dilation restoring coronary blood flow with 24–48 hr CCU care.',
    defaultCategoryFilter: 'Coronary Angioplasty & Complex PCI',
    defaultQuickProcedure: 'Coronary Angioplasty (Transradial PTCA — Day Care / CCU)',
    highlightedProcedureNames: [
      'Coronary Angioplasty (Transradial PTCA — Day Care / CCU)',
      'Drug-Eluting Stent (DES) Package — NPPA-Aligned Pricing',
      'Coronary FFR (Fractional Flow Reserve Pressure-Wire Study)',
    ],
    primaryImage: {
      url: F.facilityAdvancedLab,
      alt: 'Digital flat-panel cath lab suite for coronary angioplasty PTCA',
      title: 'Coronary Angioplasty Cath Lab Suite — Henotic Diagnostics',
      caption: 'Digital flat-panel cath lab optimized for transradial coronary angioplasty',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityAdvancedLab, 'Coronary angioplasty digital flat-panel cath lab', 'Coronary Angioplasty Cath Lab', 'Low-dose ALARA C-arm suite for wrist-first coronary angioplasty'],
      [F.facilityCardiologyTeam, 'DM interventional cardiology team performing PTCA', 'Interventional Angioplasty Team', 'Senior FSCAI cardiologists & cardiac anaesthetists during angioplasty'],
      [F.facilityRadialLounge, 'Transradial recovery comfort lounge post angioplasty', 'Post-Angioplasty Recovery Lounge', 'Ergonomic monitored day-care & step-down cardiac recovery'],
    ),
    snomedCode: '415070008',
    whoShouldBook: [
      'Persistent angina (chest tightness) despite optimal anti-anginal medications',
      'Significant coronary stenosis (≥70% major vessel or FFR ≤ 0.80) seen on angiography',
      'Positive TMT / Stress Echo with reversible myocardial ischemia on perfusion scan',
      'Acute Coronary Syndrome (NSTEMI / unstable angina) or emergency STEMI heart attack',
    ],
    sections: [
      {
        heading: 'Transradial Wrist-First Angioplasty Technique',
        body: 'Whenever radial artery caliber permits, our team accesses the heart through a 2–3 mm puncture in the right wrist. Compared with groin access, wrist-first angioplasty cuts major bleeding complications, allows early sitting and eating, and dramatically improves patient comfort after TR-Band patent hemostasis.',
      },
      {
        heading: 'Pre-Angioplasty Clearance & Antiplatelet Protocol',
        body: 'Elective PTCA requires 6–8 hours of fasting, recent Serum Creatinine/eGFR, CBC, PT/INR, and baseline ECG/2D Echo. Prescribed dual antiplatelet therapy (Aspirin plus Clopidogrel, Ticagrelor, or Prasugrel) MUST be continued as directed by your cardiologist to keep the treated vessel open.',
      },
      {
        heading: 'Post-PTCA Recovery & Secondary Prevention',
        body: 'Most elective angioplasty patients stay 24–48 hours under continuous telemetry before walking home with a detailed stent/discharge card, graded walking plan, high-intensity statin therapy, and scheduled follow-up review.',
      },
    ],
    faqs: [
      {
        question: 'How long does coronary angioplasty take?',
        answer: 'A routine single-vessel coronary angioplasty takes 45 to 75 minutes inside the cath lab. Patients remain under monitored CCU observation for 24 to 48 hours before safe discharge.',
      },
      {
        question: 'What is the starting cost of coronary angioplasty?',
        answer: 'Transradial single-vessel coronary angioplasty packages start at ₹1,95,000, inclusive of cath lab imaging, balloon dilation, and 24-hour CCU observation. Share your angiogram for a tailored estimate.',
      },
      {
        question: 'Is coronary angioplasty better than bypass surgery (CABG)?',
        answer: 'Angioplasty is ideal for single-vessel, two-vessel, and selected multi-vessel blockages with faster recovery. Severe Left Main or complex triple-vessel diabetic disease is reviewed jointly by a Heart Team comparing PCI vs CABG.',
      },
      {
        question: 'Can I walk and eat soon after wrist-access angioplasty?',
        answer: 'Yes. With a radial TR-Band wristband, you can sit up immediately, eat a light meal within 1–2 hours, and walk around your room the next morning as cleared by your cardiologist.',
      },
      {
        question: 'When can I resume driving or office work after PTCA?',
        answer: 'Desk work typically resumes within 5–7 days after an elective procedure. Avoid driving for 1 week and heavy lifting (>5 kg) for 2–4 weeks, or longer following a heart attack.',
      },
      {
        question: 'What medicines are mandatory after coronary angioplasty?',
        answer: 'Dual antiplatelet therapy (Aspirin + P2Y12 inhibitor), high-intensity statin, and blood-pressure/heart-rate protection tablets are essential. Never stop blood thinners abruptly without consulting your DM cardiologist.',
      },
    ],
    relatedSlugs: ['coronary-stenting', 'drug-eluting-stent', 'coronary-angiography', 'coronary-ffr', 'percutaneous-coronary-intervention'],
    lastReviewed: REVIEWED,
  },

  // 2. coronary-stenting
  {
    slug: 'coronary-stenting',
    suiteId: 'coronary-pci',
    keyword: 'Coronary Stenting',
    secondaryKeywords: ['heart stent placement', 'coronary artery stent', 'stenting procedure', 'single vessel stenting'],
    metaTitle: 'Coronary Stenting — Precision Placement & Cost | Henotic',
    metaDescription:
      'High-pressure precision coronary stenting with TIMI-3 restoration, IVUS/OCT sizing & transparent billing from ₹1,98,000. Led by DM Cardiology FSCAI.',
    h1: 'Coronary Stenting — Procedure, Stent Types & Care Guide',
    heroSubtitle:
      'Permanent microscopic scaffold placement preventing elastic artery recoil after balloon dilation, optimized by IVUS/OCT apposition and dual antiplatelet protocols.',
    eyebrow: 'Suite 1 · Scaffold Precision · Single & Multi-Vessel Stenting',
    intro:
      'Coronary stenting implants a flexible, biocompatible metal mesh tube inside a balloon-expanded coronary artery so the vessel wall remains permanently open. Proper vessel sizing, high-pressure non-compliant post-dilation, and intravascular imaging verification dramatically reduce repeat narrowing (in-stent restenosis).',
    quickAnswer:
      'Coronary stenting places a permanent mesh scaffold inside a widened heart artery to keep blood flowing freely. Packages start at ₹1,98,000 with 45–75 min cath lab time, traceable implant card, and 24–48 hr CCU telemetry.',
    startingPriceLabel: 'From ₹1,98,000',
    startingPriceInr: 198000,
    shortDesc: 'Precision coronary stent implantation with implant traceability & TIMI-3 flow verification.',
    defaultCategoryFilter: 'Coronary Angioplasty & Complex PCI',
    defaultQuickProcedure: 'Coronary Stenting Package (Single-Vessel Precision Placement)',
    highlightedProcedureNames: [
      'Coronary Stenting Package (Single-Vessel Precision Placement)',
      'Drug-Eluting Stent (DES) Package — NPPA-Aligned Pricing',
      'Intravascular Ultrasound (IVUS) Guided Coronary Evaluation',
    ],
    primaryImage: {
      url: F.facilityAngioSystem,
      alt: 'High-definition fluoroscopy system for precision coronary stenting',
      title: 'Precision Coronary Stenting Imaging System',
      caption: 'Sub-millimeter angiographic guidance ensuring accurate stent length & expansion',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityAngioSystem, 'Coronary stenting fluoroscopy imaging system', 'Stent Placement Fluoroscopy', 'Real-time stent boost imaging verifying symmetric strut expansion'],
      [F.facilitySterileRoom, 'Sterile cardiac cath room prepared for coronary stenting', 'HEPA Sterile Stenting Room', 'Infection-controlled positive-pressure interventional suite'],
      [F.facilityPostObs, 'Post coronary stenting nursing telemetry monitoring', 'Post-Stenting Observation', 'Continuous ECG & access-site checks before discharge'],
    ),
    snomedCode: '36969009',
    whoShouldBook: [
      'Patients with focal ≥70% LAD, LCx, or RCA blockages needing durable scaffolding',
      'Acute coronary dissection or vessel recoil occurring during plain balloon angioplasty',
      'In-stent restenosis requiring repeat optimization with imaging guidance',
      'Patients needing second-opinion planning on stent count, diameter, and brand options',
    ],
    sections: [
      {
        heading: 'Stent Selection & Vessel-Size Matching',
        body: 'Choosing exact stent diameter and landing zones avoids edge dissections and incomplete lesion coverage. We pair quantitative coronary angiography (QCA) with IVUS or OCT whenever landing zones involve the Left Main, ostial segments, or long diffuse disease.',
      },
      {
        heading: 'Stent Boost & High-Pressure Post-Dilation',
        body: 'After deployment, enhanced fluoroscopic stent visualization confirms uniform strut expansion against the vessel wall. Non-compliant balloons eliminate under-expansion — the leading preventable cause of stent thrombosis.',
      },
      {
        heading: 'Implant Traceability Card & MRI Safety',
        body: 'Every patient receives an official stent passport listing brand, lot number, diameter, length, and vessel segment. Modern cobalt-chromium and platinum-chromium coronary stents are MR-Conditional and safe in 1.5T and 3.0T MRI scanners immediately or shortly after placement.',
      },
    ],
    faqs: [
      {
        question: 'How long does a modern coronary stent last?',
        answer: 'A coronary stent is permanent and becomes safely lined by your own arterial cells (endothelialization) over 3–12 months. Proper medication adherence and risk-factor control keep modern stents open long-term.',
      },
      {
        question: 'Can I undergo an MRI scan after coronary stenting?',
        answer: 'Yes. Nearly all contemporary stainless-steel, cobalt-chromium, and platinum-chromium stents are MR-Conditional and safe for 1.5T and 3.0T MRI scans. Carry your stent card for the radiology team.',
      },
      {
        question: 'Will a heart stent trigger airport metal detectors?',
        answer: 'No. Coronary stents are tiny, non-ferromagnetic mesh tubes inside the chest and do not set off airport security gates.',
      },
      {
        question: 'What is the difference between a bare-metal stent and a drug-eluting stent?',
        answer: 'Drug-eluting stents (DES) slowly release anti-proliferative medication to cut scar-tissue re-narrowing from ~20% (BMS) down to under 5%. DES is the standard of care in nearly all cases today.',
      },
      {
        question: 'How much does single-vessel coronary stenting cost?',
        answer: 'Single-vessel coronary stenting packages begin at ₹1,98,000 with NPPA-aligned stent billing and transparent cath lab itemization.',
      },
      {
        question: 'What happens if I miss my blood-thinner tablet after stenting?',
        answer: 'Missing dual antiplatelet doses during the first 6–12 months elevates the risk of sudden stent clotting. Never skip or pause doses for dental or minor surgeries without DM cardiology approval.',
      },
    ],
    relatedSlugs: ['drug-eluting-stent', 'coronary-angioplasty', 'intravascular-ultrasound', 'coronary-oct', 'bifurcation-pci'],
    lastReviewed: REVIEWED,
  },

  // 3. percutaneous-coronary-intervention
  {
    slug: 'percutaneous-coronary-intervention',
    suiteId: 'coronary-pci',
    keyword: 'Percutaneous Coronary Intervention',
    secondaryKeywords: ['PCI procedure', 'multi-vessel PCI', 'complex PCI', 'ad-hoc PCI'],
    metaTitle: 'Percutaneous Coronary Intervention (PCI) | Henotic',
    metaDescription:
      'Evidence-based single & multi-vessel Percutaneous Coronary Intervention (PCI) with physiology, IVUS/OCT & Heart-Team governance from ₹2,40,000.',
    h1: 'Percutaneous Coronary Intervention (PCI) — Multi-Vessel & Complex Care',
    heroSubtitle:
      'Comprehensive catheter-based coronary revascularization uniting ad-hoc and staged multi-vessel PCI with SYNTAX scoring, FFR/iFR, and intravascular imaging.',
    eyebrow: 'Suite 1 · Comprehensive Revascularization · Multi-Vessel PCI',
    intro:
      'Percutaneous Coronary Intervention (PCI) encompasses the complete family of non-surgical catheter treatments — balloon dilation, stenting, clot aspiration, physiology checks, and calcium modification — tailored to restore complete myocardial blood flow across one or multiple coronary territories.',
    quickAnswer:
      'Percutaneous Coronary Intervention (PCI) treats single- or multi-vessel coronary blockages via catheter instead of open-heart bypass. Multi-vessel PCI packages start at ₹2,40,000 with 60–110 min cath time and 48 hr CCU telemetry.',
    startingPriceLabel: 'From ₹2,40,000',
    startingPriceInr: 240000,
    shortDesc: 'Complete ad-hoc or staged multi-vessel PCI guided by SYNTAX, FFR & IVUS/OCT.',
    defaultCategoryFilter: 'Coronary Angioplasty & Complex PCI',
    defaultQuickProcedure: 'Percutaneous Coronary Intervention (Multi-Vessel PCI)',
    highlightedProcedureNames: [
      'Percutaneous Coronary Intervention (Multi-Vessel PCI)',
      'Bifurcation PCI (DK-Crush / Culotte / Left Main Branch)',
      'Chronic Total Occlusion (CTO) PCI — Antegrade / Retrograde',
    ],
    primaryImage: {
      url: F.facilityCardiologyTeam,
      alt: 'Interventional cardiology team performing multi-vessel PCI procedure',
      title: 'Multi-Vessel Percutaneous Coronary Intervention Team',
      caption: 'Heart-Team guided multi-vessel PCI restoring complete myocardial perfusion',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityCardiologyTeam, 'Interventional cardiology team during complex PCI', 'Complex PCI Cath Team', 'Synchronized multi-operator PCI care with cardiac anaesthesia backup'],
      [F.facilityHemodynamic, 'Live hemodynamic waveform console during PCI', 'PCI Hemodynamic Telemetry', 'Real-time invasive arterial pressure, ECG & SpO2 monitoring'],
      [F.facilityAdvancedLab, 'Flat-panel digital cath lab for multi-vessel PCI', 'Multi-Vessel PCI Suite', 'Dual-monitor IVUS/OCT & angiogram fusion workspace'],
    ),
    snomedCode: '415070008',
    whoShouldBook: [
      'Multi-vessel coronary artery disease suitable for complete or staged PCI',
      'Persistent ischemia with low-to-intermediate SYNTAX score (≤22)',
      'High surgical-risk patients unsuitable for open-chest CABG bypass',
      'Acute coronary syndromes needing immediate culprit-vessel stabilization',
    ],
    sections: [
      {
        heading: 'Ad-Hoc vs Staged Multi-Vessel PCI Strategy',
        body: 'Splitting complex multi-vessel procedures into planned staged sessions lowers total iodinated contrast load and radiation exposure — safeguarding kidney health while allowing careful heart-team evaluation of each coronary territory.',
      },
      {
        heading: 'Functional Complete Revascularization',
        body: 'Instead of stenting every anatomical narrowing, contemporary PCI uses FFR/iFR to target only truly ischemic segments. Functional revascularization minimizes total metal length and improves long-term event-free survival.',
      },
      {
        heading: 'Mechanical Backup for High-Risk PCI',
        body: 'For patients with severely reduced ejection fraction (<30%) or unprotected Left Main disease, our cardiac team coordinates prophylactic IABP or Impella hemodynamic support during PCI.',
      },
    ],
    faqs: [
      {
        question: 'How is PCI different from plain coronary angioplasty?',
        answer: 'PCI is the umbrella medical term covering balloon angioplasty plus modern adjuncts such as Drug-Eluting Stents, FFR/iFR pressure wires, IVUS/OCT imaging, Rotablation, and Shockwave IVL.',
      },
      {
        question: 'Why might my cardiologist recommend staged PCI over two days or weeks?',
        answer: 'Staged PCI divides complex multi-vessel stenting into shorter sessions, protecting kidney function by capping contrast volume and reducing overall radiation dose.',
      },
      {
        question: 'What is a SYNTAX score in PCI planning?',
        answer: 'The SYNTAX score quantifies coronary blockage complexity from 2D angiography. Low-to-intermediate scores generally favor PCI, while very high scores are evaluated jointly against CABG bypass surgery.',
      },
      {
        question: 'What is the cost of multi-vessel PCI?',
        answer: 'Multi-vessel PCI packages begin at ₹2,40,000 depending on vessel count, stent number, and imaging adjuncts (FFR/IVUS/OCT/IVL).',
      },
      {
        question: 'Is open-heart surgical backup available for complex PCI?',
        answer: 'Yes. High-risk complex PCI procedures follow structured Heart-Team protocols with cardiothoracic surgical backup and dedicated ICU telemetry.',
      },
      {
        question: 'What follow-up testing is recommended after multi-vessel PCI?',
        answer: 'Routine lipid panels (target LDL <55 mg/dL), HbA1c, renal checks, and periodic 2D Echo or clinical angina reviews are scheduled at 1, 3, 6, and 12 months.',
      },
    ],
    relatedSlugs: ['coronary-angioplasty', 'bifurcation-pci', 'chronic-total-occlusion-pci', 'intravascular-ultrasound', 'impella-device-insertion'],
    lastReviewed: REVIEWED,
  },

  // 4. drug-eluting-stent
  {
    slug: 'drug-eluting-stent',
    suiteId: 'coronary-pci',
    keyword: 'Drug-Eluting Stent',
    secondaryKeywords: ['DES stent', 'medicated heart stent', 'NPPA stent price', 'everolimus sirolimus stent'],
    metaTitle: 'Drug-Eluting Stent (DES) — NPPA Price & Info | Henotic',
    metaDescription:
      'Latest-generation thin-strut Drug-Eluting Stent (DES) implantation with transparent NPPA-aligned pricing from ₹1,90,000. Reduced restenosis rates.',
    h1: 'Drug-Eluting Stent (DES) — Types, NPPA Pricing & Benefits',
    heroSubtitle:
      'Controlled-release everolimus and sirolimus thin-strut medicated stents minimizing re-narrowing with transparent NPPA-aligned invoicing.',
    eyebrow: 'Suite 1 · NPPA-Aligned Medicated Stents · Thin-Strut DES',
    intro:
      'A Drug-Eluting Stent (DES) combines a precision laser-cut metal scaffold with a microscopic polymer coating that slowly releases antiproliferative medication (such as everolimus, sirolimus, or zotarolimus) directly into the artery wall over weeks — preventing excessive scar tissue from re-blocking the vessel.',
    quickAnswer:
      'Drug-Eluting Stents (DES) release targeted medication to cut artery re-narrowing below 5%. Packages start from ₹1,90,000 with NPPA-aligned stent billing, official lot/batch passport card, and 24–48 hr CCU care.',
    startingPriceLabel: 'From ₹1,90,000',
    startingPriceInr: 190000,
    shortDesc: 'Thin-strut medicated coronary stent with transparent NPPA-aligned pricing & passport.',
    defaultCategoryFilter: 'Coronary Angioplasty & Complex PCI',
    defaultQuickProcedure: 'Drug-Eluting Stent (DES) Package — NPPA-Aligned Pricing',
    highlightedProcedureNames: [
      'Drug-Eluting Stent (DES) Package — NPPA-Aligned Pricing',
      'Coronary Stenting Package (Single-Vessel Precision Placement)',
      'Coronary OCT (Optical Coherence Tomography — 10-Micron Imaging)',
    ],
    primaryImage: {
      url: F.facilitySterileRoom,
      alt: 'Sterile interventional cardiology room for Drug-Eluting Stent implantation',
      title: 'Drug-Eluting Stent (DES) Cath Lab Suite',
      caption: 'Latest-generation ultrathin DES deployment in a positive-pressure sterile cath room',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilitySterileRoom, 'Sterile cath room for drug-eluting stent placement', 'Sterile DES Implant Room', 'Strict sterile handling & batch barcode verification for every DES'],
      [F.facilityAngioSystem, 'Coronary imaging confirming drug-eluting stent expansion', 'DES Fluoroscopic Verification', 'High-definition stent boost checking strut symmetry'],
      [F.facilityPostObs, 'Post-DES patient observation and stent passport handover', 'Post-DES Telemetry Care', 'Includes official NPPA invoice & permanent stent passport card'],
    ),
    snomedCode: '414509005',
    whoShouldBook: [
      'Diabetic patients at elevated risk of scar-tissue in-stent restenosis',
      'Long coronary lesions, small vessels (<2.75 mm), or Left Main/LAD disease',
      'Patients seeking transparent NPPA-regulated medicated stent quotations',
      'Prior bare-metal stent restenosis requiring durable medicated re-stenting',
    ],
    sections: [
      {
        heading: 'Biodegradable-Polymer vs Durable-Polymer DES',
        body: 'Ultrathin cobalt-chromium and platinum-chromium struts promote rapid endothelial healing while lowering chronic inflammation. Both biodegradable-polymer and fluoropolymer everolimus/zotarolimus platforms deliver excellent multi-year safety and patency.',
      },
      {
        heading: 'Transparent NPPA-Aligned Billing & Sticker Proof',
        body: 'Every invoice adheres strictly to Government of India NPPA ceiling pricing for coronary stents, accompanied by the manufacturer batch sticker affixed to your discharge summary and implanted stent card.',
      },
      {
        heading: 'Shortened Dual Antiplatelet Flexibility',
        body: 'Modern biocompatible DES designs allow individualized 3- to 12-month dual antiplatelet therapy (DAPT) durations in patients at high bleeding risk — always customized jointly by your cardiologist.',
      },
    ],
    faqs: [
      {
        question: 'Are Drug-Eluting Stent prices regulated in India?',
        answer: 'Yes. The National Pharmaceutical Pricing Authority (NPPA) caps coronary DES unit prices across India. We provide itemized billing along with the original manufacturer batch sticker.',
      },
      {
        question: 'Which medication is better — everolimus or sirolimus?',
        answer: 'Both everolimus and sirolimus (plus zotarolimus) are proven first-line limus-family drugs with comparably low restenosis rates. Selection depends on vessel anatomy, lesion length, and bleeding profile.',
      },
      {
        question: 'Can a Drug-Eluting Stent dissolve away completely?',
        answer: 'No. On contemporary DES platforms, the polymer coating may biodegrade over months while the ultrathin metallic scaffold stays permanently to support the artery wall.',
      },
      {
        question: 'How long must I take blood thinners after a DES?',
        answer: 'Typically 6 to 12 months of dual antiplatelet therapy (DAPT) followed by lifelong single antiplatelet medication, tailored by your cardiologist for bleeding and clotting risk.',
      },
      {
        question: 'What is the package cost for a Drug-Eluting Stent?',
        answer: 'Single-vessel DES angioplasty packages start at ₹1,90,000, reflecting NPPA-aligned stent pricing plus cath lab and 24-hour CCU care.',
      },
      {
        question: 'How do you confirm my DES is fully expanded?',
        answer: 'We use stent-boost fluoroscopy routinely and intravascular imaging (IVUS/OCT) in complex lesions to ensure optimal minimum stent area and zero edge malapposition.',
      },
    ],
    relatedSlugs: ['coronary-stenting', 'coronary-angioplasty', 'coronary-oct', 'intravascular-ultrasound', 'bifurcation-pci'],
    lastReviewed: REVIEWED,
  },

  // 5. chronic-total-occlusion-pci
  {
    slug: 'chronic-total-occlusion-pci',
    suiteId: 'coronary-pci',
    keyword: 'Chronic Total Occlusion PCI',
    secondaryKeywords: ['CTO PCI', '100 percent blockage angioplasty', 'retrograde CTO', 'chronic blockage stenting'],
    metaTitle: 'Chronic Total Occlusion (CTO) PCI — 100% Block | Henotic',
    metaDescription:
      'Specialized antegrade & retrograde CTO PCI for 100% chronically occluded coronary arteries (>3 months). Packages from ₹2,65,000 by senior operators.',
    h1: 'Chronic Total Occlusion (CTO) PCI — Opening 100% Heart Blockages',
    heroSubtitle:
      'Dedicated microcatheter, dual-injection, antegrade & retrograde wire-escalation strategies reopening long-standing 100% coronary occlusions without open bypass.',
    eyebrow: 'Suite 1 · Advanced Complex PCI · 100% Occlusion Program',
    intro:
      'A Chronic Total Occlusion (CTO) is a complete 100% blockage inside a coronary artery present for more than 3 months. Opening CTOs requires specialized hybrid algorithms (antegrade wire escalation, dissection-re-entry, and retrograde collateral crossing) to relieve refractory angina and improve quality of life.',
    quickAnswer:
      'Chronic Total Occlusion (CTO) PCI reopens 100% heart blockages older than 3 months using specialized dual-access microcatheters without open-heart surgery. Packages start at ₹2,65,000 with 90–180 min lab time and 48–72 hr CCU care.',
    startingPriceLabel: 'From ₹2,65,000',
    startingPriceInr: 265000,
    shortDesc: 'Hybrid antegrade & retrograde recanalization of 100% chronically blocked arteries.',
    defaultCategoryFilter: 'Coronary Angioplasty & Complex PCI',
    defaultQuickProcedure: 'Chronic Total Occlusion (CTO) PCI — Antegrade / Retrograde',
    highlightedProcedureNames: [
      'Chronic Total Occlusion (CTO) PCI — Antegrade / Retrograde',
      'Rotational Atherectomy (Rotablation) for Calcified Arteries',
      'Intravascular Ultrasound (IVUS) Guided Coronary Evaluation',
    ],
    primaryImage: {
      url: F.facilityAdvancedLab,
      alt: 'High-precision cath lab for Chronic Total Occlusion CTO PCI',
      title: 'CTO PCI Dual-Injection Cath Lab Suite',
      caption: 'Extended-duration low-dose fluoroscopy calibrated for complex CTO recanalization',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityAdvancedLab, 'CTO PCI advanced flat-panel cath lab', 'CTO PCI Dedicated Lab', 'Dual-access biradial or radial-femoral setup for collateral mapping'],
      [F.facilityCardiologyTeam, 'Senior CTO operator team performing retrograde wiring', 'Dedicated CTO Operators', 'Experienced DM Cardiology FSCAI team with IVUS tracking'],
      [F.facilityHemodynamic, 'Continuous hemodynamic monitoring during CTO PCI', 'CTO Safety Monitoring', 'Real-time contrast cap, radiation tracking & hemodynamic telemetry'],
    ),
    snomedCode: '415070008',
    whoShouldBook: [
      'Patients with a 100% blocked artery causing persistent angina despite maximal tablets',
      'Documented viable heart muscle on Cardiac MRI or PET-CT viability scan',
      'Patients advised bypass surgery solely for a single stubborn CTO lesion',
      'Previously failed standard angioplasty attempts seeking specialist CTO review',
    ],
    sections: [
      {
        heading: 'Dual-Injection Mapping & Hybrid CTO Algorithm',
        body: 'Two simultaneous slim catheters visualize both the proximal cap and distal collateral filling of the occluded artery. Our operators seamlessly pivot between antegrade wire escalation, controlled re-entry, and retrograde collateral crossing for optimal safety and success.',
      },
      {
        heading: 'Pre-Procedure Viability & J-CTO Complexity Review',
        body: 'Before scheduling CTO PCI, we verify ischemic burden and muscle viability (often via 3.0T Cardiac MRI or 18F-FDG Cardiac PET-CT) alongside CT Coronary Angiogram calcium mapping to calculate the J-CTO score.',
      },
      {
        heading: 'Contrast Cap, Radiation Safety & Post-PCI Monitoring',
        body: 'Strict ALARA pulsed fluoroscopy caps radiation exposure, while hydration protocols protect kidneys. Patients are monitored in CCU telemetry for 48–72 hours before ambulation and discharge.',
      },
    ],
    faqs: [
      {
        question: 'Can a 100% blocked heart artery really be opened without bypass surgery?',
        answer: 'Yes. In experienced dedicated CTO centers using hybrid antegrade/retrograde techniques and microcatheters, contemporary technical success rates exceed 85–90% in carefully selected lesions.',
      },
      {
        question: 'What tests are needed before planning CTO PCI?',
        answer: 'Previous angiogram DVD, recent Creatinine/eGFR, 2D Echo, and often a viability study (Cardiac MRI or PET-CT) confirming that the downstream heart muscle will benefit from re-opening.',
      },
      {
        question: 'How long does a CTO PCI procedure take?',
        answer: 'Because chronic blockages are dense and fibrous, CTO PCI typically takes 90 to 180 minutes inside the cath lab, followed by 48–72 hours of CCU monitoring.',
      },
      {
        question: 'Why does CTO PCI cost more than routine angioplasty?',
        answer: 'CTO PCI utilizes specialized dual-access sheaths, multiple hydrophilic/stiff guidewires, microcatheters, IVUS guidance, and extended cath lab time. Packages start from ₹2,65,000.',
      },
      {
        question: 'Is every 100% chronic blockage required to be opened?',
        answer: 'No. If a patient has zero symptoms, good collaterals, or non-viable scarred muscle downstream, medical therapy may remain the safest choice.',
      },
      {
        question: 'What happens if CTO crossing is halted due to contrast or radiation limits?',
        answer: 'Patient safety always comes first. Operators may stop gracefully at safety thresholds and re-attempt a staged session later with modified caps or alternate collateral routes.',
      },
    ],
    relatedSlugs: ['percutaneous-coronary-intervention', 'rotational-atherectomy', 'intravascular-lithotripsy', 'intravascular-ultrasound', 'coronary-angioplasty'],
    lastReviewed: REVIEWED,
  },

  // 6. bifurcation-pci
  {
    slug: 'bifurcation-pci',
    suiteId: 'coronary-pci',
    keyword: 'Bifurcation PCI',
    secondaryKeywords: ['DK-Crush stenting', 'Left Main bifurcation PCI', 'two-stent angioplasty', 'side branch stenting'],
    metaTitle: 'Bifurcation PCI — DK-Crush & Left Main Care | Henotic',
    metaDescription:
      'Precision coronary Bifurcation PCI (Provisional, DK-Crush, Culotte & Left Main) with kissing-balloon POT optimization from ₹2,50,000.',
    h1: 'Bifurcation PCI — Left Main & Side-Branch Stenting',
    heroSubtitle:
      'Evidence-based Provisional and Two-Stent (DK-Crush, Culotte, TAP) bifurcation angioplasty protecting vital side-branch arteries with IVUS/OCT precision.',
    eyebrow: 'Suite 1 · Complex Branch Anatomy · DK-Crush / POT',
    intro:
      'Roughly 15–20% of coronary blockages sit at a Y-shaped arterial fork (bifurcation) where plaque threatens both the main vessel and a large side branch. Bifurcation PCI uses carefully choreographed stenting, Proximal Optimization Technique (POT), and kissing-balloon inflations to keep both branches widely patent.',
    quickAnswer:
      'Bifurcation PCI treats blockages at Y-shaped coronary forks (including the Left Main) using Provisional or DK-Crush two-stent techniques guided by IVUS/OCT. Packages start at ₹2,50,000 with 48 hr CCU care.',
    startingPriceLabel: 'From ₹2,50,000',
    startingPriceInr: 250000,
    shortDesc: 'DK-Crush, Culotte & Provisional side-branch stenting with kissing-balloon POT.',
    defaultCategoryFilter: 'Coronary Angioplasty & Complex PCI',
    defaultQuickProcedure: 'Bifurcation PCI (DK-Crush / Culotte / Left Main Branch)',
    highlightedProcedureNames: [
      'Bifurcation PCI (DK-Crush / Culotte / Left Main Branch)',
      'Intravascular Ultrasound (IVUS) Guided Coronary Evaluation',
      'Coronary OCT (Optical Coherence Tomography — 10-Micron Imaging)',
    ],
    primaryImage: {
      url: F.facilityHemodynamic,
      alt: 'Hemodynamic & imaging monitoring during complex bifurcation PCI',
      title: 'Bifurcation PCI Precision Monitoring Suite',
      caption: 'Continuous invasive pressure & dual-branch fluoroscopy during DK-Crush PCI',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityHemodynamic, 'Hemodynamic monitoring for bifurcation Left Main PCI', 'Bifurcation Hemodynamics', 'Live coronary pressure & rhythm tracking during branch wiring'],
      [F.facilityAngioSystem, 'High-definition angiographic views of coronary bifurcation', 'Branch Fork Visualization', 'Dedicated cranial/caudal angles eliminating branch foreshortening'],
      [F.facilityCardiologyTeam, 'Interventional team performing two-stent bifurcation PCI', 'Heart-Team Bifurcation Care', 'Senior FSCAI operators verified by IVUS/OCT post-dilation'],
    ),
    snomedCode: '415070008',
    whoShouldBook: [
      'Distal Left Main bifurcation disease dividing into LAD and Left Circumflex',
      'Large diagonal, obtuse marginal, or PDA side-branch origin narrowings (≥2.25 mm)',
      'Medina 1,1,1 true bifurcation lesions needing dedicated two-stent durability',
      'Patients seeking IVUS-guided stent optimization for branch carina preservation',
    ],
    sections: [
      {
        heading: 'Provisional vs Upfront Two-Stent (DK-Crush / Culotte)',
        body: 'Smaller side branches are safely treated with a single main-vessel stent (provisional approach). Large, heavily diseased side branches (>2.5 mm, long ostial plaque) achieve superior long-term patency with planned Double-Kissing Crush (DK-Crush) or Culotte stenting.',
      },
      {
        heading: 'Mandatory POT & Kissing-Balloon Finalization',
        body: 'Proximal Optimization Technique (POT) molds the main stent to the wider proximal segment, while simultaneous kissing-balloon inflation clears struts from the side-branch mouth and centers the carina.',
      },
      {
        heading: 'Role of IVUS & OCT in Bifurcation Safety',
        body: 'Intravascular ultrasound is strongly recommended for Left Main bifurcation PCI, measuring exact lumen area (MLA) and confirming full circumferential apposition across the polygon of confluence.',
      },
    ],
    faqs: [
      {
        question: 'Why are bifurcation blockages more complex than straight-vessel lesions?',
        answer: 'Expanding a stent in the main artery can shift plaque (snow-plow effect) and pinch the side branch. Specialized techniques preserve unobstructed flow down both forks.',
      },
      {
        question: 'What is the DK-Crush technique?',
        answer: 'Double-Kissing Crush places a side-branch stent slightly inside the main artery, crushes it neatly, re-wires, and performs two synchronized kissing-balloon inflations — delivering best-in-class results in complex Left Main bifurcations.',
      },
      {
        question: 'Is IVUS required for Left Main bifurcation PCI?',
        answer: 'International cardiology guidelines strongly endorse IVUS guidance during Left Main PCI to confirm proper sizing, eliminate malapposition, and reduce cardiac mortality.',
      },
      {
        question: 'What is the indicative cost of Bifurcation PCI?',
        answer: 'Bifurcation PCI packages start at ₹2,50,000, covering complex side-branch wires, kissing balloons, and CCU telemetry (exact total depends on stent count and IVUS/OCT).',
      },
      {
        question: 'Can Left Main bifurcation always be stented instead of CABG?',
        answer: 'No. Low-to-intermediate SYNTAX score Left Main bifurcations often respond excellently to IVUS-guided PCI; complex triple-vessel diabetic patients are evaluated jointly for CABG.',
      },
      {
        question: 'How long is hospital stay after bifurcation stenting?',
        answer: 'Most patients stay 48 hours in CCU/step-down telemetry to verify stable ECG, enzymes, and access-site healing before returning home.',
      },
    ],
    relatedSlugs: ['percutaneous-coronary-intervention', 'intravascular-ultrasound', 'coronary-oct', 'drug-eluting-stent', 'coronary-stenting'],
    lastReviewed: REVIEWED,
  },

  // 7. rotational-atherectomy
  {
    slug: 'rotational-atherectomy',
    suiteId: 'coronary-pci',
    keyword: 'Rotational Atherectomy',
    secondaryKeywords: ['rotablation', 'calcified artery angioplasty', 'diamond burr PCI', 'coronary calcium removal'],
    metaTitle: 'Rotational Atherectomy (Rotablation) — Cost | Henotic',
    metaDescription:
      'High-speed diamond-burr Rotational Atherectomy (Rotablation) debulking rock-hard calcified coronary blockages for full stent expansion from ₹2,60,000.',
    h1: 'Rotational Atherectomy (Rotablation) for Calcified Coronary Arteries',
    heroSubtitle:
      'Precision diamond-coated micro-burr atherectomy sanding dense luminal calcium so balloons and Drug-Eluting Stents expand smoothly and safely.',
    eyebrow: 'Suite 1 · Calcium Debulking · High-Speed Diamond Burr',
    intro:
      'Severely calcified coronary arteries behave like rigid stone pipes — ordinary balloons cannot crack them, risking under-expanded stents and early failure. Rotational Atherectomy (Rotablation) spins an olive-shaped diamond-tipped burr (1.25–1.75 mm) at 140,000–180,000 RPM to selectively pulverize inelastic plaque into microscopic particles.',
    quickAnswer:
      'Rotational Atherectomy (Rotablation) uses a high-speed diamond burr to shave hard calcium inside coronary arteries before stenting. Packages start at ₹2,60,000 with 75–120 min cath time and 48 hr CCU care.',
    startingPriceLabel: 'From ₹2,60,000',
    startingPriceInr: 260000,
    shortDesc: 'Diamond-burr plaque modification clearing severe rock-hard coronary calcium.',
    defaultCategoryFilter: 'Coronary Angioplasty & Complex PCI',
    defaultQuickProcedure: 'Rotational Atherectomy (Rotablation) for Calcified Arteries',
    highlightedProcedureNames: [
      'Rotational Atherectomy (Rotablation) for Calcified Arteries',
      'Intravascular Lithotripsy (IVL / Shockwave Calcium Modification)',
      'Intravascular Ultrasound (IVUS) Guided Coronary Evaluation',
    ],
    primaryImage: {
      url: F.facilitySterileRoom,
      alt: 'Sterile cath lab equipped for Rotational Atherectomy Rotablation',
      title: 'Rotational Atherectomy (Rotablation) Suite',
      caption: 'High-speed burr console & heparin-saline flush setup in HEPA-sterile cath room',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilitySterileRoom, 'Sterile cardiac cath lab for rotablation atherectomy', 'Rotablation Cath Suite', 'Precision diamond-burr debulking setup with continuous telemetry'],
      [F.facilityAdvancedLab, 'Flat-panel digital gantry for calcified vessel PCI', 'Calcium Modification Imaging', 'Clear fluoroscopic calcium tracking before DES placement'],
      [F.facilityHemodynamic, 'Continuous ECG and blood pressure telemetry during rotablation', 'Safety Hemodynamic Console', 'Real-time pacing backup & hemodynamic waveform monitoring'],
    ),
    snomedCode: '397193006',
    whoShouldBook: [
      'Uncrossable, rigid coronary blockages where standard balloons fail to pass',
      'Undilatable heavy luminal calcium arcs (>270° on IVUS or OCT)',
      'Elderly, long-standing diabetic, or CKD patients with calcific coronary disease',
      'Failed prior stent expansion requiring calcium ablation before optimization',
    ],
    sections: [
      {
        heading: 'How Differential Cutting Protects Healthy Artery Walls',
        body: 'Because healthy elastic artery tissue gently deflects away from the rotating burr while brittle calcified plaque cannot, Rotablation selectively ablates hard calcium while preserving supple vessel integrity. Microscopic debris (<5 microns) passes harmlessly through capillaries.',
      },
      {
        heading: 'Rotablation vs Shockwave IVL Selection',
        body: 'Rotablation excels when tight calcified narrowings are uncrossable by a balloon catheter (luminal/superficial calcium). Shockwave IVL is favored for deep concentric calcium rings in larger vessels once a balloon can cross. Complex cases sometimes combine both.',
      },
      {
        heading: 'Rota-Flush Cooling & Post-Procedure Safety',
        body: 'Continuous pressurized heparin-vasodilator flush prevents thermal injury and microvascular slow-flow during short 15–20 second burr runs, followed by IVUS/OCT-verified stenting and 48-hour CCU observation.',
      },
    ],
    faqs: [
      {
        question: 'Where do the shaved calcium particles go during Rotablation?',
        answer: 'The diamond burr grinds calcium into microscopic fragments smaller than a red blood cell (~5 microns), which wash harmlessly downstream and are cleared naturally by the body.',
      },
      {
        question: 'Is Rotational Atherectomy painful?',
        answer: 'No. Like standard angioplasty, it is performed under local wrist/groin numbing and mild sedation. You may briefly hear a faint whirring sound from the bedside console.',
      },
      {
        question: 'What is the cost of Rotablation angioplasty?',
        answer: 'Rotational Atherectomy packages begin at ₹2,60,000, reflecting specialized RotaWire, diamond burr console, and complex stenting care.',
      },
      {
        question: 'Who commonly needs Rotablation instead of plain ballooning?',
        answer: 'Patients over 65, long-standing diabetics, and chronic kidney disease (CKD) patients frequently develop rigid calcified plaque requiring Rotablation for full stent expansion.',
      },
      {
        question: 'Can Rotablation be performed through the wrist (radial artery)?',
        answer: 'Yes. Using modern 6F guiding catheters and 1.25–1.5 mm burrs, many Rotablation procedures are comfortably completed via transradial wrist access.',
      },
      {
        question: 'Is a stent still placed after Rotablation?',
        answer: 'Yes. Rotablation prepares and smooths the rigid vessel wall so a Drug-Eluting Stent (DES) can expand symmetrically to its full intended diameter.',
      },
    ],
    relatedSlugs: ['intravascular-lithotripsy', 'chronic-total-occlusion-pci', 'intravascular-ultrasound', 'coronary-oct', 'percutaneous-coronary-intervention'],
    lastReviewed: REVIEWED,
  },

  // 8. intravascular-lithotripsy
  {
    slug: 'intravascular-lithotripsy',
    suiteId: 'coronary-pci',
    keyword: 'Intravascular Lithotripsy',
    secondaryKeywords: ['IVL', 'Shockwave IVL', 'coronary lithotripsy', 'calcium fracture balloon'],
    metaTitle: 'Intravascular Lithotripsy (IVL / Shockwave) | Henotic',
    metaDescription:
      'Sonic pressure-wave Intravascular Lithotripsy (IVL / Shockwave) fracturing deep coronary calcium for safe stent expansion. Packages from ₹2,85,000.',
    h1: 'Intravascular Lithotripsy (IVL / Shockwave) — Sonic Calcium Therapy',
    heroSubtitle:
      'Next-generation sonic pressure-wave balloon therapy gently fracturing deep concentric arterial calcium without spinning burrs or thermal injury.',
    eyebrow: 'Suite 1 · Shockwave Calcium Modification · Safe Vessel Prep',
    intro:
      'Inspired by kidney-stone lithotripsy, Coronary Intravascular Lithotripsy (IVL) delivers localized sonic pressure waves from miniature emitters inside a low-pressure balloon. The waves pass harmlessly through soft tissue yet selectively crack both superficial and deep concentric calcium shells — restoring vessel compliance for optimal stenting.',
    quickAnswer:
      'Intravascular Lithotripsy (IVL / Shockwave) uses sonic pressure waves to safely crack hard superficial and deep coronary calcium before stenting. Packages start at ₹2,85,000 with minimal perforation risk and 48 hr CCU care.',
    startingPriceLabel: 'From ₹2,85,000',
    startingPriceInr: 285000,
    shortDesc: 'Low-pressure sonic wave balloon cracking deep concentric coronary calcium safely.',
    defaultCategoryFilter: 'Coronary Angioplasty & Complex PCI',
    defaultQuickProcedure: 'Intravascular Lithotripsy (IVL / Shockwave Calcium Modification)',
    highlightedProcedureNames: [
      'Intravascular Lithotripsy (IVL / Shockwave Calcium Modification)',
      'Rotational Atherectomy (Rotablation) for Calcified Arteries',
      'Coronary OCT (Optical Coherence Tomography — 10-Micron Imaging)',
    ],
    primaryImage: {
      url: F.facilityAngioSystem,
      alt: 'High-resolution coronary imaging suite for Intravascular Lithotripsy IVL',
      title: 'Shockwave Intravascular Lithotripsy (IVL) Suite',
      caption: 'OCT/IVUS-guided sonic pressure-wave calcium modification before DES deployment',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityAngioSystem, 'Coronary IVL shockwave balloon imaging suite', 'IVL Imaging Guidance', 'OCT/IVUS confirmation of deep circumferential calcium fractures'],
      [F.facilityCardiologyTeam, 'Interventional cardiology team performing Shockwave IVL', 'Shockwave IVL Team', 'Senior DM Cardiology FSCAI operators skilled in complex calcium PCI'],
      [F.facilityTrBand, 'Transradial TR-Band closure after IVL angioplasty', 'Radial Closure Post-IVL', 'Comfortable wrist-access hemostasis following shockwave vessel prep'],
    ),
    snomedCode: '415070008',
    whoShouldBook: [
      'Deep, thick concentric coronary calcium (>270° arc, >0.5 mm thick on OCT/IVUS)',
      'Under-expanded previously implanted stents encased in stubborn calcium rings',
      'Complex Left Main or bifurcation calcified lesions preserving side-branch wires',
      'Patients seeking lower perforation and slow-flow risk vs high-speed burring',
    ],
    sections: [
      {
        heading: 'How Sonic Pressure Waves Crack Deep Arterial Calcium',
        body: 'Inflated gently to just 4 atmospheres, the IVL balloon emits 10-pulse cycles of unfocused acoustic energy (~50 atm effective peak) that shatter rigid calcium crystals inside the vessel wall while keeping delicate soft tissue untouched.',
      },
      {
        heading: 'Major Safety Advantages Over Mechanical Atherectomy',
        body: 'Unlike spinning burrs, IVL permits leaving protective guidewires inside side branches during treatment, carries ultra-low risk of coronary perforation or distal embolization, and uses a familiar balloon-catheter workflow.',
      },
      {
        heading: 'IVUS / OCT-Verified Calcium Fracture & Stent Expansion',
        body: 'Post-IVL imaging confirms visible calcium fractures and uniform lumen expansion before deploying a thin-strut Drug-Eluting Stent — driving durable, symmetry-verified stent results.',
      },
    ],
    faqs: [
      {
        question: 'Is Shockwave IVL the same as kidney-stone lithotripsy?',
        answer: 'It uses the same scientific principle of acoustic pressure waves, miniaturized inside a specialized coronary balloon catheter to fracture only hard vascular calcium safely.',
      },
      {
        question: 'Does the shockwave energy hurt the patient?',
        answer: 'No. The acoustic pulses act strictly over millimeters inside the calcified artery wall; patients remain comfortable under local numbing and mild sedation.',
      },
      {
        question: 'Can IVL rescue an older under-expanded heart stent?',
        answer: 'Yes. Off-label and specialized operator workflows frequently use IVL to crack calcium trapped behind under-expanded older stents, enabling full re-dilation.',
      },
      {
        question: 'What is the cost of Intravascular Lithotripsy (IVL)?',
        answer: 'Coronary IVL + angioplasty packages begin at ₹2,85,000, reflecting the single-use sonic emitter balloon catheter, generator console, and complex PCI care.',
      },
      {
        question: 'When is IVL better than Rotablation?',
        answer: 'IVL shines for deep thick concentric calcium and bifurcation lesions where side-branch wires must stay protected. Rotablation is preferred if a tight blockage is uncrossable by a balloon.',
      },
      {
        question: 'How long is hospital recovery after IVL PCI?',
        answer: 'Typical cath lab time is 60–110 minutes followed by 48 hours of CCU observation before discharge home.',
      },
    ],
    relatedSlugs: ['rotational-atherectomy', 'coronary-oct', 'intravascular-ultrasound', 'bifurcation-pci', 'coronary-angioplasty'],
    lastReviewed: REVIEWED,
  },

  // 9. coronary-angiography
  {
    slug: 'coronary-angiography',
    suiteId: 'angiography-physiology',
    keyword: 'Coronary Angiography',
    secondaryKeywords: ['CAG test', 'transradial angiogram', 'heart dye test', 'wrist angiography'],
    metaTitle: 'Coronary Angiography (CAG) — Cost & Day Care | Henotic',
    metaDescription:
      'Day-care transradial Coronary Angiography (wrist access) with TR-Band closure, cine DVD/DICOM & DM cardiologist report from ₹40,000. 4–6 hr discharge.',
    h1: 'Coronary Angiography (CAG) — Wrist-Access Day-Care Procedure',
    heroSubtitle:
      'Gold-standard X-ray contrast visualization of all coronary arteries through a tiny wrist puncture with minimal discomfort, same-day discharge, and full cine DICOM DVD.',
    eyebrow: 'Suite 2 · Diagnostic Gold Standard · Transradial Day-Care',
    intro:
      'Coronary Angiography (CAG) delivers exact real-time X-ray movies of the blood vessels supplying your heart muscle (LM, LAD, LCx, RCA). Using preferred right-wrist transradial access and iso-osmolar dye, it pinpoints whether chest pain arises from significant blockages or non-obstructive plaque.',
    quickAnswer:
      'Transradial Coronary Angiography maps every heart artery via a tiny wrist catheter in 20–35 minutes. Packages start at ₹40,000 (Renal-Safe Low-Contrast ₹48,000) with TR-Band closure and same-day 4–6 hr discharge.',
    startingPriceLabel: 'From ₹40,000',
    startingPriceInr: 40000,
    shortDesc: 'Wrist-first 20–35 min diagnostic angiogram with same-day 4–6 hr discharge & DICOM DVD.',
    defaultCategoryFilter: 'Coronary Angiography, FFR & IVUS/OCT',
    defaultQuickProcedure: 'Transradial Coronary Angiography (Wrist Access — Day Care)',
    highlightedProcedureNames: [
      'Transradial Coronary Angiography (Wrist Access — Day Care)',
      'Transfemoral Coronary Angiography (Groin Access)',
      'Renal-Safe Ultra-Low Contrast Coronary Angiography (CKD / Diabetic)',
    ],
    primaryImage: {
      url: F.facilityTrBand,
      alt: 'Transradial TR-Band wrist closure after day-care coronary angiography',
      title: 'Transradial Coronary Angiography — Henotic Diagnostics',
      caption: 'Gentle radial TR-Band wristband hemostasis enabling 4–6 hr same-day home return',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityTrBand, 'Radial artery TR-Band compression care after CAG', 'Wrist-Access Day-Care CAG', 'Patent wrist hemostasis with immediate sitting & light meals'],
      [F.facilityAngioSystem, 'Coronary angiography flat-panel cine imaging system', 'HD Cine Angiography Suite', 'Sub-millimeter stenosis grading & TIMI flow mapping'],
      [F.facilityRadialLounge, 'Comfortable cardiac radial day-care recovery lounge', 'Radial Recovery Lounge', 'Ergonomic recliner observation before same-day discharge'],
    ),
    snomedCode: '33367005',
    whoShouldBook: [
      'Abnormal TMT, Stress Echo, or Coronary CT Angiogram needing definitive confirmation',
      'Typical exertional chest pain, unexplained breathlessness, or new heart failure',
      'Pre-operative coronary clearance before heart valve or major non-cardiac surgery',
      'Post-CABG bypass graft check or suspected recurrent angina after prior stenting',
    ],
    sections: [
      {
        heading: 'Transradial (Wrist) vs Transfemoral (Groin) Access',
        body: 'Over 90% of diagnostic angiograms are performed via the right radial artery at the wrist — slashing bleeding risk, eliminating lying flat for 6 hours, and letting you return home the very same day. Femoral access remains available when radial arteries are narrow or complex grafts are imaged.',
      },
      {
        heading: 'Renal-Safe Ultra-Low Contrast Protocol for CKD & Diabetes',
        body: 'Patients with elevated Serum Creatinine or diabetes receive protocolized pre/post isotonic saline hydration and minimal volumes of iso-osmolar contrast dye — safeguarding kidney health while capturing sharp diagnostic frames.',
      },
      {
        heading: 'Complete Cine DVD, DICOM & Second-Opinion Portability',
        body: 'You leave with the full annotated cine angiography DVD/DICOM files, quantitative % stenosis & SYNTAX map, and a signed DM cardiologist report ready for any cardiac surgeon or Heart-Team review.',
      },
    ],
    faqs: [
      {
        question: 'How long does coronary angiography take?',
        answer: 'Inside the cath lab, diagnostic coronary angiography takes just 20 to 35 minutes. Including prep and TR-Band radial recovery, most day-care patients go home within 4 to 6 hours.',
      },
      {
        question: 'What is the cost of coronary angiography?',
        answer: 'Transradial Coronary Angiography starts at ₹40,000, Transfemoral at ₹42,000, and Renal-Safe Low-Contrast CAG at ₹48,000, inclusive of cine DVD/DICOM and signed DM cardiologist report.',
      },
      {
        question: 'Is coronary angiography performed while I am awake?',
        answer: 'Yes. You receive local wrist numbing and gentle calming sedation so you stay relaxed and awake with zero need for general anaesthesia.',
      },
      {
        question: 'Do I have to fast before angiography?',
        answer: 'Fast 6–8 hours from solid food and milk before an elective slot. Small sips of plain water are allowed for morning blood-pressure, cholesterol, and antiplatelet tablets.',
      },
      {
        question: 'Will a stent automatically be placed if a blockage is found?',
        answer: 'No. Diagnostic angiography never commits you to a stent without clear consent and severity confirmation (≥70% narrowing or positive FFR ≤ 0.80).',
      },
      {
        question: 'What blood test is mandatory before contrast angiography?',
        answer: 'A recent Serum Creatinine / eGFR report (within 15–30 days) plus CBC and PT/INR coagulation profile are required to ensure kidney and bleeding safety.',
      },
    ],
    relatedSlugs: ['coronary-ffr', 'coronary-ifr', 'intravascular-ultrasound', 'coronary-oct', 'coronary-angioplasty'],
    lastReviewed: REVIEWED,
  },

  // 10. coronary-ffr
  {
    slug: 'coronary-ffr',
    suiteId: 'angiography-physiology',
    keyword: 'Coronary FFR',
    secondaryKeywords: ['fractional flow reserve', 'FFR heart test', 'pressure wire test', 'borderline blockage test'],
    metaTitle: 'Coronary FFR Pressure-Wire Study — Cost | Henotic',
    metaDescription:
      'Evidence-based Coronary FFR (Fractional Flow Reserve ≤0.80) pressure-wire testing during angiography to prevent unnecessary stenting. From ₹1,50,000.',
    h1: 'Coronary FFR (Fractional Flow Reserve) — Pressure-Wire Ischemia Test',
    heroSubtitle:
      'Gold-standard physiological flow measurement confirming whether borderline 50–70% blockages actually restrict blood flow — ethically preventing unnecessary stents.',
    eyebrow: 'Suite 2 · Coronary Physiology · FFR ≤ 0.80 Standard',
    intro:
      'Visual angiograms can over- or under-estimate intermediate (50–69%) heart blockages. Coronary Fractional Flow Reserve (FFR) threads a hair-thin electronic pressure sensor across the narrowing to compare blood pressure downstream versus upstream under mild hyperemia — proving objectively if stenting will truly help.',
    quickAnswer:
      'Coronary FFR uses a pressure-sensor wire to measure real blood flow across borderline 50–70% blockages. An FFR > 0.80 safely avoids unnecessary stents; FFR ≤ 0.80 supports targeted PCI. Packages start at ₹1,50,000.',
    startingPriceLabel: 'From ₹1,50,000',
    startingPriceInr: 150000,
    shortDesc: 'Pressure-wire flow confirmation (≤0.80 threshold) preventing unnecessary stenting.',
    defaultCategoryFilter: 'Coronary Angiography, FFR & IVUS/OCT',
    defaultQuickProcedure: 'Coronary FFR (Fractional Flow Reserve Pressure-Wire Study)',
    highlightedProcedureNames: [
      'Coronary FFR (Fractional Flow Reserve Pressure-Wire Study)',
      'Coronary iFR / RFR (Adenosine-Free Resting Physiology Study)',
      'Transradial Coronary Angiography (Wrist Access — Day Care)',
    ],
    primaryImage: {
      url: F.facilityHemodynamic,
      alt: 'FFR pressure-wire hemodynamic waveform console',
      title: 'Coronary FFR Physiology Monitoring System',
      caption: 'Continuous distal-to-aortic pressure ratio (Pd/Pa) pullback curve verification',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityHemodynamic, 'Live coronary FFR pressure waveform readout', 'FFR Pullback Waveforms', 'Objective Pd/Pa hyperemic ratio ≤0.80 ischemia verification'],
      [F.facilityAdvancedLab, 'Digital cath lab integrating FFR physiology console', 'Integrated FFR Cath Suite', 'Same-session pressure-wire assessment during diagnostic angiography'],
      [F.facilityRadialLounge, 'Day-care radial recovery lounge after FFR study', 'Same-Day FFR Discharge', '4–6 hour outpatient recovery when medical therapy is confirmed'],
    ),
    snomedCode: '442254008',
    whoShouldBook: [
      'Borderline 50–69% coronary narrowings seen on diagnostic or CT angiography',
      'Multi-vessel lesions to determine which specific vessel truly causes angina',
      'Patients seeking an ethical second opinion before committing to stent placement',
      'Serial tandem stenoses requiring pullback pressure mapping',
    ],
    sections: [
      {
        heading: 'How to Read Your FFR Number (0.80 Threshold)',
        body: 'Normal unobstructed arteries record an FFR of 1.00. Landmark trials (FAME, DEFER) prove that blockages with FFR > 0.80 carry excellent outcomes on optimal medications alone, whereas FFR ≤ 0.80 identifies true flow-limiting ischemia benefiting from stenting.',
      },
      {
        heading: 'Caffeine Hold & Hyperemic Adenosine Safety',
        body: 'Avoid coffee, tea, cola, chocolate, and energy drinks for 12–24 hours prior to FFR, as caffeine blocks adenosine response. Patients with severe asthma or COPD may instead undergo adenosine-free resting iFR/RFR testing.',
      },
      {
        heading: 'Seamless Transition to Ad-Hoc PCI When Needed',
        body: 'If FFR confirms ≤ 0.80, the same pressure wire guides discussion and optional same-session stenting — minimizing repeat punctures and total contrast exposure.',
      },
    ],
    faqs: [
      {
        question: 'Can Coronary FFR help me avoid an unnecessary stent?',
        answer: 'Yes. Clinical trials consistently demonstrate that ~30–40% of visually borderline lesions have FFR > 0.80 and are safely treated with medicines alone rather than stents.',
      },
      {
        question: 'Why must I avoid tea and coffee before an FFR test?',
        answer: 'Caffeine competes with the short-acting medication (adenosine) used to induce maximal blood flow, potentially producing a falsely reassuring reading.',
      },
      {
        question: 'Is FFR painful or risky?',
        answer: 'Passing the microscopic sensor wire is painless. The brief adenosine flush causes mild temporary chest tightness or warmth lasting 30–60 seconds and disappears instantaneously when stopped.',
      },
      {
        question: 'What if I have asthma and cannot take adenosine?',
        answer: 'You can undergo resting iFR or RFR (adenosine-free physiology), which delivers comparable accuracy without triggering bronchospasm.',
      },
      {
        question: 'What is the cost of Coronary FFR testing?',
        answer: 'Diagnostic Angiography + FFR Pressure-Wire Study packages start at ₹1,50,000, inclusive of disposable pressure wire, physiology console, and signed DM report.',
      },
      {
        question: 'How soon can I go home after a negative FFR test?',
        answer: 'If no stent is needed, radial TR-Band recovery takes 4–6 hours and you return home the very same day.',
      },
    ],
    relatedSlugs: ['coronary-ifr', 'coronary-angiography', 'intravascular-ultrasound', 'coronary-oct', 'coronary-angioplasty'],
    lastReviewed: REVIEWED,
  },

  // 11. coronary-ifr
  {
    slug: 'coronary-ifr',
    suiteId: 'angiography-physiology',
    keyword: 'Coronary iFR',
    secondaryKeywords: ['instantaneous wave-free ratio', 'RFR test', 'adenosine-free FFR', 'resting coronary physiology'],
    metaTitle: 'Coronary iFR / RFR — Adenosine-Free Test | Henotic',
    metaDescription:
      'Adenosine-free Coronary iFR / RFR (≤0.89 threshold) resting pressure-wire testing — ideal for asthma, COPD & tandem lesions. Packages from ₹1,55,000.',
    h1: 'Coronary iFR / RFR — Adenosine-Free Physiology Assessment',
    heroSubtitle:
      'Fast, medication-free resting pressure-wire ratio (iFR ≤ 0.89) accurately assessing borderline coronary lesions without adenosine chest discomfort.',
    eyebrow: 'Suite 2 · Adenosine-Free Physiology · iFR ≤ 0.89 Standard',
    intro:
      'Instantaneous Wave-Free Ratio (iFR) and Resting Full-Cycle Ratio (RFR) measure coronary blood pressure drop during a calm resting cardiac phase — completely eliminating hyperemic adenosine infusions. That makes iFR/RFR faster, gentler, and safer for patients with asthma, COPD, AV block, or recent caffeine intake.',
    quickAnswer:
      'Coronary iFR / RFR assesses borderline blockages without adenosine medication. An iFR > 0.89 safely defers stenting; iFR ≤ 0.89 confirms ischemia. Packages start at ₹1,55,000 with 4–6 hr day-care discharge.',
    startingPriceLabel: 'From ₹1,55,000',
    startingPriceInr: 155000,
    shortDesc: 'Zero-adenosine resting pressure-wire assessment ideal for asthma/COPD & tandem lesions.',
    defaultCategoryFilter: 'Coronary Angiography, FFR & IVUS/OCT',
    defaultQuickProcedure: 'Coronary iFR / RFR (Adenosine-Free Resting Physiology Study)',
    highlightedProcedureNames: [
      'Coronary iFR / RFR (Adenosine-Free Resting Physiology Study)',
      'Coronary FFR (Fractional Flow Reserve Pressure-Wire Study)',
      'Transradial Coronary Angiography (Wrist Access — Day Care)',
    ],
    primaryImage: {
      url: F.facilityHemodynamic,
      alt: 'Coronary iFR resting wave-free pressure ratio monitoring display',
      title: 'Coronary iFR / RFR Adenosine-Free Suite',
      caption: 'Real-time wave-free diastolic window co-registered directly on angiogram frames',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityHemodynamic, 'Live iFR/RFR resting cardiac wave monitoring', 'iFR / RFR Console', 'Zero-adenosine beat-by-beat diastolic pressure ratio'],
      [F.facilityTrBand, 'Radial TR-Band recovery care after iFR study', 'Gentle Wrist Day-Care', 'Zero adenosine flush — comfortable outpatient experience'],
      [F.facilityAngioSystem, 'Co-registered angiography imaging for iFR pullback', 'Virtual Stent Pullback', 'Pinpoints exact ischemic segment in multi-lesion vessels'],
    ),
    snomedCode: '442254008',
    whoShouldBook: [
      'Asthma, COPD, or severe reactive airway patients unsuitable for adenosine',
      'Patients with slow heart rate, AV conduction block, or low blood pressure',
      'Serial tandem blockages along one artery mapped cleanly by iFR pullback',
      'Patients wanting fast, comfortable ischemia confirmation during angiogram',
    ],
    sections: [
      {
        heading: 'How iFR Differs from FFR (0.89 vs 0.80 Threshold)',
        body: 'Large randomized trials (DEFINE-FLAIR, iFR-SWEDEHEART) confirmed iFR is non-inferior to FFR for guiding stenting decisions. Because iFR samples naturally stable diastolic flow, its ischemic cut-off is ≤ 0.89 versus ≤ 0.80 for hyperemic FFR.',
      },
      {
        heading: 'Co-Registered iFR Pullback Roadmap',
        body: 'Pulling the pressure wire across multiple narrowings plots each millimeter’s pressure drop right onto the angiogram — predicting exact physiologic gain before placing even one stent.',
      },
      {
        heading: 'Comfort & Time Efficiency',
        body: 'Skipping adenosine cuts lab time by 5–10 minutes and removes transient flushing, dyspnea, and bronchospasm risk entirely.',
      },
    ],
    faqs: [
      {
        question: 'Is Coronary iFR as accurate as FFR?',
        answer: 'Yes. Major international trials enrolling over 4,500 patients showed identical 1-year and 5-year heart safety outcomes between iFR-guided (≤0.89) and FFR-guided (≤0.80) care.',
      },
      {
        question: 'Why is iFR preferred in asthma or COPD patients?',
        answer: 'Adenosine infusions used in FFR can trigger airway tightness in asthma/COPD. Because iFR requires zero adenosine, it avoids respiratory side effects completely.',
      },
      {
        question: 'Does drinking morning coffee ruin an iFR test?',
        answer: 'Because iFR works at natural resting flow without adenosine, minor caffeine does not invalidate the reading — though fasting rules for angiography still apply.',
      },
      {
        question: 'What is the cost of Coronary iFR / RFR testing?',
        answer: 'Angiography + Resting iFR / RFR packages begin at ₹1,55,000, inclusive of disposable sensor wire, co-registered pullback curve, and signed MD report.',
      },
      {
        question: 'What does an iFR reading of 0.94 mean?',
        answer: 'A value above 0.89 indicates non-flow-limiting narrowing where optimal medical therapy is generally recommended over stenting.',
      },
      {
        question: 'Can iFR and FFR both be run on the same wire?',
        answer: 'Yes. Modern hybrid pressure wires perform resting iFR first and can add hyperemic FFR selectively if a grey-zone reading (0.86–0.93) appears.',
      },
    ],
    relatedSlugs: ['coronary-ffr', 'coronary-angiography', 'intravascular-ultrasound', 'coronary-oct', 'coronary-angioplasty'],
    lastReviewed: REVIEWED,
  },

  // 12. intravascular-ultrasound
  {
    slug: 'intravascular-ultrasound',
    suiteId: 'angiography-physiology',
    keyword: 'Intravascular Ultrasound',
    secondaryKeywords: ['IVUS heart test', 'IVUS guided PCI', 'Left Main IVUS', 'coronary ultrasound'],
    metaTitle: 'Intravascular Ultrasound (IVUS) — Cost & Info | Henotic',
    metaDescription:
      '360° Intravascular Ultrasound (IVUS) measuring true coronary lumen size, Left Main area & plaque burden with zero extra contrast dye. From ₹1,75,000.',
    h1: 'Intravascular Ultrasound (IVUS) — 360° Inside-the-Artery Imaging',
    heroSubtitle:
      'High-frequency miniature ultrasound catheter inside the coronary lumen measuring true vessel diameter, Left Main area, and full stent expansion without contrast dye.',
    eyebrow: 'Suite 2 · Intravascular Imaging · Zero-Contrast Capable',
    intro:
      'Unlike 2D X-ray angiography which shows only a shadow of the bloodstream, Intravascular Ultrasound (IVUS) looks outward from inside the artery wall at 360° cross-sectional depth — revealing exact plaque burden, deep calcium, true vessel size, and post-stent apposition.',
    quickAnswer:
      'Intravascular Ultrasound (IVUS) threads a miniature ultrasound probe inside coronary arteries to measure true vessel size, Left Main area, and stent expansion with zero extra dye. Packages start at ₹1,75,000.',
    startingPriceLabel: 'From ₹1,75,000',
    startingPriceInr: 175000,
    shortDesc: '360° deep-penetration inside-the-artery ultrasound for Left Main & CKD PCI guidance.',
    defaultCategoryFilter: 'Coronary Angiography, FFR & IVUS/OCT',
    defaultQuickProcedure: 'Intravascular Ultrasound (IVUS) Guided Coronary Evaluation',
    highlightedProcedureNames: [
      'Intravascular Ultrasound (IVUS) Guided Coronary Evaluation',
      'Coronary OCT (Optical Coherence Tomography — 10-Micron Imaging)',
      'Bifurcation PCI (DK-Crush / Culotte / Left Main Branch)',
    ],
    primaryImage: {
      url: F.facilityAdvancedLab,
      alt: 'Cath lab console configured for Intravascular Ultrasound IVUS imaging',
      title: 'IVUS-Guided Coronary Imaging Suite',
      caption: 'Cross-sectional lumen, EEL sizing & Left Main MLA verification inside the cath lab',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityAdvancedLab, 'Digital cath lab running IVUS coronary pullback', 'IVUS Coronary Suite', 'Deep-penetration 360° ultrasound sizing without extra contrast dye'],
      [F.facilityCardiologyTeam, 'DM cardiologists analyzing cross-sectional IVUS frames', 'IVUS-Guided PCI Team', 'Proven to lower stent failure and target-lesion revascularization'],
      [F.facilityHemodynamic, 'Synchronized IVUS and hemodynamic monitoring screen', 'Precision Stent Sizing', 'Exact minimum stent area (MSA) & edge-dissection check'],
    ),
    snomedCode: '399208008',
    whoShouldBook: [
      'Left Main coronary artery narrowing (minimum lumen area MLA check ≥6.0 mm²)',
      'CKD / diabetic patients needing ultra-low or zero-contrast PCI guidance',
      'Long diffuse blockages, chronic occlusions (CTO), or large ectatic vessels',
      'Prior in-stent restenosis diagnosing under-expansion vs tissue regrowth',
    ],
    sections: [
      {
        heading: 'Zero-Contrast Imaging Advantage for Kidney Disease',
        body: 'Because sound waves travel effortlessly through blood, IVUS does NOT need iodinated dye flushes to capture crisp images — making it indispensable for CKD patients undergoing low- or zero-contrast angioplasty.',
      },
      {
        heading: 'Why IVUS Improves Long-Term Stent Survival',
        body: 'Randomized trials (ULTIMATE, IVUS-XPL) prove IVUS-guided stenting achieves larger minimum stent areas (MSA), eliminates hidden edge tears, and reduces heart attacks and repeat stenting over 3–5 years.',
      },
      {
        heading: 'Left Main Coronary Decision Thresholds',
        body: 'An IVUS-measured Left Main Minimum Lumen Area (MLA) ≥ 6.0 mm² generally supports safe deferral with medicines, whereas < 6.0 mm² signals hemodynamic significance requiring revascularization review.',
      },
    ],
    faqs: [
      {
        question: 'Does IVUS add extra X-ray radiation or kidney dye?',
        answer: 'No. IVUS uses harmless high-frequency sound waves (ultrasound) rather than X-rays or iodinated dye — making it the safest intravascular tool for CKD patients.',
      },
      {
        question: 'How is IVUS different from a chest 2D Echo?',
        answer: 'A 2D Echo scans from outside your ribcage to view heart chambers and valves. IVUS places a tiny catheter probe directly inside the millimeter-wide coronary artery to measure plaque and stent expansion.',
      },
      {
        question: 'When do cardiologists prefer IVUS over OCT?',
        answer: 'IVUS is ideal for large/ostial Left Main arteries, chronic kidney disease (dye-free), and deep vessel sizing. OCT excels at 10-micron plaque rupture, thrombus, and calcium-thickness measurement.',
      },
      {
        question: 'What is the cost of an IVUS study?',
        answer: 'IVUS-guided coronary evaluation packages begin at ₹1,75,000, inclusive of disposable ultrasound catheter, cross-sectional pullback measurements, and DM cardiology report.',
      },
      {
        question: 'Does IVUS hurt inside the coronary artery?',
        answer: 'No. Heart arteries lack pain fibers inside their inner lining; patients feel nothing while the flexible catheter performs its motorized pullback.',
      },
      {
        question: 'How long does IVUS add to an angioplasty?',
        answer: 'Pre- and post-stent IVUS pullbacks add only 10 to 15 minutes inside the cath lab while substantially enhancing long-term stent durability.',
      },
    ],
    relatedSlugs: ['coronary-oct', 'coronary-ffr', 'bifurcation-pci', 'chronic-total-occlusion-pci', 'coronary-stenting'],
    lastReviewed: REVIEWED,
  },

  // 13. coronary-oct
  {
    slug: 'coronary-oct',
    suiteId: 'angiography-physiology',
    keyword: 'Coronary OCT',
    secondaryKeywords: ['optical coherence tomography', 'OCT heart scan', '10 micron plaque imaging', 'stent apposition OCT'],
    metaTitle: 'Coronary OCT — 10-Micron Plaque Imaging | Henotic',
    metaDescription:
      'Ultra-high 10-micron Coronary OCT (Optical Coherence Tomography) revealing thin-cap plaque rupture, calcium depth & stent strut apposition from ₹1,85,000.',
    h1: 'Coronary OCT (Optical Coherence Tomography) — 10-Micron Imaging',
    heroSubtitle:
      'Near-infrared optical imaging inside coronary arteries delivering 10× higher resolution than ultrasound for plaque characterization and precision stent optimization.',
    eyebrow: 'Suite 2 · Micro-Resolution Optics · 10-Micron Clarity',
    intro:
      'Coronary Optical Coherence Tomography (OCT) uses harmless near-infrared light inside the artery to capture microscopic 10-micron cross-sections — differentiating lipid-rich vulnerable plaques, blood clots (thrombus), spontaneous dissection (SCAD), calcium arc/thickness, and pinpoint stent strut apposition.',
    quickAnswer:
      'Coronary OCT delivers 10-micron optical resolution inside heart arteries — 10× sharper than IVUS — to inspect plaque rupture, calcium thickness, and stent expansion. Packages start at ₹1,85,000.',
    startingPriceLabel: 'From ₹1,85,000',
    startingPriceInr: 185000,
    shortDesc: '10-micron infrared inside-the-artery imaging for plaque, calcium & stent apposition.',
    defaultCategoryFilter: 'Coronary Angiography, FFR & IVUS/OCT',
    defaultQuickProcedure: 'Coronary OCT (Optical Coherence Tomography — 10-Micron Imaging)',
    highlightedProcedureNames: [
      'Coronary OCT (Optical Coherence Tomography — 10-Micron Imaging)',
      'Intravascular Ultrasound (IVUS) Guided Coronary Evaluation',
      'Intravascular Lithotripsy (IVL / Shockwave Calcium Modification)',
    ],
    primaryImage: {
      url: F.facilityAngioSystem,
      alt: 'High-resolution coronary OCT optical coherence tomography suite',
      title: 'Coronary OCT 10-Micron Imaging Suite',
      caption: '3D fly-through optical pullback visualizing plaque cap thickness & stent struts',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityAngioSystem, 'Coronary OCT optical coherence tomography imaging display', '10-Micron OCT Resolution', 'Microscopic clarity for plaque erosion, SCAD & stent struts'],
      [F.facilitySterileRoom, 'Sterile cardiac cath room prepared for OCT-guided PCI', 'OCT-Guided PCI Suite', 'Automated calcium scoring steering IVL vs Rotablation choice'],
      [F.facilityPostObs, 'Post-OCT observation and digital DICOM report handover', '3D OCT Report Archive', 'Full cross-sectional video stills included on discharge'],
    ),
    snomedCode: '719002006',
    whoShouldBook: [
      'Acute heart attacks (MINOCA / SCAD) clarifying plaque rupture vs erosion vs dissection',
      'Heavy coronary calcium needing exact thickness/arc measurement before IVL or Rotablation',
      'In-stent restenosis or stent thrombosis diagnosing uncovered struts or neoatherosclerosis',
      'Complex PCI requiring pinpoint strut apposition and edge-dissection clearance',
    ],
    sections: [
      {
        heading: '10× Sharper Micro-Anatomy vs Conventional Ultrasound',
        body: 'OCT measures fibrous cap thickness down to 10 microns, clearly exposing vulnerable thin-cap fibroatheromas, red vs white thrombus, and microscopic tears invisible on standard angiograms or lower-resolution IVUS.',
      },
      {
        heading: 'The Rule of 5s for Calcium Modification',
        body: 'Modern OCT calcium scoring identifies arcs >180°, thickness >0.5 mm, and length >5 mm — alerting your operator immediately whether Shockwave IVL or Rotational Atherectomy is required before attempting stenting.',
      },
      {
        heading: 'Blood-Clearance Flush & Renal Considerations',
        body: 'Because light scatters in red blood cells, OCT uses a brief 3-second contrast or dextran flush to clear the artery lumen cleanly. Patients with advanced CKD may alternatively choose dye-free IVUS.',
      },
    ],
    faqs: [
      {
        question: 'Why does OCT give sharper pictures than IVUS?',
        answer: 'OCT uses short-wavelength near-infrared light instead of sound waves, achieving 10–15 micron resolution — roughly ten times sharper than ultrasound.',
      },
      {
        question: 'Can OCT detect the exact cause of a heart attack with normal-looking angiogram?',
        answer: 'Yes. In MINOCA or suspected SCAD (spontaneous coronary artery dissection), OCT clearly separates hidden plaque erosion, micro-thrombus, and inner-wall tears.',
      },
      {
        question: 'Is OCT safe for patients with severe kidney disease?',
        answer: 'Each OCT pullback needs a brief contrast flush (~12–15 ml). In advanced CKD (eGFR < 30), low-contrast dextran flush or dye-free IVUS is typically preferred.',
      },
      {
        question: 'What is the cost of Coronary OCT?',
        answer: 'Coronary OCT packages start at ₹1,85,000, inclusive of disposable optical catheter, 3D pullback reconstruction, and DM cardiology interpretation.',
      },
      {
        question: 'Does OCT help verify my stent was implanted perfectly?',
        answer: 'Yes. Post-PCI OCT detects under-expansion, struts floating away from the wall (malapposition), tissue prolapse, and edge tears so they can be fixed immediately.',
      },
      {
        question: 'How long does an OCT pullback take?',
        answer: 'The actual optical image capture finishes in just 2–3 seconds during a brief automated pullback inside the coronary artery.',
      },
    ],
    relatedSlugs: ['intravascular-ultrasound', 'intravascular-lithotripsy', 'rotational-atherectomy', 'drug-eluting-stent', 'coronary-ffr'],
    lastReviewed: REVIEWED,
  },
];
