import type { FertilityPageContent } from './types';
import { FERTILITY_IMAGES } from './data';

/** Primary hero SERP / OG / Image-Sitemap asset for the Women's Health & Fertility 4-level silo. */
export const FERTILITY_HERO_SERP_IMAGE = FERTILITY_IMAGES.heroTvsSuite;

/** 6 canonical non-cannibalizing pillar links for cross-navigation, guides & sitemaps. */
export const FERTILITY_CORE_PILLAR_LINKS: Array<{ slug: string; label: string; href: string }> = [
  {
    slug: 'follicular-study',
    label: 'Follicular Study',
    href: '/services/womens-fertility/follicular-study',
  },
  {
    slug: 'fertility-scan',
    label: 'Fertility Scan',
    href: '/services/womens-fertility/fertility-scan',
  },
  {
    slug: 'gynecology-ultrasound',
    label: 'Gynecology Ultrasound',
    href: '/services/womens-fertility/gynecology-ultrasound',
  },
  {
    slug: 'reproductive-health-screening',
    label: 'Reproductive Health Screening',
    href: '/services/womens-fertility/reproductive-health-screening',
  },
  {
    slug: 'hsg-test',
    label: 'HSG Test',
    href: '/services/womens-fertility/hsg-test',
  },
  {
    slug: 'ssg-test',
    label: 'SSG Test',
    href: '/services/womens-fertility/ssg-test',
  },
];

/**
 * 6 canonical non-cannibalizing Women's Health & Fertility clinical pillars consolidating
 * all 11 requested flat slugs (+ bare `/services/womens-fertility` Category Hub).
 * Every pillar is strictly in-center (`collectionMode: 'center'`), female-led,
 * PCPNDT & AERB compliant, with unique metaTitle (<=65), metaDescription, H1,
 * quickAnswer, >=3 clinical sections, >=6 FAQs, and bespoke `/images/fertility/*.jpg`.
 */
export const STATIC_FERTILITY_PAGES: FertilityPageContent[] = [
  // ── 1. PRIMARY PILLAR (Owns 9 Macro-Hubs + 349 Canonical Localities) ──────
  {
    slug: 'follicular-study',
    keyword: 'Follicular Study',
    secondaryKeywords: [
      'ovulation study',
      'ovulation monitoring',
      'fertility monitoring',
      'follicular monitoring scan',
      'follicular study near me',
      'follicular study cost',
    ],
    metaTitle: 'Follicular Study & Ovulation Monitoring | Henotic',
    metaDescription:
      'Book private female-led Follicular Study, Ovulation Study & Cycle Monitoring from ₹700/visit (₹2,499 full cycle). 15–30 min IVF/gynec WhatsApp relay.',
    h1: 'Follicular Study, Ovulation Study & Cycle Monitoring',
    heroSubtitle:
      'Consolidating Follicular Study, Ovulation Study, Ovulation Monitoring & Fertility Monitoring inside serene female-led TVS suites — prioritized morning visits, cumulative growth tables & instant specialist relay.',
    eyebrow: 'Primary Pillar · Consolidates 4 Cycle-Tracking Keywords · In-Center Female Wing',
    intro:
      'Accurate cycle timing turns natural conception, Letrozole/Clomid induction, and IUI/IVF cycles from guesswork into measurable science. Every serial scan at Henotic Diagnostics is conducted privately by senior female MD Radiologist Dr. Prathibha Patil (30+ yrs) with millimeter-consistent follicle and endometrial Grade-A tracking.',
    quickAnswer:
      'Book a radiation-free Follicular Study at Henotic Diagnostics starting from ₹700/visit or ₹2,499 for a complete 3–4 visit cycle pack across Mumbai, Navi Mumbai, Thane, Pune, and Raigad. Female MD-led morning TVS visits track dominant follicle growth (18–22 mm), trilaminar lining, Doppler flow, and egg rupture with 15–30 min WhatsApp relay.',
    primaryImage: {
      url: FERTILITY_IMAGES.cycleConsult,
      alt: 'Doctor discussing serial follicular study and ovulation monitoring chart with couple',
      caption: 'Cumulative multi-visit follicle growth chart & instant specialist relay.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,499 / Cycle',
    defaultPillarId: 'cycle-ovulation',
    featuredPackageCodes: ['FER-PKG-01', 'FER-PKG-02', 'FER-PKG-03', 'FER-PKG-04'],
    highlightedServiceSlugs: [
      'follicular-study',
      'ovulation-study',
      'ovulation-monitoring',
      'fertility-monitoring',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Couples timing natural conception with regular or irregular cycles',
      'Patients on Letrozole, Clomiphene, or injectable ovulation induction',
      'IUI cycles requiring exact hCG trigger-shot timing and safety checks',
      'Local IVF/FET patients coordinating scans with same-day Estradiol/LH labs',
    ],
    sections: [
      {
        heading: 'Visual Proof Beyond Home Ovulation Strips',
        body: 'Urine LH strips only detect a hormone surge — they cannot confirm whether a dominant follicle reached 18–22 mm, whether the endometrial lining achieved receptive Grade-A triple-line thickness (7–11 mm), or whether the egg actually ruptured (ruling out LUF). Serial TVS ultrasound measures all three visually.',
      },
      {
        heading: 'Priority Morning Slots & Cumulative Growth Charts',
        body: 'Serial cycle patients receive dedicated 7:30–9:30 AM express slots completing door-to-door in 15–20 minutes. Every report appends your latest measurements to a single cumulative table comparing cycle day, bilateral ovaries, follicle diameter, lining grade, and Applebaum Doppler flow.',
      },
      {
        heading: 'Synchronized Ultrasound + Hormone Cycle Monitoring',
        body: 'For stimulated IUI, IVF, and Frozen Embryo Transfer (FET) preparation, our integrated CLIA endocrinology lab runs same-day Serum Estradiol (E2), LH, Progesterone, and Beta-hCG alongside your morning TVS scan — eliminating multi-clinic commutes.',
      },
    ],
    preparation: [
      'Note Day 1 of your last menstrual bleeding (LMP) when scheduling Visit 01.',
      'Empty your bladder immediately before entering the TVS suite for crisp comfort.',
      "Carry your gynecologist's medication chart (Letrozole/Clomid/injection days).",
      'Pause high-dose biotin supplements 48 hrs before same-day CLIA hormone draws.',
    ],
    faqs: [
      {
        question: 'How many visits does a complete Follicular Study take?',
        answer:
          'Typically 3 to 4 quick morning visits per cycle — starting Day 8–9 (or Day 2–3 in medicated/IVF baselines), repeated every 2–3 days until the dominant follicle hits 18–22 mm and rupture is confirmed.',
      },
      {
        question: 'What is the ideal follicle size and endometrial lining for conception?',
        answer:
          'A mature pre-ovulatory follicle generally measures 18–22 mm diameter, paired ideally with a 7–11 mm Grade-A trilaminar endometrium showing healthy perifollicular Color Doppler flow.',
      },
      {
        question: 'Is a transvaginal Follicular Study painful?',
        answer:
          'No — most women find it gentle and painless (~5–8 minutes), far more comfortable than holding a full bladder. A female attendant and female MD Radiologist lead every exam.',
      },
      {
        question: 'Can you share my Follicular Study charts directly with my IVF clinic?',
        answer:
          'Yes — cumulative tabular PDFs and labeled scan frames reach you and your fertility specialist via WhatsApp and email within 15–30 minutes after completion.',
      },
      {
        question: 'Can I book a Follicular Study at home?',
        answer:
          'No — high-resolution transvaginal follicular monitoring requires calibrated in-center ultrasound suites for millimeter precision. Optional hormone blood draws can be bundled in the same morning visit.',
      },
      {
        question: 'Are your fertility scans PCPNDT compliant?',
        answer:
          'Yes — Henotic Diagnostics operates with strict PCPNDT & AERB statutory compliance. We strictly prohibit fetal sex determination and provide ethical, supportive reproductive care.',
      },
    ],
    relatedSlugs: ['fertility-scan', 'ssg-test', 'hsg-test'],
    lastReviewed: '2026-12-24',
  },

  // ── 2. FERTILITY SCAN (Consolidates 3 Baseline & Pelvic Fertility Keywords) ──
  {
    slug: 'fertility-scan',
    keyword: 'Fertility Scan',
    secondaryKeywords: [
      'fertility assessment',
      'pelvic scan for fertility',
      'afc ultrasound scan',
      'ovarian reserve scan',
      'baseline fertility scan',
      'amh and afc test',
    ],
    metaTitle: 'Fertility Scan, AFC Assessment & Pelvic Mapping | Henotic',
    metaDescription:
      'Comprehensive Day 2–5 Fertility Scan, AFC Ultrasound, Fertility Assessment (AMH + Hormones) & Targeted Pelvic Scan from ₹1,400. Female MD-led suites.',
    h1: 'Fertility Scan, Baseline Assessment & Pelvic Mapping',
    heroSubtitle:
      'Consolidating Fertility Scan, Fertility Assessment & Pelvic Scan For Fertility — quantitative Antral Follicle Count (AFC), 3D uterine cavity shape, Doppler receptivity & optional AMH hormone panel.',
    eyebrow: 'Baseline Pillar · Consolidates 3 Fertility Assessment Keywords · Day 2–5 Ideal',
    intro:
      'Starting fertility planning with clear structural and hormonal facts saves months of uncertainty. Our female-led baseline suite evaluates right/left Antral Follicle Count (AFC), ovarian volume, subtle cavity anomalies, fibroids, polyps, endometriosis, C-section scar niches, and uterine artery Doppler blood flow.',
    quickAnswer:
      'A Baseline Fertility Scan at Henotic Diagnostics starts from ₹1,400 (all-in Fertility Assessment with AMH, FSH, LH, TSH & Prolactin ₹3,999). Best performed on Cycle Days 2–5 inside our private female-led suite, it quantifies bilateral AFC ovarian reserve, screens for PCOS, fibroids, polyps, and hydrosalpinx, and delivers same-day MD PDF reports.',
    primaryImage: {
      url: FERTILITY_IMAGES.pelvicRadiologist,
      alt: 'Senior female radiologist evaluating baseline 3D pelvic fertility scan and AFC',
      caption: 'Quantitative bilateral AFC mapping and 3D uterine cavity receptivity assessment.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,400',
    defaultPillarId: 'fertility-pelvic',
    featuredPackageCodes: ['FER-PKG-02', 'FER-PKG-01', 'FER-PKG-04', 'FER-PKG-03'],
    highlightedServiceSlugs: [
      'fertility-scan',
      'fertility-assessment',
      'pelvic-scan-for-fertility',
    ],
    collectionMode: 'center',
    whoShouldBook: [
      'Couples beginning preconception evaluation after 6–12 months of trying',
      'Women aged 30–38 seeking proactive ovarian reserve (AFC + AMH) clarity',
      'Patients preparing for IUI, IVF, or Frozen Embryo Transfer (FET) clearance',
      'Women with recurrent early losses checking cavity septum or scar niche',
    ],
    sections: [
      {
        heading: 'Quantitative Antral Follicle Count (AFC) + AMH Clarity',
        body: 'Counting tiny 2–9 mm resting follicles across both ovaries on Day 2–5 remains the sharpest real-time imaging indicator of ovarian reserve. Paired under the same roof with cycle-independent Serum AMH, FSH/LH ratio, TSH, and Prolactin, your specialist gets a complete biological baseline in one morning.',
      },
      {
        heading: 'Targeted Implantation-Zone & 3D Cavity Mapping',
        body: 'Unlike a brief routine pelvic check, our fertility-focused scan assesses uterine cavity contour (septum or bicornuate), submucous fibroids impinging on the lining, endometrial polyps, chocolate cysts (endometriomas), hydrosalpinx, prior C-section isthmocele scar thickness, and uterine artery Doppler PI.',
      },
      {
        heading: 'Actionable Dossier — Zero Treatment Pressure',
        body: 'Henotic Diagnostics is a pure diagnostic sanctuary. You receive transparent, unbiased imaging and CLIA blood results neatly packaged for seamless sharing with any gynecologist, reproductive endocrinologist, or IVF specialist you trust.',
      },
    ],
    preparation: [
      'Schedule between Cycle Days 2 and 5 for optimal resting AFC + LH/FSH alignment.',
      'For cavity/polyp-focused reviews, Days 5–10 post-period offer the sharpest contrast.',
      'Empty your bladder just before TVS imaging; pause biotin 48 hrs before hormone labs.',
      'Bring prior pelvic scans, hysteroscopy notes, or AMH results for comparison.',
    ],
    faqs: [
      {
        question: 'What is Antral Follicle Count (AFC) and when should it be measured?',
        answer:
          'AFC counts resting egg follicles (2–9 mm) visible in each ovary — most accurately measured on Cycle Days 2–5 and interpreted alongside Serum AMH to understand current ovarian reserve.',
      },
      {
        question: 'How is a Fertility Scan different from a routine pelvic ultrasound?',
        answer:
          'It adds quantitative left/right AFC scoring, Rotterdam PCOS volume metrics, uterine artery Color Doppler PI, 3D cavity septum screening, and C-section scar niche measurement.',
      },
      {
        question: 'Can I book a Fertility Assessment even before actively trying to conceive?',
        answer:
          'Yes — many women in their late 20s and 30s complete an AFC + AMH assessment proactively to understand future family-planning timelines or egg-freezing readiness.',
      },
      {
        question: 'Does a Fertility Scan check if my fallopian tubes are open?',
        answer:
          'It detects swollen fluid-filled tubes (hydrosalpinx), but confirming open tubal flow requires a dedicated SSG Test (radiation-free) or HSG Test (X-ray) on Cycle Days 7–10.',
      },
      {
        question: 'Can I get AMH, Thyroid, and AFC Ultrasound in one visit?',
        answer:
          'Yes — our ₹3,999 Female Fertility Assessment bundle combines baseline pelvic/AFC ultrasound with AMH, FSH, LH, Estradiol, TSH, and Prolactin under one roof.',
      },
      {
        question: 'Is home collection available for a Fertility Scan?',
        answer:
          'No — pelvic/AFC ultrasound is performed strictly in-center by female MD Radiologists. Blood hormone assays (AMH, TSH, Prolactin) can be paired conveniently during your suite visit.',
      },
    ],
    relatedSlugs: ['follicular-study', 'gynecology-ultrasound', 'reproductive-health-screening'],
    lastReviewed: '2026-12-24',
  },

  // ── 3. GYNECOLOGY ULTRASOUND (Dedicated Pelvic / Women's Diagnostic Pillar) ─
  {
    slug: 'gynecology-ultrasound',
    keyword: 'Gynecology Ultrasound',
    secondaryKeywords: [
      'gynecology scan',
      'pelvic ultrasound for women',
      'pcos ultrasound scan',
      'fibroid ultrasound',
      'ovarian cyst scan',
      'tvs tas pelvic scan',
    ],
    metaTitle: 'Gynecology Ultrasound for PCOS, Fibroids & Cysts | Henotic',
    metaDescription:
      'Private female-led Gynecology Ultrasound (TAS & TVS) evaluating PCOS, fibroids, polyps, ovarian cysts, endometriosis & pelvic pain. Reports in 20–40 min.',
    h1: 'Gynecology Ultrasound & Female Pelvic Diagnostics',
    heroSubtitle:
      'Compassionate, radiation-free abdominal (TAS) and high-resolution transvaginal (TVS) ultrasound evaluating PCOS, uterine fibroids, polyps, ovarian cysts, endometriosis, PID, and Copper-T position.',
    eyebrow: "Women's Imaging Pillar · TAS & TVS Options · 100% Female Staffed",
    intro:
      'Whether investigating irregular periods, heavy bleeding, pelvic bloating, postmenopausal spotting, or PCOS traits, our private female-led suite prioritizes dignity and clarity. Adolescents and unmarried women always receive comfortable external abdominal scanning — internal TVS is never performed without informed comfort and consent.',
    quickAnswer:
      'Book a radiation-free Gynecology Ultrasound at Henotic Diagnostics from ₹1,200 inside a 100% female-staffed suite. Using external transabdominal (TAS) or high-res transvaginal (TVS) imaging, Dr. Prathibha Patil evaluates fibroids (FIGO mapping), polyps, PCOS ovarian volume, ovarian cysts (IOTA criteria), adenomyosis, and IUD position with 20–40 min PDF reports.',
    primaryImage: {
      url: FERTILITY_IMAGES.heroTvsSuite,
      alt: "Sunlit private female-led gynecology ultrasound suite at Henotic Diagnostics",
      caption: 'Gentle external TAS & high-resolution TVS options with a female attendant throughout.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹1,200',
    defaultPillarId: 'fertility-pelvic',
    featuredPackageCodes: ['FER-PKG-04', 'FER-PKG-02', 'FER-PKG-01', 'FER-PKG-03'],
    highlightedServiceSlugs: ['gynecology-ultrasound'],
    collectionMode: 'center',
    whoShouldBook: [
      'Women with irregular, missed, heavy, or unusually painful menstrual cycles',
      'Suspected PCOS/PCOD, acne, unexplained weight changes, or pelvic bloating',
      'Routine follow-up of known uterine fibroids or benign ovarian cysts',
      'Postmenopausal bleeding evaluation or confirming IUD (Copper-T) position',
    ],
    sections: [
      {
        heading: 'External TAS vs Internal TVS — Choice Guided by Comfort',
        body: 'For teenagers, unmarried women, or patients preferring external imaging, a full-bladder transabdominal (TAS) ultrasound maps the uterus and ovaries smoothly over the lower abdomen. When fine endometrial lining, small polyps, or subtle ovarian detail are needed, gentle TVS offers razor-sharp clarity.',
      },
      {
        heading: 'FIGO Fibroid & IOTA Ovarian Cyst Reporting',
        body: 'Our structured gynecology reports follow international FIGO fibroid location numbering (submucous, intramural, subserosal), Rotterdam PCOS ovarian volume metrics (>10 cc), and IOTA-style ovarian cyst descriptors so your gynecologist can plan conservative vs surgical care accurately.',
      },
      {
        heading: 'Zero-Wait Privacy & Same-Visit Reassurance',
        body: 'Every exam runs inside an insulated private sanctuary with a female attendant present at all times. Verbal reassurance plus a crisp structured PDF with labeled imagery are delivered via WhatsApp within 20–40 minutes before you leave.',
      },
    ],
    preparation: [
      'For external abdominal (TAS) scans: drink 3–4 glasses of water 45 mins prior and hold urine.',
      'For internal transvaginal (TVS) scans: empty your bladder immediately before entering.',
      'For suspected endometrial polyps, Days 5–10 post-period give the thinnest, clearest lining.',
      'Wear a comfortable two-piece outfit and bring prior pelvic ultrasound reports.',
    ],
    faqs: [
      {
        question: 'Is an internal (TVS) scan mandatory for unmarried women or teens?',
        answer:
          'No — adolescents and unmarried women always undergo comfortable external transabdominal (TAS) ultrasound with a full bladder. TVS is never conducted without explicit comfort and consent.',
      },
      {
        question: 'Which cycle days are best to detect uterine polyps?',
        answer:
          'Days 5–10 right after menstrual bleeding stops — when the uterine lining is thin and flat, tiny endometrial polyps stand out unmistakably on ultrasound.',
      },
      {
        question: 'Can a Gynecology Ultrasound confirm endometriosis or adenomyosis?',
        answer:
          'It readily identifies ovarian endometriomas (chocolate cysts) and classic adenomyosis signs such as globular uterine enlargement and asymmetric wall thickening. Deep infiltrating nodules may occasionally need pelvic MRI.',
      },
      {
        question: 'Can ultrasound check if my Copper-T (IUD) is in the right position?',
        answer:
          'Yes — high-resolution pelvic ultrasound verifies exact fundal placement, distance from the uterine cavity wall, or partial displacement within minutes.',
      },
      {
        question: 'How much does a Gynecology Ultrasound cost?',
        answer:
          'Indicative tariffs range from ₹1,200 to ₹1,800 depending on TAS vs TVS and Color Doppler requirements, with same-visit MD PDF reporting.',
      },
      {
        question: 'Is home ultrasound available for pelvic pain?',
        answer:
          'No — under statutory PCPNDT rules and diagnostic calibration standards, pelvic and gynecological ultrasounds are strictly performed in-center at registered facilities.',
      },
    ],
    relatedSlugs: ['fertility-scan', 'reproductive-health-screening', 'follicular-study'],
    lastReviewed: '2026-12-24',
  },

  // ── 4. REPRODUCTIVE HEALTH SCREENING (Preconception & PCOS Wellness) ───────
  {
    slug: 'reproductive-health-screening',
    keyword: 'Reproductive Health Screening',
    secondaryKeywords: [
      'preconception screening women',
      'pcos screening package',
      'hormone blood test and pelvic scan',
      'womens reproductive checkup',
      'rubella thyroid fertility test',
      'pre marital health checkup women',
    ],
    metaTitle: 'Reproductive Health Screening & PCOS Panel | Henotic',
    metaDescription:
      'Holistic Reproductive Health Screening combining pelvic ultrasound with Thyroid, Prolactin, HbA1c, CBC, Vitamin D/B12 & Rubella IgG from ₹2,999. Same-day PDFs.',
    h1: 'Reproductive Health Screening & Preconception Wellness',
    heroSubtitle:
      'One calm morning visit uniting high-resolution pelvic ultrasound with endocrine, metabolic, anemia, vitamin, and Rubella immunity profiling — ideal for preconception readiness, PCOS care, or annual wellness.',
    eyebrow: 'Preventive Pillar · Ultrasound + CLIA Hormone Lab · Same-Day Dossier',
    intro:
      'Quiet thyroid shifts, iron deficiency, insulin resistance, Vitamin D depletion, and absent Rubella immunity often hide behind normal-looking cycles. Our coordinated screening catches modifiable factors early — uniting ISO 15189-aligned pathology and female MD pelvic ultrasound in one itemized docket.',
    quickAnswer:
      'Reproductive Health Screening at Henotic Diagnostics starts from ₹2,999 (PCOS & Reproductive Health Package ₹3,499). It blends female-led pelvic ultrasound with TSH/T3/T4, Prolactin, CBC, Blood Group/Rh, Rubella IgG immunity, HbA1c, Vitamin D, and B12 under one roof — with optional AMH and breast Sonomammography add-ons.',
    primaryImage: {
      url: FERTILITY_IMAGES.wellnessLounge,
      alt: "Tranquil botanical women's health reception sanctuary for reproductive screening",
      caption: 'Unified female-led pelvic imaging and automated CLIA hormone pathology.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,999',
    defaultPillarId: 'tubal-reproductive',
    featuredPackageCodes: ['FER-PKG-04', 'FER-PKG-02', 'FER-PKG-01', 'FER-PKG-03'],
    highlightedServiceSlugs: ['reproductive-health-screening'],
    collectionMode: 'center',
    whoShouldBook: [
      'Pre-marital or preconception women preparing calmly for a healthy pregnancy',
      'Women managing PCOS, acne, erratic periods, or unexplained weight shifts',
      'Preventive annual wellness combining pelvic scan + endocrine lab markers',
      'Post-pregnancy recovery checkups rebuilding iron, thyroid & vitamin stores',
    ],
    sections: [
      {
        heading: 'Synchronized Imaging + Endocrine Pathology Under One Roof',
        body: 'Led jointly by Dr. Prathibha Patil (MD, DNB Radiodiagnosis) and Dr. Amulya Patil (MD, DNB Pathology), our screening removes fragmented clinic hopping — generating a unified dossier linking pelvic ovarian/uterine findings directly with Thyroid, Prolactin, HbA1c, and Vitamin status.',
      },
      {
        heading: 'Preconception Immunity & Metabolic Protection',
        body: 'Checking Rubella IgG immunity, Blood Group/Rh compatibility, hemoglobin/ferritin reserves, and ultra-sensitive TSH before pregnancy lets your physician optimize levels or complete recommended vaccinations safely well before conception.',
      },
      {
        heading: 'Optional AMH & Adjacent Breast Sonomammography',
        body: 'Customize your visit by adding Ovarian Reserve AMH or radiation-free Breast Sonomammography inside our adjacent female-led Breast Imaging sanctuary — ideal for comprehensive preventive women’s health in one single morning.',
      },
    ],
    preparation: [
      'No strict fasting is needed for pelvic scan, AMH, TSH, or Rubella IgG (8–10 hrs only if Lipids/Fasting Insulin added).',
      'Pause high-dose biotin gummies/supplements 48 hrs before thyroid & hormone blood tests.',
      'Arrive calmly 15 minutes early so Serum Prolactin reflects accurate resting baseline.',
      'Wear a comfortable two-piece outfit for smooth pelvic scanning.',
    ],
    faqs: [
      {
        question: 'Should women check Rubella IgG and Thyroid BEFORE planning pregnancy?',
        answer:
          'Yes — identifying suboptimal TSH, anemia, Vitamin D depletion, or missing Rubella immunity before trying allows safe optimization or vaccination months ahead of conception.',
      },
      {
        question: 'Do I need to fast for Reproductive Health Screening?',
        answer:
          'Fasting is not required for standard pelvic ultrasound, AMH, TSH, Prolactin, or Rubella IgG. An 8–10 hour overnight fast is advised only if your chosen bundle includes Fasting Insulin or Lipid Profile.',
      },
      {
        question: 'Which cycle day is best for this screening?',
        answer:
          'Any non-bleeding cycle day works for baseline wellness, pelvic scan, thyroid, and immunity checks. Schedule on Cycle Days 2–5 if adding baseline LH, FSH, and Estradiol.',
      },
      {
        question: 'Can I add Breast Sonomammography to my visit?',
        answer:
          "Yes — our female-led Breast Imaging wing sits adjacent to the Women's Fertility sanctuary, enabling seamless same-morning wellness packages.",
      },
      {
        question: 'Are bills eligible for 80D preventive health reimbursement?',
        answer:
          'Yes — every package includes an itemized GST receipt suitable for corporate wellness claims and Section 80D preventive health checkup documentation.',
      },
      {
        question: 'Can I get the blood panel collected at home?',
        answer:
          'Yes for the blood lab panel portion only — however, the pelvic/gynecological ultrasound component must be completed in-center inside our registered female-led suite.',
      },
    ],
    relatedSlugs: ['fertility-scan', 'gynecology-ultrasound', 'follicular-study'],
    lastReviewed: '2026-12-24',
  },

  // ── 5. HSG TEST (Low-Dose Digital Fluoroscopy Tubal Patency) ───────────────
  {
    slug: 'hsg-test',
    keyword: 'HSG Test',
    secondaryKeywords: [
      'hysterosalpingography test',
      'hsg test cost',
      'hsg x ray test',
      'fallopian tube blockage test',
      'hsg test day 7 to 10',
      'painless hsg test',
    ],
    metaTitle: 'Digital HSG Test (Hysterosalpingography) | Henotic',
    metaDescription:
      'Gentle low-dose Digital HSG Test (Hysterosalpingography) for fallopian tube patency strictly on Days 7–10. Female-led suite, permanent films & 30–60 min reports.',
    h1: 'Digital HSG Test (Hysterosalpingography) — Tubal Patency Suite',
    heroSubtitle:
      'Gold-standard ultra-low-dose digital fluoroscopy mapping uterine cavity contour and bilateral fallopian tube openness with warm water-soluble contrast, gentle pacing, and private female-led care.',
    eyebrow: 'Tubal Patency Pillar · STRICTLY Cycle Days 7–10 · AERB Low-Dose Fluoroscopy',
    intro:
      'Blocked fallopian tubes account for 25–30% of female fertility challenges yet cause zero daily symptoms. Our Digital HSG suite replaces rushed hospital X-ray rooms with calm, unhurried female-led care — capturing razor-sharp permanent fluoroscopy films valued by fertility surgeons and IVF clinics worldwide.',
    quickAnswer:
      'Book a low-dose Digital HSG Test (Hysterosalpingography) at Henotic Diagnostics from ₹2,800 (strictly between Cycle Days 7 and 10 post-period). Performed by our female-led team using warm water-soluble contrast under AERB ALARA fluoroscopy, it verifies bilateral fallopian tube spill and uterine cavity shape in ~15–20 minutes with permanent digital films.',
    primaryImage: {
      url: FERTILITY_IMAGES.hsgSsgSuite,
      alt: 'Spotless modern low-dose digital fluoroscopy suite for gentle HSG testing',
      caption: 'Gentle AERB low-dose fluoroscopy suite with private women’s recovery lounge.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,800',
    defaultPillarId: 'tubal-reproductive',
    featuredPackageCodes: ['FER-PKG-03', 'FER-PKG-02', 'FER-PKG-01', 'FER-PKG-04'],
    highlightedServiceSlugs: ['hsg-test'],
    collectionMode: 'center',
    whoShouldBook: [
      'Women referred by a gynecologist or IVF specialist for permanent tubal patency films',
      'Couples trying to conceive for 12+ months (or 6+ months if aged 35+)',
      'History of PID, pelvic surgery, endometriosis, or prior ectopic pregnancy',
      'Uterine cavity shape evaluation prior to recurrent pregnancy loss management',
    ],
    sections: [
      {
        heading: 'Why Cycle Days 7–10 Are Strictly Mandatory',
        body: 'Scheduling strictly after menstrual bleeding ends and BEFORE ovulation ensures two critical protections: the thin uterine lining reveals crisp cavity contours without blood-clot artifacts, and there is zero risk of exposing an early unconfirmed pregnancy. Unprotected intercourse must be avoided from Day 1 until completion.',
      },
      {
        heading: 'Gentle Pacing, Warm Contrast & AERB Low-Dose Safety',
        body: 'The actual contrast-imaging phase takes only 3–5 minutes under pulsed ALARA low-dose fluoroscopy (~0.3–0.6 mSv). We warm sterile water-soluble dye to body temperature, explain every step calmly beforehand, and invite you to rest quietly for 15–20 minutes in our private recovery lounge afterward.',
      },
      {
        heading: 'Permanent Digital Films + Optional Radiation-Free SSG Alternative',
        body: 'HSG produces gold-standard high-contrast film packs appreciated by IVF centers and surgeons worldwide, with an occasional gentle flushing effect clearing tiny mucus plugs. If you have an iodine allergy or prefer zero X-ray radiation, ask your physician about our gentler SSG Test.',
      },
    ],
    preparation: [
      'Book STRICTLY between Cycle Days 7 and 10 (after period stops completely, before ovulation).',
      'Abstain from unprotected intercourse from Day 1 of period until your HSG is complete.',
      'Ask your gynecologist if taking a mild analgesic 30–60 mins before arrival suits you.',
      'Light meal is fine; empty your bladder prior and disclose any iodine/contrast allergy or fever.',
    ],
    faqs: [
      {
        question: 'Why must an HSG Test be done strictly on Days 7–10?',
        answer:
          'After bleeding finishes and before ovulation occurs, the uterine lining is thin for optimal imaging clarity and there is zero risk of interfering with or exposing an early pregnancy.',
      },
      {
        question: 'How painful is an HSG Test?',
        answer:
          'Most women feel brief mild-to-moderate period-like cramping lasting only 3–5 minutes during gentle dye instillation. Warmed contrast, calm female staff, and optional doctor-advised pre-medication keep discomfort minimal.',
      },
      {
        question: 'What if I have an iodine or contrast dye allergy?',
        answer:
          'Inform our team immediately before booking — we strongly coordinate with your gynecologist regarding pre-medication or switching to our 100% dye-free, radiation-free SSG saline test.',
      },
      {
        question: 'Can we try to conceive in the same cycle after HSG?',
        answer:
          'Confirm with your gynecologist — many encourage resuming natural attempts once light spotting settles (1–2 days), as gentle tubal flushing occasionally supports natural patency.',
      },
      {
        question: 'What should I bring to my HSG appointment?',
        answer:
          "Bring your gynecologist's written referral, exact Day 1 LMP date, any prior pelvic ultrasound/surgery reports, and a light pantyliner for minimal post-procedure spotting.",
      },
      {
        question: 'Do I receive permanent films for my IVF specialist?',
        answer:
          'Yes — high-resolution permanent digital fluoroscopy films, labeled report PDF, and WhatsApp/PACS relay are delivered within 30–60 minutes.',
      },
    ],
    relatedSlugs: ['ssg-test', 'follicular-study', 'fertility-scan'],
    lastReviewed: '2026-12-24',
  },

  // ── 6. SSG TEST (100% Radiation-Free Saline Sonosalpingography) ────────────
  {
    slug: 'ssg-test',
    keyword: 'SSG Test',
    secondaryKeywords: [
      'sonosalpingography test',
      'saline infusion sonography',
      'ssg test cost',
      'ssg vs hsg test',
      'radiation free tubal test',
      'tubal patency ultrasound test',
    ],
    metaTitle: 'SSG Test — Radiation-Free Tubal Patency | Henotic',
    metaDescription:
      'Gentle 100% radiation-free SSG Test (Saline Sonosalpingography) strictly on Days 7–10. Zero X-ray, zero iodine dye, superior polyp & cavity clarity from ₹2,500.',
    h1: 'SSG Test (Saline Sonosalpingography) — Zero-Radiation Tubal Patency',
    heroSubtitle:
      'Gentler ultrasound-guided fallopian tube openness & uterine cavity check using warm sterile saline — zero X-ray radiation, zero iodine dye allergy risk, and real-time polyp/fibroid detection.',
    eyebrow: 'Zero-Radiation Pillar · STRICTLY Cycle Days 7–10 · Warm Sterile Saline',
    intro:
      'SSG (Sonosalpingography / Saline Infusion Sonography) combines tubal patency verification with high-resolution pelvic ultrasound in a single 15–25 minute female-led visit. Using only body-temperature sterile saline and Color Doppler sound waves, it avoids both X-ray exposure and iodinated dye discomfort.',
    quickAnswer:
      'Book a 100% radiation-free SSG Test (Sonosalpingography) at Henotic Diagnostics from ₹2,500 (package ₹3,199), strictly scheduled on Cycle Days 7–10 post-period. Using warm sterile saline and real-time TVS Doppler ultrasound, our female MD Radiologist checks bilateral tubal spill, polyps, septum, fibroids, and ovaries safely — even for iodine-allergic patients.',
    primaryImage: {
      url: FERTILITY_IMAGES.hormoneLab,
      alt: 'Clean modern women’s reproductive diagnostics suite for gentle radiation-free SSG test',
      caption: 'Zero-radiation warm sterile saline patency testing paired with real-time Color Doppler.',
      width: 1200,
      height: 675,
    },
    startingPriceLabel: 'From ₹2,500',
    defaultPillarId: 'tubal-reproductive',
    featuredPackageCodes: ['FER-PKG-03', 'FER-PKG-02', 'FER-PKG-01', 'FER-PKG-04'],
    highlightedServiceSlugs: ['ssg-test'],
    collectionMode: 'center',
    whoShouldBook: [
      'Women wanting a gentler, 100% radiation-free alternative to HSG X-ray',
      'Patients with known iodine, shellfish, or contrast-dye allergies',
      'Suspected endometrial polyps, Asherman adhesions, submucous fibroids, or septum',
      'Early fertility workups combining tubal patency + ovarian review in one visit',
    ],
    sections: [
      {
        heading: 'Zero X-Ray Radiation & Safe for Iodine-Allergic Patients',
        body: 'Because warm sterile isotonic saline replaces thick iodinated X-ray dye and ultrasound replaces fluoroscopy, SSG eliminates radiation exposure completely. Patients with contrast allergies or anxiety around X-ray tables consistently experience a calmer, smoother diagnostic visit.',
      },
      {
        heading: 'Superior Soft-Tissue View: Polyps, Fibroids & Ovaries Together',
        body: 'Unlike HSG X-rays which capture only the dye silhouette of the cavity, saline gently separates the uterine walls under high-frequency ultrasound — revealing soft endometrial polyps, submucous fibroid indentation, intrauterine adhesions, bilateral ovaries, and real-time tubal Doppler spill simultaneously.',
      },
      {
        heading: 'Same-Cycle Trying & Immediate Real-Time Explanation',
        body: 'Dr. Prathibha Patil reviews real-time ultrasound findings calmly with you right in our suite, followed by a structured PDF sent via WhatsApp within 20–40 minutes. With zero radiation burden, trying to conceive right after ovulation the same cycle is commonly supported by physicians.',
      },
    ],
    preparation: [
      'Schedule STRICTLY between Cycle Days 7 and 10 once bleeding stops completely.',
      'Abstain from unprotected intercourse from Day 1 of period until your SSG finishes.',
      'Light breakfast is fine; empty bladder just prior and ask your doctor if mild pre-medication suits you.',
      'Carry a pantyliner for minimal harmless saline trickle and rest 10–15 mins in our lounge.',
    ],
    faqs: [
      {
        question: 'Is an SSG Test noticeably less painful than an HSG Test?',
        answer:
          'Yes — most women describe gentler, shorter cramping with SSG because warm sterile saline is lighter than thick iodine contrast and avoids X-ray gantry positioning.',
      },
      {
        question: 'Can we try to conceive in the exact same cycle after an SSG Test?',
        answer:
          'Yes — because SSG uses zero radiation and sterile saline only, many gynecologists encourage resuming natural conception timing right after ovulation that same cycle.',
      },
      {
        question: 'Is SSG accurate enough compared to HSG?',
        answer:
          'Yes — SSG demonstrates high clinical accuracy for real-time bilateral tubal patency while outperforming HSG for soft-tissue uterine polyps, adhesions, and ovarian evaluation. If a doctor explicitly asks for permanent X-ray films, choose HSG.',
      },
      {
        question: 'Why must SSG also follow the strict Day 7–10 window?',
        answer:
          'Days 7–10 post-period guarantee a thin lining for crisp polyp/cavity separation and zero possibility of disturbing an early unconfirmed pregnancy.',
      },
      {
        question: 'How long will the visit take and can I walk home afterward?',
        answer:
          'The full visit takes 15–25 minutes plus a relaxing 10–15 minute lounge pause. Almost all women walk home and resume normal daily routines right away.',
      },
      {
        question: 'Is SSG performed by a female doctor?',
        answer:
          "Yes — 100% of our SSG procedures are performed privately by female MD Radiologist Dr. Prathibha Patil with a female attendant present throughout.",
      },
    ],
    relatedSlugs: ['hsg-test', 'follicular-study', 'fertility-scan'],
    lastReviewed: '2026-12-24',
  },
];
