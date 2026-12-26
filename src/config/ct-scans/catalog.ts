import type { CtCategoryKey, CtProtocolKind, CtScanCatalogItem } from './types';

export function formatInr(amount: number): string {
  return amount.toLocaleString('en-IN');
}

function makeCtItem(
  srNo: number,
  name: string,
  category: CtCategoryKey,
  protocol: CtProtocolKind,
  mrp: number,
  price: number,
  detail: string,
  searchTerms: string,
  featured = false,
): CtScanCatalogItem {
  const savings = Math.max(0, mrp - price);
  const discountPct = mrp > 0 ? Math.round((savings / mrp) * 100) : 0;
  return {
    srNo,
    name,
    category,
    protocol,
    mrp,
    price,
    savings,
    discountPct,
    detail,
    searchTerms,
    featured,
  };
}

/**
 * Unified 88-Examination Official 128-Slice Low-Dose MDCT Tariff Directory.
 * Reconciles all 76 official examinations from `ctScanCatalog.ts` with all
 * cardiac, contrast, trauma, interventional, and add-on items referenced in
 * the flagship 128-slice CT Scan page.
 */
export const CT_SCAN_CATALOG: CtScanCatalogItem[] = [
  // ── 01. BRAIN, HEAD & ENT (26 scans) ─────────────────────────────────────
  makeCtItem(1, 'CT Brain Plain (NCCT)', 'Brain, Head & ENT', 'Plain (NCCT)', 3500, 2500, 'Fast non-contrast cranial CT for headache, acute head trauma, intracranial bleed, stroke triage, and calcifications.', 'head ncct brain stroke trauma bleed skull plain', true),
  makeCtItem(2, 'CT Brain Plain & Contrast (CECT)', 'Brain, Head & ENT', 'Contrast (CECT)', 6000, 4250, 'Pre- and post-IV contrast brain CT evaluating lesions, tumours, abscess, infection, and blood-brain barrier breakdown.', 'cect brain contrast head tumor infection meningitis', true),
  makeCtItem(3, 'CT Brain Sella / Pituitary P + C', 'Brain, Head & ENT', 'Contrast (CECT)', 7300, 5200, 'Dedicated thin-slice sellar and pituitary fossa study with IV contrast for adenoma and endocrine evaluation.', 'pituitary sella fossa hormone adenoma contrast'),
  makeCtItem(4, 'HRCT Temporal Bone Plain', 'Brain, Head & ENT', 'HRCT', 7300, 5250, 'Sub-millimetre bone-window CT of middle/inner ear ossicles, mastoid air cells, and cholesteatoma assessment.', 'ear mastoid hearing loss csom cholesteatoma ent hrct', true),
  makeCtItem(5, 'HRCT Temporal Bone Plain + C', 'Brain, Head & ENT', 'HRCT', 10700, 7700, 'High-resolution temporal bone CT with IV contrast for ear infections, intracranial extension, or mass lesions.', 'ear mastoid temporal bone contrast infection hrct'),
  makeCtItem(6, 'CT Orbit Limited', 'Brain, Head & ENT', 'Plain (NCCT)', 3500, 2500, 'Focused low-dose thin-section eye socket CT for foreign body check or targeted orbital wall follow-up.', 'eye orbit limited socket foreign body'),
  makeCtItem(7, 'CT Orbit Plain', 'Brain, Head & ENT', 'Plain (NCCT)', 6000, 4250, 'Complete thin-section orbital wall CT for blowout fractures, trauma, foreign bodies, and proptosis.', 'eye orbit fracture socket foreign body plain'),
  makeCtItem(8, 'CT Orbit Plain + Contrast', 'Brain, Head & ENT', 'Contrast (CECT)', 9400, 6700, 'Contrast-enhanced orbital study for optic nerve pathology, orbital cellulitis, or inflammatory lesions.', 'eye orbit contrast optic nerve cellulitis'),
  makeCtItem(9, 'CT PNS Limited', 'Brain, Head & ENT', 'Plain (NCCT)', 4200, 3000, 'Focused screening CT of paranasal sinuses for routine sinusitis, deviated septum, and mucosal thickening.', 'sinus sinusitis pns limited screening dns nasal', true),
  makeCtItem(10, 'CT PNS Plain (Full Paranasal Sinuses)', 'Brain, Head & ENT', 'Plain (NCCT)', 6300, 4500, 'Complete coronal, axial, and sagittal paranasal sinus mapping prior to medical or FESS surgical planning.', 'sinus pns full fess ostiomeatal nasal polyps', true),
  makeCtItem(11, 'CT ONS with Contrast', 'Brain, Head & ENT', 'Contrast (CECT)', 9400, 6700, 'Contrast-enhanced orbit, nose, and sinus evaluation for invasive fungal sinus disease or soft-tissue extension.', 'ons orbit nose sinus contrast fungal'),
  makeCtItem(12, 'HRCT PNS Plain', 'Brain, Head & ENT', 'HRCT', 7300, 5250, 'High-resolution thin-slice bony sinus anatomy study detailing cribriform plate and optic canal landmarks.', 'hrct pns sinus bony landmark surgical fess'),
  makeCtItem(13, 'CT PNS P + C', 'Brain, Head & ENT', 'Contrast (CECT)', 7700, 5500, 'Plain and IV contrast paranasal sinus CT assessing complicated sinusitis, polyps, or mass vascularity.', 'pns contrast sinusitis mass fungal polyp'),
  makeCtItem(14, 'CT Head + Pituitary Fossa P + C', 'Brain, Head & ENT', 'Contrast (CECT)', 8500, 6050, 'Combined whole-brain and high-detail pituitary fossa contrast CT in a single helical acquisition.', 'head brain pituitary fossa combined contrast'),
  makeCtItem(15, 'CT Face Plain', 'Brain, Head & ENT', 'Plain (NCCT)', 6000, 4250, 'Detailed maxillofacial bone CT mapping maxilla, mandible, zygoma, and orbital rims for trauma or deformity.', 'facial bones maxillofacial fracture jaw maxilla mandible'),
  makeCtItem(16, 'CT Face Plain + C', 'Brain, Head & ENT', 'Contrast (CECT)', 9400, 6700, 'Contrast-enhanced facial and soft-tissue CT for abscess, deep infection, or craniofacial lesions.', 'face contrast maxillofacial abscess tumor'),
  makeCtItem(17, 'CT Salivary Glands (Plain 3D)', 'Brain, Head & ENT', '3D / Special', 6000, 4250, 'Non-contrast 3D CT evaluation of parotid and submandibular glands for calculi (stones) and duct dilation.', 'parotid submandibular salivary stone sialolith 3d'),
  makeCtItem(18, 'Dental CT', 'Brain, Head & ENT', '3D / Special', 9400, 6700, 'Cross-sectional maxillary and mandibular bone mapping for dental implant sizing and nerve canal localization.', 'dental implant mandible maxilla nerve canal dentascan cbct 3d'),
  makeCtItem(19, 'CT Neck / Pharynx / Larynx Plain', 'Brain, Head & ENT', 'Plain (NCCT)', 6000, 4250, 'Soft-tissue and airway survey of pharynx, larynx, and cervical compartments without contrast.', 'neck throat pharynx larynx airway voice plain'),
  makeCtItem(20, 'CT Neck P + C', 'Brain, Head & ENT', 'Contrast (CECT)', 9400, 6700, 'Comprehensive contrast neck CT evaluating lymph nodes, thyroid extensions, salivary masses, and deep spaces.', 'cect neck lymph node thyroid throat contrast', true),
  makeCtItem(21, 'CT PNS + Neck Plain', 'Brain, Head & ENT', 'Plain (NCCT)', 8500, 6050, 'Combined non-contrast survey of paranasal sinuses and cervical neck compartments in one sitting.', 'pns neck combined sinus throat plain'),
  makeCtItem(22, 'CT PNS + Neck P + C', 'Brain, Head & ENT', 'Contrast (CECT)', 11000, 7900, 'Dual-region contrast CT from skull base sinuses through thoracic inlet for ENT oncology and infection.', 'pns neck combined contrast ent cancer'),
  makeCtItem(23, 'CT Brain Angiography', 'Brain, Head & ENT', 'Angiography', 13500, 9700, 'Circle of Willis and intracranial cerebral CT angiography detecting aneurysms, AVMs, stenosis, or dissection.', 'brain cerebral cta angio aneurysm avm stroke', true),
  makeCtItem(24, 'CT Brain Venography (CTV)', 'Brain, Head & ENT', 'Angiography', 13500, 9700, 'Contrast-timed cerebral venography evaluating dural venous sinuses and cortical vein thrombosis.', 'ctv venography venous sinus thrombosis headache brain'),
  makeCtItem(25, 'CT Brain Perfusion', 'Brain, Head & ENT', '3D / Special', 13500, 9700, 'Dynamic contrast cerebral perfusion mapping penumbra vs infarct core for acute stroke decision-making.', 'brain perfusion stroke penumbra ischemia dynamic'),
  makeCtItem(26, 'CT Cisternography / Myelography with Contrast', 'Brain, Head & ENT', '3D / Special', 8500, 6050, 'Targeted contrast study for CSF leak localization or spinal thecal evaluation; specialist scheduling required.', 'cisternography myelography csf leak intrathecal contrast'),

  // ── 02. CHEST, HRCT & TORSO (19 scans) ───────────────────────────────────
  makeCtItem(27, 'HRCT Chest / Thorax Plain', 'Chest, HRCT & Torso', 'HRCT', 6500, 4500, 'Thin-section sub-millimetre lung parenchyma CT for ILD, fibrosis, bronchiectasis, pneumonia, and nodules.', 'hrct lung ild fibrosis pneumonia cough nodules chest thorax', true),
  makeCtItem(28, 'CT Chest Plain', 'Chest, HRCT & Torso', 'Plain (NCCT)', 6000, 4250, 'Fast non-contrast thoracic CT surveying lungs, mediastinum, pleura, ribs, and pericardium.', 'thorax chest lung mediastinum plain ncct', true),
  makeCtItem(29, 'CT Chest / Thorax with Contrast (CECT)', 'Chest, HRCT & Torso', 'Contrast (CECT)', 9400, 6700, 'Contrast-enhanced chest CT evaluating mediastinal lymph nodes, lung masses, pleural effusion, and vessels.', 'cect chest thorax contrast mass node effusion', true),
  makeCtItem(30, 'CT Chest Contrast with HRCT', 'Chest, HRCT & Torso', 'HRCT', 10700, 7700, 'High-resolution lung parenchyma mapping combined with IV contrast mediastinal and vascular evaluation.', 'hrct chest contrast lung ild lymph node'),
  makeCtItem(31, 'CT Lung Cancer Screening (Low-Dose Chest CT)', 'Chest, HRCT & Torso', 'HRCT', 5600, 4000, 'AERB-aligned ultra-low-dose helical chest CT (LDCT) for preventive early detection of pulmonary nodules in adults.', 'ldct lung cancer screening smoker preventive low dose', true),
  makeCtItem(32, 'CT Pulmonary Angiography (CTPA)', 'Chest, HRCT & Torso', 'Angiography', 13500, 9700, 'Rapid breath-hold contrast pulmonary artery study (CTPA) for suspected pulmonary embolism (PE) clots.', 'ctpa pulmonary angio embolism clot chest breathlessness', true),
  makeCtItem(33, 'CT Coronary Calcium Score', 'Chest, HRCT & Torso', 'Plain (NCCT)', 9800, 7000, 'ECG-gated non-contrast cardiac CT quantifying Agatston coronary plaque score for preventive heart risk stratification.', 'cardiac calcium score agatston heart plaque coronary', true),
  makeCtItem(34, 'CT Coronary Angiography', 'Chest, HRCT & Torso', 'Angiography', 25000, 18000, 'Non-invasive 128-slice ECG-gated coronary artery angiography assessing plaque, stenosis, stents, and anomalous vessels.', 'coronary cta cardiac heart artery blockage angio', true),
  makeCtItem(35, 'CT Neck + Chest Plain', 'Chest, HRCT & Torso', 'Plain (NCCT)', 9400, 6700, 'Extended non-contrast survey spanning cervical airway/neck nodes continuously through thoracic cage.', 'neck chest combined plain thorax'),
  makeCtItem(36, 'CT Neck + Chest P + C', 'Chest, HRCT & Torso', 'Contrast (CECT)', 12700, 9100, 'Contrast-enhanced combined neck and chest CT for thoracic inlet masses, lymphoma staging, or TB follow-up.', 'neck chest combined contrast staging'),
  makeCtItem(37, 'CT Chest + Upper Abdomen Plain', 'Chest, HRCT & Torso', 'Plain (NCCT)', 11900, 8500, 'Non-contrast combined scan of lungs, mediastinum, liver, gallbladder, kidneys, and upper abdomen.', 'chest upper abdomen plain combined'),
  makeCtItem(38, 'CT Chest + Upper Abdomen P + IV Contrast', 'Chest, HRCT & Torso', 'Contrast (CECT)', 15200, 10900, 'Combined contrast thorax and upper abdominal organ (liver, adrenal, spleen) diagnostic evaluation.', 'chest upper abdomen contrast liver adrenal'),
  makeCtItem(39, 'CT Chest, Abdomen & Pelvis Plain', 'Chest, HRCT & Torso', 'Plain (NCCT)', 15200, 10900, 'Standard three-region non-contrast CAP survey covering thorax, entire abdomen, and pelvis.', 'cap chest abdomen pelvis plain whole body'),
  makeCtItem(40, 'CT Chest, Abdomen & Pelvis Plain & Contrast', 'Chest, HRCT & Torso', 'Contrast (CECT)', 18500, 13300, 'Gold-standard contrast CT CAP protocol for systemic evaluation, oncology staging, and fever of unknown origin.', 'ct cap contrast chest abdomen pelvis staging fuo', true),
  makeCtItem(41, 'CT Neck-Chest-Abdomen-Pelvis Plain', 'Chest, HRCT & Torso', 'Plain (NCCT)', 17700, 12700, 'Non-contrast Neck-CAP survey spanning cervical nodes, lungs, abdominal viscera, and pelvis.', 'neck chest abdomen pelvis plain cap staging'),
  makeCtItem(42, 'CT Neck-Chest-Abdomen-Pelvis P + IV C', 'Chest, HRCT & Torso', 'Contrast (CECT)', 22800, 16350, 'Full oncology-grade Neck-Chest-Abdomen-Pelvis CT with IV contrast for staging and treatment response.', 'neck chest abdomen pelvis iv contrast staging oncology'),
  makeCtItem(43, 'CT Brain+Neck+Chest+Whole Abdomen Plain', 'Chest, HRCT & Torso', 'Plain (NCCT)', 20200, 14500, 'Extensive four-region non-contrast body survey from cranial vault through lower abdominal organs.', 'full body brain neck chest abdomen plain pan ct'),
  makeCtItem(44, 'CT Brain+Neck+Chest+Whole Abdomen P+C', 'Chest, HRCT & Torso', 'Contrast (CECT)', 25300, 18150, 'Comprehensive four-region contrast staging CT covering brain, neck, thorax, and whole abdomen.', 'full body contrast oncology staging pan ct', true),
  makeCtItem(45, 'CT Whole Body Trauma (Pan-CT)', 'Chest, HRCT & Torso', 'Contrast (CECT)', 36000, 26000, 'Rapid emergency polytrauma head-to-pelvis contrast Pan-CT protocol with immediate multi-planar reformats.', 'trauma pan ct whole body emergency road accident'),

  // ── 03. ABDOMEN, PELVIS & KUB (17 scans) ─────────────────────────────────
  makeCtItem(46, 'CT Whole Abdomen Plain', 'Abdomen, Pelvis & KUB', 'Plain (NCCT)', 6000, 4250, 'Non-contrast survey of liver, gallbladder, pancreas, spleen, kidneys, bowel loops, and retroperitoneum.', 'whole abdomen plain stomach pain ncct liver kidney', true),
  makeCtItem(47, 'CT Whole Abdomen with Contrast', 'Abdomen, Pelvis & KUB', 'Contrast (CECT)', 10200, 7300, 'Multi-phase IV/oral contrast abdomen CT evaluating organ masses, appendicitis, pancreatitis, and vascularity.', 'cect whole abdomen contrast liver pancreas appendix', true),
  makeCtItem(48, 'CT Triple Phase Abdomen', 'Abdomen, Pelvis & KUB', 'Contrast (CECT)', 13500, 9700, 'Dynamic arterial, portal venous, and delayed liver/pancreas contrast study characterizing focal hepatic or pancreatic lesions.', 'triple phase liver pancreas hcc lesion cect dynamic', true),
  makeCtItem(49, 'CT Upper Abdomen Volumetry', 'Abdomen, Pelvis & KUB', '3D / Special', 9400, 6700, 'Specialized 3D hepatic and upper abdominal organ volume quantification for transplant or surgical planning.', 'liver volumetry upper abdomen transplant 3d'),
  makeCtItem(50, 'CT KUB Plain', 'Abdomen, Pelvis & KUB', 'Plain (NCCT)', 8500, 6050, 'Gold-standard low-dose stone protocol scanning kidneys, ureters, and urinary bladder without contrast.', 'kub kidney stone ureter bladder renal calculus colic', true),
  makeCtItem(51, 'CT KUB Plain & Contrast', 'Abdomen, Pelvis & KUB', 'Contrast (CECT)', 11900, 8500, 'Plain and IV contrast KUB study characterizing renal cysts, masses, pyelonephritis, and ureteric obstruction.', 'kub contrast renal mass cyst pyelonephritis'),
  makeCtItem(52, 'CT Urography (CTU)', 'Abdomen, Pelvis & KUB', 'Contrast (CECT)', 13500, 9700, 'Multi-phase excretory CT mapping renal cortex, collecting systems, ureters, and bladder for haematuria workup.', 'ct urogram urography hematuria blood urine kidney ureter urology', true),
  makeCtItem(53, 'CT Pelvis Plain', 'Abdomen, Pelvis & KUB', 'Plain (NCCT)', 6000, 4250, 'Non-contrast pelvic bone and soft-tissue CT assessing sacroiliac joints, pelvic ring fractures, and bladder.', 'pelvis plain bone fracture si joint hip bladder'),
  makeCtItem(54, 'CT Pelvis Plain + IV Contrast', 'Abdomen, Pelvis & KUB', 'Contrast (CECT)', 9400, 6700, 'IV contrast pelvic CT evaluating pelvic lymphadenopathy, collections, and gynecologic or urologic lesions.', 'pelvis iv contrast lymph node mass abscess'),
  makeCtItem(55, 'CT Pelvis Plain + IV Contrast + Oral', 'Abdomen, Pelvis & KUB', 'Contrast (CECT)', 10100, 7250, 'Dual-contrast (IV + oral) pelvic CT optimizing bowel loop opacification and deep pelvic pathology mapping.', 'pelvis oral iv contrast bowel fistula mass'),
  makeCtItem(56, 'CT Abdomen + Pelvis Plain', 'Abdomen, Pelvis & KUB', 'Plain (NCCT)', 9400, 6700, 'Continuous non-contrast abdominopelvic CT assessing stones, free fluid, bowel gas, and pelvic organs.', 'abdomen pelvis plain combined ncct'),
  makeCtItem(57, 'CT Abdomen & Pelvis with Contrast', 'Abdomen, Pelvis & KUB', 'Contrast (CECT)', 12700, 9100, 'IV + oral contrast abdominopelvic CT for comprehensive GI, appendicitis, bowel, and solid-organ detail.', 'cect abdomen pelvis oral iv contrast bowel appendix', true),
  makeCtItem(58, 'CT Enterography (CTE)', 'Abdomen, Pelvis & KUB', '3D / Special', 13500, 9700, 'Neutral oral distension + IV contrast CT mapping small bowel wall inflammation, Crohn disease, strictures, and occult bleed.', 'cte enterography small bowel crohn ibd stricture'),
  makeCtItem(59, 'Virtual Colonoscopy', 'Abdomen, Pelvis & KUB', '3D / Special', 10100, 7250, 'Non-invasive 3D CT colonography screening colonic polyps and luminal masses without endoscopic sedation.', 'virtual colonoscopy colonography polyp bowel screening 3d', true),
  makeCtItem(60, 'CT Abdomen + Colonoscopy', 'Abdomen, Pelvis & KUB', '3D / Special', 18500, 13300, 'Complete abdominal organ scan combined with non-invasive 3D CT virtual colonography in one visit.', 'abdomen colonoscopy virtual colon polyp cancer 3d'),
  makeCtItem(61, 'CT Fistulogram / Sialography / Cystography', 'Abdomen, Pelvis & KUB', '3D / Special', 9400, 6700, 'Targeted contrast-opacified tract or bladder CT study coordinated strictly with specialist scheduling.', 'fistulogram cystography tract bladder contrast'),
  makeCtItem(62, 'CT Pelvimetry (Low-Dose)', 'Abdomen, Pelvis & KUB', '3D / Special', 6000, 4250, 'Ultra-low-dose obstetric pelvic inlet/outlet dimension measurement strictly when requested by obstetrician.', 'pelvimetry obstetric pelvis low dose'),

  // ── 04. SPINE, JOINTS, ANGIO & INTERVENTIONAL (26 scans) ─────────────────
  makeCtItem(63, 'CT Spine CV Junction (Neutral Position)', 'Spine, Joints & Angio', 'Plain (NCCT)', 6000, 4250, 'Precision craniovertebral (C0–C2) junction CT in neutral alignment for congenital or traumatic assessment.', 'cv junction craniovertebral atlas axis c1 c2 neutral'),
  makeCtItem(64, 'CT Spine CV Junction Flexion/Extension', 'Spine, Joints & Angio', '3D / Special', 11900, 8500, 'Dynamic flexion-extension craniovertebral CT evaluating atlanto-axial instability with 3D reconstructions.', 'cv junction dynamic flexion extension instability 3d'),
  makeCtItem(65, 'CT Cervical Spine Plain', 'Spine, Joints & Angio', 'Plain (NCCT)', 6000, 4250, 'High-resolution bony CT of C1–C7 vertebrae evaluating trauma, spondylosis, alignment, and foramina.', 'neck spine cervical c-spine fracture spondylosis plain', true),
  makeCtItem(66, 'CT Cervical Spine + Contrast', 'Spine, Joints & Angio', 'Contrast (CECT)', 9400, 6700, 'Plain and contrast cervical spine CT assessing infective spondylitis, epidural collections, or osseous lesions.', 'cervical spine contrast infection lesion'),
  makeCtItem(67, 'CT Dorsal / Thoracic Spine Plain', 'Spine, Joints & Angio', 'Plain (NCCT)', 6000, 4250, 'Detailed mid-back vertebral CT evaluating compression fractures, scoliosis, canal dimensions, and disc calcification.', 'dorsal thoracic spine t-spine mid back fracture plain'),
  makeCtItem(68, 'CT Dorsal / Thoracic Spine P + C', 'Spine, Joints & Angio', 'Contrast (CECT)', 9400, 6700, 'Contrast thoracic spine CT for paraspinal soft-tissue collections, Pott spine, or post-operative review.', 'dorsal thoracic spine contrast tb pott infection'),
  makeCtItem(69, 'CT Lumbosacral (LS) Spine Plain', 'Spine, Joints & Angio', 'Plain (NCCT)', 6000, 4250, 'Lower-back bony CT of L1–S1 vertebrae for pars defects, fractures, spondylolisthesis, and fusion hardware.', 'lumbar lower back ls spine l-spine fracture hardware', true),
  makeCtItem(70, 'CT Lumbar Spine P + C', 'Spine, Joints & Angio', 'Contrast (CECT)', 9400, 6700, 'Plain and contrast lumbar spine CT evaluating infective discitis, post-surgical scar vs disc, or masses.', 'lumbar spine contrast discitis infection'),
  makeCtItem(71, 'CT Spine Two Regions Plain', 'Spine, Joints & Angio', 'Plain (NCCT)', 10100, 7250, 'Dual-region spinal CT (e.g. cervical+dorsal or dorsal+lumbar) tailored to clinical prescription.', 'two region spine combined plain'),
  makeCtItem(72, 'CT Spine Two Regions Plain + C', 'Spine, Joints & Angio', 'Contrast (CECT)', 13500, 9700, 'Contrast-enhanced dual-region spinal imaging assessing multifocal disease or post-operative hardware.', 'two region spine contrast combined'),
  makeCtItem(73, 'CT Whole Spine Plain (Three Regions)', 'Spine, Joints & Angio', 'Plain (NCCT)', 13500, 9700, 'Complete cervical, dorsal, and lumbar skeletal spine survey in a single multi-planar helical study.', 'whole spine complete three regions trauma scoliosis', true),
  makeCtItem(74, '3D CT Joint / One Part', 'Spine, Joints & Angio', '3D / Special', 6800, 4850, 'Isotropic volume-rendered 3D surface CT reconstruction of one bone, joint, or complex fracture region.', '3d ct reconstruction fracture orthopedic bone surgical joint', true),
  makeCtItem(75, 'CT Joints Plain', 'Spine, Joints & Angio', 'Plain (NCCT)', 6000, 4250, 'High-detail articular bone CT for shoulder, knee, hip, ankle, wrist, or elbow fractures and loose bodies.', 'joint bone fracture knee shoulder hip ankle wrist elbow'),
  makeCtItem(76, 'CT Angiography One Region + Contrast', 'Spine, Joints & Angio', 'Angiography', 13500, 9700, 'Targeted contrast arterial or venous CT angiography of a single prescribed vascular territory.', 'cta angiography single region vessel contrast'),
  makeCtItem(77, 'CT Angio Carotid', 'Spine, Joints & Angio', 'Angiography', 13500, 9700, 'High-resolution 3D carotid and vertebral artery angiography quantifying stenosis, plaque, and stroke risk.', 'carotid neck artery stenosis plaque stroke cta angio', true),
  makeCtItem(78, 'CT Angio Abdomen', 'Spine, Joints & Angio', 'Angiography', 13500, 9700, 'Mesenteric, celiac, hepatic, and abdominal aortic arterial phase mapping with 3D vessel reconstructions.', 'abdominal angio mesenteric celiac artery aneurysm cta'),
  makeCtItem(79, 'CT Renal Angio', 'Spine, Joints & Angio', 'Angiography', 13500, 9700, 'Dedicated renal artery CT angiography for resistant hypertension, stenosis, or pre-donor vascular anatomy.', 'renal kidney artery stenosis hypertension donor cta'),
  makeCtItem(80, 'CT Angiography Lower Limb (Peripheral)', 'Spine, Joints & Angio', 'Angiography', 13500, 9700, 'Run-off arterial CT angiography mapping limb circulation for PAD, claudication, grafts, or trauma.', 'peripheral limb leg angio pad blockage circulation cta', true),
  makeCtItem(81, 'CT Aortogram', 'Spine, Joints & Angio', 'Angiography', 20200, 14500, 'Full thoracic and abdominal aortic angiography evaluating aneurysm, dissection, coarctation, or endografts.', 'aortogram aorta aneurysm dissection thoracic abdominal cta'),
  makeCtItem(82, 'CT Angio Carotid + Aorta + Renal + Lower Limbs', 'Spine, Joints & Angio', 'Angiography', 33400, 24000, 'Whole-vascular pan-angiography spanning carotid arch, aorta, renal vessels, and bilateral lower-limb run-off.', 'whole body angio pan carotid aorta renal leg cta'),
  makeCtItem(83, 'Virtual Bronchoscopy', 'Spine, Joints & Angio', '3D / Special', 10100, 7250, 'Non-invasive 3D fly-through airway reconstruction assessing trachea, main bronchi, narrowing, and lesions.', 'virtual bronchoscopy airway trachea 3d lung non invasive'),
  makeCtItem(84, 'CT One Part Plain', 'Spine, Joints & Angio', 'Plain (NCCT)', 6000, 4250, 'Focused non-contrast CT scan of a single prescribed anatomical segment with multi-planar reformats.', 'one part single region plain ncct'),
  makeCtItem(85, 'CT One Part Plain and Contrast', 'Spine, Joints & Angio', 'Contrast (CECT)', 9400, 6700, 'Pre- and post-contrast single-region CT for targeted lesion characterization and vascular enhancement.', 'one part single region contrast cect'),
  makeCtItem(86, 'CT Limited Scan / Extended Study', 'Spine, Joints & Angio', 'Plain (NCCT)', 4300, 3050, 'Targeted follow-up or limited-coverage helical CT acquisition strictly matched to the referring doctor note.', 'limited follow up extended targeted short scan low dose'),
  makeCtItem(87, 'CT-Guided Biopsy / FNAC & Drainage / Aspiration', 'Spine, Joints & Angio', '3D / Special', 36000, 26000, 'Image-guided coaxial biopsy, FNAC cytology, or percutaneous drainage performed by interventional radiologist under local anaesthesia.', 'biopsy fnac drainage aspiration interventional guided needle lung liver', true),
  makeCtItem(88, 'CT Contrast Charges (Non-Ionic Add-On)', 'Spine, Joints & Angio', 'Add-On', 3500, 2500, 'Low-osmolar non-ionic iodinated IV contrast media add-on when upgraded from plain NCCT by physician order.', 'contrast dye add on non ionic iv iohexol'),
  makeCtItem(89, 'CT Scannogram (Orthopaedic Length)', 'Spine, Joints & Angio', 'Add-On', 2200, 1500, 'Ultra-low-dose topogram scout view measuring limb length discrepancy or mechanical alignment.', 'scannogram topogram limb length alignment add on'),
];

export const SCAN_PRICE_MAP = new Map<string, number>(
  CT_SCAN_CATALOG.map((item) => [item.name, item.price]),
);

export const SCAN_ITEM_MAP = new Map<string, CtScanCatalogItem>(
  CT_SCAN_CATALOG.map((item) => [item.name, item]),
);

export const SCAN_INDEX_MAP = new Map<string, number>(
  CT_SCAN_CATALOG.map((item, idx) => [item.name, idx + 1]),
);

export const SCAN_PROTOCOL_MAP = new Map<string, CtProtocolKind>(
  CT_SCAN_CATALOG.map((item) => [item.name, item.protocol]),
);

export const REGION_SCANS_MAP = CT_SCAN_CATALOG.reduce<Record<string, string[]>>((acc, item) => {
  if (!acc[item.category]) acc[item.category] = [];
  acc[item.category].push(item.name);
  return acc;
}, {});

export const SCAN_SHORTHAND_ALIASES: Record<string, string> = {
  'brain ncct': 'CT Brain Plain (NCCT)',
  'brain plain': 'CT Brain Plain (NCCT)',
  'ct brain': 'CT Brain Plain (NCCT)',
  'ct brain plain': 'CT Brain Plain (NCCT)',
  'head ct': 'CT Brain Plain (NCCT)',
  'ct head': 'CT Brain Plain (NCCT)',
  'brain contrast': 'CT Brain Plain & Contrast (CECT)',
  'brain cect': 'CT Brain Plain & Contrast (CECT)',
  'ct brain contrast': 'CT Brain Plain & Contrast (CECT)',
  hrct: 'HRCT Chest / Thorax Plain',
  'hrct chest': 'HRCT Chest / Thorax Plain',
  'chest hrct': 'HRCT Chest / Thorax Plain',
  'hrct thorax': 'HRCT Chest / Thorax Plain',
  'chest plain': 'CT Chest Plain',
  'ct chest': 'CT Chest Plain',
  'chest contrast': 'CT Chest / Thorax with Contrast (CECT)',
  'chest cect': 'CT Chest / Thorax with Contrast (CECT)',
  'ct chest contrast': 'CT Chest / Thorax with Contrast (CECT)',
  ldct: 'CT Lung Cancer Screening (Low-Dose Chest CT)',
  'lung cancer screening': 'CT Lung Cancer Screening (Low-Dose Chest CT)',
  'low dose ct': 'CT Lung Cancer Screening (Low-Dose Chest CT)',
  ctpa: 'CT Pulmonary Angiography (CTPA)',
  'pulmonary angio': 'CT Pulmonary Angiography (CTPA)',
  'ct pulmonary angio': 'CT Pulmonary Angiography (CTPA)',
  'coronary cta': 'CT Coronary Angiography',
  'ct coronary': 'CT Coronary Angiography',
  'coronary angio': 'CT Coronary Angiography',
  'ct coronary angio': 'CT Coronary Angiography',
  'calcium score': 'CT Coronary Calcium Score',
  'coronary calcium': 'CT Coronary Calcium Score',
  'ct kub': 'CT KUB Plain',
  kub: 'CT KUB Plain',
  'kub plain': 'CT KUB Plain',
  'kub contrast': 'CT KUB Plain & Contrast',
  'kub cect': 'CT KUB Plain & Contrast',
  'ct urography': 'CT Urography (CTU)',
  ctu: 'CT Urography (CTU)',
  'abdomen plain': 'CT Whole Abdomen Plain',
  'ct abdomen': 'CT Whole Abdomen Plain',
  'whole abdomen': 'CT Whole Abdomen Plain',
  'abdomen contrast': 'CT Abdomen & Pelvis with Contrast',
  'abdomen cect': 'CT Abdomen & Pelvis with Contrast',
  'ct abdomen contrast': 'CT Abdomen & Pelvis with Contrast',
  'triple phase': 'CT Triple Phase Abdomen',
  'triple phase abdomen': 'CT Triple Phase Abdomen',
  'liver triple phase': 'CT Triple Phase Abdomen',
  'ct pns': 'CT PNS Plain (Full Paranasal Sinuses)',
  pns: 'CT PNS Plain (Full Paranasal Sinuses)',
  'pns limited': 'CT PNS Limited',
  'pns plain': 'CT PNS Plain (Full Paranasal Sinuses)',
  'pns full': 'CT PNS Plain (Full Paranasal Sinuses)',
  'temporal bone': 'HRCT Temporal Bone Plain',
  'hrct temporal bone': 'HRCT Temporal Bone Plain',
  'ct orbit': 'CT Orbit Plain',
  'ct face': 'CT Face Plain',
  'ct neck': 'CT Neck P + C',
  'dental ct': 'Dental CT',
  cbct: 'Dental CT',
  'cervical spine': 'CT Cervical Spine Plain',
  'ct cervical spine': 'CT Cervical Spine Plain',
  'lumbar spine': 'CT Lumbosacral (LS) Spine Plain',
  'ct lumbar spine': 'CT Lumbosacral (LS) Spine Plain',
  'ls spine': 'CT Lumbosacral (LS) Spine Plain',
  'dorsal spine': 'CT Dorsal / Thoracic Spine Plain',
  'thoracic spine': 'CT Dorsal / Thoracic Spine Plain',
  'whole spine': 'CT Whole Spine Plain (Three Regions)',
  'ct biopsy': 'CT-Guided Biopsy / FNAC & Drainage / Aspiration',
  'ct guided biopsy': 'CT-Guided Biopsy / FNAC & Drainage / Aspiration',
  'ct fnac': 'CT-Guided Biopsy / FNAC & Drainage / Aspiration',
  biopsy: 'CT-Guided Biopsy / FNAC & Drainage / Aspiration',
  'virtual colonoscopy': 'Virtual Colonoscopy',
  colonoscopy: 'Virtual Colonoscopy',
  'ct colonography': 'Virtual Colonoscopy',
  'ct enterography': 'CT Enterography (CTE)',
  cte: 'CT Enterography (CTE)',
  scannogram: 'CT Scannogram (Orthopaedic Length)',
  'contrast addon': 'CT Contrast Charges (Non-Ionic Add-On)',
};

export const CATEGORY_EXAMPLE_SHORT_LABELS: Record<string, string> = {
  'CT Brain Plain (NCCT)': 'Brain NCCT',
  'CT Brain Plain & Contrast (CECT)': 'Brain P+C',
  'CT PNS Plain (Full Paranasal Sinuses)': 'CT PNS Plain',
  'HRCT Temporal Bone Plain': 'Temporal HRCT',
  'CT Brain Angiography': 'Brain Angio',
  'HRCT Chest / Thorax Plain': 'HRCT Chest',
  'CT Chest / Thorax with Contrast (CECT)': 'Chest CECT',
  'CT Chest Contrast with HRCT': 'Chest HRCT+C',
  'CT Pulmonary Angiography (CTPA)': 'CTPA Chest',
  'CT Chest, Abdomen & Pelvis Plain & Contrast': 'CAP Staging',
  'CT Coronary Angiography': 'Coronary CTA',
  'CT Whole Abdomen Plain': 'Whole Abdomen',
  'CT KUB Plain': 'CT KUB Plain',
  'CT Whole Abdomen with Contrast': 'Abdomen CECT',
  'CT Abdomen & Pelvis with Contrast': 'Abd + Pelvis C',
  'CT Triple Phase Abdomen': 'Triple Phase',
  'CT Spine CV Junction (Neutral Position)': 'CV Junction',
  'CT Cervical Spine Plain': 'Cervical CT',
  'CT Lumbosacral (LS) Spine Plain': 'LS Spine CT',
  '3D CT Joint / One Part': '3D Joint CT',
  'CT Angiography Lower Limb (Peripheral)': 'Lower Limb CTA',
};

export const CT_DIRECTORY_FILTERS = [
  'All',
  'Brain, Head & ENT',
  'Chest, HRCT & Torso',
  'Abdomen, Pelvis & KUB',
  'Spine, Joints & Angio',
] as const;

export const CT_CATEGORY_KEYS: CtCategoryKey[] = [
  'Brain, Head & ENT',
  'Chest, HRCT & Torso',
  'Abdomen, Pelvis & KUB',
  'Spine, Joints & Angio',
];
