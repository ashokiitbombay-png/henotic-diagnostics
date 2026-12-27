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
 * Suites 3 & 4 (13 unique, non-cannibalizing pillars):
 *   Structural Heart & Device Closures (7) + Valvuloplasty, Coarctation & MCS (6)
 */
export const INTERVENTIONAL_PAGES_PART_2: InterventionalPageContent[] = [
  // 14. transcatheter-aortic-valve-replacement
  {
    slug: 'transcatheter-aortic-valve-replacement',
    suiteId: 'structural-heart',
    keyword: 'Transcatheter Aortic Valve Replacement',
    secondaryKeywords: ['TAVR', 'TAVI', 'non-surgical aortic valve replacement', 'aortic stenosis valve'],
    metaTitle: 'TAVR / TAVI Valve Replacement — Workup & Info | Henotic',
    metaDescription:
      'Heart-Team TAVR / TAVI non-surgical aortic valve replacement workup & root aortography from ₹90,000. CT sizing, femoral planning & backup surgery.',
    h1: 'TAVR / TAVI — Transcatheter Aortic Valve Replacement',
    heroSubtitle:
      'Keyhole aortic valve replacement through a groin artery for severe aortic stenosis — Heart-Team pre-TAVR workup, root aortography, and valve-sizing pathways.',
    eyebrow: 'Suite 3 · Structural Valve Program · TAVR / TAVI',
    intro:
      'Transcatheter Aortic Valve Replacement (TAVR, also called TAVI) delivers a collapsible replacement aortic valve via a slim femoral artery catheter — wedging it inside the diseased calcified valve without opening the chest or stopping the heart. Ideal for elderly or elevated-risk severe aortic stenosis patients.',
    quickAnswer:
      'TAVR / TAVI replaces a severely narrowed aortic valve through a keyhole groin catheter without open-heart surgery. Comprehensive pre-TAVR workup & root aortography start at ₹90,000 with Heart-Team CT/Echo valve sizing.',
    startingPriceLabel: 'From ₹90,000*',
    startingPriceInr: 90000,
    shortDesc: 'Non-surgical keyhole aortic valve replacement workup & Heart-Team TAVI planning.',
    defaultCategoryFilter: 'Structural Heart & Device Closures',
    defaultQuickProcedure: 'TAVR / TAVI Workup & Transcatheter Aortic Valve Replacement',
    highlightedProcedureNames: [
      'TAVR / TAVI Workup & Transcatheter Aortic Valve Replacement',
      'Aortic Balloon Valvuloplasty (BAV Bridge / Palliative Care)',
      'Transradial Coronary Angiography (Wrist Access — Day Care)',
    ],
    primaryImage: {
      url: F.facilityAdvancedLab,
      alt: 'Hybrid-ready digital cath lab for TAVR TAVI aortic valve planning',
      title: 'TAVR / TAVI Structural Heart Program — Henotic Diagnostics',
      caption: 'Root aortography & Heart-Team valve sizing for transcatheter aortic valve replacement',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityAdvancedLab, 'Digital cath lab for TAVR TAVI valve planning', 'TAVR Hybrid Readiness', 'Co-axial root aortography & iliofemoral access mapping'],
      [F.facilityCardiologyTeam, 'Heart-Team cardiologists reviewing TAVR CT sizing', 'TAVR Heart Team', 'Joint cardiology, imaging & cardiac surgery decision pathway'],
      [F.facilityPostObs, 'Monitored CCU recovery after structural valve workup', '48–72 Hr Recovery Plan', 'Fast mobilization avoiding sternotomy & lengthy ICU stays'],
    ),
    snomedCode: '708605003',
    whoShouldBook: [
      'Severe symptomatic aortic stenosis (mean gradient ≥40 mmHg, valve area <1.0 cm²)',
      'High, intermediate, or selected low-surgical-risk adults preferring non-surgical care',
      'Degenerated prior surgical bioprosthetic aortic valve needing valve-in-valve TAVR',
      'Patients requiring pre-TAVI coronary clearance and iliofemoral access sizing',
    ],
    sections: [
      {
        heading: 'Pre-TAVR Workup: Root Aortography, CT & Echo Sizing',
        body: 'Exact valve sizing prevents paravalvular leak and pacemaker complications. Our ₹90,000 workup pairs coronary angiography, root aortography, aortic gradient confirmation, and ECG-gated CT aortic/iliofemoral access review.',
      },
      {
        heading: 'Self-Expanding vs Balloon-Expandable Valve Platforms',
        body: 'Depending on annulus diameter, coronary height, calcium distribution, and conduction baseline, the Heart Team matches either balloon-expandable or repositionable self-expanding transcatheter valves.',
      },
      {
        heading: 'Rapid Recovery vs Open-Heart Surgery (SAVR)',
        body: 'With no breastbone incision or heart-lung machine, transfemoral TAVR patients routinely walk within 24 hours and return home in 2–4 days — far faster than traditional open-heart valve surgery.',
      },
    ],
    faqs: [
      {
        question: 'Is the ₹90,000 tariff for the complete TAVR valve implant?',
        answer: '₹90,000 covers the comprehensive Pre-TAVI / TAVR cath workup, root aortography, and Heart-Team sizing. Final valve-implant hospital packages depend on the selected valve brand (balloon vs self-expanding) and insurance coverage.',
      },
      {
        question: 'Who decides between TAVR and open-heart valve surgery (SAVR)?',
        answer: 'A multidisciplinary Heart Team (interventional cardiologist, cardiac surgeon, radiologist, anaesthetist) reviews age, valve anatomy, calcium, coronary disease, and surgical risk together.',
      },
      {
        question: 'Does TAVR require general anaesthesia?',
        answer: 'Most modern transfemoral TAVR implants use minimalist conscious sedation plus local groin numbing, allowing faster recovery and earlier discharge.',
      },
      {
        question: 'How long does a transcatheter aortic valve last?',
        answer: 'Clinical follow-up confirms strong durability comparable to surgical tissue valves at 5–10+ years, with valve-in-valve repeat TAVR feasible later if needed.',
      },
      {
        question: 'What tests should I bring for a TAVR consultation?',
        answer: 'Bring your latest 2D Echo report/CD, ECG, Serum Creatinine, CBC, and any prior CT chest/aortogram or coronary angiogram films.',
      },
      {
        question: 'Can aortic stenosis patients with kidney disease undergo TAVR?',
        answer: 'Yes — ultra-low contrast root protocols, saline hydration, and echo-fusion minimize kidney dye load during both workup and implantation.',
      },
    ],
    relatedSlugs: ['aortic-balloon-valvuloplasty', 'transcatheter-mitral-valve-repair', 'coronary-angiography', 'left-atrial-appendage-closure', 'intra-aortic-balloon-pump'],
    lastReviewed: REVIEWED,
  },

  // 15. transcatheter-mitral-valve-repair
  {
    slug: 'transcatheter-mitral-valve-repair',
    suiteId: 'structural-heart',
    keyword: 'Transcatheter Mitral Valve Repair',
    secondaryKeywords: ['TMVR', 'MitraClip', 'edge-to-edge mitral repair', 'non-surgical mitral valve'],
    metaTitle: 'Transcatheter Mitral Valve Repair (TMVR) | Henotic',
    metaDescription:
      'TEE-guided Transcatheter Mitral Valve Repair (TMVR / MitraClip) evaluation & Heart-Team pathways for severe mitral regurgitation. From ₹1,55,000*.',
    h1: 'Transcatheter Mitral Valve Repair (TMVR / Edge-to-Edge Clip)',
    heroSubtitle:
      'Minimally invasive venous catheter repair gripping leaking mitral valve leaflets together under 3D TEE guidance — relieving heart failure breathlessness without open surgery.',
    eyebrow: 'Suite 3 · Structural Valve Program · TMVR / MitraClip',
    intro:
      'Severe mitral regurgitation (MR) forces blood backward into the lungs with every heartbeat, triggering fatigue, ankle swelling, and repeated hospital admissions. Transcatheter Edge-to-Edge Repair (TEER / MitraClip) clips the central leaking leaflets together via a groin vein — cutting leakage without sternotomy.',
    quickAnswer:
      'Transcatheter Mitral Valve Repair (TMVR / MitraClip) repairs a severely leaking mitral valve through a groin vein under 3D echo guidance — ideal for high-surgical-risk patients. Evaluation & Heart-Team workups start at ₹1,55,000*.',
    startingPriceLabel: 'From ₹1,55,000*',
    startingPriceInr: 155000,
    shortDesc: 'Non-surgical 3D TEE-guided edge-to-edge mitral valve clip repair assessment.',
    defaultCategoryFilter: 'Structural Heart & Device Closures',
    defaultQuickProcedure: 'Transcatheter Mitral Valve Repair (TMVR / Edge-to-Edge Clip)',
    highlightedProcedureNames: [
      'Transcatheter Mitral Valve Repair (TMVR / Edge-to-Edge Clip)',
      'Balloon Mitral Valvotomy (BMV / PTMC Inoue Technique)',
      'TAVR / TAVI Workup & Transcatheter Aortic Valve Replacement',
    ],
    primaryImage: {
      url: F.facilityHemodynamic,
      alt: '3D echo and hemodynamic monitoring suite for TMVR mitral repair',
      title: 'Transcatheter Mitral Valve Repair (TMVR) Program',
      caption: 'Live 3D TEE & left-atrial hemodynamic pressure reduction monitoring',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityHemodynamic, 'Live pressure and echo monitoring for TMVR repair', 'TMVR Pressure Telemetry', 'Instant reduction in left-atrial V-wave confirmed live'],
      [F.facilityCardiologyTeam, 'Structural Heart Team evaluating mitral clip anatomy', 'Mitral Heart Team', 'Joint interventional, echo-imaging & heart-failure specialists'],
      [F.facilityPostObs, 'Monitored recovery after percutaneous mitral repair', 'Post-TMVR Recovery', 'Zero sternotomy scar with 2–3 day monitored discharge pathway'],
    ),
    snomedCode: '708606002',
    whoShouldBook: [
      'Severe degenerative (primary) mitral regurgitation at high open-heart surgical risk',
      'Functional (secondary) MR causing recurrent heart-failure admissions despite GDMT',
      'Patients with low ejection fraction needing gentler leaflet repair without bypass pump',
      'Families seeking 3D TEE anatomical suitability review for MitraClip / PASCAL',
    ],
    sections: [
      {
        heading: 'Role of 3D Transesophageal Echo (TEE) Suitability Mapping',
        body: 'Success depends on leaflet length, flail gap, coaptation depth, and mitral valve area (>4.0 cm² to prevent stenosis). Dedicated 3D TEE maps every scallop (A1–A3 / P1–P3) before scheduling transseptal clip deployment.',
      },
      {
        heading: 'Contrast-Free Venous Catheter Pathway',
        body: 'Because mitral edge-to-edge repair is navigated almost entirely by 3D TEE and fluoroscopy via the femoral vein, it requires zero iodinated contrast dye — protecting fragile kidney function in heart-failure patients.',
      },
      {
        heading: 'Symptom Relief & Heart-Failure Hospitalization Reduction',
        body: 'Landmark trials (COAPT, EVEREST II) confirm durable reduction in mitral leakage, improved NYHA breathlessness class, better walking distance, and fewer emergency hospital readmissions.',
      },
    ],
    faqs: [
      {
        question: 'Does the ₹1,55,000 fee cover the MitraClip device itself?',
        answer: '₹1,55,000 covers specialized TMVR catheter evaluation, 3D TEE leaflet suitability mapping, and Heart-Team planning. Full device-implant hospital packages vary by clip count and insurance.',
      },
      {
        question: 'Is TMVR contrast-free for kidney patients?',
        answer: 'Yes. Transseptal access and clip grasping are guided by real-time 3D TEE ultrasound and low-dose fluoroscopy without kidney dye.',
      },
      {
        question: 'How is TMVR different from Balloon Mitral Valvotomy (BMV)?',
        answer: 'BMV opens a stiff, narrowed mitral valve (stenosis). TMVR / MitraClip clips together a floppy, leaking mitral valve (regurgitation).',
      },
      {
        question: 'What is the typical hospital stay after MitraClip?',
        answer: 'Most patients stay 48–72 hours under CCU/ward telemetry and notice easier breathing within days.',
      },
      {
        question: 'Will I need strong blood thinners after TMVR?',
        answer: 'Patients without atrial fibrillation typically take gentle antiplatelet therapy (Aspirin/Clopidogrel) for several months — simpler than mechanical valve warfarin.',
      },
      {
        question: 'Can more than one clip be placed if the leak is wide?',
        answer: 'Yes. One, two, or occasionally three clips are positioned side-by-side until leakage falls to mild levels while maintaining safe forward valve flow.',
      },
    ],
    relatedSlugs: ['balloon-mitral-valvotomy', 'transcatheter-aortic-valve-replacement', 'left-atrial-appendage-closure', 'asd-device-closure', 'pfo-device-closure'],
    lastReviewed: REVIEWED,
  },

  // 16. left-atrial-appendage-closure
  {
    slug: 'left-atrial-appendage-closure',
    suiteId: 'structural-heart',
    keyword: 'Left Atrial Appendage Closure',
    secondaryKeywords: ['LAAC', 'Watchman device', 'AFib stroke closure', 'non-warfarin AFib'],
    metaTitle: 'Left Atrial Appendage Closure (LAAC / Watchman) | Henotic',
    metaDescription:
      'Non-surgical Left Atrial Appendage Closure (LAAC) sealing the AFib clot pouch to lower stroke risk without lifelong blood thinners. From ₹4,10,000.',
    h1: 'Left Atrial Appendage Closure (LAAC) — Stroke Prevention in AFib',
    heroSubtitle:
      'One-time transcatheter occluder sealing the left atrial appendage where >90% of AFib clots form — ideal for patients unable to tolerate lifelong anticoagulants.',
    eyebrow: 'Suite 3 · AFib Stroke Prevention · LAAC / Occluder',
    intro:
      'In non-valvular atrial fibrillation (AFib), over 90% of stroke-causing blood clots form inside a small ear-shaped pouch called the left atrial appendage (LAA). Left Atrial Appendage Closure (LAAC) seals this pouch permanently via a slim groin vein catheter so patients can transition off long-term strong blood thinners.',
    quickAnswer:
      'Left Atrial Appendage Closure (LAAC) permanently seals the clot-forming heart pouch in AFib patients who suffer bleeding or intolerance on lifelong blood thinners. Packages start at ₹4,10,000 with 24–48 hr CCU care.',
    startingPriceLabel: 'From ₹4,10,000',
    startingPriceInr: 410000,
    shortDesc: 'One-time venous occluder reducing AFib stroke risk without lifelong anticoagulation.',
    defaultCategoryFilter: 'Structural Heart & Device Closures',
    defaultQuickProcedure: 'Left Atrial Appendage Closure (LAAC / Stroke Prevention)',
    highlightedProcedureNames: [
      'Left Atrial Appendage Closure (LAAC / Stroke Prevention)',
      'PFO Device Closure (Cryptogenic Stroke Prevention)',
      'ASD Device Closure (Atrial Septal Defect Occluder)',
    ],
    primaryImage: {
      url: F.facilitySterileRoom,
      alt: 'Sterile interventional cath suite for LAAC stroke prevention closure',
      title: 'Left Atrial Appendage Closure (LAAC) Suite',
      caption: 'Transseptal TEE-guided occluder sealing the left atrial appendage pouch',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilitySterileRoom, 'HEPA sterile cath lab for LAAC occluder implant', 'LAAC Closure Suite', 'Single-session transseptal venous access with zero chest incision'],
      [F.facilityHemodynamic, 'TEE and pressure guidance verifying complete LAA seal', 'Seal Verification Readout', 'Zero peri-device leak & stable tug test confirmed live'],
      [F.facilityPostObs, 'Post-LAAC observation and follow-up anticoagulation plan', 'Post-LAAC Recovery', 'Short-term bridging therapy prior to 45-day seal check'],
    ),
    snomedCode: '440615000',
    whoShouldBook: [
      'Non-valvular AFib with high CHA₂DS₂-VASc stroke risk (≥2 men, ≥3 women)',
      'Prior major GI, brain, or life-threatening bleeding on Warfarin or DOACs',
      'Frequent falls, anemia, or occupational hazards contraindicating anticoagulants',
      'Recurrent ischemic stroke occurring despite consistent oral anticoagulation',
    ],
    sections: [
      {
        heading: 'Pre-Procedure CT & TEE Sizing Protocol',
        body: 'Appendage shapes vary widely (chicken-wing, windsock, cactus, cauliflower). Pre-procedural cardiac CT and TEE rule out pre-existing clots and measure exact ostium width and landing-zone depth for snug device selection.',
      },
      {
        heading: '45-Day Tissue Healing & Blood-Thinner Exit Plan',
        body: 'Over roughly 45 days, heart tissue grows permanently across the outer face of the occluder. Once follow-up TEE/CT confirms a complete seal without clot, strong blood thinners are stepped down to gentle aspirin per protocol.',
      },
      {
        heading: 'Comparable Stroke Protection with Lower Bleeding',
        body: 'Multi-year studies (PROTECT-AF, PREVAIL, PRAGUE-17) show LAAC provides equivalent ischemic stroke prevention to Warfarin/DOACs while substantially lowering long-term major and intracranial bleeding.',
      },
    ],
    faqs: [
      {
        question: 'Does LAAC stop atrial fibrillation (irregular heartbeat)?',
        answer: 'No. LAAC specifically prevents blood clots and stroke from originating inside the LAA pouch; rhythm or rate medications continue as advised by your cardiologist.',
      },
      {
        question: 'Can I stop blood thinners the very next day after LAAC?',
        answer: 'No. Short-term bridging therapy (typically 45 days to 6 months depending on bleeding risk) protects the surface until natural tissue seals the device, confirmed by follow-up imaging.',
      },
      {
        question: 'How long does the LAAC procedure take?',
        answer: 'The procedure takes approximately 60 to 90 minutes inside the cath lab with 24–48 hours of monitored recovery.',
      },
      {
        question: 'What is the indicative cost of LAAC?',
        answer: 'Left Atrial Appendage Closure packages begin at ₹4,10,000, varying by occluder platform (e.g., Watchman FLX / Amulet) and hospital stay.',
      },
      {
        question: 'Is LAAC safe for patients who had a prior stomach bleed?',
        answer: 'Yes — history of major gastrointestinal bleeding on anticoagulants is one of the strongest approved clinical indications for LAAC.',
      },
      {
        question: 'Is the occluder MRI-safe?',
        answer: 'Yes. Modern LAAC occluders are MR-Conditional and safe inside 1.5T and 3.0T MRI scanners.',
      },
    ],
    relatedSlugs: ['pfo-device-closure', 'asd-device-closure', 'transcatheter-mitral-valve-repair', 'transcatheter-aortic-valve-replacement', 'vsd-device-closure'],
    lastReviewed: REVIEWED,
  },

  // 17. asd-device-closure
  {
    slug: 'asd-device-closure',
    suiteId: 'structural-heart',
    keyword: 'ASD Device Closure',
    secondaryKeywords: ['atrial septal defect closure', 'hole in heart closure', 'ASD occluder', 'non-surgical ASD'],
    metaTitle: 'ASD Device Closure — Non-Surgical Hole Seal | Henotic',
    metaDescription:
      'Non-surgical Atrial Septal Defect (ASD) device closure using self-expanding nitinol occluder under echo/TEE guidance. Zero sternotomy. From ₹4,80,000.',
    h1: 'ASD Device Closure — Non-Surgical Atrial Septal Defect Repair',
    heroSubtitle:
      'Painless groin-vein catheter closure of ostium secundum ASD (hole between upper heart chambers) avoiding open-heart surgery, scars, and heart-lung bypass.',
    eyebrow: 'Suite 3 · Congenital Septal Closure · ASD Occluder',
    intro:
      'An Atrial Septal Defect (ASD) is a congenital opening between the heart’s left and right upper chambers allowing excess blood to overload the lungs. Over 80% of ostium secundum ASDs can be permanently sealed in under an hour using a double-disc nitinol mesh occluder guided cleanly through a leg vein.',
    quickAnswer:
      'ASD Device Closure seals a hole between the upper heart chambers non-surgically via a tiny groin vein catheter using a double-disc occluder. Packages start at ₹4,80,000 with 24–48 hr hospital recovery.',
    startingPriceLabel: 'From ₹4,80,000',
    startingPriceInr: 480000,
    shortDesc: 'Zero-sternotomy femoral vein occluder sealing ostium secundum ASD defects.',
    defaultCategoryFilter: 'Structural Heart & Device Closures',
    defaultQuickProcedure: 'ASD Device Closure (Atrial Septal Defect Occluder)',
    highlightedProcedureNames: [
      'ASD Device Closure (Atrial Septal Defect Occluder)',
      'PFO Device Closure (Cryptogenic Stroke Prevention)',
      'VSD Device Closure (Ventricular Septal Defect Occluder)',
    ],
    primaryImage: {
      url: F.facilityAdvancedLab,
      alt: 'Echo-guided cardiac cath lab for ASD device closure',
      title: 'ASD Device Closure Structural Suite',
      caption: 'Real-time 2D/3D echo & low-dose fluoroscopy guiding double-disc nitinol occluder',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityAdvancedLab, 'Cardiac cath suite for non-surgical ASD device closure', 'ASD Occluder Cath Lab', 'Minimal radiation echo-guided congenital septal closure'],
      [F.facilityCardiologyTeam, 'Interventional cardiology team performing ASD closure', 'Congenital Heart Team', 'Experienced adult & paediatric septal closure specialists'],
      [F.facilityPostObs, 'Short post-ASD device closure observation recovery', '24–48 Hr Recovery', 'Return to normal routine in 1–2 weeks with zero chest scar'],
    ),
    snomedCode: '418890005',
    whoShouldBook: [
      'Ostium secundum ASD with adequate rim margins (>5 mm) on 2D/3D TEE',
      'Right-heart chamber enlargement (RV dilation) or Qp:Qs shunt ratio ≥ 1.5:1',
      'Adults or children experiencing exertional fatigue, palpitations, or chest infections',
      'Families seeking non-surgical alternative to open-heart sternotomy patch repair',
    ],
    sections: [
      {
        heading: 'Pre-Closure TEE Rim Verification',
        body: 'Safe device seating requires firm rims around the defect (aortic, SVC, IVC, mitral, and posterior margins). Dedicated TEE measures stretched defect diameter precisely so the chosen occluder anchors securely without touching nearby valves.',
      },
      {
        heading: 'How the Double-Disc Nitinol Occluder Works',
        body: 'Collapsed inside a slender delivery sheath, the left-atrial disc opens first, followed by the central waist plugging the hole and the right-atrial disc locking snugly on the opposite side. Over 3–6 months, heart tissue completely covers the mesh.',
      },
      {
        heading: 'Minimal Dye & Rapid Return to School/Work',
        body: 'ASD device closure is guided predominantly by live echo/TEE requiring almost zero contrast dye. Most patients walk the next morning and return to desk work or school within 7–10 days.',
      },
    ],
    faqs: [
      {
        question: 'Can every type of ASD be closed with a device?',
        answer: 'No. Ostium secundum ASDs with adequate tissue rims are ideal for catheter closure. Sinus venosus, ostium primum, and very large rim-deficient defects generally require surgical patch repair.',
      },
      {
        question: 'Will the ASD closure device need to be replaced as my child grows?',
        answer: 'No. The flexible nitinol occluder becomes permanently embedded within growing heart septum tissue over 3–6 months and lasts a lifetime.',
      },
      {
        question: 'Is open-heart surgery avoided completely?',
        answer: 'Yes. Access is through a tiny 3–4 mm puncture in the femoral vein in the groin — leaving zero chest scar and requiring no heart-lung machine.',
      },
      {
        question: 'What is the cost of ASD Device Closure?',
        answer: 'ASD Device Closure packages start at ₹4,80,000, inclusive of occluder device, TEE guidance, cath lab, and 24–48 hr ward/CCU stay.',
      },
      {
        question: 'What medications are taken after ASD closure?',
        answer: 'Low-dose aspirin (or gentle antiplatelet) is usually prescribed for 6 months while natural heart tissue grows across the device, along with endocarditis precautions during dental work for 6 months.',
      },
      {
        question: 'Is the ASD occluder safe in MRI scanners?',
        answer: 'Yes. Contemporary nitinol septal occluders are MR-Conditional and safe in standard 1.5T and 3.0T MRI systems.',
      },
    ],
    relatedSlugs: ['pfo-device-closure', 'vsd-device-closure', 'pda-device-closure', 'left-atrial-appendage-closure', 'aortic-coarctation-stenting'],
    lastReviewed: REVIEWED,
  },

  // 18. pfo-device-closure
  {
    slug: 'pfo-device-closure',
    suiteId: 'structural-heart',
    keyword: 'PFO Device Closure',
    secondaryKeywords: ['patent foramen ovale closure', 'cryptogenic stroke heart closure', 'bubble echo PFO', 'PFO occluder'],
    metaTitle: 'PFO Device Closure — Stroke Prevention | Henotic',
    metaDescription:
      'Catheter-based PFO (Patent Foramen Ovale) device closure preventing recurrent cryptogenic stroke in adults verified by bubble echo. From ₹4,50,000.',
    h1: 'PFO Device Closure — Preventing Recurrent Cryptogenic Stroke',
    heroSubtitle:
      '40-minute femoral vein closure sealing a persistent atrial flap-valve opening (PFO) to stop paradoxical blood clots from reaching the brain.',
    eyebrow: 'Suite 3 · Neuro-Cardiac Prevention · PFO Occluder',
    intro:
      'A Patent Foramen Ovale (PFO) is a small flap-like tunnel left over from fetal circulation in roughly 25% of adults. While usually harmless, in selected adults with an otherwise unexplained (cryptogenic) stroke, clots can slip across this flap into brain arteries. Non-surgical PFO device closure seals the tunnel permanently.',
    quickAnswer:
      'PFO Device Closure seals a flap-like hole in the upper heart wall to prevent recurrent unexplained (cryptogenic) strokes. The 40–60 minute venous catheter procedure starts at ₹4,50,000 with 24 hr day-care discharge.',
    startingPriceLabel: 'From ₹4,50,000',
    startingPriceInr: 450000,
    shortDesc: '40–60 min venous occluder preventing recurrent cryptogenic paradoxical stroke.',
    defaultCategoryFilter: 'Structural Heart & Device Closures',
    defaultQuickProcedure: 'PFO Device Closure (Cryptogenic Stroke Prevention)',
    highlightedProcedureNames: [
      'PFO Device Closure (Cryptogenic Stroke Prevention)',
      'ASD Device Closure (Atrial Septal Defect Occluder)',
      'Left Atrial Appendage Closure (LAAC / Stroke Prevention)',
    ],
    primaryImage: {
      url: F.facilityCardiologyTeam,
      alt: 'Neuro-cardiology team planning PFO device closure',
      title: 'PFO Device Closure — Heart-Brain Team',
      caption: 'Joint neurology & interventional cardiology review preventing recurrent stroke',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityCardiologyTeam, 'Heart-Brain team evaluating PFO cryptogenic stroke', 'Heart-Brain Evaluation', 'RoPE score, MRI brain & bubble-contrast TEE workup'],
      [F.facilityTrBand, 'Minimal-access recovery post PFO closure', '24-Hr Day-Care Pathway', 'Groin vein pinhole closure — home the very next morning'],
      [F.facilitySterileRoom, 'Sterile structural cath suite for PFO occluder', 'Zero-Dye Echo Guidance', 'Safe, gentle occluder seating guided by live echo'],
    ),
    snomedCode: '440615000',
    whoShouldBook: [
      'Adults aged 18–60 with confirmed cryptogenic embolic stroke on brain MRI',
      'Moderate-to-large right-to-left shunt or atrial septal aneurysm on bubble-contrast TEE',
      'High RoPE score after excluding atrial fibrillation, carotid stenosis & clotting disorders',
      'Selected divers experiencing decompression illness linked to PFO',
    ],
    sections: [
      {
        heading: 'Mandatory Heart-Brain Diagnostic Workup First',
        body: 'Before sealing any PFO, joint neurology and cardiology assessment rules out alternative stroke causes (prolonged Holter for silent AFib, carotid Doppler, thrombophilia panels) and grades shunt size via agitated-saline bubble echo.',
      },
      {
        heading: 'Swift Day-Care / Overnight Venous Closure',
        body: 'Using a tiny femoral vein sheath under local numbing and echo guidance, the ultra-low-profile PFO occluder clicks securely across the flap in under 15 minutes of deployment time — zero dye needed in most cases.',
      },
      {
        heading: 'Superior Recurrent Stroke Reduction',
        body: 'Landmark trials (RESPECT, REDUCE, CLOSE) prove PFO closure plus antiplatelets slashes recurrent embolic stroke risk by over 60% compared to medical therapy alone in carefully selected adults.',
      },
    ],
    faqs: [
      {
        question: 'Should every incidental PFO found on echo be closed?',
        answer: 'No. Roughly 1 in 4 healthy people have a PFO. Closure is reserved strictly for patients with a confirmed unexplained stroke/embolism or high-risk anatomical features evaluated by a Heart-Brain Team.',
      },
      {
        question: 'Can PFO closure cure regular migraines?',
        answer: 'Routine closure purely for migraine is NOT currently recommended by standard guidelines unless accompanied by a verified embolic stroke or specific specialist trial criteria.',
      },
      {
        question: 'How long is recovery after PFO closure?',
        answer: 'Most patients stay just 1 night (24 hours) and return to light desk work within 3–5 days. Avoid strenuous lifting for 2 weeks.',
      },
      {
        question: 'What is the cost of PFO Device Closure?',
        answer: 'PFO Device Closure packages start at ₹4,50,000, covering occluder implant, echo guidance, cath lab, and 24-hour observation.',
      },
      {
        question: 'What blood thinners are required after PFO closure?',
        answer: 'Dual antiplatelet therapy (Aspirin + Clopidogrel) is typically taken for 3–6 months followed by single antiplatelet therapy per neurology/cardiology guidance.',
      },
      {
        question: 'How do you confirm the PFO is completely sealed?',
        answer: 'A repeat agitated-saline bubble echocardiogram at 6 months checks that zero micro-bubbles cross between the upper chambers.',
      },
    ],
    relatedSlugs: ['asd-device-closure', 'left-atrial-appendage-closure', 'vsd-device-closure', 'pda-device-closure', 'transcatheter-mitral-valve-repair'],
    lastReviewed: REVIEWED,
  },

  // 19. vsd-device-closure
  {
    slug: 'vsd-device-closure',
    suiteId: 'structural-heart',
    keyword: 'VSD Device Closure',
    secondaryKeywords: ['ventricular septal defect closure', 'VSD occluder', 'hole in lower heart chamber', 'non-surgical VSD'],
    metaTitle: 'VSD Device Closure — Non-Surgical Repair | Henotic',
    metaDescription:
      'Targeted transcatheter VSD Device Closure sealing muscular & selected perimembranous ventricular septal defects without open-heart surgery. From ₹5,00,000.',
    h1: 'VSD Device Closure — Transcatheter Ventricular Septal Defect Repair',
    heroSubtitle:
      'Minimally invasive double-disc occluder sealing selected holes between the lower pumping chambers (ventricles) under echo and fluoroscopic precision.',
    eyebrow: 'Suite 3 · Congenital Septal Closure · VSD Occluder',
    intro:
      'A Ventricular Septal Defect (VSD) allows oxygen-rich blood to leak from the high-pressure left ventricle into the right ventricle, straining the heart and lungs. Selected muscular and perimembranous VSDs can be safely closed using tailored nitinol occluders delivered via catheter instead of open-heart surgery.',
    quickAnswer:
      'VSD Device Closure seals eligible holes between the lower heart chambers via catheter without sternotomy. Packages start at ₹5,00,000 with 60–90 minute cath lab time and 48 hr CCU telemetry.',
    startingPriceLabel: 'From ₹5,00,000',
    startingPriceInr: 500000,
    shortDesc: 'Precision occluder sealing muscular & selected perimembranous VSDs non-surgically.',
    defaultCategoryFilter: 'Structural Heart & Device Closures',
    defaultQuickProcedure: 'VSD Device Closure (Ventricular Septal Defect Occluder)',
    highlightedProcedureNames: [
      'VSD Device Closure (Ventricular Septal Defect Occluder)',
      'ASD Device Closure (Atrial Septal Defect Occluder)',
      'PDA Device Closure (Patent Ductus Arteriosus Coil / Plug)',
    ],
    primaryImage: {
      url: F.facilityAngioSystem,
      alt: 'High-definition angiography and echo guidance for VSD device closure',
      title: 'VSD Device Closure Structural Lab',
      caption: 'Precise left-ventriculography & TEE sizing safeguarding aortic & conduction tissue',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityAngioSystem, 'Fluoroscopic angiogram imaging for VSD device closure', 'VSD LV-Gram Mapping', 'Exact septal distance check to aortic valve leaflets'],
      [F.facilityHemodynamic, 'Continuous ECG conduction telemetry during VSD closure', 'Conduction Safety Watch', 'Real-time rhythm surveillance preventing heart block'],
      [F.facilityPostObs, 'Monitored 48-hour recovery post VSD occluder placement', '48-Hr CCU Telemetry', 'Continuous rhythm & echo confirmation before safe discharge'],
    ),
    snomedCode: '418890005',
    whoShouldBook: [
      'Hemodynamically significant muscular VSDs or post-myocardial infarction VSDs',
      'Selected perimembranous VSDs with ≥2–4 mm safe rim below the aortic valve',
      'Left ventricular enlargement (LV dilation) or Qp:Qs shunt ≥ 1.5:1 without severe PAH',
      'Residual post-surgical VSD leaks ideal for catheter touch-up closure',
    ],
    sections: [
      {
        heading: 'Strict Anatomical Selection & Conduction Safety',
        body: 'Because perimembranous VSDs sit near the heart’s electrical bundle and aortic valve, pre-procedure 2D/3D echo and LV angiography confirm safe margins to minimize any risk of heart block or valve interference.',
      },
      {
        heading: 'Soft Asymmetric & Duct-Style Occluder Matching',
        body: 'Using modern softer low-radial-force nitinol devices matched carefully to defect shape and length preserves normal electrical conduction and delivers complete residual-shunt sealing.',
      },
      {
        heading: 'Post-Procedure Rhythm Surveillance',
        body: 'Patients remain on continuous 48-hour CCU ECG telemetry, with repeat echocardiograms and Holter checks at 1, 3, and 6 months ensuring normal valve motion and heart rhythm.',
      },
    ],
    faqs: [
      {
        question: 'Can all VSD holes be closed without open-heart surgery?',
        answer: 'No. Outlet/sub-arterial VSDs touching the aortic valve or large defects in infants generally remain surgical candidates. Muscular and selected perimembranous VSDs qualify for device closure.',
      },
      {
        question: 'Does a VSD occluder carry a risk of affecting the heartbeat?',
        answer: 'Careful defect selection and softer next-generation occluders keep conduction block rates very low (<1–2% in experienced hands), closely tracked via 48 hr telemetry.',
      },
      {
        question: 'Is post-heart-attack VSD repair possible with a catheter?',
        answer: 'Selected post-MI muscular VSDs can be stabilized or closed percutaneously following Heart-Team surgical and hemodynamic evaluation.',
      },
      {
        question: 'What is the cost of VSD Device Closure?',
        answer: 'VSD Device Closure packages begin at ₹5,00,000 depending on occluder platform, echo guidance, and CCU stay duration.',
      },
      {
        question: 'How long before a child or adult resumes normal activity?',
        answer: 'Normal light activity resumes within 1–2 weeks, with contact sports deferred for 3–6 months until endothelialization completes.',
      },
      {
        question: 'Do small restrictive VSDs always need closure?',
        answer: 'Small pinhole VSDs with normal chamber sizes, normal lung pressure, and zero valve prolapse often only need periodic echo follow-up.',
      },
    ],
    relatedSlugs: ['asd-device-closure', 'pda-device-closure', 'pfo-device-closure', 'aortic-coarctation-stenting', 'pulmonary-balloon-valvuloplasty'],
    lastReviewed: REVIEWED,
  },

  // 20. pda-device-closure
  {
    slug: 'pda-device-closure',
    suiteId: 'structural-heart',
    keyword: 'PDA Device Closure',
    secondaryKeywords: ['patent ductus arteriosus closure', 'PDA coil', 'PDA occluder', 'duct occluder'],
    metaTitle: 'PDA Device Closure — Non-Surgical Duct Seal | Henotic',
    metaDescription:
      'Minimally invasive PDA (Patent Ductus Arteriosus) device & coil closure restoring normal heart-lung blood flow without chest surgery. From ₹4,30,000.',
    h1: 'PDA Device Closure — Patent Ductus Arteriosus Catheter Repair',
    heroSubtitle:
      'Over 95% of persistent fetal ductal connections (PDA) seal permanently in 40–60 minutes using a customized nitinol duct occluder via a single groin puncture.',
    eyebrow: 'Suite 3 · Congenital Duct Closure · Coil / Plug Occluder',
    intro:
      'The ductus arteriosus is a normal blood vessel connecting the aorta and lung artery before birth that usually closes naturally within days of delivery. When it stays open (Patent Ductus Arteriosus, PDA), extra blood floods the lungs. Transcatheter PDA device closure plugs this channel permanently with zero chest incision.',
    quickAnswer:
      'PDA Device Closure seals an open Patent Ductus Arteriosus permanently via groin catheter using a coil or mushroom-shaped duct occluder. Packages start at ₹4,30,000 with 24 hr hospital recovery.',
    startingPriceLabel: 'From ₹4,30,000',
    startingPriceInr: 430000,
    shortDesc: 'Gold-standard 40–60 min non-surgical coil or plug closure of persistent PDA.',
    defaultCategoryFilter: 'Structural Heart & Device Closures',
    defaultQuickProcedure: 'PDA Device Closure (Patent Ductus Arteriosus Coil / Plug)',
    highlightedProcedureNames: [
      'PDA Device Closure (Patent Ductus Arteriosus Coil / Plug)',
      'ASD Device Closure (Atrial Septal Defect Occluder)',
      'Aortic Coarctation Stenting (Covered / Bare-Metal Endostent)',
    ],
    primaryImage: {
      url: F.facilitySterileRoom,
      alt: 'Sterile cath lab ready for PDA duct occluder closure',
      title: 'PDA Device Closure Congenital Suite',
      caption: 'Krichenko type-classified aortography matching coil or occluder size precisely',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilitySterileRoom, 'Sterile congenital cath lab for PDA device closure', 'PDA Occluder Lab', '40–60 min pinhole venous procedure with zero chest scar'],
      [F.facilityAngioSystem, 'Lateral descending aortogram imaging for PDA sizing', 'Duct Sizing Aortogram', 'Instant angiographic proof of zero residual ductal leak'],
      [F.facilityRadialLounge, 'Comfortable 24-hour recovery after PDA closure', 'Next-Day Home Discharge', 'Fast return to normal growth, school, and adult routines'],
    ),
    snomedCode: '418890005',
    whoShouldBook: [
      'Moderate-to-large PDA with audible heart murmur and left-heart enlargement',
      'Small PDAs closed electively to lower future infective endocarditis risk',
      'Older children, adolescents, and adults diagnosed with incidental persistent PDA',
      'Patients with reversible elevated lung pressure verified by hemodynamic oximetry',
    ],
    sections: [
      {
        heading: 'Krichenko Duct Morphology & Exact Device Sizing',
        body: 'A lateral descending aortogram classifies PDA shape (conical, window, tubular) and narrowest pulmonary waist diameter — guiding exact selection between detachable coils (for tiny ducts) and self-expanding mushroom-shaped duct occluders (ADO I / ADO II).',
      },
      {
        heading: 'Immediate Murmur Disappearance & Lung Relief',
        body: 'Within minutes of deployment, the continuous heart murmur fades, left-heart volume overload stops, and final aortography confirms complete duct sealing with unobstructed aortic and left pulmonary artery flow.',
      },
      {
        heading: 'Long-Term Durability & Freedom from Surgery',
        body: 'PDA closure is considered the gold-standard curative procedure across children and adults, boasting >98% closure success and permanent lifelong freedom from re-opening.',
      },
    ],
    faqs: [
      {
        question: 'Is catheter PDA closure better than open chest surgery?',
        answer: 'Yes, for nearly all patients beyond tiny premature infants. Catheter closure avoids a side-chest thoracotomy scar, shortens pain dramatically, and allows discharge the very next day.',
      },
      {
        question: 'Does a PDA occluder require lifelong blood thinners?',
        answer: 'No. Unlike valve replacements or stents, most uncomplicated PDA closures require zero long-term blood thinners — just 6 months of endocarditis precautions during dental work.',
      },
      {
        question: 'What is the indicative cost of PDA Device Closure?',
        answer: 'PDA Device Closure packages begin at ₹4,30,000, covering coil or nitinol duct occluder, cath lab imaging, and 24-hour observation.',
      },
      {
        question: 'How long does the procedure take?',
        answer: 'Most PDA closures finish in 40 to 60 minutes under light sedation or brief anaesthesia, with discharge the following morning.',
      },
      {
        question: 'Can adults safely undergo PDA closure?',
        answer: 'Yes. Calcified adult PDAs are safely sealed percutaneously after hemodynamic lung-pressure verification confirms suitability.',
      },
      {
        question: 'Will my child grow and play sports normally after PDA closure?',
        answer: 'Yes. Once confirmed fully closed on follow-up echo, children and adults enjoy completely unrestricted normal lifestyles and sports.',
      },
    ],
    relatedSlugs: ['asd-device-closure', 'vsd-device-closure', 'aortic-coarctation-stenting', 'pulmonary-balloon-valvuloplasty', 'pfo-device-closure'],
    lastReviewed: REVIEWED,
  },

  // 21. aortic-coarctation-stenting
  {
    slug: 'aortic-coarctation-stenting',
    suiteId: 'valvuloplasty-mcs',
    keyword: 'Aortic Coarctation Stenting',
    secondaryKeywords: ['CoA stenting', 'covered aortic stent', 'coarctation of aorta repair', 'congenital aorta narrowing'],
    metaTitle: 'Aortic Coarctation Stenting (CoA) — Cost | Henotic',
    metaDescription:
      'Transcatheter Aortic Coarctation (CoA) balloon-expandable covered/bare stenting relieving upper-body hypertension & gradient. From ₹4,40,000.',
    h1: 'Aortic Coarctation Stenting — Non-Surgical CoA Repair',
    heroSubtitle:
      'Precision covered or bare-metal endostent opening congenital or recurrent narrowing of the descending thoracic aorta — lowering high blood pressure safely without chest surgery.',
    eyebrow: 'Suite 4 · Aortic Structural Repair · Covered / Bare Endostent',
    intro:
      'Coarctation of the Aorta (CoA) is a congenital pinch in the body’s main artery just beyond the arch, driving stubborn high blood pressure in the arms/brain and weak leg pulses. In adolescents and adults, transcatheter stenting opens the pinch permanently and drops the pressure gradient to near zero.',
    quickAnswer:
      'Aortic Coarctation Stenting expands a congenital narrowing of the descending aorta using a balloon-mounted covered or bare-metal stent via the groin. Packages start at ₹4,40,000 with 48 hr CCU care.',
    startingPriceLabel: 'From ₹4,40,000',
    startingPriceInr: 440000,
    shortDesc: 'Endovascular stent repair relieving aortic pinching & drug-resistant hypertension.',
    defaultCategoryFilter: 'Valvuloplasty & Mechanical Support',
    defaultQuickProcedure: 'Aortic Coarctation Stenting (Covered / Bare-Metal Endostent)',
    highlightedProcedureNames: [
      'Aortic Coarctation Stenting (Covered / Bare-Metal Endostent)',
      'PDA Device Closure (Patent Ductus Arteriosus Coil / Plug)',
      'Balloon Mitral Valvotomy (BMV / PTMC Inoue Technique)',
    ],
    primaryImage: {
      url: F.facilityAdvancedLab,
      alt: 'Digital flat-panel cath lab for aortic coarctation CoA stenting',
      title: 'Aortic Coarctation (CoA) Stenting Suite',
      caption: 'Balloon-in-Balloon (BiB) deployment & peak-to-peak gradient elimination',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityAdvancedLab, 'Flat-panel imaging suite for aortic coarctation stenting', 'CoA Endostent Lab', 'BiB covered-stent precision shielding aortic wall integrity'],
      [F.facilityHemodynamic, 'Invasive upper vs lower aortic pressure gradient readout', 'Gradient Confirmation', 'Instant drop in peak-to-peak gradient below 10 mmHg'],
      [F.facilityPostObs, 'Monitored CCU blood pressure tuning post CoA stenting', '48-Hr CCU BP Control', 'Gradual antihypertensive optimization before safe discharge'],
    ),
    snomedCode: '418890005',
    whoShouldBook: [
      'Native or recurrent post-surgical CoA with peak-to-peak gradient ≥ 20 mmHg',
      'Upper-limb hypertension with >50% descending aortic narrowing on CT/MRI',
      'Associated aortic aneurysm or near-atretic segment suited for covered CP stent',
      'Adults seeking minimally invasive alternative to redo lateral thoracotomy',
    ],
    sections: [
      {
        heading: 'Pre-Procedure CT / MR Aortogram Sizing',
        body: '3D CT or MR angiography maps exact arch diameter, distance to the left subclavian artery, and collateral vessels — matching exact stent length and Balloon-in-Balloon (BiB) expansion diameter.',
      },
      {
        heading: 'Covered vs Bare-Metal Endostent Selection',
        body: 'Covered polytetrafluoroethylene (ePTFE) stents add protective lining against rare aortic-wall tears in older adults, severely tight lesions, or co-existing aneurysms, while bare-metal stents preserve nearby arch branches.',
      },
      {
        heading: 'Lifelong Blood-Pressure Surveillance',
        body: 'Even after anatomic cure, periodic ambulatory BP monitoring and MR/CT arch checks ensure healthy blood pressure control and monitor for late re-narrowing or bicuspid aortic valve changes.',
      },
    ],
    faqs: [
      {
        question: 'Will my high blood pressure medicines stop immediately after CoA stenting?',
        answer: 'Blood pressure improves significantly in most patients, though some adults continue mild antihypertensives long-term due to arterial stiffness from years of elevated pressure.',
      },
      {
        question: 'Why is a covered stent often preferred for adult coarctation?',
        answer: 'Adult aortas are less elastic than children’s. A covered stent acts as an internal waterproof sleeve, reducing the rare risk of wall dissection or rupture.',
      },
      {
        question: 'What is the cost of Aortic Coarctation Stenting?',
        answer: 'CoA stenting packages start at ₹4,40,000, inclusive of covered/bare aortic stent, BiB delivery balloon, cath lab, and 48 hr CCU stay.',
      },
      {
        question: 'How long is recovery post CoA stenting?',
        answer: 'Lab time runs 60–90 minutes with 48 hours of CCU BP monitoring. Normal light routines resume within 1–2 weeks.',
      },
      {
        question: 'Is open-chest surgery required for recurrent re-coarctation?',
        answer: 'No. Stenting is strongly favored over redo chest surgery whenever scar tissue surrounds a previously repaired segment.',
      },
      {
        question: 'What follow-up scan checks the aortic stent long-term?',
        answer: 'Periodic 2D Echo, blood-pressure checks in both arms and legs, and low-dose CT or 3.0T MR aortography verify durable stent patency.',
      },
    ],
    relatedSlugs: ['pda-device-closure', 'aortic-balloon-valvuloplasty', 'transcatheter-aortic-valve-replacement', 'asd-device-closure', 'vsd-device-closure'],
    lastReviewed: REVIEWED,
  },

  // 22. balloon-mitral-valvotomy
  {
    slug: 'balloon-mitral-valvotomy',
    suiteId: 'valvuloplasty-mcs',
    keyword: 'Balloon Mitral Valvotomy',
    secondaryKeywords: ['BMV procedure', 'PTMC Inoue balloon', 'rheumatic mitral stenosis', 'mitral valvuloplasty'],
    metaTitle: 'Balloon Mitral Valvotomy (BMV / PTMC) — Cost | Henotic',
    metaDescription:
      'Inoue-technique Balloon Mitral Valvotomy (BMV / PTMC) opening rheumatic mitral stenosis without valve replacement or open surgery. From ₹3,00,000.',
    h1: 'Balloon Mitral Valvotomy (BMV / PTMC) — Inoue Technique',
    heroSubtitle:
      'Gold-standard transseptal balloon commissurotomy doubling narrowed mitral valve area, preserving your natural valve, and rapidly relieving breathlessness.',
    eyebrow: 'Suite 4 · Natural Valve Preservation · Inoue BMV / PTMC',
    intro:
      'Rheumatic heart disease fuses the mitral valve leaflets together (mitral stenosis), trapping blood in the lungs and causing severe breathlessness even at rest. Balloon Mitral Valvotomy (BMV / PTMC) splits the fused commissures open using a specialized Inoue hourglass balloon passed through a groin vein — saving your own natural valve.',
    quickAnswer:
      'Balloon Mitral Valvotomy (BMV / PTMC) widens a narrowed rheumatic mitral valve via a groin vein using an Inoue balloon — avoiding valve replacement & lifelong warfarin. Packages start at ₹3,00,000 with 24–48 hr CCU care.',
    startingPriceLabel: 'From ₹3,00,000',
    startingPriceInr: 300000,
    shortDesc: 'Inoue balloon commissurotomy doubling mitral valve area without valve replacement.',
    defaultCategoryFilter: 'Valvuloplasty & Mechanical Support',
    defaultQuickProcedure: 'Balloon Mitral Valvotomy (BMV / PTMC Inoue Technique)',
    highlightedProcedureNames: [
      'Balloon Mitral Valvotomy (BMV / PTMC Inoue Technique)',
      'Aortic Balloon Valvuloplasty (BAV Bridge / Palliative Care)',
      'Transcatheter Mitral Valve Repair (TMVR / Edge-to-Edge Clip)',
    ],
    primaryImage: {
      url: F.facilityHemodynamic,
      alt: 'Hemodynamic pressure gradient monitoring during BMV PTMC mitral valvotomy',
      title: 'Balloon Mitral Valvotomy (BMV / PTMC) Suite',
      caption: 'Live LA-to-LV gradient fall verified after stepwise Inoue balloon inflation',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityHemodynamic, 'Live LA pressure gradient readout during Inoue BMV', 'Instant Relief Verification', 'Real-time echo & pressure confirmation doubling valve area'],
      [F.facilityCardiologyTeam, 'DM Cardiology team performing Inoue BMV valvotomy', 'Experienced BMV Operators', 'Stepwise commissurotomy preserving natural mitral leaflet'],
      [F.facilityPostObs, 'Monitored CCU recovery after Balloon Mitral Valvotomy', '24–48 Hr Recovery', 'Contrast-free echo guidance with swift breathing relief'],
    ),
    snomedCode: '175135009',
    whoShouldBook: [
      'Moderate-to-severe symptomatic rheumatic mitral stenosis (valve area ≤ 1.5 cm²)',
      'Pliable valve leaflets with favorable Wilkins echo score (≤8) and no heavy calcium',
      'Pregnant women with severe mitral stenosis requiring urgent zero-surgery relief',
      'Patients wishing to preserve their native valve and avoid mechanical valve warfarin',
    ],
    sections: [
      {
        heading: 'Pre-BMV TEE Check for Left Atrial Clots',
        body: 'A Transesophageal Echo (TEE) right before BMV confirms absence of blood clots inside the left atrium/appendage (which would require anticoagulation first) and scores valve pliability (Wilkins score) plus baseline mitral leakage.',
      },
      {
        heading: 'Stepwise Inoue Balloon Sizing (Zero Contrast Dye)',
        body: 'Guided by height-based sizing and live 2D/3D echo, the hourglass Inoue balloon inflates in gentle 1 mm increments — halting the moment valve area opens cleanly and mean gradient plummets without provoking excess leakage.',
      },
      {
        heading: 'Life-Changing Relief Including Safe Pregnancy Care',
        body: 'BMV is the safest, fastest option for young women with rheumatic mitral stenosis — frequently performed mid-pregnancy (shielded abdomen) to let mother and baby complete delivery safely.',
      },
    ],
    faqs: [
      {
        question: 'How long do the benefits of Balloon Mitral Valvotomy last?',
        answer: 'In patients with pliable leaflets (Wilkins ≤ 8), valve opening lasts 10–15+ years — and BMV can often be safely repeated later if mild re-narrowing returns.',
      },
      {
        question: 'Is BMV better than mitral valve replacement surgery?',
        answer: 'Yes, whenever valve anatomy qualifies. BMV preserves your own natural valve, avoids open-heart surgery, and eliminates lifelong mechanical-valve warfarin blood thinners.',
      },
      {
        question: 'What is the cost of BMV / PTMC?',
        answer: 'Balloon Mitral Valvotomy packages start at ₹3,00,000, inclusive of genuine Inoue balloon catheter, transseptal kit, echo guidance, and 24–48 hr CCU care.',
      },
      {
        question: 'Is contrast dye needed during BMV?',
        answer: 'No. Experienced operators perform BMV almost entirely using live echocardiography and low-dose fluoroscopy — completely safe for kidney disease.',
      },
      {
        question: 'Who is NOT a candidate for BMV?',
        answer: 'Patients with a visible left-atrial clot, moderate-to-severe mitral regurgitation (leakage), or heavily calcified immobile leaflets generally require surgical repair/replacement.',
      },
      {
        question: 'How quickly will breathlessness improve after BMV?',
        answer: 'Most patients notice dramatic easing of chest congestion and easier breathing within the very first 24–48 hours.',
      },
    ],
    relatedSlugs: ['aortic-balloon-valvuloplasty', 'pulmonary-balloon-valvuloplasty', 'transcatheter-mitral-valve-repair', 'transcatheter-aortic-valve-replacement', 'asd-device-closure'],
    lastReviewed: REVIEWED,
  },

  // 23. aortic-balloon-valvuloplasty
  {
    slug: 'aortic-balloon-valvuloplasty',
    suiteId: 'valvuloplasty-mcs',
    keyword: 'Aortic Balloon Valvuloplasty',
    secondaryKeywords: ['BAV procedure', 'balloon aortic valvotomy', 'bridge to TAVR', 'aortic stenosis balloon'],
    metaTitle: 'Aortic Balloon Valvuloplasty (BAV) — Cost | Henotic',
    metaDescription:
      'Catheter-based Aortic Balloon Valvuloplasty (BAV) rapidly lowering critical aortic stenosis gradients as a bridge to TAVR or surgery. From ₹3,00,000.',
    h1: 'Aortic Balloon Valvuloplasty (BAV) — Rapid Valve Gradient Relief',
    heroSubtitle:
      'Minimally invasive balloon dilation of a critically narrowed aortic valve providing urgent hemodynamic stabilization, diagnostic clarity, or bridge-to-TAVR relief.',
    eyebrow: 'Suite 4 · Bridge-to-TAVR / Congenital AS · BAV',
    intro:
      'Aortic Balloon Valvuloplasty (BAV) inflates a non-compliant balloon across a tightly narrowed aortic valve via the groin artery, momentarily fracturing stiff commissures to improve blood flow exiting the heart. It serves as definitive therapy in children/young adults with congenital AS and a vital bridge-to-TAVR or surgery in unstable older adults.',
    quickAnswer:
      'Aortic Balloon Valvuloplasty (BAV) widens a critically stiff aortic valve via catheter to relieve heart failure quickly as definitive congenital care or bridge-to-TAVR. Packages start at ₹3,00,000 with 24–48 hr CCU care.',
    startingPriceLabel: 'From ₹3,00,000',
    startingPriceInr: 300000,
    shortDesc: 'Rapid balloon dilation relieving critical aortic stenosis & bridging unstable patients.',
    defaultCategoryFilter: 'Valvuloplasty & Mechanical Support',
    defaultQuickProcedure: 'Aortic Balloon Valvuloplasty (BAV Bridge / Palliative Care)',
    highlightedProcedureNames: [
      'Aortic Balloon Valvuloplasty (BAV Bridge / Palliative Care)',
      'TAVR / TAVI Workup & Transcatheter Aortic Valve Replacement',
      'Balloon Mitral Valvotomy (BMV / PTMC Inoue Technique)',
    ],
    primaryImage: {
      url: F.facilitySterileRoom,
      alt: 'Sterile cath suite prepared for Aortic Balloon Valvuloplasty BAV',
      title: 'Aortic Balloon Valvuloplasty (BAV) Suite',
      caption: 'Rapid ventricular pacing stabilization ensuring pinpoint balloon positioning',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilitySterileRoom, 'Sterile cath room for aortic balloon valvuloplasty', 'BAV Stabilization Suite', 'Rapid temporary pacing stabilizing balloon expansion safely'],
      [F.facilityHemodynamic, 'Live aortic-to-LV gradient fall during BAV', 'Hemodynamic Gradient Drop', 'Immediate reduction in peak systolic aortic gradient'],
      [F.facilityPostObs, 'Monitored CCU recovery following BAV dilation', 'Bridge-to-TAVR Care', 'Stabilizes lungs & kidneys ahead of definitive valve implant'],
    ),
    snomedCode: '429004000',
    whoShouldBook: [
      'Critical aortic stenosis presenting with acute pulmonary edema or cardiogenic shock',
      'Bridge-to-TAVR / SAVR stabilizing frail patients before definitive replacement',
      'Urgent clearance allowing lifesaving emergency non-cardiac surgery (e.g., hip/cancer)',
      'Children and adolescents with congenital non-calcified aortic valve stenosis',
    ],
    sections: [
      {
        heading: 'Rapid Ventricular Pacing for Pinpoint Balloon Stability',
        body: 'During the 2–3 second balloon inflation, brief temporary right-ventricular pacing momentarily steadies heart ejection so the balloon stays centered cleanly across the aortic valve without sliding.',
      },
      {
        heading: 'Bridge-to-TAVR & Non-Cardiac Surgical Clearance',
        body: 'In severely ill elderly adults with heart failure, pneumonia, or pending cancer surgery, BAV offers a gentle ~45 minute stabilization step improving blood pressure and organ function until definitive TAVR is feasible.',
      },
      {
        heading: 'Adult vs Congenital Longevity Expectations',
        body: 'In congenital non-calcified valves, BAV delivers durable multi-year relief. In elderly heavily calcified degenerative AS, valve narrowing typically recurs within 6–12 months — which is why definitive TAVR or SAVR planning follows.',
      },
    ],
    faqs: [
      {
        question: 'Is BAV a permanent cure for elderly calcified aortic stenosis?',
        answer: 'No. In elderly degenerative AS, BAV acts as a safe temporary bridge (~6–12 months of relief) to stabilize heart failure or permit urgent surgery before definitive TAVR or SAVR.',
      },
      {
        question: 'How is BAV different from TAVR?',
        answer: 'BAV only stretches the existing stiff valve with a balloon and removes the balloon afterward. TAVR permanently implants a brand-new replacement valve inside.',
      },
      {
        question: 'What is the cost of Aortic Balloon Valvuloplasty?',
        answer: 'BAV packages begin at ₹3,00,000, inclusive of sizing balloon catheter, pacing wire, cath lab, and 24–48 hr CCU observation.',
      },
      {
        question: 'How long does the procedure take?',
        answer: 'Routine BAV takes 40 to 60 minutes under local groin numbing and mild sedation, followed by 24–48 hours of CCU monitoring.',
      },
      {
        question: 'Is BAV safe in cardiogenic shock from aortic stenosis?',
        answer: 'Yes — urgent BAV can be life-saving in decompensated aortic stenosis shock, relieving severe left-ventricular afterload rapidly.',
      },
      {
        question: 'What follow-up is planned after BAV?',
        answer: 'Serial 2D Echo tracks valve gradient and leakage while the Heart Team coordinates optimal timing for definitive TAVR or surgical valve replacement.',
      },
    ],
    relatedSlugs: ['transcatheter-aortic-valve-replacement', 'balloon-mitral-valvotomy', 'pulmonary-balloon-valvuloplasty', 'aortic-coarctation-stenting', 'intra-aortic-balloon-pump'],
    lastReviewed: REVIEWED,
  },

  // 24. pulmonary-balloon-valvuloplasty
  {
    slug: 'pulmonary-balloon-valvuloplasty',
    suiteId: 'valvuloplasty-mcs',
    keyword: 'Pulmonary Balloon Valvuloplasty',
    secondaryKeywords: ['BPV procedure', 'pulmonary stenosis balloon', 'congenital PS repair', 'RVOT valvuloplasty'],
    metaTitle: 'Pulmonary Balloon Valvuloplasty (BPV) — Cost | Henotic',
    metaDescription:
      'First-line curative Pulmonary Balloon Valvuloplasty (BPV) opening congenital pulmonary valve stenosis with immediate RV gradient drop. From ₹2,90,000.',
    h1: 'Pulmonary Balloon Valvuloplasty (BPV) — First-Line PS Repair',
    heroSubtitle:
      'Curative non-surgical balloon opening of fused congenital pulmonary valve leaflets through a single groin vein — permanent relief without open-heart surgery.',
    eyebrow: 'Suite 4 · Gold-Standard Congenital Repair · BPV',
    intro:
      'Pulmonary valve stenosis restricts blood flow from the heart’s right ventricle into the lungs, forcing the right chamber to overwork. Pulmonary Balloon Valvuloplasty (BPV) is the internationally accepted first-line treatment — widening the valve permanently in ~45 minutes through a single leg vein.',
    quickAnswer:
      'Pulmonary Balloon Valvuloplasty (BPV) is the definitive non-surgical cure for congenital pulmonary valve stenosis. Performed via a groin vein in 40–60 minutes, packages start at ₹2,90,000 with 24 hr CCU care.',
    startingPriceLabel: 'From ₹2,90,000',
    startingPriceInr: 290000,
    shortDesc: 'Definitive gold-standard venous balloon opening of congenital pulmonary stenosis.',
    defaultCategoryFilter: 'Valvuloplasty & Mechanical Support',
    defaultQuickProcedure: 'Pulmonary Balloon Valvuloplasty (BPV — First-Line PS Repair)',
    highlightedProcedureNames: [
      'Pulmonary Balloon Valvuloplasty (BPV — First-Line PS Repair)',
      'Balloon Mitral Valvotomy (BMV / PTMC Inoue Technique)',
      'ASD Device Closure (Atrial Septal Defect Occluder)',
    ],
    primaryImage: {
      url: F.facilityAngioSystem,
      alt: 'Lateral RV angiogram imaging for Pulmonary Balloon Valvuloplasty BPV',
      title: 'Pulmonary Balloon Valvuloplasty (BPV) Suite',
      caption: 'Precise annulus measurement & instant RV-to-PA gradient normalization',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityAngioSystem, 'Angiographic sizing for pulmonary balloon valvuloplasty', 'BPV Annulus Sizing', 'Controlled 1.2× annulus balloon dilation splitting fused cusps'],
      [F.facilityCardiologyTeam, 'Interventional team performing congenital BPV repair', 'First-Line PS Team', 'Curative catheter alternative avoiding open chest surgery'],
      [F.facilityRadialLounge, 'Rapid 24-hour recovery after pulmonary valvuloplasty', 'Next-Day Discharge', 'Return to unrestricted activity after echo confirmation'],
    ),
    snomedCode: '175135009',
    whoShouldBook: [
      'Congenital valvar pulmonary stenosis with peak Doppler gradient ≥ 50–60 mmHg',
      'Right-ventricular pressure overload or hypertrophy on ECG / 2D Echo',
      'Symptomatic children or adults experiencing exertional fatigue or dyspnea',
      'Mild-to-moderate dysplastic pulmonary valves eligible for trial dilation',
    ],
    sections: [
      {
        heading: 'Precision 1.2× Annulus Sizing Protocol',
        body: 'Lateral right-ventricular angiography measures exact pulmonary valve annulus width. Selecting a balloon 1.2× annulus diameter cleanly separates fused commissures while keeping post-procedure pulmonary regurgitation minimal.',
      },
      {
        heading: 'Instant Drop in Right-Ventricular Pressure',
        body: 'Immediately after balloon deflation, simultaneous catheter pullbacks confirm peak RV-to-PA gradient falling dramatically (often from >70 mmHg down to <25 mmHg), allowing enlarged right-heart muscle to remodel safely.',
      },
      {
        heading: 'Lifelong Curative Outcomes',
        body: 'Unlike adult calcified valves, BPV cures typical dome-shaped congenital pulmonary stenosis permanently in over 90% of patients with rare need for re-intervention across decades.',
      },
    ],
    faqs: [
      {
        question: 'Is BPV a permanent cure for congenital pulmonary stenosis?',
        answer: 'Yes. For classic dome-shaped pulmonary stenosis, BPV achieves lifelong durable relief in over 90% of children and adults without needing valve replacement.',
      },
      {
        question: 'Does BPV require open-heart surgery?',
        answer: 'No. It uses a single small pinhole in the femoral vein in the groin — leaving zero chest scar.',
      },
      {
        question: 'What is the cost of Pulmonary Balloon Valvuloplasty?',
        answer: 'BPV packages begin at ₹2,90,000, inclusive of sizing balloon catheter, cath lab, and 24-hour CCU telemetry.',
      },
      {
        question: 'How long is hospital stay after BPV?',
        answer: 'Most patients stay just 24 hours and return to normal school or work routines within 1 week.',
      },
      {
        question: 'Will a child need repeat procedures as they grow?',
        answer: 'Rarely. Only heavily thickened dysplastic valves or residual muscle narrowing below the valve occasionally need secondary treatment.',
      },
      {
        question: 'Is exercise safe after successful BPV?',
        answer: 'Yes. Once follow-up echo confirms mild/minimal gradient and normal right-heart size, patients lead completely unrestricted active lives.',
      },
    ],
    relatedSlugs: ['aortic-balloon-valvuloplasty', 'balloon-mitral-valvotomy', 'asd-device-closure', 'vsd-device-closure', 'pda-device-closure'],
    lastReviewed: REVIEWED,
  },

  // 25. intra-aortic-balloon-pump
  {
    slug: 'intra-aortic-balloon-pump',
    suiteId: 'valvuloplasty-mcs',
    keyword: 'Intra-Aortic Balloon Pump',
    secondaryKeywords: ['IABP heart pump', 'counterpulsation pump', 'cardiogenic shock IABP', 'high-risk PCI support'],
    metaTitle: 'Intra-Aortic Balloon Pump (IABP) — 24/7 STAT | Henotic',
    metaDescription:
      '24/7 emergency Intra-Aortic Balloon Pump (IABP) counterpulsation stabilizing cardiogenic shock, refractory angina & high-risk PCI. From ₹1,35,000.',
    h1: 'Intra-Aortic Balloon Pump (IABP) — 24/7 Counterpulsation Support',
    heroSubtitle:
      'Rapid 20-minute percutaneous aortic balloon pump boosting coronary blood flow and offloading a failing heart during cardiogenic shock, acute MI, or high-risk PCI.',
    eyebrow: 'Suite 4 · 24/7 Critical Cardiac Support · IABP Counterpulsation',
    intro:
      'An Intra-Aortic Balloon Pump (IABP) places a synchronized helium-inflated balloon inside the descending thoracic aorta via the groin artery. Inflating in diastole pushes oxygen-rich blood into coronary arteries; deflating just before systole slashes workload on the failing left ventricle.',
    quickAnswer:
      'Intra-Aortic Balloon Pump (IABP) provides 24/7 emergency counterpulsation support — boosting coronary flow & reducing heart workload in cardiogenic shock or high-risk PCI. Packages start at ₹1,35,000 with zero dye needed.',
    startingPriceLabel: 'From ₹1,35,000',
    startingPriceInr: 135000,
    shortDesc: '24/7 STAT dye-free counterpulsation support for cardiogenic shock & high-risk PCI.',
    defaultCategoryFilter: 'Valvuloplasty & Mechanical Support',
    defaultQuickProcedure: 'Intra-Aortic Balloon Pump (IABP Counterpulsation Support)',
    highlightedProcedureNames: [
      'Intra-Aortic Balloon Pump (IABP Counterpulsation Support)',
      'Impella Device Insertion (Percutaneous LVAD Hemodynamic Support)',
      'Percutaneous Coronary Intervention (Multi-Vessel PCI)',
    ],
    primaryImage: {
      url: F.facilityHemodynamic,
      alt: 'Synchronized IABP counterpulsation waveform monitoring console',
      title: '24/7 Intra-Aortic Balloon Pump (IABP) Care',
      caption: 'Beat-by-beat ECG/pressure-triggered augmentation inside cath lab & CCU',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityHemodynamic, 'Live IABP diastolic augmentation waveform display', 'IABP Waveform Timing', 'Precision ECG & arterial trigger lowering LV afterload'],
      [F.facilitySterileRoom, '24/7 emergency STAT cath room for IABP insertion', '24/7 STAT Activation', 'Bedside or cath-lab insertion in 20–30 min with zero dye'],
      [F.facilityPostObs, 'Intensive ICU telemetry monitoring patients on IABP', 'Continuous ICU Support', 'Strict limb-perfusion, platelet & weaning protocol watch'],
    ),
    snomedCode: '397193006',
    whoShouldBook: [
      'Acute heart attack complicated by cardiogenic shock or mechanical MR/VSD',
      'Refractory unstable angina unresponsive to IV nitroglycerin before PCI/CABG',
      'High-risk Left Main or multi-vessel PCI with depressed ejection fraction',
      'Decompensated heart failure bridging toward surgery or advanced Impella support',
    ],
    sections: [
      {
        heading: 'How Diastolic Augmentation Protects Heart Muscle',
        body: 'Triggered instantaneously by the patient’s ECG or arterial pressure wave, the balloon inflates during heart relaxation (boosting coronary oxygen delivery) and rapidly deflates right before contraction (making pumping easier and cutting oxygen demand).',
      },
      {
        heading: '24/7 Dye-Free Emergency Insertion',
        body: 'IABP requires zero iodinated contrast dye and can be placed rapidly inside the cath lab or at the ICU bedside under local numbing with chest-X-ray tip confirmation 2 cm below the aortic knob.',
      },
      {
        heading: 'Weaning Protocol & Limb Perfusion Safety',
        body: 'ICU teams track pedal pulses continuously, anticoagulate carefully per bleeding risk, and step down support ratio (1:1 → 1:2 → 1:3) before safe removal and groin hemostasis once heart power recovers.',
      },
    ],
    faqs: [
      {
        question: 'Is an IABP a permanent implant?',
        answer: 'No. An IABP is a temporary life-saving support device typically left in place for 24 to 72 hours (occasionally longer) until the heart stabilizes after angioplasty or surgery.',
      },
      {
        question: 'How is IABP different from Impella?',
        answer: 'IABP gently assists heart workload by pressure counterpulsation (~0.5 L/min support). Impella actively pumps continuous blood forward (~2.5–5.5 L/min) regardless of heart rhythm — reserved for deeper shock.',
      },
      {
        question: 'What is the cost of IABP support?',
        answer: 'IABP insertion packages start at ₹1,35,000, covering balloon catheter, console management, and ICU hemodynamic setup (per-day ICU stay billed separately).',
      },
      {
        question: 'Can IABP be used in severe aortic regurgitation?',
        answer: 'No. Moderate-to-severe aortic valve leakage and aortic dissection are strict contraindications because balloon inflation would force blood backward into the heart.',
      },
      {
        question: 'Do I have to fast before emergency IABP?',
        answer: 'No. Emergency cardiogenic shock bypasses fasting immediately for zero-delay life-saving stabilization.',
      },
      {
        question: 'Must the patient lie flat while on IABP?',
        answer: 'Yes — keeping the accessed leg straight (head elevated ≤30°) prevents balloon kinking or migration while support runs.',
      },
    ],
    relatedSlugs: ['impella-device-insertion', 'percutaneous-coronary-intervention', 'coronary-angioplasty', 'transcatheter-aortic-valve-replacement', 'aortic-balloon-valvuloplasty'],
    lastReviewed: REVIEWED,
  },

  // 26. impella-device-insertion
  {
    slug: 'impella-device-insertion',
    suiteId: 'valvuloplasty-mcs',
    keyword: 'Impella Device Insertion',
    secondaryKeywords: ['Impella pLVAD', 'percutaneous LVAD', 'protected PCI Impella', 'cardiogenic shock heart pump'],
    metaTitle: 'Impella Device Insertion (pLVAD) — Cost & Care | Henotic',
    metaDescription:
      'Micro-axial Impella percutaneous LVAD delivering continuous cardiac output during protected high-risk PCI & cardiogenic shock. From ₹4,95,000.',
    h1: 'Impella Device Insertion — Percutaneous Left Ventricular Assist (pLVAD)',
    heroSubtitle:
      'World’s smallest heart pump threaded via catheter across the aortic valve — delivering continuous forward blood flow to protect vital organs during high-risk PCI or shock.',
    eyebrow: 'Suite 4 · Advanced Mechanical Support · Impella pLVAD',
    intro:
      'Impella is a miniature axial-flow pump mounted on a slim catheter that rests across the aortic valve, pulling blood straight from the weakened left ventricle and ejecting it continuously into the aorta (2.5–5.5 L/min). It rests the injured heart muscle while sustaining brain, kidney, and coronary perfusion.',
    quickAnswer:
      'Impella Device Insertion places a miniature catheter heart pump across the aortic valve to actively pump blood during high-risk protected PCI or refractory cardiogenic shock. Packages start at ₹4,95,000 with ICU telemetry.',
    startingPriceLabel: 'From ₹4,95,000',
    startingPriceInr: 495000,
    shortDesc: 'Micro-axial percutaneous LVAD sustaining forward output in shock & protected PCI.',
    defaultCategoryFilter: 'Valvuloplasty & Mechanical Support',
    defaultQuickProcedure: 'Impella Device Insertion (Percutaneous LVAD Support)',
    highlightedProcedureNames: [
      'Impella Device Insertion (Percutaneous LVAD Support)',
      'Intra-Aortic Balloon Pump (IABP Counterpulsation Support)',
      'Percutaneous Coronary Intervention (Multi-Vessel PCI)',
    ],
    primaryImage: {
      url: F.facilityAdvancedLab,
      alt: 'High-acuity cath lab configured for Impella pLVAD insertion',
      title: 'Impella pLVAD Protected PCI & Shock Suite',
      caption: 'Continuous axial-flow unloading enabling safe complete high-risk revascularization',
      width: 1200,
      height: 750,
    },
    serpGallery: trio(
      [F.facilityAdvancedLab, 'High-risk protected PCI cath lab with Impella readiness', 'Protected PCI Cath Suite', '2.5–5.5 L/min active LV unloading independent of heart rhythm'],
      [F.facilityHemodynamic, 'Automated Impella console tracking motor current & flow', 'Impella Flow Console', 'Real-time Cardiac Power Output & placement-signal verification'],
      [F.facilityCardiologyTeam, 'Shock-Team cardiologists managing Impella ICU support', '24/7 Cardiac Shock Team', 'Coordinated vascular access, renal safety & weaning protocols'],
    ),
    snomedCode: '397193006',
    whoShouldBook: [
      'Protected high-risk PCI (unprotected Left Main, last remaining vessel, LVEF <30%)',
      'Acute MI complicated by refractory cardiogenic shock unresponsive to inotropes',
      'Fulminant myocarditis or acute post-cardiotomy failure needing temporary LV rest',
      'Heart-Team escalation beyond IABP requiring stronger active unloading',
    ],
    sections: [
      {
        heading: 'Direct Left-Ventricular Unloading vs Passive Assistance',
        body: 'Unlike IABP which requires native heart pulsatility, Impella actively draws blood out of the overloaded ventricle and pumps continuously into the aorta — cutting myocardial wall stress, lowering filling pressure, and preserving kidney/liver perfusion even during brief arrhythmias.',
      },
      {
        heading: 'Large-Bore Vascular Access & Pre-Closure Safety',
        body: 'Pre-procedure ultrasound and iliofemoral angiography confirm adequate vessel size (≥5 mm) before inserting the Impella CP sheath alongside suture-mediated pre-closure devices (Perclose) ensuring clean hemostasis upon removal.',
      },
      {
        heading: 'Shock-Team Escalation, Monitoring & Weaning',
        body: 'Continuous ICU monitoring tracks lactate clearance, urine output, hemolysis markers, limb Doppler perfusion, and purge-solution anticoagulation — weaning pump flow smoothly (P9 → P2) once native heart function rebounds.',
      },
    ],
    faqs: [
      {
        question: 'Is Impella permanent or temporary?',
        answer: 'Impella is a temporary catheter-based heart pump — removed right after high-risk PCI completes, or left running for several days in the ICU until cardiogenic shock resolves.',
      },
      {
        question: 'Why does protected PCI use Impella instead of standard angioplasty?',
        answer: 'When a patient has a very weak heart (LVEF <30%) and a critical Left Main or last-vessel blockage, momentary balloon inflation can drop blood pressure fatally. Impella keeps blood flowing safely throughout the stenting.',
      },
      {
        question: 'What is the indicative cost of Impella Device Insertion?',
        answer: 'Impella pLVAD insertion packages start at ₹4,95,000, depending on pump platform (Impella CP vs 5.5), vascular closure kits, and ICU support duration.',
      },
      {
        question: 'Can Impella be used if a patient has a mechanical aortic valve?',
        answer: 'No. A mechanical aortic valve or large left-ventricular thrombus are strict contraindications to crossing the aortic valve with an Impella pump.',
      },
      {
        question: 'How fast can Impella be activated in an emergency?',
        answer: 'Our 24/7 Cardiac Shock Team activates immediately with echo verification and large-bore arterial access insertion typically completed within 30–45 minutes.',
      },
      {
        question: 'What happens after the heart recovers on Impella?',
        answer: 'Pump power steps down smoothly while tracking blood pressure and echo recovery; once stable, the pump is withdrawn safely and the access site sealed cleanly.',
      },
    ],
    relatedSlugs: ['intra-aortic-balloon-pump', 'percutaneous-coronary-intervention', 'chronic-total-occlusion-pci', 'bifurcation-pci', 'coronary-angioplasty'],
    lastReviewed: REVIEWED,
  },
];
