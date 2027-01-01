// ─────────────────────────────────────────────────────────────────────────────
// 🏙️ CITY HUB CONFIG — Maps major cities to regions, corridors & unique clinical copy
// Used by /city/[city] pages targeting "[service] in [city]" search queries
// ─────────────────────────────────────────────────────────────────────────────

export interface CityWhyChoosePoint {
  icon: string;
  title: string;
  desc: string;
}

export interface City {
  slug: string;
  name: string;
  regions: string[];            // region slugs from locations.ts
  locationSlugs?: string[];     // optional explicit list of location slugs for focused hubs
  description: string;
  popularServices: string[];    // top 10 service slugs for this city
  mapEmbed?: string;            // optional Google Maps embed URL
  hubHeadline: string;
  uniqueClinicalSummary: string;
  majorCorridors: string[];
  specialtyStrengths: string[];
  whyChoosePoints: CityWhyChoosePoint[];
}

export const CITIES: City[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    regions: ['south-mumbai', 'central-suburbs', 'western-suburbs', 'eastern-suburbs', 'mumbai-suburban'],
    description: 'Premier diagnostic services across Mumbai — from South Mumbai to the suburbs. NABL accredited MRI, CT, PET-CT, Ultrasound, Pathology & more.',
    popularServices: ['mri-scan', 'ct-scan', 'pet-ct', 'ultrasound', 'blood-test', '2d-echo', 'mammography', 'dexa-bone-scan', 'health-checkup', 'pregnancy-sonography'],
    hubHeadline: '39 Certified Partner Centres Across South Mumbai, Central & Western Suburbs',
    uniqueClinicalSummary:
      'Henotic Diagnostics connects Mumbai patients across 28+ verified pincodes — from Marine Lines (400002), Byculla (400008), Parel (400013), Dadar East (400014), Sewri (400015), and Dadar West (400028) to Marol/Andheri East (400059), Ghatkopar West (400086), Chembur (400071), Andheri West (400053), Malad West (400104), and Borivali West (400092) — with high-field 3.0T MRI, Digital PET-CT, DEXA bone scans, FibroScan, Neuro EEG/EMG/NCV, and 24×7 NABL blood collection.',
    majorCorridors: [
      'Marine Lines, Dadar & Prabhadevi (South Mumbai)',
      'Ghatkopar, Vidyavihar & Chembur (Central / Eastern Suburbs)',
      'Mulund, Bhandup & Vikhroli (LBS Marg Corridor)',
      'Bandra, Andheri, Malad & Borivali (Western Suburbs)',
    ],
    specialtyStrengths: [
      'Digital PET-CT at JEEYO (Ghatkopar West), Medcare & Ace Imaging (Chembur)',
      '3T MRI, CT & DEXA at Imaginx Diagnostics (Dadar), Medcare (Andheri/Malad) & NM Medical Hubs',
      'Liver FibroScan & Fetal Medicine at Gastrohub (Andheri W), Mulund & Ghatkopar East',
      '24×7 MRI/CT/Echo & Pathology at Clinico Bhandup West & Neuberg Vidyavihar',
    ],
    whyChoosePoints: [
      { icon: '🏥', title: '39 Mumbai Partner Hubs', desc: 'Walk in across South Mumbai, Central, Eastern, and Western Suburbs with one unified helpline (08879327184).' },
      { icon: '☢️', title: 'PET-CT & Nuclear Oncology', desc: 'Priority FDG, PSMA, DOPA, DTPA, and DMSA slots across Chembur, Ghatkopar West, and Andheri West.' },
      { icon: '🧲', title: 'Multi-Hub 3T MRI & DEXA', desc: 'Access MRI, CT, mammography, and 3-part DEXA scans at Dadar, Mulund West, Malad West, and Bhandup West.' },
      { icon: '🧠', title: 'Neuro & Cardiac Coverage', desc: 'Book EEG, EMG, NCV, BERA, VEMP, 2D Echo, and TMT across Kurla, Andheri West, Matunga East, and Goregaon.' },
      { icon: '🏠', title: '24/7 Home Blood Collection', desc: 'Free home phlebotomy across all 124 Mumbai neighbourhoods synced with NABL pathology partners.' },
      { icon: '💰', title: 'Transparent Mumbai Tariffs', desc: 'Save 30–50% off South Mumbai and suburban hospital rates with zero hidden consumable charges.' },
    ],
  },
  {
    slug: 'navi-mumbai',
    name: 'Navi Mumbai',
    regions: ['navi-mumbai'],
    description: 'Advanced diagnostic center in Navi Mumbai — MRI, CT, PET-CT, Pathology. Located in Kharghar with access across Vashi, Nerul, Belapur & Panvel.',
    popularServices: ['mri-scan', 'ct-scan', 'pet-ct', 'ultrasound', 'blood-test', '2d-echo', 'mammography', 'sonography', 'health-checkup', 'pregnancy-sonography'],
    hubHeadline: 'Flagship Kharghar HQ + 26 Certified Partner Centres Across 84 Nodes',
    uniqueClinicalSummary:
      'Anchored by our 24×7 Henotic Diagnostics Main Center in Sector 15, Kharghar (410210), our Navi Mumbai network spans 27 certified hubs across Kharghar (Sectors 7, 10, 13, 14, 15, 18, 20), CBD Belapur (400614), Seawoods & Nerul East (400706), Sanpada (400705), Vashi & Turbhe (400703), Kopar Khairane (400709), Panvel (410206), and Kalamboli/Roadpali (410218).',
    majorCorridors: [
      'Kharghar Flagship Node (Sector 7 to Sector 20 · PIN 410210)',
      'CBD Belapur, Seawoods & Nerul East (Palm Beach / Uran Corridor)',
      'Vashi, Sanpada, Turbhe & Kopar Khairane (Sion–Panvel & Thane–Belapur)',
      'Old Panvel, New Panvel & Kalamboli / Roadpali (PIN 410206 / 410218)',
    ],
    specialtyStrengths: [
      '24×7 Flagship 3.0T MRI, 128-Slice CT, PET-CT & Pathology at Millennium Empire, Kharghar',
      'PSMA, DOPA, DTPA & DMSA Nuclear Medicine at Agrawal Diagnostics (CBD Belapur)',
      'CT Coronary Angiography & 3T MRI Defecography across Roadpali & Sanpada',
      'Specialized Neuro (EEG/EMG/NCV/BERA), Urology & Oncology Clinics along Shilp Chowk & Vashi',
    ],
    whyChoosePoints: [
      { icon: '🏆', title: '27 Navi Mumbai Centres', desc: 'Anchored by our 24/7 Flagship Center in Sector 15 Kharghar plus hubs from Panvel to Kopar Khairane.' },
      { icon: '🚕', title: 'Free Senior-Citizen Pickup', desc: 'Complimentary Uber assistance available at Panvel & Roadpali 3.0T MRI centers for mobility cases.' },
      { icon: '⚡', title: '24/7 Harbour-Line Access', desc: 'Walk in round-the-clock at Kharghar Sector 10/15/18, Turbhe, Old Panvel, Vashi, and Kopar Khairane hubs.' },
      { icon: '🔬', title: 'Fetal Medicine & FibroScan', desc: '3D/4D pregnancy scans, NT-NB, anomaly scans, and liver FibroScan at We Care Kharghar & NDC Seawoods.' },
      { icon: '🧠', title: 'Complete Neuro Electrophysiology', desc: 'Aarogyam (Kharghar), Cranium (Nerul E), Medcare (Sanpada), and Vishwalata (Vashi & Kopar Khairane).' },
      { icon: '🏠', title: '30-Min Sector Phlebotomy', desc: 'Fastest home blood sample pickup across all 84 Navi Mumbai nodes & sectors starting from ₹250.' },
    ],
  },
  {
    slug: 'thane',
    name: 'Thane',
    regions: ['thane'],
    description: 'Comprehensive diagnostic services for Thane district — Dombivli, Kalyan, Mira Road, Bhiwandi & more. Walk-in & appointment available.',
    popularServices: ['mri-scan', 'ct-scan', 'ultrasound', 'blood-test', 'health-checkup', 'sonography', '2d-echo', 'hrct-chest', 'thyroid-test', 'lipid-profile'],
    hubHeadline: '24 Certified Partner Hubs Across Thane West, Kalwa, Kalyan, Badlapur, Mira-Bhayandar & Vasai-Virar',
    uniqueClinicalSummary:
      'Henotic Diagnostics serves Thane district through 24 verified partner centers across 13 pincodes — spanning Khopat, Majiwada & Uthalsar (400601), Naupada & Teen Hath Naka (400602), Kalwa West (400605), Lokmanya Nagar (400606), Kolshet & ESIC Hospital Road (400607), Kasarvadavali (400615), Kalyan West (421301), Ambernath (421501), Badlapur (421503), Bhayandar East (401105), Mira Road East (401107), and Vasai-Virar (401202/401207/401303).',
    majorCorridors: [
      'Thane West Core (Naupada, Khopat, Majiwada, Uthalsar, Kolshet & Kasarvadavali)',
      'Kalyan West, Ambernath East & Badlapur (Central Line Corridor)',
      'Mira Road East & Bhayandar (Western Corridor)',
      'Vasai West & Virar West (Vasai-Virar Healthcare Belt)',
    ],
    specialtyStrengths: [
      '24×7 PET-CT, MRI & CT at Core Clinico Imaging (Majiwada Circle Service Rd, Thane West)',
      'Kalyan PET-CT & Oncology at STAR PET CT Scan Centre (Kalyan-Shilphata Rd)',
      'Multi-hub Neuro Labs (EEG, EMG, NCV, BERA, VEMP) across Khopat, Kasarvadavali, Lokmanya Nagar & Kalyan',
      'Uroflowmetry at Athaayu Uro Care (Naupada) & HSG/Pathology at Medivision Thane West',
    ],
    whyChoosePoints: [
      { icon: '🏙️', title: '24 Thane District Partners', desc: 'Coverage spanning Thane West, Kalwa West, Ghodbunder Road, Kalyan West, Ambernath, Badlapur, Mira-Bhayandar & Vasai-Virar.' },
      { icon: '☢️', title: '24×7 Majiwada & Kalyan PET/MRI', desc: 'High-demand PET-CT, 3T MRI, and CT suites active locally without commuting into South Mumbai.' },
      { icon: '🤰', title: 'Fetal Medicine & HSG Suites', desc: 'Dedicated pregnancy scans, anomaly scans, 3D/4D USG, and HSG at Naupada, Vasai West & Mira Road.' },
      { icon: '🩺', title: 'Specialist Neuro & Urology', desc: '4 NDC neuro labs plus CerebrumCor Spine Clinic and Athaayu Uro Care right in Thane West.' },
      { icon: '🏠', title: 'District-Wide Home Collection', desc: '24/7 doorstep blood tests across all 51 Thane localities synced with Medivision, Clinico, and Nidan.' },
      { icon: '💰', title: 'Central Booking Transparency', desc: 'Unified 08879327184 coordination desk locking discounted institutional rates across all 13 pincodes.' },
    ],
  },
  {
    slug: 'pune',
    name: 'Pune',
    regions: ['pune'],
    description: 'NABL accredited diagnostic services in Pune — Kothrud, Baner, Hinjewadi, Pimpri-Chinchwad, Hadapsar. Advanced imaging & pathology.',
    popularServices: ['mri-scan', 'ct-scan', 'pet-ct', 'ultrasound', 'blood-test', 'health-checkup', '2d-echo', 'mammography', 'hrct-chest', 'thyroid-test'],
    hubHeadline: '42 Certified Pune & PCMC Partner Centres Across 21 Verified Pincodes',
    uniqueClinicalSummary:
      'Henotic Diagnostics operates 42 verified partner centers across Pune and Pimpri-Chinchwad — including 19 Vijaya PH Diagnostic Centres, PC Diagnostics Pune-Satara Road (3T MRI, Cardiac CT & Mammography, 411009), NM Medical DEXA hubs at Shivajinagar (411005) & Kalyani Nagar (411006), Neuberg Star Baner (411069), Meditech & Radiovision Wakad (411057), Jai Ganesh Bhosari (411039), S. S. Diagnostic Hadapsar/Kondhwa branches, Vardhan Gastro Satara Rd, and PCMC Urology & Cardiology specialists.',
    majorCorridors: [
      'West Pune IT & Residential Belt (Baner, Pashan, Wakad, Kothrud, Aundh)',
      'PCMC & North Pune (Pimple Saudagar, Dange Chowk, Pimpri, Chinchwad, Bhosari)',
      'Central & East Pune (Shivajinagar, Kalyani Nagar, Kharadi, Wadgaon Sheri, Dhanori)',
      'South & Southeast Pune (Hadapsar, Magarpatta, Kondhwa, Satara Rd, Sinhagad Rd, Bibwewadi)',
    ],
    specialtyStrengths: [
      'Whole-Body & 3-Part DEXA Scans at NM Medical (Kalyani Nagar, Shivajinagar) & Neuberg Star (Baner)',
      'CT, Mammography & Sonography across Jai Ganesh Bhosari, Precision Pimple Saudagar & Sonoclinic Kharadi',
      '19 Vijaya PH Pathology & Radiology Centers spanning Kothrud, Aundh, Kharadi, Hadapsar, Satara Rd & PCMC',
      'Pelvic Floor EMG, Urology & Cardiology Clinics across Baner, Wakad, Dange Chowk & Hadapsar',
    ],
    whyChoosePoints: [
      { icon: '📍', title: '42 Pune & PCMC Centres', desc: 'Largest city partner footprint across 21 Pune pincodes from Hinjewadi/Wakad to Kharadi, Satara Road & Undri.' },
      { icon: '🦴', title: 'Certified DEXA & Mammography', desc: 'Dedicated DEXA body-fat & BMD scans at NM Medical Kalyani Nagar, Sancheti Hospital & Neuberg Star Baner.' },
      { icon: '🧪', title: '19 Vijaya PH Lab Branches', desc: 'Walk-in pathology, preventive packages & home blood collection covering Kothrud, Aundh, Hadapsar & Dhanori.' },
      { icon: '🩺', title: 'Urology, Gastro & Heart Clinics', desc: 'Uroflowmetry & Urodynamics at Dr. Rajesh Dhake PCMC plus cardiology at Wakad, Baner & Hadapsar.' },
      { icon: '⚡', title: 'NH 48 & Metro Connectivity', desc: 'Convenient access along Mumbai–Bengaluru Hwy, Nagar Rd, Karve Rd, Solapur Rd & PCMC corridors.' },
      { icon: '🏠', title: '45–90 Min Home Phlebotomy', desc: '24/7 doorstep blood pickup across all 75 Pune & PCMC localities with same-day WhatsApp PDFs.' },
    ],
  },
  {
    slug: 'panvel',
    name: 'Panvel',
    regions: ['navi-mumbai', 'raigad'],
    description: 'Walk-in diagnostics near Panvel — MRI, CT, PET-CT, all pathology tests. NABL certified center serving Panvel, New Panvel & Raigad district.',
    popularServices: ['mri-scan', 'ct-scan', 'pet-ct', 'ultrasound', 'blood-test', 'health-checkup', 'sonography', 'dexa-bone-scan', 'fibroscan', 'color-doppler'],
    hubHeadline: 'Panvel & Express Gateway Network — 24×7 3.0T MRI, CT & PET-CT Access',
    uniqueClinicalSummary:
      'Panvel residents access dedicated local MRI & CT centers right at Old Panvel (Lotus MRI & CT Scan, 410206), New Panvel / Khanda Colony (Indrayani Imaging Centre, 410206), and Roadpali / Kalamboli (White Lotus International Hospital, 410218) — backed 10 minutes away by our 24×7 Kharghar Flagship Main Center and CBD Belapur nuclear PET-CT hubs.',
    majorCorridors: [
      'Old Panvel MCCH Society & Station Belt (PIN 410206)',
      'New Panvel, Khanda Colony & Kamothe Node',
      'Kalamboli, Roadpali & Steel Market Corridor (PIN 410218)',
      'Kharghar–Panvel Sion–Panvel Expressway Link (PIN 410210)',
    ],
    specialtyStrengths: [
      '24×7 3.0 Tesla MRI & CT at Lotus Old Panvel & White Lotus Roadpali (free Uber for seniors)',
      'MRI, CT, USG & Digital X-Ray at Indrayani Imaging Centre (Khanda Colony, New Panvel)',
      'PET-CT (PSMA/DOPA/DTPA), DEXA & Full Body Packages via nearby Kharghar & CBD Belapur hubs',
      'Raigad gateway diagnostic coverage reaching Karjat, Neral, Khopoli, Pen & Uran',
    ],
    whyChoosePoints: [
      { icon: '🧲', title: '3 Dedicated Panvel MRI/CT Hubs', desc: 'Lotus MRI Old Panvel, Indrayani New Panvel & White Lotus Roadpali eliminate Mumbai travel.' },
      { icon: '🚕', title: 'Complimentary Senior Uber', desc: 'Free pickup for senior citizens and restricted-mobility patients visiting Panvel & Roadpali MRI suites.' },
      { icon: '🛣️', title: 'Express Highway Access', desc: 'Minutes from Mumbai–Pune Expressway, Atal Setu (MTHL), and Navi Mumbai Airport corridor.' },
      { icon: '☢️', title: 'Rapid PET-CT & Pathology', desc: 'Quick access to Kharghar Flagship & Agrawal CBD Belapur PET-CT plus 24/7 Panvel home blood pickup.' },
      { icon: '⚡', title: '24/7 Emergency Radiology', desc: 'Round-the-clock CT Brain, HRCT Chest & Trauma MRI reporting with MD radiologists.' },
      { icon: '💰', title: 'Institutional Panvel Rates', desc: 'Transparent 30–50% savings vs corporate hospital charges across all 19 Raigad & Panvel nodes.' },
    ],
  },
  {
    slug: 'kalyan-dombivli',
    name: 'Kalyan-Dombivli',
    regions: ['thane'],
    locationSlugs: [
      'kalyan',
      'kalyan-east',
      'kalyan-west',
      'khadakpada',
      'dombivli',
      'dombivli-east',
      'dombivli-west',
      'ulhasnagar',
      'ambernath',
      'badlapur',
      'diva',
      'mumbra'
    ],
    description: 'Comprehensive diagnostic & pathology services in Kalyan-Dombivli — NABL accredited MRI, CT, Ultrasound, Blood Tests with same-day reports & doorstep sample collection.',
    popularServices: ['mri-scan', 'ct-scan', 'ultrasound', 'blood-test', 'health-checkup', '2d-echo', 'sonography', 'thyroid-test', 'lipid-profile', 'hrct-chest'],
    hubHeadline: 'Certified PET-CT, Neuro, Cardiac & Imaging Hubs Across Kalyan–Dombivli–Badlapur',
    uniqueClinicalSummary:
      'Patients across Kalyan East/West, Khadakpada, Dombivli, Ulhasnagar, Ambernath, Badlapur, Diva, and Mumbra gain direct local access to STAR PET CT Scan & Cancer Care Services (Kalyan West 421301), NDC Neuro Lab (Kalyan West), Madhavbaug Cardiac/ECG Clinic (Ambernath East 421501), NDC Diagnostic Centre (Badlapur 421503), plus nearby 24×7 Majiwada MRI/CT suites.',
    majorCorridors: [
      'Kalyan West, Bail Bazar & Kalyan–Shilphata Corridor (PIN 421301)',
      'Dombivli East/West, Thakurli & Khadakpada Residential Belt',
      'Ulhasnagar, Ambernath East & Badlapur Katrap Rd (PIN 421501 / 421503)',
      'Shilphata–Majiwada Express Link to 24×7 Thane MRI/CT & Mumbai PET',
    ],
    specialtyStrengths: [
      'Local Oncology PET-CT & Cancer Screening at STAR PET CT (Fortis Complex, Kalyan West)',
      'Adult & Paediatric EEG, EMG, NCV, NCS, BERA & VEMP at NDC Kalyan West',
      'Pathology, Sonography & Imaging at NDC Badlapur & Cardiac Stress Care at Ambernath East',
      'Round-the-clock home blood pickup spanning all 12 KDMC & Central-Suburb townships',
    ],
    whyChoosePoints: [
      { icon: '☢️', title: 'Local Kalyan PET-CT Hub', desc: 'STAR PET CT Scan on Kalyan-Shilphata Rd brings oncology molecular imaging closer to Dombivli & Ulhasnagar.' },
      { icon: '🧠', title: 'Dedicated Kalyan Neuro Lab', desc: 'Full EEG, EMG, NCV, BERA, and VEMP diagnostics right on Kalyan West above HDFC Bank.' },
      { icon: '🏥', title: 'Ambernath & Badlapur Access', desc: 'Verified partner diagnostics in Katrap Badlapur (421503) and Vadavali Ambernath East (421501).' },
      { icon: '🏠', title: 'Early-Morning Home Pickup', desc: 'Fasting blood sample collection across Khadakpada, Dombivli Phadke Rd, Ulhasnagar & Ambernath.' },
      { icon: '⚡', title: 'Same-Day Digital Reports', desc: 'Automated WhatsApp PDF & DICOM film links reduce repeat commuting across busy Central Line stations.' },
      { icon: '📞', title: 'Single Coordination Line', desc: 'Call 08879327184 for priority slots across Kalyan, Badlapur, and 24×7 Majiwada Thane MRI hubs.' },
    ],
  },
  {
    slug: 'mira-bhayandar',
    name: 'Mira-Bhayandar',
    regions: ['mumbai-suburban', 'thane'],
    locationSlugs: [
      'mira-road',
      'bhayandar',
      'mira-bhayandar-east',
      'shanti-park',
      'beverly-park',
      'vasai',
      'vasai-east',
      'vasai-west',
      'nalasopara',
      'virar'
    ],
    description: 'Advanced diagnostic scans and pathology testing in Mira-Bhayandar — Mira Road, Bhayandar East & West. NABL certified testing with home sample collection.',
    popularServices: ['mri-scan', 'ct-scan', 'ultrasound', 'blood-test', 'health-checkup', '2d-echo', 'pregnancy-sonography', 'thyroid-test', 'mammography', 'color-doppler'],
    hubHeadline: 'Certified Partners Spanning Bhayandar East (401105), Mira Road (401107), Vasai West (401202/401207), Virar & Dahisar',
    uniqueClinicalSummary:
      'Serving the entire Mira-Bhayandar to Vasai-Virar Western corridor via 13 nearby certified partners — including PC Diagnostics Bhayandar East (MRI, CT, Echo & Doppler, 401105), Nidan Excellence & Garuda Diagnoscan in Mira Road East (401107), Sono Hub Dahisar East (400102), Cardinal Gracias Hospital, Bliss Fetal Medicine, Suyash 3D/4D Scan & Nidan in Vasai West, Sanjivani Hospital & SDRC in Virar West (401303), plus Medcare/NM Medical Western Suburbs.',
    majorCorridors: [
      'Mira Road East, Shanti Park & Beverly Park (PIN 401107)',
      'Bhayandar East/West & Dahisar Check Naka (PIN 400102)',
      'Vasai West Station Rd, Sandor & Bhabola Naka (PIN 401202 / 401207)',
      'Nalasopara & Virar West Gokul Township (PIN 401303)',
    ],
    specialtyStrengths: [
      'Radiology, Sonography & Pathology at Nidan Excellence & Garuda Diagnoscan (Mira Road East)',
      'Specialized Fetal Medicine, NT-NB, Anomaly & 3D/4D Scans at Bliss Fetal Medicine & Suyash Vasai West',
      '24×7 Hospital Radiology & Lab Centres at Cardinal Gracias Vasai & Sanjivani Hospital Virar',
      'Connected MRI, CT, PET & DEXA hubs a short WEH/Western Line ride away at Borivali, Malad & Andheri',
    ],
    whyChoosePoints: [
      { icon: '🏙️', title: '13 Western-Belt Partners', desc: 'Dense coverage across Bhayandar East, Mira Road, Dahisar Check Naka, Vasai West, Virar West, and Borivali West.' },
      { icon: '🤰', title: 'Fetal Medicine Excellence', desc: 'Expert NT-NB, anomaly scans, and 3D/4D obstetric sonography at Bliss & Suyash Vasai West centers.' },
      { icon: '🏥', title: '24/7 Hospital Lab Backup', desc: 'Round-the-clock hospital diagnostic support via Cardinal Gracias (Vasai) and Sanjivani (Virar West).' },
      { icon: '🧪', title: 'Local Mira Road Pathology', desc: 'Nidan Excellence & Garuda Diagnoscan provide neighborhood radiology, sonography, and pathology.' },
      { icon: '🧲', title: 'WEH High-Field MRI/PET Link', desc: 'Priority slot transfers along Western Express Highway to Malad, Andheri West & Majiwada hubs.' },
      { icon: '🏠', title: 'Doorstep Sample Pickup', desc: 'Free home blood collection across Mira Road, Bhayandar, Nalasopara, Vasai & Virar from ₹500+.' },
    ],
  },
  {
    slug: 'pimpri-chinchwad',
    name: 'Pimpri-Chinchwad',
    regions: ['pune'],
    locationSlugs: [
      'pimpri-chinchwad',
      'pimpri',
      'chinchwad',
      'akurdi',
      'nigdi',
      'pradhikaran',
      'bhosari',
      'moshi',
      'chikhali',
      'talawade',
      'thergaon',
      'punawale',
      'tathawade',
      'ravet',
      'dehu-road',
      'kasarwadi',
      'charholi',
      'alandi',
      'indrayani-nagar',
      'spine-road'
    ],
    description: 'Accredited diagnostic imaging & pathology services across PCMC (Pimpri-Chinchwad, Nigdi, Akurdi, Bhosari, Moshi, Ravet). MRI, CT, Ultrasound, Urology, DEXA & home sample collection.',
    popularServices: ['mri-scan', 'ct-scan', 'pet-ct', 'ultrasound', 'blood-test', 'health-checkup', '2d-echo', 'sonography', 'hrct-chest', 'thyroid-test'],
    hubHeadline: '15 PCMC Certified Partner Centres Covering Pimpri, Chinchwad, Wakad, Pimple Saudagar & Bhosari',
    uniqueClinicalSummary:
      'Our dedicated Pimpri-Chinchwad (PCMC) partner cluster delivers full-spectrum diagnostic care across 6 local pincodes — anchored by Vijaya PH Chinchwad (411033) & Pimple Saudagar (411027), Megavision Pimpri MIDC (411018), Jai Ganesh CT/Mammography Bhosari (411039), Precision Ultrasound & Dr. Rajesh Dhake Urology Clinic (Pimple Saudagar / Dange Chowk), and Meditech/Radiovision/Cardiology in Wakad (411057).',
    majorCorridors: [
      'Pimple Saudagar, Kokane Chowk & Dange Chowk (PIN 411017 / 411027 / 411033)',
      'Wakad, Hinjawadi Flyover, Tathawade & Punawale (PIN 411057)',
      'Pimpri MIDC, Chinchwad Gaon, Akurdi, Nigdi & Pradhikaran (PIN 411018 / 411033)',
      'Bhosari, Moshi, Chikhali, Spine Road & Charholi (PIN 411039)',
    ],
    specialtyStrengths: [
      'CT Scan, Digital Mammography & Sonography right in Bhosari Sector 3 (Jai Ganesh Diagnostics)',
      'Urology, Uroflowmetry & Urodynamic Studies at Pune Institute of Nephro Urology & Dr. Dhake Clinic',
      '2D Echo, ECG & Multi-Modality Radiology across Wakad, Pimpri MIDC & Chinchwad Station',
      'Fast home phlebotomy across Nigdi, Akurdi, Ravet, Moshi, Dehu Road & Kasarwadi',
    ],
    whyChoosePoints: [
      { icon: '🏭', title: '15 Dedicated PCMC Hubs', desc: 'Walk-in imaging & pathology right inside Pimpri, Chinchwad, Bhosari, Pimple Saudagar, Dange Chowk & Wakad.' },
      { icon: '🔬', title: 'Bhosari CT & Mammography', desc: 'Save crossing the Mula river — CT scan, mammography & USG available locally at Jai Ganesh Bhosari.' },
      { icon: '🩺', title: 'PCMC Urology & Cardiac Desk', desc: 'Book Uroflowmetry/Urodynamics with Dr. Dhake and Cardiology 2D Echo with Dr. Kartik Bhosale (Wakad).' },
      { icon: '🧪', title: 'Twin Vijaya PH Hubs', desc: 'Preventive checkups & pathology processed locally at Chinchwad Flyover and Shivar Chowk Pimple Saudagar.' },
      { icon: '🦴', title: 'Baner / Pashan DEXA Link', desc: '15-minute Spine Rd / Wakad access to Neuberg Star Baner DEXA and Dr. Tonde Neuro-Ortho EMG.' },
      { icon: '🏠', title: '20-Locality PCMC Phlebotomy', desc: 'Doorstep morning collection spanning Pradhikaran, Talawade, Chikhali, Punawale, Ravet & Alandi.' },
    ],
  },
  {
    slug: 'raigad',
    name: 'Raigad',
    regions: ['raigad', 'navi-mumbai'],
    locationSlugs: [
      'alibag',
      'nagaon',
      'revdanda',
      'uran',
      'jnpt-township',
      'jasai',
      'chirner',
      'pen',
      'nagothane',
      'karjat',
      'neral',
      'khopoli',
      'pali',
      'roha',
      'mangaon',
      'murud',
      'old-panvel',
      'khandeshwar',
      'karanjade'
    ],
    description: 'NABL accredited diagnostic network serving Raigad district — Alibag, Pen, Karjat, Khopoli, Uran & Panvel. Same-day reports, 3T MRI, CT & complete pathology.',
    popularServices: ['mri-scan', 'ct-scan', 'pet-ct', 'ultrasound', 'blood-test', 'health-checkup', 'sonography', '2d-echo', 'dexa-bone-scan', 'color-doppler'],
    hubHeadline: '18 Gateway Centres Serving Karjat (410201), Mangaon (402104), Panvel, Uran & Alibag',
    uniqueClinicalSummary:
      'Henotic Diagnostics extends certified care deep into Raigad district through in-district partners ImaginX Diagnostics in Karjat (410201) and Surebiomed in Mangaon (402104), seamlessly paired with our Panvel MRI/CT gateways (Lotus Old Panvel, Indrayani New Panvel, White Lotus Roadpali) and 24×7 Flagship PET-CT/MRI Main Center in Kharghar (410210).',
    majorCorridors: [
      'Karjat, Neral & Khopoli Foothill Belt (PIN 410201)',
      'Mangaon, Roha, Nagothane & Mahad NH-66 Corridor (PIN 402104)',
      'Uran, JNPT Township, Jasai & Chirner Coastal Belt',
      'Alibag, Pen, Nagaon, Revdanda & Panvel Expressway Link',
    ],
    specialtyStrengths: [
      'In-District Sonography & Radiology at ImaginX Diagnostics, Station Road, Karjat (410201)',
      'Pathology & Diagnostic Lab Services at Surebiomed, Bamnoli Rd, Mangaon (402104)',
      'Closest 24×7 3.0T MRI & Multi-Slice CT at Lotus Old Panvel (410206) & White Lotus Roadpali',
      'Oncology PET-CT & Nuclear Scans coordinated at Kharghar Flagship & Agrawal CBD Belapur',
    ],
    whyChoosePoints: [
      { icon: '🗺️', title: 'Karjat & Mangaon Local Hubs', desc: 'ImaginX Diagnostics (Karjat 410201) and Surebiomed (Mangaon 402104) cut long highway trips for local families.' },
      { icon: '🏥', title: 'Panvel Express Gateway', desc: 'Priority 3T MRI, CT & USG appointments at Old Panvel, New Panvel & Roadpali for Pen, Uran & Alibag patients.' },
      { icon: '☢️', title: 'Direct Nuclear / PET Access', desc: 'One-call priority slot scheduling at Kharghar Flagship & CBD Belapur PET-CT suites (08879327184).' },
      { icon: '🏠', title: 'Uran & Coastal Home Pickup', desc: 'Scheduled phlebotomy visits serving Uran, JNPT Township, Karjat, Neral, Pen & Khopoli.' },
      { icon: '📱', title: 'WhatsApp Film & PDF Delivery', desc: 'Share verified radiology links directly with local physicians without returning for printed envelopes.' },
      { icon: '💰', title: 'Fair District Pricing', desc: 'Fixed institutional tariffs with zero hidden fees across all 19 Raigad towns and Panvel nodes.' },
    ],
  },
];

/** Lookup a city by slug */
export function getCityBySlug(slug: string): City | undefined {
  return CITIES.find(c => c.slug === slug);
}

/** Service icon mapping for popular service cards */
export const SERVICE_ICONS: Record<string, string> = {
  'mri-scan':              '🧲',
  'ct-scan':               '🩻',
  'pet-ct':                '☢️',
  'ultrasound':            '🔬',
  'blood-test':            '🩸',
  '2d-echo':               '🫀',
  'mammography':           '🩺',
  'dexa-bone-scan':        '🦴',
  'health-checkup':        '✅',
  'pregnancy-sonography':  '🤰',
  'sonography':            '📡',
  'hrct-chest':            '🫁',
  'thyroid-test':          '🧪',
  'lipid-profile':         '📊',
  'fibroscan':             '🫁',
  'color-doppler':         '🔴',
};
