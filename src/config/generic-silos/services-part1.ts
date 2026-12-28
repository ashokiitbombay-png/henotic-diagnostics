import type { GenericSiloServiceProfile } from './types';

export const GENERIC_SILO_SERVICES_PART_1: GenericSiloServiceProfile[] = [
  // ─────────────────────────────── CARDIOLOGY (19) ───────────────────────────────
  {
    slug: 'ecg',
    category: 'cardiology',
    displayName: 'ECG (12-Lead Electrocardiogram)',
    metaTitle: '12-Lead Resting ECG Test & Same-Day Report | Henotic',
    metaDescription:
      'Book a quick 12-lead resting ECG test for chest discomfort, palpitations, BP baseline or pre-op clearance. Painless recording with digital PDF report.',
    h1: '12-Lead Resting ECG Test (Electrocardiogram)',
    tagline: 'Instant 10-second cardiac rhythm, rate & conduction check.',
    quickAnswer:
      'A 12-lead resting ECG measures the heart’s electrical impulses through painless surface chest, wrist, and ankle electrodes in under five minutes. It detects irregular rhythms, conduction blocks, ventricular strain, and acute myocardial injury, serving as the first-line cardiac baseline for symptoms, surgery clearance, and routine checkups with digital PDF reporting in 30–60 minutes.',
    clinicalIndications: [
      'Acute or intermittent chest discomfort, tightness, or upper-body pressure',
      'Sudden palpitations, racing pulse, dizziness, or fainting episodes',
      'Pre-operative anesthesia clearance and annual executive health baselines',
      'Hypertension, diabetes, or known coronary disease follow-up tracings',
    ],
    preparationSteps: [
      'Wear a loose two-piece shirt for quick chest and ankle electrode placement',
      'Avoid oils, body lotions, or powders on the chest before the visit',
      'Rest calmly for 5 minutes before recording; no fasting is required',
    ],
    sampleOrModality: '12-Lead Surface Electrocardiography · Non-Invasive',
    reportTat: '30–60 Minutes (Digital PDF)',
    clinicalNote:
      'A normal resting ECG does not exclude exertional coronary narrowing; doctors pair it with TMT, 2D Echo, or Holter when symptoms are intermittent or exercise-triggered.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '29303009', label: 'Electrocardiographic procedure' },
    faqs: [
      {
        question: 'Does a 12-lead resting ECG involve electricity or radiation?',
        answer: 'No. ECG electrodes only passively detect the faint natural electrical signals your heart produces. It sends zero electricity into your body and uses zero radiation.',
      },
      {
        question: 'How long does the ECG appointment take from start to finish?',
        answer: 'Electrode placement and tracing take about 5–10 minutes. Verified digital PDF reports with waveforms are typically delivered within 30–60 minutes.',
      },
      {
        question: 'Can a resting ECG detect silent heart blockage?',
        answer: 'A resting ECG detects active or previous heart attack damage and baseline rhythm blocks, but stable blockages often look normal at rest. Doctors add TMT or Stress Echo to evaluate exertion.',
      },
      {
        question: 'Is fasting needed before an ECG test?',
        answer: 'No fasting is needed. Take your regular blood pressure or diabetes medications on schedule unless your physician advises otherwise.',
      },
    ],
  },
  {
    slug: '2d-echo',
    category: 'cardiology',
    displayName: '2D Echo (Echocardiography)',
    metaTitle: '2D Echo Test (Echocardiography) & LVEF | Henotic',
    metaDescription:
      'Schedule a painless 2D Echo test to check heart pumping strength (LVEF), chamber dimensions, pericardial fluid & heart valves. Same-day PDF report.',
    h1: '2D Echocardiography (2D Echo) Heart Ultrasound',
    tagline: 'Structural ultrasound assessing chambers, valves & ejection fraction.',
    quickAnswer:
      '2D Echocardiography uses safe, radiation-free ultrasound waves to capture moving cross-sectional images of heart chambers, wall thickness, pericardial lining, and valve leaflets in real time. It calculates left ventricular ejection fraction (LVEF %) to assess pumping strength, making it essential for breathlessness, murmurs, hypertension remodeling, and heart failure monitoring.',
    clinicalIndications: [
      'Unexplained shortness of breath, fatigue, or ankle/leg swelling',
      'Evaluation of heart murmurs, suspected valve narrowing, or leakage',
      'Left ventricular ejection fraction (LVEF) tracking in heart failure or post-MI',
      'Assessing heart muscle thickening caused by long-standing high blood pressure',
    ],
    preparationSteps: [
      'No fasting is needed; eat and hydrate normally prior to the scan',
      'Wear a comfortable front-button or loose top for easy chest access',
      'Bring prior ECG, 2D Echo, or cardiac discharge summaries for comparison',
    ],
    sampleOrModality: 'Transthoracic 2D Ultrasound · Radiation-Free',
    reportTat: 'Same-Day (2–4 Hours)',
    clinicalNote:
      'Unlike an ECG that records electrical waveforms, 2D Echo evaluates physical heart structure and pumping function; clinicians frequently order both together for complete baseline assessment.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '40701008', label: 'Echocardiography' },
    faqs: [
      {
        question: 'What is a normal ejection fraction (LVEF) on a 2D Echo?',
        answer: 'A typical normal left ventricular ejection fraction ranges between 55% and 70%. Readings below 40–50% prompt cardiologist evaluation for reduced pumping function.',
      },
      {
        question: 'How long does a 2D Echo take?',
        answer: 'A standard transthoracic 2D Echo lasts 20–30 minutes while you lie comfortably on your left side with warm ultrasound gel on the chest.',
      },
      {
        question: 'Is 2D Echo safe for pregnant patients and elderly adults?',
        answer: 'Yes. Because it relies purely on acoustic sound waves with zero X-rays or contrast dye, 2D Echo is safe during pregnancy and repeat geriatric follow-ups.',
      },
      {
        question: 'Can 2D Echo directly show blocked coronary arteries, and how does pricing compare?',
        answer: '2D Echo does not picture coronary arteries directly, though it reveals regional wall-motion abnormalities caused by prior or severe blood-flow reduction. At Henotic Diagnostics, 2D Echo starts at ₹3,000, while complementary Treadmill Test (TMT) starts at ₹2,800 and 24-hour Holter monitoring at ₹6,500.',
      },
    ],
  },
  {
    slug: 'color-echo',
    category: 'cardiology',
    displayName: 'Color Echo (Color Doppler Echo)',
    metaTitle: 'Color Doppler Echo Test for Valve Flow | Henotic',
    metaDescription:
      'Color Echo maps intracardiac blood flow direction, valve regurgitation, stenosis gradients & shunts using Doppler ultrasound. Same-day digital report.',
    h1: 'Color Echo (2D Echo with Color Doppler Flow Mapping)',
    tagline: 'Color-coded hemodynamic mapping of valve leaks, gradients & shunts.',
    quickAnswer:
      'Color Echo combines structural 2D Echocardiography with real-time Color Doppler flow mapping to visualize blood velocity and direction across all four heart valves and septal walls. Red-blue directional overlays highlight valve regurgitation, abnormal turbulence, congenital ASD/VSD shunts, and pulmonary artery pressure estimates without radiation or contrast injections.',
    clinicalIndications: [
      'Grading mitral, aortic, tricuspid, or pulmonary valve regurgitation and stenosis',
      'Detecting suspected congenital septal defects (ASD, VSD, or PDA shunts)',
      'Estimating pulmonary artery systolic pressure (PASP) in chronic lung disease',
      'Follow-up surveillance of prosthetic or surgically repaired heart valves',
    ],
    preparationSteps: [
      'No fasting or special medication pause is required before Color Echo',
      'Carry any prior Doppler Echo or surgical valve replacement cards',
      'Allow 25–35 minutes for complete multi-angle valve velocity sweeps',
    ],
    sampleOrModality: '2D Transthoracic + Color/Spectral Doppler Ultrasound',
    reportTat: 'Same-Day (2–4 Hours)',
    clinicalNote:
      'Color Doppler extends standard 2D Echo by quantifying pressure gradients (mmHg) and regurgitant jet severity rather than chamber size alone.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '433236007', label: 'Transthoracic color Doppler echocardiography' },
    faqs: [
      {
        question: 'What do the red and blue colors represent on a Color Echo?',
        answer: 'Colors reflect flow direction relative to the ultrasound probe — not oxygenated versus deoxygenated blood. Red shows blood moving toward the probe and blue shows flow moving away; turbulent mosaic jets indicate leaks or narrowing.',
      },
      {
        question: 'How is Color Echo different from a plain 2D Echo?',
        answer: 'Plain 2D Echo outlines wall thickness and chamber size, while Color Echo adds directional velocity and pressure-gradient Doppler to quantify valve leaks, stenosis severity, and intracardiac shunts.',
      },
      {
        question: 'Can Color Echo diagnose pulmonary hypertension?',
        answer: 'It provides a reliable non-invasive estimate of pulmonary artery systolic pressure (PASP) via tricuspid regurgitation jet velocity, guiding whether further specialist workup is needed.',
      },
      {
        question: 'Does Color Echo require dye injection?',
        answer: 'No. Color Doppler tracks moving red blood cells acoustically with zero intravenous dye or ionizing radiation.',
      },
    ],
  },
  {
    slug: 'stress-echo',
    category: 'cardiology',
    displayName: 'Exercise Stress Echo',
    metaTitle: 'Exercise Stress Echo Test for Ischemia | Henotic',
    metaDescription:
      'Book Exercise Stress Echo comparing resting vs post-treadmill wall motion to detect inducible coronary ischemia with specialist review & same-day PDF.',
    h1: 'Exercise Stress Echocardiography (Stress Echo)',
    tagline: 'Rest vs peak-exercise echo detecting hidden wall-motion ischemia.',
    quickAnswer:
      'Exercise Stress Echo captures 2D cardiac ultrasound images before and immediately after brisk treadmill or bicycle exercise. By comparing heart wall contraction at rest versus peak heart rate, it detects blood-flow-limiting coronary artery disease with higher specificity than an ECG-only treadmill test — entirely free of radiation.',
    clinicalIndications: [
      'Exertional chest pain, jaw discomfort, or unusual breathlessness while walking',
      'Evaluating inconclusive or borderline ST-segment shifts on a standard TMT',
      'Assessing known moderate coronary stenosis before revascularization decisions',
      'Evaluating exertional valve gradients or functional capacity in athletes',
    ],
    preparationSteps: [
      'Eat a light meal 2–3 hours prior and avoid caffeine or smoking for 4 hours',
      'Bring sturdy athletic running shoes and loose exercise clothing',
      'Ask your prescribing doctor whether beta-blockers should be paused prior',
    ],
    sampleOrModality: 'Exercise Treadmill + Pre/Post 2D Echo Imaging',
    reportTat: 'Same-Day (3–6 Hours)',
    clinicalNote:
      'Preferred over plain TMT when resting ECG abnormalities limit ST-segment reading; patients unable to walk briskly should opt for Dobutamine Stress Echo instead.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '433233004', label: 'Exercise stress echocardiography' },
    faqs: [
      {
        question: 'Why do doctors choose Stress Echo over a regular TMT?',
        answer: 'Stress Echo visually confirms whether any heart muscle wall slows down during peak exercise, significantly lowering false-positive results compared to ECG tracings alone.',
      },
      {
        question: 'How long is the actual treadmill exercise portion?',
        answer: 'Most patients walk for 6–12 minutes under continuous ECG and blood pressure monitoring until reaching target heart rate, followed immediately by rapid ultrasound imaging.',
      },
      {
        question: 'What if I have knee arthritis and cannot jog on a treadmill?',
        answer: 'Inform our booking desk — your cardiologist can convert the study to a pharmacological Dobutamine Stress Echo that assesses the same wall motion while you rest lying down.',
      },
      {
        question: 'Is Stress Echo covered by continuous medical supervision?',
        answer: 'Yes. Stress Echo sessions are performed strictly in supervised cardiac centers equipped with continuous 12-lead ECG, BP monitoring, and emergency readiness protocols.',
      },
    ],
  },
  {
    slug: 'dobutamine-stress-echo',
    category: 'cardiology',
    displayName: 'Dobutamine Stress Echo (DSE)',
    metaTitle: 'Dobutamine Stress Echo (DSE) Test | Henotic',
    metaDescription:
      'Non-exercise pharmacological Dobutamine Stress Echo for pre-op cardiac clearance, ischemia & viability assessment when treadmill walking is limited.',
    h1: 'Dobutamine Stress Echocardiography (DSE)',
    tagline: 'Medication-simulated stress echo for non-ambulatory patients.',
    quickAnswer:
      'Dobutamine Stress Echo evaluates coronary ischemia and heart muscle viability without requiring treadmill exercise. Graded low-to-peak intravenous dobutamine smoothly raises heart rate and contractility while continuous echocardiography watches every heart wall segment — ideal for patients with knee arthritis, neuropathy, severe deconditioning, or major non-cardiac pre-op risk assessment.',
    clinicalIndications: [
      'Cardiac risk clearance before hip/knee replacement or vascular surgery',
      'Suspected ischemia in patients unable to walk briskly on a treadmill',
      'Low-dose viability assessment of weakened heart muscle after myocardial infarction',
      'Evaluating low-flow, low-gradient aortic stenosis severity under specialist care',
    ],
    preparationSteps: [
      'Fast for 4 hours before the visit (small sips of water permitted)',
      'Confirm with your cardiologist whether beta-blockers should be held 24–48 hrs prior',
      'Arrange an accompanying family member to drive you home afterward',
    ],
    sampleOrModality: 'Graded IV Dobutamine + Serial 2D Echocardiography',
    reportTat: 'Same-Day (3–6 Hours)',
    clinicalNote:
      'Requires a treating physician prescription and baseline vitals screening; strictly distinct from treadmill Exercise Stress Echo because it is performed lying supine.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '433234005', label: 'Dobutamine stress echocardiography' },
    faqs: [
      {
        question: 'What does the dobutamine infusion feel like during DSE?',
        answer: 'You will feel your heart beating faster and slightly stronger — similar to climbing stairs — while remaining lying down. The sensation fades within a few minutes after the infusion stops.',
      },
      {
        question: 'How long does the entire Dobutamine Stress Echo visit take?',
        answer: 'Plan roughly 60–90 minutes total including IV setup, baseline echo, staged dose escalation (15–20 minutes), recovery monitoring until heart rate normalizes, and discharge.',
      },
      {
        question: 'Why must I bring someone with me to a DSE appointment?',
        answer: 'Although effects wear off rapidly after stopping dobutamine, having an escort ensures comfortable recovery and safe travel home after pharmacological testing.',
      },
      {
        question: 'What is myocardial viability testing in low-dose DSE?',
        answer: 'At low doses, stunned or hibernating heart muscle temporarily contracts better before tiring at high dose — helping cardiologists decide whether stenting or bypass could restore pumping strength.',
      },
    ],
  },
  {
    slug: 'tmt-test',
    category: 'cardiology',
    displayName: 'TMT Test (Treadmill Stress Test)',
    metaTitle: 'TMT Test (Treadmill Test) & Report | Henotic',
    metaDescription:
      'Supervised Bruce-protocol TMT (Treadmill Test) checking exertional ST-changes, Duke score, blood pressure response & stamina. Same-day digital report.',
    h1: 'TMT Test (Treadmill Exercise Stress Test)',
    tagline: 'Bruce-protocol treadmill test screening exertional coronary ischemia.',
    quickAnswer:
      'A TMT (Treadmill Test) continuously records 12-lead ECG and blood pressure while treadmill speed and incline rise every three minutes using the Bruce protocol. It screens for exercise-induced myocardial ischemia, measures functional stamina in METs, checks abnormal blood pressure spikes, and calculates prognostic Duke treadmill scores with same-day specialist PDF reporting.',
    clinicalIndications: [
      'Chest discomfort or unusual fatigue brought on by brisk walking or stairs',
      'Preventive cardiac screening for adults with diabetes, smoking, or family history',
      'Evaluating heart rate recovery, blood pressure surge, and exercise capacity (METs)',
      'Fitness clearance for marathons, high-altitude trekking, or executive checkups',
    ],
    preparationSteps: [
      'Have a light snack 2–3 hours beforehand; avoid heavy meals and caffeine',
      'Wear rubber-soled walking/running shoes and comfortable shorts or track pants',
      'Check with your doctor regarding pausing beta-blockers prior to a diagnostic TMT',
    ],
    sampleOrModality: 'Graded Bruce-Protocol Exercise 12-Lead ECG + BP',
    reportTat: 'Same-Day (2–4 Hours)',
    clinicalNote:
      'A negative TMT means you achieved target heart rate without ischemic ECG shifts; if sub-maximal or inconclusive, doctors may recommend Stress Echo or CT Coronary Angiography.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '165080003', label: 'Exercise treadmill test' },
    faqs: [
      {
        question: 'Can I stop the treadmill test if I feel tired or dizzy?',
        answer: 'Yes. The test can be stopped immediately at your signal or by the supervising clinician if you develop chest pain, dizziness, marked breathlessness, or ECG/BP changes.',
      },
      {
        question: 'What is a MET score on my TMT report?',
        answer: 'METs (Metabolic Equivalents) quantify your aerobic exercise capacity. Achieving 10 or more METs generally reflects strong cardiovascular fitness and favorable long-term prognosis.',
      },
      {
        question: 'How is TMT different from a Stress Echo?',
        answer: 'TMT relies strictly on 12-lead electrical ECG shifts during exercise, whereas Stress Echo adds live ultrasound pictures of heart muscle contraction for higher diagnostic precision.',
      },
      {
        question: 'Should chest hair be trimmed before a TMT?',
        answer: 'If chest hair prevents adhesive electrodes from staying flat during movement and perspiration, gentle localized prep at the center ensures crisp, artifact-free ECG traces.',
      },
    ],
  },
  {
    slug: 'stress-test',
    category: 'cardiology',
    displayName: 'Cardiac Stress Test',
    metaTitle: 'Cardiac Stress Test: Exercise vs Imaging | Henotic',
    metaDescription:
      'Understand and book the right cardiac stress test — exercise TMT, Stress Echo or Dobutamine protocol — supervised monitoring with same-day PDF report.',
    h1: 'Cardiac Stress Testing (Exercise & Pharmacological)',
    tagline: 'Selecting the optimal stress modality matched to your mobility & ECG.',
    quickAnswer:
      'Cardiac stress testing evaluates how well coronary blood flow meets increased oxygen demand when heart rate rises. Depending on baseline ECG clarity, age, mobility, and symptom likelihood, physicians select between Exercise TMT, Exercise Stress Echo, or Dobutamine Stress Echo — ensuring safe physiological evaluation with same-day specialist reporting.',
    clinicalIndications: [
      'Unexplained shortness of breath or chest tightness during physical activity',
      'Pre-operative risk stratification before major orthopedic or abdominal surgery',
      'Assessing safe exercise thresholds after angioplasty or cardiac rehabilitation',
      'Comparing exertional heart rhythm stability and blood pressure response',
    ],
    preparationSteps: [
      'Avoid coffee, tea, energy drinks, and nicotine for 4 hours before testing',
      'Wear breathable exercise attire and cushioned shoes for treadmill protocols',
      'Bring your prescription specifying TMT, Stress Echo, or Dobutamine study',
    ],
    sampleOrModality: 'Multi-Modality Supervised Cardiac Stress Protocol',
    reportTat: 'Same-Day (2–6 Hours)',
    clinicalNote:
      'This overview guides modality selection: choose TMT for straightforward baseline ECGs, Stress Echo for added ultrasound accuracy, or Dobutamine if unable to walk briskly.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '76746007', label: 'Cardiovascular stress testing' },
    faqs: [
      {
        question: 'How do I know which type of cardiac stress test I need?',
        answer: 'If you walk briskly and have a normal resting ECG, standard TMT usually suffices. If resting ECG is abnormal or prior tests were borderline, Stress Echo adds higher specificity. If walking is painful, Dobutamine Stress Echo avoids treadmill exertion.',
      },
      {
        question: 'Are cardiac stress tests risky?',
        answer: 'Serious complications are rare because patients are pre-screened for acute chest pain or severe uncontrolled hypertension and monitored beat-by-beat with emergency equipment on site.',
      },
      {
        question: 'Can I return to work right after a cardiac stress test?',
        answer: 'Yes, most patients resume normal desk activities immediately after a brief 10–15 minute cool-down observation once heart rate and blood pressure return near baseline.',
      },
      {
        question: 'Should I carry my inhaler if I have asthma?',
        answer: 'Yes, always carry your rescue inhaler and disclose respiratory history during pre-test vitals screening.',
      },
    ],
  },
  {
    slug: 'holter-monitoring',
    category: 'cardiology',
    displayName: 'Holter Monitoring (Ambulatory ECG)',
    metaTitle: 'Holter Monitor Test (24/48/72-Hr Options) | Henotic',
    metaDescription:
      'Book wearable Holter monitoring (24, 48 or 72-hour continuous ECG) to capture palpitations, skipped beats, pauses & silent arrhythmias in daily life.',
    h1: 'Holter Monitoring (Continuous Wearable Rhythm ECG)',
    tagline: 'Multi-day continuous ECG telemetry capturing fleeting arrhythmias.',
    quickAnswer:
      'Holter monitoring uses a lightweight pocket or patch ECG recorder worn continuously during normal work, exercise, and sleep to capture every single heartbeat across 24, 48, or 72 hours. It identifies paroxysmal atrial fibrillation, premature beats (PVC/PAC burden), pauses, and SVT episodes that a brief 10-second clinic ECG routinely misses.',
    clinicalIndications: [
      'Recurring palpitations, fluttering chest sensations, or irregular pulse',
      'Unexplained dizziness, lightheadedness, or near-syncope/fainting episodes',
      'Quantifying premature ventricular contraction (PVC) or atrial fibrillation burden',
      'Evaluating effectiveness of anti-arrhythmic or rate-control medications',
    ],
    preparationSteps: [
      'Shower thoroughly before your fitting appointment since wired recorders stay dry',
      'Avoid chest creams, oils, or powders so adhesive sensors stay firmly attached',
      'Carry a loose shirt to conceal lightweight leads comfortably underneath',
    ],
    sampleOrModality: 'Continuous Multi-Channel Ambulatory ECG Recorder',
    reportTat: '24 Hours Post Device Return',
    clinicalNote:
      'Select 24-hour for daily symptoms, 48-hour for alternate-day flares, or 72-hour Holter when episodes happen only once or twice a week.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '252416005', label: 'Ambulatory electrocardiogram' },
    faqs: [
      {
        question: 'Why do I need to keep a symptom diary during Holter monitoring?',
        answer: 'Writing exact clock times when you feel fluttering, dizziness, or breathlessness lets the reporting specialist match your exact sensation directly against that moment’s heartbeat strip.',
      },
      {
        question: 'Can I use my mobile phone or laptop while wearing a Holter?',
        answer: 'Yes. Everyday electronics are fine; simply avoid holding a phone directly pressed against the recorder wires and stay away from MRI rooms or high-voltage equipment.',
      },
      {
        question: 'How should I sleep with a Holter monitor on?',
        answer: 'Sleep comfortably on your back or side with the recorder clipped neatly to pajamas or a pouch — avoid sleeping flat on your stomach directly over chest leads.',
      },
      {
        question: 'How is the Holter report delivered after I return the device?',
        answer: 'Once returned, beat-by-beat digital scanning and specialist over-read are completed with a detailed PDF summary (min/max/avg HR, arrhythmias, pauses, PVC%) within 24 hours.',
      },
    ],
  },
  {
    slug: '24-hour-holter',
    category: 'cardiology',
    displayName: '24-Hour Holter Monitor',
    metaTitle: '24-Hour Holter Monitor Test & Report | Henotic',
    metaDescription:
      'Book a 24-hour Holter ECG monitor for daily palpitations, racing heart, PVC count & nocturnal bradycardia checks. Fast digital PDF analysis.',
    h1: '24-Hour Holter ECG Monitor',
    tagline: 'Targeted 1-day continuous recording for daily rhythm symptoms.',
    quickAnswer:
      'A 24-hour Holter records approximately 100,000 consecutive heartbeats over one full day-and-night cycle. It is the standard first-line ambulatory test when palpitations, skipped beats, or slow nocturnal pulse occur daily — measuring average heart rate, heart rate variability, ST trends, pauses, and PVC/PAC percentage burden with minimal disruption.',
    clinicalIndications: [
      'Palpitations or fluttering sensations occurring almost every day',
      'Baseline daytime vs sleep heart-rate profile and nocturnal bradycardia check',
      'Quantifying daily PVC or PAC ectopic beat burden before/after medication',
      'Post-ablation or pacemaker function surveillance check',
    ],
    preparationSteps: [
      'Bathe before fitting; keep recorder and lead connectors completely dry for 24 hrs',
      'Wear a breathable button-down or loose T-shirt to prevent tugging on leads',
      'Plan normal daily activity (do not stay unusually inactive in bed)',
    ],
    sampleOrModality: '24-Hour Continuous Multi-Lead Ambulatory ECG',
    reportTat: 'Within 24 Hours Post-Return',
    clinicalNote:
      'Best suited for daily symptoms; if palpitations occur only twice a week, upgrading to 48-hour or 72-hour Holter meaningfully boosts detection probability.',
    snomedOrLoincCode: { system: 'LOINC', code: '42886-2', label: 'EKG study 24 hour Holter' },
    faqs: [
      {
        question: 'Can I exercise or commute to work during a 24-hour Holter?',
        answer: 'Yes — normal routines help capture real-world triggers. Simply avoid heavy swimming or drenching sweat that loosens standard adhesive chest patches.',
      },
      {
        question: 'What if an electrode sticker peels slightly during the day?',
        answer: 'Gently press it flat again or reinforce the edge with mild medical paper tape; note the time in your symptom diary so technicians check signal quality.',
      },
      {
        question: 'Does a 24-hour Holter detect silent sleep-time pauses?',
        answer: 'Yes. Continuous overnight recording captures significant bradycardia, AV blocks, or sinus pauses that daytime clinic ECGs never observe.',
      },
      {
        question: 'What happens if I have zero symptoms during the 24 hours?',
        answer: 'Even a symptom-free recording offers useful baseline rate/ectopy data, though your cardiologist may suggest extending to a 72-hour Holter to catch rarer episodes.',
      },
    ],
  },
  {
    slug: '48-hour-holter',
    category: 'cardiology',
    displayName: '48-Hour Holter Monitor',
    metaTitle: '48-Hour Holter Monitor Test & Analysis | Henotic',
    metaDescription:
      'Extended 48-hour Holter ECG telemetry improves capture of intermittent palpitations, alternate-day arrhythmias & unexplained dizziness. Fast PDF report.',
    h1: '48-Hour Holter ECG Monitor',
    tagline: 'Double-window continuous telemetry for alternate-day arrhythmias.',
    quickAnswer:
      'A 48-hour Holter doubles standard single-day surveillance across two complete workday and sleep cycles (~200,000 heartbeats). Cardiologists select the 48-hour window when palpitations, dizziness, or suspected atrial fibrillation flare intermittently every couple of days rather than daily — improving diagnostic yield without moving straight to an implantable loop recorder.',
    clinicalIndications: [
      'Intermittent palpitations or skipped beats occurring 2–4 times per week',
      'Evaluating unexplained lightheadedness when a prior 24-hour Holter was normal',
      'Assessing day-to-day variability of atrial fibrillation rate control',
      'Monitoring recovery rhythm stability after cardioversion or cardiac surgery',
    ],
    preparationSteps: [
      'Shower immediately prior to fitting; plan sponge baths across the 48-hr window',
      'Bring spare comfortable loose tops to sleep and work without wire tension',
      'Log caffeine, stress, meals, exertion, and exact symptom timestamps',
    ],
    sampleOrModality: '48-Hour Continuous Multi-Lead Ambulatory ECG',
    reportTat: 'Within 24 Hours Post-Return',
    clinicalNote:
      'Bridges the gap when symptoms are too infrequent for a 24-hour monitor yet frequent enough to appear reliably within two full days.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '439129002', label: '48 hour ambulatory ECG monitoring' },
    faqs: [
      {
        question: 'Does a 48-hour Holter catch more arrhythmias than a 24-hour Holter?',
        answer: 'Yes. Doubling monitoring across two nights and two workdays significantly increases the chance of documenting sporadic SVT, nocturnal pauses, or paroxysmal atrial fibrillation.',
      },
      {
        question: 'Will I need to visit the lab halfway through the 48 hours?',
        answer: 'No. Modern recorders run continuously for 48+ hours on a single battery charge; you simply return once at the end of the study.',
      },
      {
        question: 'Can adhesive pads irritate sensitive skin over 2 days?',
        answer: 'We use hypoallergenic medical gel electrodes. Tell the technician about any past tape allergies so gentle sensitive-skin pads can be used.',
      },
      {
        question: 'Is the recorder bulky or loud?',
        answer: 'No. The recorder is silent, palm-sized, weighs under 100 grams, and sits discreetly inside a shirt pocket or lightweight belt clip.',
      },
    ],
  },
  {
    slug: '72-hour-holter',
    category: 'cardiology',
    displayName: '72-Hour Holter Monitor',
    metaTitle: '72-Hour Holter Monitor: Extended Rhythm | Henotic',
    metaDescription:
      'Book 72-hour extended Holter monitoring for paroxysmal AFib, cryptogenic stroke workup & weekly palpitations. Detailed specialist PDF report.',
    h1: '72-Hour Holter ECG Monitor',
    tagline: '3-day extended telemetry maximizing paroxysmal AFib & syncope capture.',
    quickAnswer:
      'A 72-hour Holter continuously logs three full days and nights (~300,000 heartbeats) to detect elusive rhythm disturbances that evade shorter 24-hour checks. It is widely favored in cryptogenic stroke evaluations to screen silent paroxysmal atrial fibrillation, recurrent unexplained fainting, and rare weekly palpitations prior to considering invasive monitors.',
    clinicalIndications: [
      'Screening for silent paroxysmal atrial fibrillation after TIA or stroke',
      'Weekly or rare fainting, dizziness, or fluttering missed by 24/48-hr Holters',
      'Longitudinal rhythm safety check when starting QT-prolonging medications',
      'Detailed circadian arrhythmia burden profiling across weekday and weekend',
    ],
    preparationSteps: [
      'Clean and dry chest skin thoroughly without lotions before sensor placement',
      'Use sponge bathing over the 3 days to keep lead connections moisture-free',
      'Carry the printed symptom logbook continuously to mark every event',
    ],
    sampleOrModality: '72-Hour Extended Ambulatory ECG Telemetry',
    reportTat: '24–36 Hours Post-Return',
    clinicalNote:
      'Offers the highest standard non-invasive short-term Holter capture window before physicians escalate to 14-day patch monitors or implantable loop recorders.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '439130007', label: 'Extended ambulatory ECG monitoring' },
    faqs: [
      {
        question: 'Why do neurologists request 72-hour Holter after a stroke or TIA?',
        answer: 'Silent paroxysmal atrial fibrillation can switch on and off unpredictably for brief periods while causing clot risk. Three continuous days double or triple detection odds versus a single day.',
      },
      {
        question: 'How do I sleep comfortably for three nights with a Holter?',
        answer: 'Clipping the pouch neatly across the mid-chest or beside your pillow reduces pull on leads; wearing a snug undershirt keeps wires tucked away smoothly.',
      },
      {
        question: 'Will battery life last the entire 72 hours?',
        answer: 'Yes. Every recorder is freshly charged and memory-verified before fitting for uninterrupted 72-hour acquisition.',
      },
      {
        question: 'What if an event still does not occur in 72 hours?',
        answer: 'Share the completed report with your cardiologist — they may consider a 7–14 day external patch monitor or symptom-triggered event recorder.',
      },
    ],
  },
  {
    slug: 'ambulatory-ecg',
    category: 'cardiology',
    displayName: 'Ambulatory ECG Monitoring',
    metaTitle: 'Ambulatory ECG Test: Clinic vs Home Rhythm | Henotic',
    metaDescription:
      'Flexible ambulatory ECG monitoring outside the clinic to catch real-world palpitations, silent ischemia & nocturnal pauses. Fast digital PDF reports.',
    h1: 'Ambulatory ECG (Out-of-Clinic Heart Rhythm Study)',
    tagline: 'Continuous real-world electrical monitoring beyond clinic walls.',
    quickAnswer:
      'Ambulatory ECG monitoring captures your heart’s electrical rhythm outside the diagnostic lab as you work, commute, exercise, and sleep. Unlike a static 10-second clinic tracing, wearable ambulatory ECG links exact physical activities and symptom diaries directly with continuous multi-channel waveforms across 1 to 3 days.',
    clinicalIndications: [
      'Symptoms triggered specifically by stress, sleep, exercise, or caffeine',
      'Investigating intermittent irregular pulse noted on smartwatches or home cuffs',
      'Follow-up arrhythmia surveillance after starting rate- or rhythm-control therapy',
      'Assessing silent ST-segment trend changes during everyday exertion',
    ],
    preparationSteps: [
      'Bring smartwatch ECG printouts or prior clinic strips to aid review',
      'Avoid applying moisturizers or talcum powder on the chest on fitting day',
      'Maintain your regular weekday routine so real-life triggers are captured',
    ],
    sampleOrModality: 'Wearable Out-of-Clinic Multi-Channel ECG Telemetry',
    reportTat: '24 Hours Post-Return',
    clinicalNote:
      'Smartwatches flag possible irregular beats on a single lead, whereas clinical ambulatory ECG provides validated multi-lead QRS, P-wave, and pause quantification.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '252416005', label: 'Ambulatory electrocardiography' },
    faqs: [
      {
        question: 'My smartwatch showed an inconclusive or AFib alert — should I book ambulatory ECG?',
        answer: 'Yes. Consumer watches are useful screening prompts, but doctors require multi-lead clinical ambulatory ECG data to confirm true atrial fibrillation versus harmless benign artifact.',
      },
      {
        question: 'How is ambulatory ECG different from a Holter monitor?',
        answer: 'Holter monitoring is the most common continuous type of ambulatory ECG (24/48/72-hour continuous recording). Your prescription determines exact duration needed.',
      },
      {
        question: 'Do I have to restrict travel during monitoring?',
        answer: 'Local commuting and office work are encouraged; just ensure you can return the recorder on schedule so waveform upload is not delayed.',
      },
      {
        question: 'Will the technician explain how to press the event marker button?',
        answer: 'Yes — every fitting includes a quick hands-on walkthrough showing how to press the event button and record symptoms clearly.',
      },
    ],
  },
  {
    slug: 'ambulatory-bp-monitoring',
    category: 'cardiology',
    displayName: 'Ambulatory BP Monitoring (ABPM)',
    metaTitle: 'Ambulatory BP Monitoring (ABPM) Test | Henotic',
    metaDescription:
      'Automatic 24-hour Ambulatory BP Monitoring (ABPM) separates white-coat spikes from masked & nocturnal hypertension with specialist PDF curve report.',
    h1: 'Ambulatory Blood Pressure Monitoring (ABPM)',
    tagline: 'Automated day-and-night BP profiling exposing masked hypertension.',
    quickAnswer:
      'Ambulatory Blood Pressure Monitoring (ABPM) uses an automated arm cuff worn for a full day and night, inflating every 20–30 minutes awake and 30–60 minutes asleep. It is the clinical gold standard for distinguishing white-coat hypertension from true sustained or nocturnal non-dipping blood pressure — helping doctors fine-tune medications accurately.',
    clinicalIndications: [
      'High clinic BP readings with normal readings on home blood pressure cuffs',
      'Suspected masked hypertension or morning surge spikes raising stroke risk',
      'Confirming resistant hypertension despite taking 3 or more BP medications',
      'Evaluating orthostatic dizziness or over-treatment from current BP pills',
    ],
    preparationSteps: [
      'Wear a short-sleeve or loose sleeve shirt so the cuff sits comfortably on bare skin',
      'Keep your non-dominant arm still and relaxed at heart level when cuff inflates',
      'Take usual prescribed medications and note exact dose times in your log',
    ],
    sampleOrModality: 'Automated Oscillometric 24-Hr Brachial Cuff',
    reportTat: '24 Hours Post-Return',
    clinicalNote:
      'Healthy blood pressure normally dips by 10–20% during sleep; non-dipping patterns detected only by overnight ABPM carry heightened cardiovascular and kidney risk.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '442014004', label: 'Ambulatory blood pressure monitoring' },
    faqs: [
      {
        question: 'Does ABPM hurt when it inflates overnight?',
        answer: 'It feels like a brief firm squeeze similar to a clinic BP check. Nighttime inflations are spaced out (30–60 min) so most patients sleep through them quickly.',
      },
      {
        question: 'What is white-coat hypertension vs masked hypertension?',
        answer: 'White-coat hypertension shows elevated readings only inside a doctor’s office due to stress. Masked hypertension is the opposite — normal clinic numbers hiding dangerously elevated daily or nighttime BP.',
      },
      {
        question: 'Should I pause my BP medicine before ABPM?',
        answer: 'No, unless your physician explicitly instructs a washout test. Testing on your usual tablets checks whether 24-hour protection holds steady through early morning.',
      },
      {
        question: 'What percentage dip is considered normal at night?',
        answer: 'Clinicians generally look for a 10–20% nocturnal drop in systolic blood pressure compared with daytime waking averages.',
      },
    ],
  },
  {
    slug: 'bp-monitoring',
    category: 'cardiology',
    displayName: 'Clinical BP Monitoring & Profiling',
    metaTitle: 'Clinical BP Monitoring & Hypertension Check | Henotic',
    metaDescription:
      'Structured blood pressure monitoring, orthostatic BP checks & ABPM guidance to diagnose borderline hypertension accurately with digital reporting.',
    h1: 'Blood Pressure Monitoring & Hypertension Assessment',
    tagline: 'Standardized rested, bilateral & postural BP evaluation protocols.',
    quickAnswer:
      'Structured BP monitoring goes beyond a hurried single reading — measuring calibrated resting pressures in both arms, sitting-to-standing orthostatic shifts, and heart-rate trends. It helps adults verify borderline home cuffs, screen postural drops causing dizziness, and decide whether full 24-hour ABPM is warranted.',
    clinicalIndications: [
      'Confirming newly elevated home digital BP readings or borderline values',
      'Checking sitting-to-standing BP drops (orthostatic hypotension) with dizziness',
      'Verifying inter-arm pressure differences during cardiovascular risk checks',
      'Titration check after initiating or adjusting antihypertensive therapy',
    ],
    preparationSteps: [
      'Empty your bladder and avoid caffeine, smoking, or brisk walking 30 min prior',
      'Sit quietly with back supported and feet flat for 5 full minutes before reading',
      'Bring your personal home BP machine if you want side-by-side validation',
    ],
    sampleOrModality: 'Calibrated Bilateral & Orthostatic Cuff Profiling',
    reportTat: 'Immediate / Same-Day Digital Summary',
    clinicalNote:
      'If readings fluctuate widely between home and clinic, upgrade to automated 24-hour Ambulatory BP Monitoring (ABPM) for true sleep-wake averages.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '75367002', label: 'Blood pressure measurement' },
    faqs: [
      {
        question: 'Why should blood pressure be checked in both arms initially?',
        answer: 'A small difference under 10 mmHg is normal, while a larger persistent gap alerts clinicians to look closer at subclavian or vascular narrowing.',
      },
      {
        question: 'Can stress or a full bladder really skew BP numbers?',
        answer: 'Yes. Crossing legs, talking, a full bladder, or rushing straight from traffic can temporarily raise systolic BP by 10–15 mmHg.',
      },
      {
        question: 'When should I step up from clinic BP monitoring to 24-hr ABPM?',
        answer: 'ABPM is recommended whenever clinic readings hover around 130–159 / 80–99 mmHg without organ damage, or when suspected white-coat or nocturnal surges exist.',
      },
      {
        question: 'Should I bring my home cuff to compare readings?',
        answer: 'Yes — comparing your home cuff side-by-side ensures your daily home logbook is calibrated and trustworthy.',
      },
    ],
  },
  {
    slug: '24-hour-bp-monitoring',
    category: 'cardiology',
    displayName: '24-Hour BP Monitoring',
    metaTitle: '24-Hour BP Monitoring (Full Day-Night Curve) | Henotic',
    metaDescription:
      'Book full 24-hour BP monitoring capturing awake, work-stress & sleep blood pressure averages, dipping ratio & morning surge. Digital PDF report.',
    h1: '24-Hour Blood Pressure Monitoring (Day-Night Profile)',
    tagline: 'Complete circadian BP load, morning surge & nocturnal dipping report.',
    quickAnswer:
      '24-hour BP monitoring maps your complete circadian blood pressure cycle across work hours, rest, sleep, and early-morning waking. The finalized PDF summarizes overall 24-hour mean BP, daytime vs nighttime averages, percentage nocturnal dipping, morning surge magnitude, and hypertensive load — guiding precision hypertension treatment.',
    clinicalIndications: [
      'Quantifying early-morning BP surge linked to morning heart and stroke events',
      'Evaluating nighttime hypertension in chronic kidney disease or diabetes',
      'Verifying full 24-hour coverage of once-daily antihypertensive tablets',
      'Assessing gestational or chronic blood pressure patterns when advised by OB/GYN',
    ],
    preparationSteps: [
      'Wear loose short sleeves and avoid thick sweaters over the upper arm',
      'Keep arm relaxed downward without clenching your fist during cuff inflation',
      'Record exact bedtime, wake time, medication timing, and any dizziness notes',
    ],
    sampleOrModality: '24-Hour Oscillometric Circadian BP Recorder',
    reportTat: '24 Hours Post-Return',
    clinicalNote:
      'Delivers quantitative day/night dipping ratios and morning surge indices unavailable from occasional spot-check readings.',
    snomedOrLoincCode: { system: 'LOINC', code: '85354-9', label: 'Blood pressure panel 24 hour' },
    faqs: [
      {
        question: 'How many readings does a 24-hour BP monitor collect?',
        answer: 'A typical valid study collects 40–60 readings over 24 hours, ensuring reliable statistical averages for both daytime and overnight sleep windows.',
      },
      {
        question: 'What do I do if the cuff gives an error tone and re-inflates?',
        answer: 'Arm motion during inflation triggers an automatic retry. Simply stay still and let your arm rest loosely at your side during the re-check.',
      },
      {
        question: 'Can I sleep normally with the 24-hour BP cuff?',
        answer: 'Yes. Route the flexible air tube smoothly over your shoulder or across the mattress so it never kinks while turning in bed.',
      },
      {
        question: 'How is the morning surge measured?',
        answer: 'The analysis compares the lowest overnight readings with pressures during the first 2 hours after waking, helping doctors fine-tune evening vs morning dosing.',
      },
    ],
  },
  {
    slug: 'heart-screening',
    category: 'cardiology',
    displayName: 'Heart Screening Checkup',
    metaTitle: 'Heart Screening Package: ECG, Echo & Lipids | Henotic',
    metaDescription:
      'Preventive heart screening combining ECG, 2D Echo/TMT options & cardiac blood biomarkers (Lipid, HbA1c, hs-CRP) for early detection before symptoms.',
    h1: 'Preventive Heart Screening Assessment',
    tagline: 'Proactive baseline cardiac checkup for asymptomatic adults.',
    quickAnswer:
      'Preventive heart screening combines non-invasive cardiac testing (ECG with optional 2D Echo or TMT) alongside key metabolic blood markers like Lipid Profile, HbA1c, and high-sensitivity CRP. Designed for asymptomatic adults — especially age 35+, smokers, or those with family heart history — it surfaces silent risk factors early while lifestyle changes remain most effective.',
    clinicalIndications: [
      'Adults aged 35+ seeking an annual baseline heart health check',
      'Strong family history of premature heart attack, bypass, or stroke',
      'Sedentary work lifestyle, elevated stress, smoking, or abdominal weight gain',
      'Starting high-intensity fitness, marathon training, or gym programs safely',
    ],
    preparationSteps: [
      'Fast 10–12 hours (plain water allowed) if combining lipid/sugar blood panels',
      'Wear loose comfortable clothing and carry walking shoes if adding TMT',
      'List all supplements, blood pressure pills, or cholesterol medications',
    ],
    sampleOrModality: 'Combined Cardiac Imaging + Preventive Lab Panel',
    reportTat: 'Same-Day Digital PDF Reports',
    clinicalNote:
      'Focuses on primary prevention for healthy individuals; patients with active chest pain or severe breathlessness require immediate urgent medical evaluation.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '268547008', label: 'Screening for cardiovascular disease' },
    faqs: [
      {
        question: 'At what age should a healthy adult book a heart screening?',
        answer: 'Baseline lipids and BP start in the 20s, while comprehensive ECG + Echo/TMT heart screening is especially valuable starting around age 35–40 — or earlier if family history is strong.',
      },
      {
        question: 'Is fasting required for heart screening?',
        answer: 'ECG and Echo alone need zero fasting, but fasting 10–12 hours ensures accurate triglycerides, LDL cholesterol, and fasting blood sugar values.',
      },
      {
        question: 'What blood tests add the most insight to ECG and Echo?',
        answer: 'Full Lipid Profile (plus ApoB/Lp(a) when advised), HbA1c, hs-CRP, kidney function (creatinine/eGFR), and thyroid profile complement imaging nicely.',
      },
      {
        question: 'How often should preventive heart screening be repeated?',
        answer: 'Low-risk adults typically repeat annual labs and ECG every 1–2 years, adjusting cadence with their physician if cholesterol, BP, or diabetes flags appear.',
      },
    ],
  },
  {
    slug: 'cardiac-screening',
    category: 'cardiology',
    displayName: 'Cardiac Screening (Risk & Function)',
    metaTitle: 'Cardiac Screening for Diabetes & High BP | Henotic',
    metaDescription:
      'Targeted cardiac screening for high-risk adults (diabetes, hypertension, kidney disease) integrating ECG, Echo, ABPM & biomarkers. Fast digital report.',
    h1: 'Targeted Cardiac Screening (Metabolic & High-Risk)',
    tagline: 'Focused screening for diabetes, hypertension & chronic risk profiles.',
    quickAnswer:
      'Targeted cardiac screening tailors diagnostic checks for patients carrying elevated baseline cardiovascular risk — such as type 2 diabetes, long-standing hypertension, chronic kidney disease, or dyslipidemia. By aligning ECG, 2D Echo/Color Doppler, renal-cardiac blood markers, and optional ABPM or stress evaluation, it catches subclinical strain before major events occur.',
    clinicalIndications: [
      'Type 2 diabetes mellitus monitoring for silent ischemia and diastolic strain',
      'Long-standing high blood pressure checking left ventricular hypertrophy',
      'Chronic kidney disease (CKD) cardiovascular surveillance',
      'Elevated LDL, ApoB, Lipoprotein(a), or high-sensitivity CRP values',
    ],
    preparationSteps: [
      'Fast 10–12 hours if blood chemistry and lipid panels are included',
      'Bring recent prescriptions, HbA1c trends, and prior ECG/Echo baselines',
      'Do not omit morning blood pressure medicines unless instructed by your doctor',
    ],
    sampleOrModality: 'Risk-Stratified Cardiac Imaging + Biomarker Suite',
    reportTat: 'Same-Day Digital PDF',
    clinicalNote:
      'Distinct from general wellness heart checks: tailored for patients managing known metabolic conditions like diabetes, hypertension, or dyslipidemia.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '443919005', label: 'Assessment of cardiovascular risk' },
    faqs: [
      {
        question: 'Why do people with diabetes need targeted cardiac screening?',
        answer: 'Long-standing diabetes can blunt chest pain warning nerves (silent ischemia) and stiffen heart muscle gradually, making proactive Echo and ECG tracking especially valuable.',
      },
      {
        question: 'What does left ventricular hypertrophy (LVH) mean on screening?',
        answer: 'LVH reflects slight thickening of the heart’s main pumping wall caused by years of working against high blood pressure — signaling doctors to tighten BP control.',
      },
      {
        question: 'Should I add Lipoprotein(a) or ApoB to my cardiac screening?',
        answer: 'Yes, ApoB tracks total atherogenic particle count and Lp(a) detects inherited risk that routine cholesterol panels alone can miss.',
      },
      {
        question: 'Can cardiac screening help adjust ongoing cholesterol therapy?',
        answer: 'Absolutely — combining structural imaging and updated biomarkers gives your doctor concrete numbers to personalize lifestyle and medication intensity.',
      },
    ],
  },
  {
    slug: 'cardiac-risk-assessment',
    category: 'cardiology',
    displayName: 'Cardiac Risk Assessment',
    metaTitle: 'Cardiac Risk Assessment & 10-Year Score | Henotic',
    metaDescription:
      'Comprehensive cardiac risk assessment integrating ApoB, Lp(a), hs-CRP, HbA1c, resting ECG & clinical history to quantify long-term heart risk.',
    h1: 'Comprehensive Cardiac Risk Assessment',
    tagline: 'Biomarker & clinical scoring mapping 10-year and lifetime heart risk.',
    quickAnswer:
      'Cardiac risk assessment evaluates the mathematical and biological likelihood of future coronary events using structured clinical scoring alongside advanced blood markers (Lipid Profile, ApoB, Lipoprotein(a), hs-CRP, HbA1c, homocysteine) and baseline ECG. It guides personalized prevention decisions — including whether preventive statins, lifestyle shifts, or coronary imaging make sense.',
    clinicalIndications: [
      'Adults aged 30–70 wanting objective 10-year and lifetime ASCVD risk profiling',
      'Family history of early heart disease with "borderline" routine cholesterol',
      'Evaluating inherited Lipoprotein(a) and inflammatory hs-CRP elevation',
      'Shared decision-making on starting or intensifying lipid-lowering therapy',
    ],
    preparationSteps: [
      'Fast 10–12 hours (water allowed) for accurate triglyceride and glucose markers',
      'Avoid intense gym workouts or alcohol for 24 hrs prior to hs-CRP testing',
      'Note family cardiac history (ages of any heart events in parents/siblings)',
    ],
    sampleOrModality: 'Advanced Biomarker Panel + Baseline ECG Review',
    reportTat: 'Same-Day to 24 Hours',
    clinicalNote:
      'Focuses on advanced quantitative risk stratification (ApoB, Lp(a), hs-CRP) — pairing smoothly with coronary calcium scoring or CT angiography if intermediate risk appears.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '394919002', label: 'Cardiovascular risk assessment' },
    faqs: [
      {
        question: 'Why test ApoB and Lipoprotein(a) if my total cholesterol looks normal?',
        answer: 'Standard LDL cholesterol misses high numbers of small dense particles and cannot detect genetically elevated Lp(a), which raises lifetime cardiovascular risk independently of diet.',
      },
      {
        question: 'Can acute fever or cold affect my hs-CRP heart risk marker?',
        answer: 'Yes. Because hs-CRP reacts to any body inflammation, wait 1–2 weeks after recovering from an infection or minor injury before measuring baseline cardiac risk.',
      },
      {
        question: 'How often does Lipoprotein(a) need to be tested?',
        answer: 'Lp(a) is predominantly genetically determined, so most adults only need to measure it once in a lifetime unless on targeted clinical therapies.',
      },
      {
        question: 'Does a higher risk score mean I definitely have blocked arteries?',
        answer: 'No. It indicates statistical probability over the next decade so you and your doctor can act proactively with targeted lifestyle, BP, sugar, or imaging steps.',
      },
    ],
  },
  {
    slug: 'cardiac-evaluation',
    category: 'cardiology',
    displayName: 'Complete Cardiac Evaluation',
    metaTitle: 'Complete Cardiac Evaluation & Pre-Op Workup | Henotic',
    metaDescription:
      'End-to-end diagnostic cardiac evaluation coordinating ECG, 2D Echo, TMT/Stress Echo & cardiac labs for symptoms, recovery & surgical clearance.',
    h1: 'Complete Diagnostic Cardiac Evaluation',
    tagline: 'Coordinated multi-test workup for symptoms & pre-surgical clearance.',
    quickAnswer:
      'A complete cardiac evaluation integrates structural, electrical, exertional, and laboratory heart studies into one coordinated diagnostic visit — typically combining 12-lead ECG, 2D Echo with Color Doppler, optional TMT or Stress Echo, and focused lab markers. It streamlines pre-operative anesthesia clearance, post-hospital follow-up, and unexplained cardiac symptom workups.',
    clinicalIndications: [
      'Evaluating multi-symptom presentations (fatigue + palpitations + breathlessness)',
      'Comprehensive pre-surgical fitness clearance for major non-cardiac operations',
      'Annual specialist surveillance after stenting, bypass, or valve procedures',
      'Second-opinion diagnostic baseline consolidation prior to cardiology consultation',
    ],
    preparationSteps: [
      'Carry your complete medical file, recent discharge summaries, and medicine list',
      'Fast 10–12 hours if blood chemistry, troponin, or NT-proBNP panels are ordered',
      'Wear two-piece loose clothing and bring walking shoes if TMT is included',
    ],
    sampleOrModality: 'Multi-Test Coordinated Non-Invasive Cardiac Workup',
    reportTat: 'Same-Day Consolidated PDF Suite',
    clinicalNote:
      'Ideal when a physician requests multiple cardiac tests together under one structured appointment rather than booking isolated standalone scans.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '36228007', label: 'Cardiac evaluation' },
    faqs: [
      {
        question: 'Can all tests in a cardiac evaluation be done on the same day?',
        answer: 'Yes. ECG, 2D Echo, TMT, and blood work are coordinated sequentially in a single visit so you receive consolidated reports rapidly.',
      },
      {
        question: 'Is this evaluation suitable for pre-operative surgical clearance?',
        answer: 'Yes. Surgeons and anesthetists routinely accept same-day ECG + 2D Echo/TMT digital PDF suites alongside CBC, creatinine, and coagulation labs.',
      },
      {
        question: 'What if NT-proBNP or high-sensitivity Troponin is advised?',
        answer: 'Both blood markers can be drawn seamlessly during the same visit to screen acute heart strain or myocardial stress.',
      },
      {
        question: 'Do I get hard copies for hospital admission packets?',
        answer: 'Yes — in addition to instant digital PDFs via WhatsApp/email, printed hospital-ready packets can be collected from the desk.',
      },
    ],
  },

  // ─────────────────────────────── LIVER TESTS (11) ───────────────────────────────
  {
    slug: 'fibroscan',
    category: 'liver-tests',
    displayName: 'FibroScan (Transient Elastography)',
    metaTitle: 'FibroScan Liver Test: kPa & CAP Score | Henotic',
    metaDescription:
      'Book painless 10-minute FibroScan liver test measuring stiffness (kPa for F0–F4 fibrosis) & CAP fat score (S0–S3). Same-day quantitative PDF report.',
    h1: 'FibroScan Liver Test (Transient Elastography + CAP)',
    tagline: 'Gold-standard non-invasive kPa stiffness & CAP fatty liver score.',
    quickAnswer:
      'FibroScan (vibration-controlled transient elastography) is a painless, 10-minute, radiation-free test that sends a gentle acoustic pulse through the right ribs to measure both liver stiffness (kPa, grading fibrosis F0–F4) and Controlled Attenuation Parameter (CAP dB/m, grading fatty liver S0–S3). It replaces routine biopsy for most MASLD/NAFLD, hepatitis, and alcohol-related monitoring.',
    clinicalIndications: [
      'Staging fibrosis and exact fat grade in fatty liver (MASLD/NAFLD)',
      'Baseline and follow-up stiffness tracking in chronic hepatitis B or C',
      'Monitoring liver health in type 2 diabetes, obesity, or regular alcohol use',
      'Checking silent scarring when LFT enzymes appear mildly or repeatedly elevated',
    ],
    preparationSteps: [
      'Fast strictly for 3–4 hours prior (plain water is permitted)',
      'Wear a loose shirt allowing easy access over the right lower rib cage',
      'Bring recent ALT/AST, platelet count, and abdominal ultrasound if available',
    ],
    sampleOrModality: 'Vibration-Controlled Transient Elastography (VCTE + CAP)',
    reportTat: 'Same-Day (2–4 Hours)',
    clinicalNote:
      'Quality reports display ≥10 valid shots with IQR/Median < 30%; acute hepatitis flares or recent meals can transiently elevate kPa readings.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '449854006', label: 'Transient elastography of liver' },
    faqs: [
      {
        question: 'Does a FibroScan hurt like a biopsy, and what does it cost?',
        answer: 'Not at all. You simply feel a gentle rhythmic tap against the skin between your right ribs — no needles, anesthesia, pain, or downtime. Transparent FibroScan pricing starts at ₹4,500 with same-day quantitative kPa and CAP reporting.',
      },
      {
        question: 'What is a normal FibroScan kPa and CAP reading?',
        answer: 'Stiffness below roughly 7 kPa typically suggests little or no scarring (F0–F1), while CAP under ~240 dB/m indicates minimal liver fat. Cutoffs vary by liver condition.',
      },
      {
        question: 'Why is 3–4 hours of fasting mandatory before FibroScan?',
        answer: 'Food increases hepatic blood flow briefly, which artificially raises kPa readings and can overestimate fibrosis stage.',
      },
      {
        question: 'Is FibroScan safe for pregnant women or people with pacemakers?',
        answer: 'Standard transient elastography is generally avoided in pregnancy and active implanted pacemakers/ICDs; ask your physician about ultrasound shear-wave alternatives instead.',
      },
    ],
  },
  {
    slug: 'liver-elastography',
    category: 'liver-tests',
    displayName: 'Liver Elastography (Shear-Wave)',
    metaTitle: 'Liver Shear-Wave Elastography Test | Henotic',
    metaDescription:
      'Imaging-guided ultrasound liver elastography (SWE/ARFI) overlays live stiffness maps on real-time scans — ideal for complex anatomy & ascites.',
    h1: 'Liver Elastography (Shear-Wave / ARFI Ultrasound)',
    tagline: 'Live ultrasound-guided tissue stiffness mapping across liver segments.',
    quickAnswer:
      'Liver shear-wave elastography (SWE/ARFI) integrates quantitative stiffness measurement directly into a live high-resolution ultrasound scan. Unlike blind transient probes, radiologists visually select uniform liver tissue while steering clear of cysts, vessels, focal masses, or thick body walls — delivering accurate kPa/m/s fibrosis staging alongside anatomical imaging.',
    clinicalIndications: [
      'Patients with focal liver lesions, cysts, or narrow rib spaces complicating FibroScan',
      'Evaluating diffuse stiffness together with live gallbladder and portal vein Doppler',
      'Obesity, mild ascites, or post-surgical right-sided anatomy requiring visual guidance',
      'Serial fibrosis quantification in chronic viral, autoimmune, or metabolic liver disease',
    ],
    preparationSteps: [
      'Fast 4–6 hours before scanning (6–8 hrs if pairing full abdominal ultrasound)',
      'Practice holding a gentle mid-breath calmly for 3–5 seconds during capture',
      'Carry prior LFTs, platelet counts, or previous elastography reports',
    ],
    sampleOrModality: '2D Shear-Wave / ARFI Ultrasound Elastography',
    reportTat: 'Same-Day (2–4 Hours)',
    clinicalNote:
      'Choose shear-wave elastography when you want simultaneous real-time B-mode imaging to avoid cysts/masses; standard FibroScan adds dedicated CAP fat quantification.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '702572009', label: 'Ultrasonography elastography of liver' },
    faqs: [
      {
        question: 'How does shear-wave liver elastography differ from FibroScan?',
        answer: 'FibroScan uses a dedicated non-imaging tap probe with CAP fat scores. Shear-wave elastography creates a live ultrasound picture so the radiologist visually chooses the cleanest liver tissue area.',
      },
      {
        question: 'Is there any radiation or dye involved?',
        answer: 'No. It uses standard diagnostic ultrasound waves and warm water-based gel.',
      },
      {
        question: 'Why must I briefly hold my breath during measurements?',
        answer: 'Holding a relaxed shallow breath stabilizes the liver so shear-wave speeds measure accurately without motion blur.',
      },
      {
        question: 'Can stiffness readings be compared directly across different machines?',
        answer: 'Because manufacturers calibrate slightly differently, doctors prefer repeating follow-ups on the same elastography method and platform whenever possible.',
      },
    ],
  },
  {
    slug: 'fatty-liver-assessment',
    category: 'liver-tests',
    displayName: 'Fatty Liver Assessment',
    metaTitle: 'Fatty Liver Assessment: FibroScan + LFT | Henotic',
    metaDescription:
      'Complete metabolic fatty liver (MASLD/NAFLD) assessment pairing CAP fat grading, stiffness (kPa), LFT & metabolic blood risk markers. Same-day PDF.',
    h1: 'Comprehensive Fatty Liver (MASLD / NAFLD) Assessment',
    tagline: 'Holistic metabolic evaluation combining fat grade, scarring & blood risk.',
    quickAnswer:
      'A comprehensive fatty liver assessment goes beyond spotting "Grade 1 fatty liver" on ultrasound by determining whether fat is causing active inflammation (MASH/NASH) or silent scarring. It integrates quantitative fat/stiffness measurement (CAP + kPa), LFT enzymes, HbA1c, lipid profile, and FIB-4 risk calculation into an actionable hepatology baseline.',
    clinicalIndications: [
      'Newly discovered Grade 1–3 fatty liver on an executive checkup ultrasound',
      'Type 2 diabetes, prediabetes, PCOS, or elevated triglycerides with central obesity',
      'Evaluating persistent mild elevations in ALT, AST, or GGT enzymes',
      'Baseline metabolic liver profiling before weight-management or nutrition programs',
    ],
    preparationSteps: [
      'Fast 8–12 hours if pairing lipid/fasting glucose blood tests (plain water OK)',
      'Skip alcohol for at least 48–72 hours prior to testing',
      'Bring recent ultrasound reports and current diabetes/cholesterol prescriptions',
    ],
    sampleOrModality: 'Elastography + Metabolic Blood Panel (FIB-4)',
    reportTat: 'Same-Day Digital PDF Suite',
    clinicalNote:
      'Combines imaging + lab biomarkers to separate benign simple steatosis from higher-risk steatohepatitis requiring specialist follow-up.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '197321007', label: 'Steatosis of liver evaluation' },
    faqs: [
      {
        question: 'Is fatty liver reversible if caught early?',
        answer: 'Yes. Simple steatosis (S1–S3) and early F1–F2 fibrosis often improve dramatically with sustained 7–10% weight reduction, reduced refined sugars, aerobic/resistance exercise, and blood sugar control.',
      },
      {
        question: 'What is a FIB-4 score?',
        answer: 'FIB-4 is a validated blood calculation combining age, AST, ALT, and platelet count to help screen low vs elevated liver fibrosis risk rapidly.',
      },
      {
        question: 'Can lean people without alcohol use still develop fatty liver?',
        answer: 'Yes — genetic predisposition, insulin resistance, and high visceral fat make lean MASLD relatively common in South Asian adults.',
      },
      {
        question: 'Should alcohol be paused before assessment?',
        answer: 'Yes, pausing alcohol for 48–72 hours prevents transient enzyme and stiffness fluctuations unrelated to chronic baseline.',
      },
    ],
  },
  {
    slug: 'fatty-liver-screening',
    category: 'liver-tests',
    displayName: 'Fatty Liver Screening',
    metaTitle: 'Fatty Liver Screening for Diabetes & BMI | Henotic',
    metaDescription:
      'Preventive fatty liver screening for asymptomatic adults with diabetes, high BMI or triglycerides. Fast painless testing with same-day PDF report.',
    h1: 'Preventive Fatty Liver Screening',
    tagline: 'Early silent-stage screening for diabetes, obesity & metabolic risk.',
    quickAnswer:
      'Preventive fatty liver screening targets asymptomatic individuals at higher risk of metabolic dysfunction-associated steatotic liver disease — including adults with type 2 diabetes, elevated waist circumference, PCOS, or high triglycerides. Quick non-invasive fat and stiffness checks catch silent liver accumulation years before symptoms or abnormal enzymes ever appear.',
    clinicalIndications: [
      'Annual preventive screening recommended for adults with type 2 diabetes',
      'Overweight/obesity, sedentary lifestyle, or elevated waist-to-hip ratio',
      'Abnormal triglycerides, low HDL cholesterol, or metabolic syndrome features',
      'Women with PCOS seeking proactive metabolic liver risk check',
    ],
    preparationSteps: [
      'Fast 3–4 hours before a screening FibroScan (8–12 hrs if bloods added)',
      'Wear loose top-wear suitable for quick right-rib probe scanning',
      'Continue regular diabetes or blood pressure tablets with plain water',
    ],
    sampleOrModality: 'Non-Invasive Screening CAP + Baseline LFT/FIB-4',
    reportTat: 'Same-Day (2–4 Hours)',
    clinicalNote:
      'Built for rapid primary screening in asymptomatic metabolic-risk populations rather than deep workup of known advanced cirrhosis.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '428251008', label: 'Metabolic liver screening' },
    faqs: [
      {
        question: 'Why screen for fatty liver if I have zero abdominal pain?',
        answer: 'Early fatty liver and fibrosis rarely cause pain or jaundice. Catching it quietly lets you reverse buildup easily through diet and activity long before permanent scarring.',
      },
      {
        question: 'How fast is preventive fatty liver screening?',
        answer: 'The painless probe scan takes about 10 minutes with same-day digital reporting.',
      },
      {
        question: 'Does South Asian ancestry increase fatty liver risk?',
        answer: 'Yes. South Asian adults develop visceral fat and insulin resistance at lower BMI thresholds than Western cohorts, making proactive screening doubly valuable.',
      },
      {
        question: 'How often should low-risk screening be repeated?',
        answer: 'If baseline fat and stiffness are normal, repeating every 2–3 years or alongside annual diabetes reviews is typical unless metabolic markers worsen.',
      },
    ],
  },
  {
    slug: 'fatty-liver-scan',
    category: 'liver-tests',
    displayName: 'Fatty Liver Scan (CAP + Ultrasound)',
    metaTitle: 'Fatty Liver Scan: Exact CAP Fat Grade | Henotic',
    metaDescription:
      'Quantitative fatty liver scan grading S0–S3 hepatic steatosis in dB/m using CAP technology alongside ultrasound imaging. Same-day digital PDF report.',
    h1: 'Quantitative Fatty Liver Scan (CAP Steatosis Grading)',
    tagline: 'Objective dB/m fat grading (S0–S3) replacing subjective estimates.',
    quickAnswer:
      'A quantitative fatty liver scan measures ultrasound wave attenuation in decibels per meter (CAP dB/m) to assign objective steatosis grades S0 (minimal) through S3 (severe), replacing vague subjective brightness estimates. It allows patients and doctors to measure exact numeric liver fat reduction after weight loss, diet upgrades, or metabolic medication.',
    clinicalIndications: [
      'Quantifying exact liver fat percentage change after diet/exercise intervention',
      'Replacing subjective "mild/moderate" fatty liver wording on routine ultrasound',
      'Monitoring hepatic steatosis response during GLP-1 or metabolic therapy',
      'Pre-donation screening for prospective living liver donors when advised',
    ],
    preparationSteps: [
      'Fast 3–4 hours before the scan to ensure accurate attenuation readings',
      'Avoid carbonated drinks or large volumes of water just before lying down',
      'Bring previous CAP or ultrasound values to track numeric trends',
    ],
    sampleOrModality: 'CAP Attenuation Scan + Optional B-Mode Ultrasound',
    reportTat: 'Same-Day (2–4 Hours)',
    clinicalNote:
      'Focuses on objective S0–S3 fat measurement (dB/m) — distinct from stiffness/fibrosis staging (kPa), though both metrics are typically generated on the same FibroScan visit.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '71388002', label: 'Controlled attenuation parameter scan' },
    faqs: [
      {
        question: 'What do CAP grades S0, S1, S2, and S3 mean?',
        answer: 'S0 represents healthy minimal liver fat (<5%), S1 mild steatosis (~5–33%), S2 moderate (~34–66%), and S3 severe fatty infiltration (>66%), mapped using dB/m cutoffs.',
      },
      {
        question: 'How much can a CAP score drop after 3–6 months of lifestyle change?',
        answer: 'Patients achieving 5–10% sustained weight loss frequently see meaningful drops of 30–60+ dB/m on repeat quantitative scans.',
      },
      {
        question: 'Is the fatty liver scan safe for teenagers and young adults?',
        answer: 'Yes. It uses zero radiation and is completely painless across pediatric, teen, and adult metabolic evaluations.',
      },
      {
        question: 'Why does ultrasound alone sometimes miss mild fatty liver?',
        answer: 'Standard ultrasound visual grading becomes reliable mainly once fat exceeds ~20–30%, whereas CAP detects subtle early accumulation sensitively.',
      },
    ],
  },
  {
    slug: 'liver-health-assessment',
    category: 'liver-tests',
    displayName: 'Liver Health Assessment',
    metaTitle: 'Liver Health Assessment: Panel & Scan | Henotic',
    metaDescription:
      'Complete liver health checkup integrating LFT blood chemistry, viral hepatitis screening, ultrasound & FibroScan stiffness review. Same-day report.',
    h1: 'Complete Liver Health Assessment',
    tagline: '360° baseline evaluating enzymes, viral status, anatomy & stiffness.',
    quickAnswer:
      'A complete liver health assessment combines blood function markers (LFT, GGT, bilirubin, albumin, platelets), optional hepatitis B/C screening, abdominal ultrasound anatomy, and non-invasive stiffness measurement into a single preventive or diagnostic check. It serves patients seeking total hepatic peace of mind or monitoring long-term medication safety.',
    clinicalIndications: [
      'Adults on long-term cholesterol statins, TB drugs, or methotrexate monitoring',
      'Evaluating persistent unexplained fatigue, loss of appetite, or dark urine',
      'Baseline wellness evaluation before major dietary or fitness transformations',
      'History of occasional alcohol intake seeking comprehensive hepatic status',
    ],
    preparationSteps: [
      'Fast 8–10 hours overnight (plain water allowed) for accurate blood panels',
      'Abstain from alcohol for 72 hours and skip unnecessary OTC painkillers prior',
      'Bring list of all herbal supplements, Ayurvedic powders, or prescriptions',
    ],
    sampleOrModality: 'Blood Function Panel + Hepatic Imaging / Elastography',
    reportTat: 'Same-Day Digital PDF Reports',
    clinicalNote:
      'Broadest holistic liver profile in this category — combining viral/blood safety screening with physical imaging and elasticity metrics.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '26958001', label: 'Hepatic function assessment' },
    faqs: [
      {
        question: 'Can herbal supplements affect liver health assessment results?',
        answer: 'Yes. Unregulated herbal, bodybuilding, or weight-loss powders are a recognized cause of drug-induced liver enzyme elevation — always disclose them to your physician.',
      },
      {
        question: 'Does this assessment include Hepatitis B and C testing?',
        answer: 'Hepatitis B surface antigen (HBsAg) and anti-HCV antibody screening can be added seamlessly to any liver health assessment with the same blood draw.',
      },
      {
        question: 'How long before testing should I stop alcohol?',
        answer: 'Avoiding alcohol for at least 72 hours prevents temporary GGT and AST spikes from masking your true baseline.',
      },
      {
        question: 'Is home pickup available for the blood panel portion?',
        answer: 'Yes — 24/7 doorstep blood collection is available for lab components, with quick center scheduling for ultrasound or FibroScan.',
      },
    ],
  },
  {
    slug: 'liver-screening',
    category: 'liver-tests',
    displayName: 'Liver Screening Checkup',
    metaTitle: 'Liver Screening Test: Enzymes & Scan | Henotic',
    metaDescription:
      'Fast routine liver screening checking silent enzyme elevation, bilirubin, GGT & fatty liver risk for asymptomatic adults. Same-day PDF results.',
    h1: 'Routine Liver Screening',
    tagline: 'Quick first-step check for silent enzyme or fatty liver shifts.',
    quickAnswer:
      'Routine liver screening offers a streamlined first-line check of liver enzymes (AST, ALT, ALP, GGT), bilirubin, and protein balance — paired with optional quick non-invasive imaging when risk factors exist. It identifies early silent irritation from alcohol, medications, viral exposure, or metabolic buildup before clinical symptoms emerge.',
    clinicalIndications: [
      'Annual preventive health check for working adults aged 25–60',
      'Pre-employment or routine medication-clearance liver baseline',
      'Occasional social alcohol users wanting quick periodic safety checks',
      'Following up a borderline single ALT or GGT result from a prior camp',
    ],
    preparationSteps: [
      'Light evening meal and 8-hour fast if pairing lipids or sugar screening',
      'Stay well hydrated with plain water before your blood draw',
      'Avoid intense heavy weightlifting 24 hrs prior (muscle soreness raises AST)',
    ],
    sampleOrModality: 'Core Hepatic Screening Panel ± Ultrasound/CAP',
    reportTat: 'Same-Day (4–6 Hours)',
    clinicalNote:
      'Streamlined initial screen; escalate to FibroScan or cirrhosis surveillance whenever persistent enzyme abnormalities or F2+ risk scores appear.',
    snomedOrLoincCode: { system: 'LOINC', code: '24325-3', label: 'Hepatic function 2000 panel' },
    faqs: [
      {
        question: 'Why can intense gym workouts raise my AST liver enzyme?',
        answer: 'AST exists in skeletal muscle as well as liver cells. Heavy workouts within 24–48 hours of testing can release AST from muscle fibers, mimicking liver irritation.',
      },
      {
        question: 'What is the difference between direct and indirect bilirubin?',
        answer: 'Unconjugated (indirect) bilirubin often reflects benign Gilbert syndrome or hemolysis, while conjugated (direct) elevation points clinicians to liver cell or bile duct clearance checks.',
      },
      {
        question: 'Is fasting strictly required for a basic liver enzyme test?',
        answer: 'Basic AST/ALT/bilirubin are relatively stable non-fasting, though 8 hours overnight avoids lipemic interference and pairs neatly with fasting glucose/lipids.',
      },
      {
        question: 'What should I do if ALT comes back slightly elevated once?',
        answer: 'Mild transient rises are common after viral colds, painkillers, or rich meals. Physicians usually recheck after 4–8 weeks or pair ultrasound/FibroScan if persistent.',
      },
    ],
  },
  {
    slug: 'liver-fibrosis-assessment',
    category: 'liver-tests',
    displayName: 'Liver Fibrosis Assessment',
    metaTitle: 'Liver Fibrosis Assessment (F0–F4 Staging) | Henotic',
    metaDescription:
      'Non-invasive liver fibrosis assessment staging scarring from F0 to F4 using elastography (kPa), FIB-4 & APRI biomarkers. Same-day PDF report.',
    h1: 'Liver Fibrosis Assessment (F0–F4 Staging)',
    tagline: 'Multi-marker scarring evaluation using kPa elastography + FIB-4/APRI.',
    quickAnswer:
      'Liver fibrosis assessment specifically determines how much collagen scar tissue has accumulated within the liver (Metavir stages F0 none through F4 cirrhosis). Combining quantitative elastography (kPa) with validated serum indices like FIB-4 and APRI helps hepatologists identify reversible F1–F2 scarring versus advanced F3–F4 disease needing close surveillance.',
    clinicalIndications: [
      'Staging fibrosis severity in confirmed hepatitis B, hepatitis C, or MASLD/NAFLD',
      'Evaluating indeterminate or elevated blood FIB-4 (>1.3) or APRI scores',
      'Monitoring antifibrotic response during antiviral or lifestyle therapy',
      'Deciding whether gastroscopy/variceal screening or HCC surveillance is required',
    ],
    preparationSteps: [
      'Fast strictly 3–4 hours before elastography (water allowed)',
      'Bring CBC platelet count, AST, ALT, and known viral/etiology diagnoses',
      'Flag any recent acute fever, heavy alcohol binge, or biliary pain',
    ],
    sampleOrModality: 'Elastography (kPa) + FIB-4 / APRI Biomarker Index',
    reportTat: 'Same-Day (2–4 Hours)',
    clinicalNote:
      'Concentrates strictly on scarring/fibrosis staging (F0–F4) rather than general wellness screening — crucial for accurate hepatology risk stratification.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '62484002', label: 'Evaluation of hepatic fibrosis' },
    faqs: [
      {
        question: 'Can liver fibrosis in stages F1 or F2 reverse?',
        answer: 'Yes. Early-to-moderate fibrosis (F1–F2) frequently stabilizes or regresses once the underlying driver — fatty liver insulin resistance, hepatitis virus, or alcohol — is controlled.',
      },
      {
        question: 'What is the Metavir fibrosis scale (F0–F4)?',
        answer: 'F0 means no scarring, F1 mild portal fibrosis, F2 moderate expanding fibrosis, F3 bridging severe fibrosis, and F4 established cirrhosis.',
      },
      {
        question: 'Why combine blood FIB-4 with kPa elastography?',
        answer: 'Using two independent tests sharply lowers false-positive referrals — concordant low scores reliably rule out advanced fibrosis, while concordant high scores fast-track specialist care.',
      },
      {
        question: 'Does heart failure congestion affect fibrosis scores?',
        answer: 'Yes, elevated right-sided venous pressure backs blood into the liver and raises kPa without scar tissue. Doctors always factor cardiac status into interpretation.',
      },
    ],
  },
  {
    slug: 'liver-stiffness-test',
    category: 'liver-tests',
    displayName: 'Liver Stiffness Test (kPa)',
    metaTitle: 'Liver Stiffness Test (kPa Measurement) | Henotic',
    metaDescription:
      'Direct liver stiffness test reporting median kPa elasticity, IQR/Median QC ratio & valid shot count to track hepatic scarring over time.',
    h1: 'Liver Stiffness Measurement Test (kPa)',
    tagline: 'Precision elasticity quantification with strict IQR/Med quality checks.',
    quickAnswer:
      'The liver stiffness test quantitatively measures how rapidly low-frequency shear waves travel through hepatic tissue — stiffer scarred tissue transmits waves faster, producing higher kilopascal (kPa) values. Every report includes median kPa, valid shot count (≥10), and IQR/Median validity percentage (<30%) so longitudinal comparisons stay scientifically trustworthy.',
    clinicalIndications: [
      'Direct numeric kPa tracking every 6–12 months for chronic liver patients',
      'Investigating suspected portal hypertension or enlarged spleen on ultrasound',
      'Pre-treatment baseline before starting hepatitis antiviral protocols',
      'Confirming stiffness trends after bariatric surgery or major weight loss',
    ],
    preparationSteps: [
      'Maintain 3–4 hours strict fasting with plain water only',
      'Avoid tight belts or corsets restricting right rib breathing movement',
      'Share prior median kPa numbers for exact delta comparison',
    ],
    sampleOrModality: 'Quantitative Shear-Wave / VCTE kPa Measurement',
    reportTat: 'Same-Day (2–4 Hours)',
    clinicalNote:
      'Always evaluate changes alongside IQR/Med validity (<30%) and current ALT levels, as acute inflammation temporarily inflates kPa readings.',
    snomedOrLoincCode: { system: 'LOINC', code: '79084-0', label: 'Liver stiffness by elastography' },
    faqs: [
      {
        question: 'What does IQR/Med % on my stiffness report mean?',
        answer: 'IQR/Median measures consistency across repeated shots. A ratio under 30% confirms dependable, reproducible readings; higher values warrant careful repeat scanning.',
      },
      {
        question: 'Why are cutoff kPa thresholds higher in alcohol or acute hepatitis?',
        answer: 'Different causes of liver injury produce distinct collagen and inflammation patterns, so hepatologists interpret kPa using disease-specific reference brackets.',
      },
      {
        question: 'How long does the stiffness measurement take?',
        answer: 'Acquiring 10+ valid measurements typically takes just 5–10 minutes lying quietly on your back.',
      },
      {
        question: 'Can stiffness decrease after curing Hepatitis C?',
        answer: 'Yes. Many patients see rapid early kPa drops from reduced inflammation within months of sustained virologic cure, followed by slower true scar remodeling.',
      },
    ],
  },
  {
    slug: 'cirrhosis-screening',
    category: 'liver-tests',
    displayName: 'Cirrhosis Screening Protocol',
    metaTitle: 'Cirrhosis Screening: Elastography, USG & AFP | Henotic',
    metaDescription:
      'Structured cirrhosis surveillance combining liver stiffness (kPa), portal Doppler ultrasound, platelet/LFT ratios & AFP screening. Same-day PDF report.',
    h1: 'Cirrhosis Screening & Surveillance Protocol',
    tagline: '6-month vigilance tracking scarring, portal vein & focal nodules.',
    quickAnswer:
      'Cirrhosis screening monitors patients with long-standing liver conditions or confirmed F3–F4 scarring for early signs of decompensation, portal hypertension, and focal liver nodules. Combining liver ultrasound (plus optional portal Doppler), serum alpha-fetoprotein (AFP), albumin/bilirubin/INR/platelet markers, and elasticity checks supports timely life-saving intervention.',
    clinicalIndications: [
      'Known chronic Hepatitis B, Hepatitis C, or advanced alcohol-related liver disease',
      'Confirmed F3–F4 fibrosis requiring guideline-recommended 6-month surveillance',
      'Unexplained low platelets, spider angiomas, or mild ankle/abdominal fluid',
      'Family history of hepatocellular carcinoma (HCC) or hereditary hemochromatosis',
    ],
    preparationSteps: [
      'Fast 6–8 hours overnight if full abdominal/portal Doppler ultrasound is scheduled',
      'Carry recent endoscopy notes, AFP trends, and prior contrast CT/MRI disks',
      'Note any new ankle swelling, confusion, or black stools immediately to your doctor',
    ],
    sampleOrModality: 'Portal Doppler USG + AFP/LFT/CBC + Stiffness Review',
    reportTat: 'Same-Day Digital PDF Reports',
    clinicalNote:
      'Surveillance ultrasound + AFP every 6 months is vital because elastography alone cannot detect discrete early focal liver tumors.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '19943007', label: 'Surveillance for cirrhosis of liver' },
    faqs: [
      {
        question: 'Why must cirrhosis patients have ultrasound every 6 months?',
        answer: 'Small early liver nodules are far more treatable when caught under 2 cm. Six-month ultrasound surveillance (often paired with AFP) maximizes early curable detection.',
      },
      {
        question: 'Can cirrhosis stay "silent" or compensated for years?',
        answer: 'Yes. Many individuals with compensated cirrhosis feel completely normal with steady appetite, which is why scheduled blood and ultrasound checks matter critically.',
      },
      {
        question: 'Why do doctors check platelets closely in cirrhosis screening?',
        answer: 'Rising portal vein pressure enlarges the spleen slightly, which traps platelets. A falling platelet trend is an early clue pointing toward portal hypertension.',
      },
      {
        question: 'If ultrasound finds a suspicious nodule, what comes next?',
        answer: 'Physicians typically order a dedicated triple-phase contrast CT or contrast-enhanced MRI liver to characterize blood flow patterns definitively.',
      },
    ],
  },
  {
    slug: 'chronic-liver-disease-screening',
    category: 'liver-tests',
    displayName: 'Chronic Liver Disease Screening',
    metaTitle: 'Chronic Liver Disease (CLD) Screening | Henotic',
    metaDescription:
      'Comprehensive CLD etiology & severity panel covering viral hepatitis, autoimmune/iron clues, LFT, albumin, INR & elastography. Fast digital reports.',
    h1: 'Chronic Liver Disease (CLD) Diagnostic Screening',
    tagline: 'Root-cause etiology workup for persistent abnormal liver tests.',
    quickAnswer:
      'Chronic liver disease screening investigates the underlying root cause of persistently abnormal liver tests (>6 months) or chronic fatigue. Alongside core LFT/albumin/INR synthetic panels and elastography staging, clinicians pair targeted tests such as HBsAg, anti-HCV, iron studies (ferritin/TSAT), autoimmune markers (ANA/ASMA), and ceruloplasmin where clinically indicated.',
    clinicalIndications: [
      'Repeatedly elevated AST, ALT, or ALP persisting beyond 3–6 months',
      'Evaluating suspected viral, autoimmune, iron-overload, or metabolic liver disease',
      'Pre-biologic or immunosuppression clearance (hepatitis B reactivation check)',
      'Baseline workup in younger patients with unexplained hepatomegaly or splenomegaly',
    ],
    preparationSteps: [
      'Fast 8–10 hours overnight if iron studies, lipids, or ultrasound are included',
      'Compile past 1–2 years of LFT printouts so doctors see progression trajectory',
      'Bring list of alcohol intake patterns, medications, and family liver history',
    ],
    sampleOrModality: 'Multi-Etiology CLD Blood Suite + Imaging Review',
    reportTat: 'Same-Day Core / 24–72 Hrs Autoimmune',
    clinicalNote:
      'Focused on identifying the root etiology behind chronic liver injury (viral vs metabolic vs autoimmune vs iron) rather than simple wellness screening.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '328383001', label: 'Chronic liver disease screening' },
    faqs: [
      {
        question: 'What defines "chronic" versus acute liver abnormality?',
        answer: 'Liver enzyme or structural abnormalities lasting longer than 6 months are classified as chronic and merit targeted root-cause evaluation to prevent silent scarring.',
      },
      {
        question: 'Can iron overload (hemochromatosis) be detected through blood tests?',
        answer: 'Yes. High serum ferritin coupled with elevated transferrin saturation (>45%) flags iron-overload risk for genetic confirmation and organ protection.',
      },
      {
        question: 'Why test synthetic markers like albumin and PT/INR?',
        answer: 'While ALT/AST show cell irritation, albumin and INR reflect how effectively the liver still manufactures vital clotting and transport proteins.',
      },
      {
        question: 'Are autoimmune liver panels available via doorstep pickup?',
        answer: 'Yes — viral hepatitis, iron studies, LFT, INR, and autoimmune serology blood draws can all be collected at home via 24/7 phlebotomy.',
      },
    ],
  },

  // ─────────────────────────────── UROLOGY TESTS (10) ───────────────────────────────
  {
    slug: 'uroflowmetry',
    category: 'urology-tests',
    displayName: 'Uroflowmetry Test',
    metaTitle: 'Uroflowmetry Test (Urine Flow Rate Qmax) | Henotic',
    metaDescription:
      'Book painless, non-invasive uroflowmetry test measuring urine peak flow (Qmax), curve shape & voiding time — often paired with PVR ultrasound.',
    h1: 'Uroflowmetry Test (Non-Invasive Urine Flow Study)',
    tagline: 'Private sensor test quantifying stream speed (Qmax) & void pattern.',
    quickAnswer:
      'Uroflowmetry is a simple, completely non-invasive test measuring the volume, peak flow rate (Qmax in mL/sec), average speed, and voiding duration as you urinate privately into a calibrated sensor commode. Urologists routinely use it as the first-line screen for weak stream, prostate enlargement (BPH), urethral stricture, and treatment follow-up.',
    clinicalIndications: [
      'Weak, hesitant, interrupted, or spraying urinary stream in men or women',
      'Suspected benign prostatic hyperplasia (BPH) or urethral narrowing (stricture)',
      'Tracking improvement after prostate medications or urethral dilation surgery',
      'Baseline voiding curve check prior to complete urodynamic pressure testing',
    ],
    preparationSteps: [
      'Drink 500–700 mL of plain water 45–60 minutes before your slot',
      'Hold urine comfortably (not painfully) so you void at least 150 mL',
      'No fasting or catheter is required; visit lasts just 15–20 minutes',
    ],
    sampleOrModality: 'Non-Invasive Load-Cell / Rotating-Disk Flowmeter',
    reportTat: 'Same-Day Flow Curve PDF (2–4 Hrs)',
    clinicalNote:
      'Often paired with post-void residual (PVR) ultrasound; a slow Qmax alone cannot tell weak bladder muscle from blockage — that requires pressure-flow urodynamics.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '42913004', label: 'Uroflowmetry' },
    faqs: [
      {
        question: 'Is uroflowmetry done in complete privacy?',
        answer: 'Yes. You enter a locked private restroom alone and urinate naturally into a standard-looking calibrated funnel; no staff remain in the room.',
      },
      {
        question: 'What happens if I cannot void enough volume (under 150 mL)?',
        answer: 'Very small voids flatten the curve artificially. You can drink water, relax for 30 minutes, and repeat comfortably for an accurate reading.',
      },
      {
        question: 'What is a typical normal peak flow rate (Qmax)?',
        answer: 'Healthy adult men generally exceed ~15 mL/sec and adult women ~20 mL/sec, though normal ranges shift gradually with age and voided volume.',
      },
      {
        question: 'Does uroflowmetry hurt or require a recovery period?',
        answer: 'Zero pain, zero needles, zero catheters — you leave immediately after the quick flow test and optional belly ultrasound.',
      },
    ],
  },
  {
    slug: 'urodynamic-study',
    category: 'urology-tests',
    displayName: 'Urodynamic Study (UDS)',
    metaTitle: 'Urodynamic Study (Bladder Function Test) | Henotic',
    metaDescription:
      'Private specialist-supervised urodynamic study assessing bladder storage, overactive contractions, leakage & voiding efficiency. Same-day PDF curve.',
    h1: 'Urodynamic Study (UDS) Bladder Function Test',
    tagline: 'Diagnostic pressure & flow study evaluating storage and emptying.',
    quickAnswer:
      'A urodynamic study evaluates how smoothly the bladder, sphincters, and urethra store and release urine under controlled filling and voiding conditions. Using fine sterile pressure sensors alongside digital curves, it uncovers overactive bladder spasms, poor compliance, stress urinary incontinence, and outlet obstruction — giving urologists objective proof before invasive therapy.',
    clinicalIndications: [
      'Persistent urinary incontinence (leakage with coughing, laughing, or sudden urge)',
      'Refractory overactive bladder (OAB) symptoms not improving on first-line pills',
      'Evaluating neurogenic bladder related to diabetes, stroke, or spinal conditions',
      'Pre-operative clarity before prostate resection or pelvic sling surgery',
    ],
    preparationSteps: [
      'Provide a clean recent urine routine/culture to ensure no active UTI',
      'Arrive with a comfortable bladder urge and empty bowels earlier that day',
      'Bring a 2–3 day voiding diary logging fluid intake, voids, and leak events',
    ],
    sampleOrModality: 'Multi-Channel Digital Urodynamic Pressure-Flow',
    reportTat: 'Same-Day Trace & Urologist PDF',
    clinicalNote:
      'Umbrella bladder pressure evaluation; select Complete UDS when adding EMG/leak profiling, or Video UDS when fluoroscopic X-ray imaging is requested.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '44985000', label: 'Urodynamic study' },
    faqs: [
      {
        question: 'Is a urodynamic study painful?',
        answer: 'Ultra-thin sterile catheters placed with numbing lubricant cause brief mild pressure rather than sharp pain. Most patients tolerate the 45–60 minute visit comfortably.',
      },
      {
        question: 'Will I feel burning when passing urine afterward?',
        answer: 'Slight temporary tingling during the first 1–2 voids is normal. Drinking generous extra water over the next 24 hours clears irritation quickly.',
      },
      {
        question: 'Can urodynamics proceed during an active UTI?',
        answer: 'No — doctors treat the infection first so bacteria are not introduced higher and false infection-triggered bladder spasms do not distort results.',
      },
      {
        question: 'Should I take my bladder medicine the morning of the test?',
        answer: 'Confirm directly with your urologist; continuing tests medication effectiveness, while holding briefly measures native unmedicated bladder behavior.',
      },
    ],
  },
  {
    slug: 'complete-urodynamic-study',
    category: 'urology-tests',
    displayName: 'Complete Urodynamic Study',
    metaTitle: 'Complete Urodynamic Study (Full Multi-Channel) | Henotic',
    metaDescription:
      'Comprehensive multi-channel urodynamics combining uroflowmetry, filling cystometry, pressure-flow voiding, leak pressure & pelvic floor EMG.',
    h1: 'Complete Multi-Channel Urodynamic Study',
    tagline: 'All-in-one uroflow, cystometry, pressure-flow, leak & EMG workup.',
    quickAnswer:
      'A complete urodynamic study bundles all key functional bladder evaluations into one sequential session: initial non-invasive uroflowmetry, post-void residual check, filling cystometry with cough/Valsalva leak-point tests, voiding pressure-flow analysis, and surface pelvic floor EMG. This gold-standard protocol delivers total clarity on bladder muscle, outlet resistance, and sphincter coordination.',
    clinicalIndications: [
      'Complex mixed stress-and-urge incontinence prior to surgical planning',
      'Men with severe lower urinary tract symptoms needing BPH vs weak-bladder proof',
      'Spinal cord injury, multiple sclerosis, or spina bifida neurogenic monitoring',
      'Persistent symptoms following prior prostate or anti-incontinence procedures',
    ],
    preparationSteps: [
      'Confirm negative urine culture/routine within the past 7–14 days if advised',
      'Eat normally; avoid excessive caffeine that irritates filling bladder behavior',
      'Allow 60 minutes unhurried visit time plus comfortable loose trousers',
    ],
    sampleOrModality: 'Full Multi-Channel Cystometry + Pressure-Flow + EMG',
    reportTat: 'Same-Day Comprehensive PDF Report',
    clinicalNote:
      'Distinct from single-component cystometry or plain uroflowmetry because it captures every storage, leak, voiding, and sphincter parameter simultaneously.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '426707001', label: 'Multichannel urodynamic testing' },
    faqs: [
      {
        question: 'What exact components are included in a complete UDS?',
        answer: 'It covers free uroflowmetry, PVR measurement, dual-channel filling cystometry, abdominal leak-point pressure checks, pressure-flow voiding curve, and pelvic floor EMG.',
      },
      {
        question: 'How much privacy is maintained during the voiding phase?',
        answer: 'Once catheters are comfortably secured, clinical staff step behind a privacy barrier or outside the room while you void privately with real-time trace monitoring.',
      },
      {
        question: 'When should I call a doctor after completing UDS?',
        answer: 'Contact your urologist promptly if you develop fever, chills, visible heavy bleeding, severe worsening pain, or inability to pass urine afterward.',
      },
      {
        question: 'Can complete UDS help avoid unnecessary prostate surgery?',
        answer: 'Yes — by proving whether slow flow stems from weak bladder muscle rather than prostate blockage, it saves patients from surgeries unlikely to improve symptoms.',
      },
    ],
  },
  {
    slug: 'video-urodynamic-study',
    category: 'urology-tests',
    displayName: 'Video Urodynamic Study (VUDS)',
    metaTitle: 'Video Urodynamic Study (VUDS Fluoroscopy) | Henotic',
    metaDescription:
      'Advanced Video Urodynamics pairing multi-channel pressure traces with real-time low-dose fluoroscopic imaging for reflux & complex incontinence.',
    h1: 'Video Urodynamic Study (VUDS)',
    tagline: 'Synchronized pressure traces + live low-dose fluoroscopic anatomy.',
    quickAnswer:
      'Video Urodynamics (VUDS) combines complete multi-channel pressure-flow studies with dilute contrast bladder filling under pulsed, low-dose fluoroscopic X-ray visualization. Synchronizing exact anatomy with detrusor pressure on one screen reveals vesicoureteral reflux (urine backing toward kidneys), bladder neck hypermobility, urethral diverticula, and exact obstruction sites.',
    clinicalIndications: [
      'Suspected vesicoureteral reflux (VUR) threatening upper kidney health',
      'Complex neurogenic bladder (spinal injury, spina bifida, transverse myelitis)',
      'Failed prior incontinence sling or prostate outlet obstruction surgery',
      'Young adults or unusual anatomy requiring exact pinpoint site of blockage',
    ],
    preparationSteps: [
      'Inform the desk of any prior iodine contrast allergy or possible pregnancy',
      'Ensure active urinary infection is ruled out prior to contrast catheter study',
      'Remove metallic zippers, belts, or jewelry around the lower abdomen/pelvis',
    ],
    sampleOrModality: 'Multi-Channel UDS + Pulsed Low-Dose Fluoroscopy',
    reportTat: 'Same-Day to 24 Hrs (With Plates)',
    clinicalNote:
      'Reserved strictly for complex anatomical or revision cases; straightforward BPH or first-line incontinence usually needs standard Complete UDS without X-ray contrast.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '440611002', label: 'Video urodynamics' },
    faqs: [
      {
        question: 'Why does VUDS use contrast liquid instead of plain saline?',
        answer: 'Dilute X-ray contrast outlines the bladder walls, neck, urethra, and ureters cleanly during brief pulsed fluoroscopy bursts so reflux or structural kinks show unmistakably.',
      },
      {
        question: 'Is the radiation dose from Video Urodynamics high?',
        answer: 'No. Fluoroscopy stays switched off most of the time and pulses briefly only during critical filling, cough, or voiding moments.',
      },
      {
        question: 'Can pregnant women undergo Video Urodynamics?',
        answer: 'No — because it uses X-ray fluoroscopy, VUDS is deferred during pregnancy unless life-critical alternatives are unavailable.',
      },
      {
        question: 'What if I have an iodinated contrast allergy?',
        answer: 'Because contrast stays inside the bladder (not injected into veins), serious reactions are extremely rare — still, always inform the radiology team ahead of time.',
      },
    ],
  },
  {
    slug: 'cystometry',
    category: 'urology-tests',
    displayName: 'Filling Cystometry (CMG)',
    metaTitle: 'Cystometry (CMG) Bladder Pressure Test | Henotic',
    metaDescription:
      'Filling cystometry (CMG) measures bladder capacity, stretch compliance, first sensation & involuntary overactive spasms during gentle filling.',
    h1: 'Filling Cystometry (CMG / Cystometrogram)',
    tagline: 'Measuring bladder storage capacity, compliance & involuntary spasms.',
    quickAnswer:
      'Filling cystometry (CMG) evaluates the storage phase of urination. As sterile body-temperature saline gently fills the bladder through a slender catheter, dual pressure sensors record first urge, maximum capacity, bladder wall stretchiness (compliance), and whether involuntary detrusor contractions explain urgency, frequency, or night-time leakage.',
    clinicalIndications: [
      'Frequent urination, sudden unstoppable urgency, or repeated nocturia',
      'Assessing low bladder compliance (stiff high-pressure wall) risking kidney backup',
      'Distinguishing true overactive bladder spasms from sensory irritation',
      'Measuring response to Botox bladder injections or neuromodulation therapy',
    ],
    preparationSteps: [
      'Complete a recent urine routine/culture check to rule out silent UTI',
      'Empty bowels gently beforehand for smooth abdominal sensor comfort',
      'Tell staff promptly during filling when you feel first urge and strong urge',
    ],
    sampleOrModality: 'Dual-Channel Filling Cystometrogram (Pves + Pabd)',
    reportTat: 'Same-Day Pressure Trace PDF',
    clinicalNote:
      'Focuses exclusively on the bladder filling/storage phase; typically paired with voiding Pressure-Flow Study to examine emptying performance too.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '30363000', label: 'Cystometrogram' },
    faqs: [
      {
        question: 'Why must I report sensations ("first urge", "strong urge") during CMG?',
        answer: 'Your real-time feedback plots subjective sensation directly against actual filled milliliters and bladder pressure, detecting hypersensitive or under-sensing bladders.',
      },
      {
        question: 'What does "detrusor overactivity" mean on a cystometry report?',
        answer: 'It means the bladder muscle squeezes spontaneously while still filling up — causing sudden urgency or urge incontinence even before the bladder is truly full.',
      },
      {
        question: 'Why does low bladder compliance matter medically?',
        answer: 'If bladder pressure rises steeply during normal filling without expanding gently, sustained back-pressure can strain the kidneys over time.',
      },
      {
        question: 'Is the saline used during filling cold?',
        answer: 'No — sterile saline is kept comfortably near room/body temperature to prevent artificial cold-triggered spasms.',
      },
    ],
  },
  {
    slug: 'pressure-flow-study',
    category: 'urology-tests',
    displayName: 'Pressure-Flow Study (PFS)',
    metaTitle: 'Pressure-Flow Study: Blockage vs Weak Bladder | Henotic',
    metaDescription:
      'Pressure-flow study compares detrusor squeeze (Pdet) against urine flow rate (Qmax) to prove prostate obstruction versus weak bladder muscle.',
    h1: 'Pressure-Flow Study (Voiding Phase Analysis)',
    tagline: 'Definitive test separating bladder outlet blockage from weak muscle.',
    quickAnswer:
      'A pressure-flow study examines the voiding (emptying) phase by simultaneously recording urine flow rate (Qmax) and true bladder muscle pressure (Pdet = Pves minus Pabd). Using validated Abrams-Griffiths / BOOI nomograms, it definitively separates anatomical blockage (BPH/stricture) from detrusor underactivity (weak bladder squeeze) before committing to surgery.',
    clinicalIndications: [
      'Men with weak urine stream deciding whether prostate surgery (TURP/HoLEP) will help',
      'Persistent incomplete bladder emptying despite normal prostate size on ultrasound',
      'Confirming voiding obstruction in women with prior pelvic organ prolapse surgery',
      'Evaluating detrusor underactivity caused by diabetic neuropathy or aging',
    ],
    preparationSteps: [
      'Complete screening urine culture beforehand if prescribed by your urologist',
      'Inform staff of current alpha-blockers (tamsulosin/silodosin) or 5-ARI medicines',
      'Wear loose comfortable trousers for relaxed natural voiding posture',
    ],
    sampleOrModality: 'Simultaneous Detrusor Pressure + Flowmetry Nomogram',
    reportTat: 'Same-Day Nomogram & PDF Report',
    clinicalNote:
      'Answers the emptying question directly (obstruction vs underactivity) — complementing filling cystometry, which evaluates storage.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '425735001', label: 'Pressure flow study of bladder' },
    faqs: [
      {
        question: 'What is the Bladder Outlet Obstruction Index (BOOI)?',
        answer: 'BOOI combines detrusor pressure at peak flow minus twice the peak flow rate (Pdet@Qmax − 2×Qmax): above 40 indicates definite obstruction, under 20 unobstructed, and 20–40 equivocal.',
      },
      {
        question: 'Does the thin catheter stay in place while I urinate?',
        answer: 'Yes — an ultra-fine 6Fr flexible tube lets urine pass smoothly right around it while transmitting exact internal pressure without blocking flow meaningfully.',
      },
      {
        question: 'What if I cannot initiate urination due to anxiety during the test?',
        answer: 'Privacy screens, dimmed calm lighting, and unhurried time help you relax; if shyness prevents voiding, clinicians interpret carefully alongside free uroflowmetry.',
      },
      {
        question: 'Can pressure-flow testing diagnose stricture versus prostate enlargement?',
        answer: 'It confirms obstruction severity objectively; urethral imaging (RGU/MCU) or flexible cystoscopy locates the exact anatomical site.',
      },
    ],
  },
  {
    slug: 'post-void-residual-urine',
    category: 'urology-tests',
    displayName: 'Post-Void Residual Urine (PVR)',
    metaTitle: 'Post-Void Residual (PVR) Ultrasound Test | Henotic',
    metaDescription:
      'Quick, painless post-void residual (PVR) bladder ultrasound measuring leftover urine immediately after voiding for BPH, UTI & emptying checks.',
    h1: 'Post-Void Residual (PVR) Urine Measurement',
    tagline: 'Instant painless bladder ultrasound checking incomplete emptying.',
    quickAnswer:
      'Post-void residual (PVR) urine measurement uses a quick, completely non-invasive lower-abdominal ultrasound immediately after you empty your bladder to quantify exactly how many milliliters remain inside. It screens incomplete emptying causing recurrent UTIs, prostate enlargement (BPH), urinary retention, or neurogenic bladder in under five minutes.',
    clinicalIndications: [
      'Feeling that the bladder never empties completely right after urinating',
      'Recurrent urinary tract infections (UTIs) linked to stagnant residual urine',
      'Routine follow-up of enlarged prostate (BPH) medications and progression',
      'Assessing sudden urinary retention risk in diabetic neuropathy or pelvic prolapse',
    ],
    preparationSteps: [
      'Drink 400–600 mL of water 45 minutes prior so you can void cleanly first',
      'Empty your bladder completely in the restroom immediately before scanning',
      'Zero fasting, zero needles, and zero catheters required',
    ],
    sampleOrModality: 'Non-Invasive Lower-Abdominal Bladder Ultrasound',
    reportTat: 'Same-Day Report (30–60 Minutes)',
    clinicalNote:
      'Simplest objective emptying check — fast, painless, and frequently performed alongside uroflowmetry or KUB ultrasound.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '304642006', label: 'Measurement of post-void residual urine volume' },
    faqs: [
      {
        question: 'What is considered a normal post-void residual (PVR) volume?',
        answer: 'Healthy adults typically leave under 50 mL behind after urinating. Values consistently over 100–200 mL prompt further evaluation for blockage or weak bladder emptying.',
      },
      {
        question: 'Can a single high PVR result happen by chance?',
        answer: 'Yes. Holding an overly full bladder too long before testing or feeling rushed can leave temporary leftover urine — doctors often verify high readings on a repeat check.',
      },
      {
        question: 'Does PVR require catheterization?',
        answer: 'No — diagnostic ultrasound calculates volume safely across the lower belly skin in under two minutes.',
      },
      {
        question: 'Can PVR be combined with a prostate or KUB ultrasound?',
        answer: 'Yes — combining pre-void kidney/ureter/prostate scans with post-void residual gives a complete anatomical emptying check in one visit.',
      },
    ],
  },
  {
    slug: 'urethral-pressure-profile',
    category: 'urology-tests',
    displayName: 'Urethral Pressure Profile (UPP)',
    metaTitle: 'Urethral Pressure Profile (UPP) Study | Henotic',
    metaDescription:
      'Specialized urethral pressure profile (UPP) test measuring sphincter closure tone & functional length for stress incontinence & complex cases.',
    h1: 'Urethral Pressure Profile (UPP)',
    tagline: 'Mapping urethral sphincter closure pressure & functional length.',
    quickAnswer:
      'A urethral pressure profile (UPP) measures closing pressure along the entire length of the urethra as a slender pressure sensor is slowly withdrawn. It quantifies maximum urethral closure pressure (MUCP) and functional profile length — aiding specialist assessment of intrinsic sphincter deficiency, persistent stress urinary incontinence, and select female or post-prostatectomy leakage.',
    clinicalIndications: [
      'Evaluating severe or recurrent stress urinary incontinence after prior sling surgery',
      'Assessing intrinsic sphincter deficiency (ISD) prior to surgical selection',
      'Investigating post-prostatectomy urinary leakage in select complex cases',
      'Specialized pelvic-floor sphincter evaluation ordered by urologists',
    ],
    preparationSteps: [
      'Bring recent urine culture confirming no active infection',
      'Carry prior urodynamics or incontinence surgery operative notes',
      'Allow 30–45 minutes total visit time with relaxed post-test hydration',
    ],
    sampleOrModality: 'Controlled Catheter Withdrawal Sphincter Pressure Trace',
    reportTat: 'Same-Day Trace & PDF Summary',
    clinicalNote:
      'Specialized sub-test typically paired with Complete Urodynamics rather than performed as a routine first-line bladder screen.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '425624002', label: 'Urethral pressure profile' },
    faqs: [
      {
        question: 'What is Maximum Urethral Closure Pressure (MUCP)?',
        answer: 'MUCP quantifies the peak squeezing pressure keeping the urethra closed at rest; very low values suggest intrinsic sphincter weakness needing tailored treatment.',
      },
      {
        question: 'Does UPP replace standard filling cystometry?',
        answer: 'No — UPP focuses purely on sphincter tone along the urethra and is best interpreted alongside cystometry and leak-point pressures.',
      },
      {
        question: 'How long does the actual withdrawal trace take?',
        answer: 'Once positioned, the slow automated withdrawal recording takes just a few minutes.',
      },
      {
        question: 'Is mild irritation expected afterward?',
        answer: 'Brief minor stinging on the first void clears rapidly with extra water intake over the rest of the day.',
      },
    ],
  },
  {
    slug: 'leak-point-pressure-test',
    category: 'urology-tests',
    displayName: 'Leak Point Pressure Test (VLPP/DLPP)',
    metaTitle: 'Leak Point Pressure Test (VLPP & DLPP) | Henotic',
    metaDescription:
      'Measure abdominal (VLPP) & detrusor (DLPP) leak point pressures to quantify stress incontinence severity & protect upper kidneys in neurogenic bladder.',
    h1: 'Leak Point Pressure Test (VLPP & DLPP)',
    tagline: 'Quantifying exact pressure thresholds causing urine leakage.',
    quickAnswer:
      'Leak point pressure testing measures the lowest bladder pressure at which urine begins escaping — either during coughing/straining (Valsalva/Abdominal LPP for stress incontinence) or passively during filling (Detrusor LPP for neurogenic bladder safety). Doctors rely on these exact cmH₂O numbers to grade sphincter strength and safeguard kidney function.',
    clinicalIndications: [
      'Grading intrinsic sphincter weakness vs urethral hypermobility in stress leakage',
      'Monitoring upper urinary tract safety in spinal injury / spina bifida (DLPP)',
      'Choosing optimal sling vs bulking agent vs artificial sphincter therapy',
      'Assessing post-prostatectomy stress leakage severity objectively',
    ],
    preparationSteps: [
      'Rule out active urinary infection via recent urine routine/culture',
      'Wear loose comfortable clothing and bring a spare liner/pad for comfort afterward',
      'Expect brief guided cough or gentle straining maneuvers during assessment',
    ],
    sampleOrModality: 'Valsalva & Detrusor Leak Point Pressure Measurement',
    reportTat: 'Same-Day Urodynamic PDF',
    clinicalNote:
      'High Detrusor LPP (>40 cmH₂O) flags critical kidney back-pressure risk in neurogenic bladder, while low Valsalva LPP (<60 cmH₂O) points toward sphincter weakness.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '427259008', label: 'Measurement of leak point pressure' },
    faqs: [
      {
        question: 'What is the difference between VLPP and DLPP?',
        answer: 'VLPP checks how much abdominal strain (cough/push) makes urine leak in stress incontinence. DLPP measures resting bladder-muscle pressure causing spontaneous leakage in neurogenic bladders.',
      },
      {
        question: 'Is it embarrassing if urine actually leaks during the test?',
        answer: 'Not at all — clinicians expect and need to observe the moment of leakage in order to record the exact diagnostic pressure accurately in a supportive private room.',
      },
      {
        question: 'Why do doctors care about the 40 cmH₂O DLPP threshold?',
        answer: 'Sustained bladder storage pressure above ~40 cmH₂O makes it harder for kidneys to drain urine safely, guiding prompt bladder-relaxing care.',
      },
      {
        question: 'Can this be done at home?',
        answer: 'No — calibrated sterile pressure sensors inside a supervised clinical urodynamics suite are required.',
      },
    ],
  },
  {
    slug: 'pelvic-floor-electromyography',
    category: 'urology-tests',
    displayName: 'Pelvic Floor EMG',
    metaTitle: 'Pelvic Floor EMG (Sphincter Coordination) | Henotic',
    metaDescription:
      'Non-invasive surface pelvic floor EMG records urethral sphincter relaxation during urination to diagnose dyssynergia & voiding dysfunction.',
    h1: 'Pelvic Floor Electromyography (EMG)',
    tagline: 'Surface muscle-sensor mapping checking sphincter relaxation & synergy.',
    quickAnswer:
      'Pelvic floor EMG uses painless sticky surface electrode patches around the perineum to record external urethral sphincter electrical activity during bladder filling and voiding. Normally the pelvic floor relaxes quietly as urine flows; paradoxical tightening reveals detrusor-sphincter dyssynergia (DSD) or dysfunctional voiding — guiding targeted biofeedback physiotherapy.',
    clinicalIndications: [
      'Suspected detrusor-sphincter dyssynergia (DSD) in spinal or neurological disorders',
      'Interrupted/staccato urine flow or straining despite normal prostate anatomy',
      'Chronic pelvic pain or non-relaxing pelvic floor voiding dysfunction',
      'Baseline neuromuscular check before pelvic floor biofeedback physiotherapy',
    ],
    preparationSteps: [
      'Clean external pelvic area gently with water and skip oils/creams on test day',
      'Wear loose comfortable clothing for easy private patch placement',
      'No fasting or pain medications needed; surface stickers are needle-free',
    ],
    sampleOrModality: 'Surface Patch Perineal Electromyography (EMG)',
    reportTat: 'Same-Day Trace & PDF Summary',
    clinicalNote:
      'Standard surface patch EMG is completely needle-free and commonly integrated right alongside Uroflowmetry or Complete Urodynamics.',
    snomedOrLoincCode: { system: 'SNOMED-CT', code: '427319009', label: 'Electromyography of pelvic floor' },
    faqs: [
      {
        question: 'Does pelvic floor EMG use painful needles?',
        answer: 'No — routine urology pelvic floor EMG uses painless disposable adhesive surface stickers placed gently on the skin, similar to chest ECG pads.',
      },
      {
        question: 'What is detrusor-sphincter dyssynergia (DSD)?',
        answer: 'DSD occurs when the urinary sphincter accidentally squeezes shut at the exact moment the bladder tries to push urine out, causing high pressure and incomplete emptying.',
      },
      {
        question: 'How does pelvic floor EMG help guide physiotherapy?',
        answer: 'By proving whether muscles fail to relax during voiding, it lets pelvic-floor physiotherapists focus on targeted relaxation and biofeedback instead of blind strengthening.',
      },
      {
        question: 'Can surface EMG distinguish nerve injury completely?',
        answer: 'Surface patches track overall muscle coordination cleanly; rare isolated nerve-denervation questions may require dedicated needle EMG by a neurologist.',
      },
    ],
  },
];
