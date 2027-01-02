/**
 * Zero-URL-breaking client-side multilingual dictionary (English, Hindi, Marathi).
 *
 * SSR always defaults to `'en'` so Googlebot and canonical URLs stay 100% unchanged.
 * Switching to `'hi'` or `'mr'` persists in `localStorage` (`henotic_locale`) and cookie
 * and updates `document.documentElement.lang` seamlessly.
 */

export const SUPPORTED_LOCALES = ['en', 'hi', 'mr'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export interface LocaleMeta {
  label: string;
  shortLabel: string;
  htmlLang: string;
}

export const LOCALE_META: Record<SupportedLocale, LocaleMeta> = {
  en: { label: 'English', shortLabel: 'EN', htmlLang: 'en' },
  hi: { label: 'हिन्दी', shortLabel: 'हिं', htmlLang: 'hi' },
  mr: { label: 'मराठी', shortLabel: 'मरा', htmlLang: 'mr' },
};

const EN_TRANSLATIONS = {
  languageLabel: 'Select language',
  toolsTitle: 'Interactive Clinical Tools & Test Prep Suite',
  toolsSubtitle:
    'Match symptoms to NABL-accredited tests, generate a time-stamped fasting checklist, locate the nearest imaging partner by PIN or GPS, and compute clinical biomarker indices.',
  toolsBadge: 'Clinical Tools · Free Patient Utility',
  tabSymptoms: 'Symptom Matcher',
  tabPrep: 'Fasting & Prep',
  tabCenters: 'Nearest Center',
  tabCalculators: 'Biomarker Calculators',
  bookNow: 'Book Test',
  whatsappHelp: 'WhatsApp Desk',
  callHelpline: 'Call 088793 27184',
  symptomSearchPlaceholder: 'Search symptoms (e.g. back pain, thyroid, कमर दर्द, पाठदुखी)...',
  symptomAllSystems: 'All Body Systems',
  symptomMatchesTitle: 'Recommended Diagnostic Matches',
  symptomNoMatches: 'No matching conditions found. Try another symptom keyword or clear filters.',
  urgentCareTitle: 'Possible Urgent Symptom Detected',
  urgentCareBody:
    'If you are experiencing acute chest pain, breathlessness, sudden weakness, or stroke symptoms, seek immediate emergency hospital care or call 108 / 112. Do not wait for routine outpatient testing.',
  prepSelectTestsLabel: 'Select one or more tests for your visit',
  prepAppointmentTimeLabel: 'Appointment Time (24h)',
  prepTimelineTitle: 'Your Personalized Time-Stamped Checklist',
  prepFastingSummaryLabel: 'Required Fasting Window',
  prepNoFasting: 'No fasting required for selected test(s)',
  prepPrintBtn: 'Print Checklist',
  prepWhatsappBtn: 'Send Checklist to WhatsApp',
  prepTipsTitle: 'Visit Optimization Tips',
  centerSearchLabel: '6-Digit PIN Code or Area / Locality',
  centerSearchPlaceholder: 'e.g. 410210, Kharghar, Andheri, Baner',
  centerModalityLabel: 'Required Modality / Test',
  centerAllModalities: 'All Diagnostic Modalities',
  centerFindBtn: 'Find Nearest Centers',
  centerUseGpsBtn: 'Use GPS Location',
  centerGpsLoading: 'Locating...',
  centerNoMatches: 'No matching centers found. Try a broader modality filter or valid PIN code.',
  centerMapsBtn: 'Google Maps',
  centerDetailsBtn: 'Center Details',
  centerBookBtn: 'Book at Center',
  calcBmiTab: 'Asian-Indian BMI',
  calcEgfrTab: 'CKD-EPI 2021 eGFR',
  calcHba1cTab: 'HbA1c to eAG',
  calcFib4Tab: 'FIB-4 Liver Index',
  calcRecommendedTests: 'Suggested Follow-Up Tests',
  calcDisclaimer:
    'Educational clinical estimate only — not a medical diagnosis. Always review results and contrast/fasting decisions with your referring physician, MD Radiologist, or MD Pathologist.',
  reportsPortalTitle: 'Secure Patient Report Portal',
  reportsPortalSubtitle:
    'Download signed NABL-accredited PDF reports and view longitudinal biomarker trends via OTP verification.',
  reportsQuickAssist: 'Need immediate help? Contact our 24×7 report desk at 088793 27184.',
  urgencyRoutine: 'Routine',
  urgencyModerate: 'Moderate Priority',
  urgencyUrgent: 'Urgent Evaluation',
  loadingLabel: 'Loading...',
  emptyStateHint: 'Adjust your search or inputs to view personalized guidance.',
} as const;

export type TranslationKey = keyof typeof EN_TRANSLATIONS;

const HI_TRANSLATIONS: Record<TranslationKey, string> = {
  languageLabel: 'भाषा चुनें',
  toolsTitle: 'इंटरएक्टिव क्लिनिकल टूल्स और टेस्ट तैयारी गाइड',
  toolsSubtitle:
    'लक्षणों के आधार पर सही NABL-मान्यता प्राप्त जांच चुनें, समय-बद्ध फास्टिंग चेकलिस्ट बनाएं, पिन कोड या GPS से नजदीकी सेंटर खोजें और क्लिनिकल बायोमार्कर स्कोर निकालें।',
  toolsBadge: 'क्लिनिकल टूल्स · निःशुल्क रोगी सुविधा',
  tabSymptoms: 'लक्षण मिलान',
  tabPrep: 'फास्टिंग और तैयारी',
  tabCenters: 'नजदीकी सेंटर',
  tabCalculators: 'बायोमार्कर कैलकुलेटर',
  bookNow: 'टेस्ट बुक करें',
  whatsappHelp: 'व्हाट्सऐप हेल्प',
  callHelpline: 'कॉल 088793 27184',
  symptomSearchPlaceholder: 'लक्षण खोजें (जैसे कमर दर्द, थायरॉइड, शुगर, back pain)...',
  symptomAllSystems: 'सभी अंग तंत्र',
  symptomMatchesTitle: 'सुझाई गई जांच और स्थितियां',
  symptomNoMatches: 'कोई मेल खाने वाली स्थिति नहीं मिली। दूसरा लक्षण लिखें या फ़िल्टर हटाएं।',
  urgentCareTitle: 'संभावित आपातकालीन लक्षण का संकेत',
  urgentCareBody:
    'यदि सीने में तेज दर्द, सांस लेने में तकलीफ, अचानक कमजोरी या स्ट्रोक के लक्षण हों, तो तुरंत आपातकालीन अस्पताल जाएं या 108 / 112 पर कॉल करें। नियमित जांच की प्रतीक्षा न करें।',
  prepSelectTestsLabel: 'अपनी विज़िट के लिए एक या अधिक टेस्ट चुनें',
  prepAppointmentTimeLabel: 'अपॉइंटमेंट का समय (24 घंटे)',
  prepTimelineTitle: 'आपकी व्यक्तिगत समय-बद्ध तैयारी चेकलिस्ट',
  prepFastingSummaryLabel: 'आवश्यक फास्टिंग अवधि',
  prepNoFasting: 'चुने गए टेस्ट के लिए फास्टिंग आवश्यक नहीं है',
  prepPrintBtn: 'चेकलिस्ट प्रिंट करें',
  prepWhatsappBtn: 'व्हाट्सऐप पर भेजें',
  prepTipsTitle: 'विज़िट को आसान बनाने के सुझाव',
  centerSearchLabel: '6 अंकों का पिन कोड या क्षेत्र का नाम',
  centerSearchPlaceholder: 'उदा. 410210, खारघर, अंधेरी, बानेर',
  centerModalityLabel: 'आवश्यक जांच / मॉडैलिटी',
  centerAllModalities: 'सभी डायग्नोस्टिक सुविधाएं',
  centerFindBtn: 'नजदीकी सेंटर खोजें',
  centerUseGpsBtn: 'GPS लोकेशन उपयोग करें',
  centerGpsLoading: 'खोजा जा रहा है...',
  centerNoMatches: 'कोई सेंटर नहीं मिला। कृपया सही पिन कोड डालें या फ़िल्टर बदलें।',
  centerMapsBtn: 'गूगल मैप्स',
  centerDetailsBtn: 'सेंटर विवरण',
  centerBookBtn: 'इस सेंटर पर बुक करें',
  calcBmiTab: 'एशियन-इंडियन BMI',
  calcEgfrTab: 'CKD-EPI 2021 eGFR',
  calcHba1cTab: 'HbA1c से eAG',
  calcFib4Tab: 'FIB-4 लिवर इंडेक्स',
  calcRecommendedTests: 'सुझाई गई अगली जांच',
  calcDisclaimer:
    'यह केवल शैक्षिक क्लिनिकल अनुमान है, चिकित्सा निदान नहीं। कृपया किसी भी जांच या कॉन्ट्रास्ट निर्णय के लिए अपने चिकित्सक, MD रेडियोलॉजिस्ट या MD पैथोलॉजिस्ट से परामर्श करें।',
  reportsPortalTitle: 'सुरक्षित रोगी रिपोर्ट पोर्टल',
  reportsPortalSubtitle:
    'OTP सत्यापन द्वारा NABL-मान्यता प्राप्त PDF रिपोर्ट डाउनलोड करें और समय के साथ बायोमार्कर रुझान देखें।',
  reportsQuickAssist: 'तुरंत सहायता चाहिए? हमारे 24×7 रिपोर्ट डेस्क 088793 27184 पर संपर्क करें।',
  urgencyRoutine: 'सामान्य',
  urgencyModerate: 'मध्यम प्राथमिकता',
  urgencyUrgent: 'तत्काल मूल्यांकन',
  loadingLabel: 'लोड हो रहा है...',
  emptyStateHint: 'व्यक्तिगत मार्गदर्शन देखने के लिए खोज या मान बदलें।',
};

const MR_TRANSLATIONS: Record<TranslationKey, string> = {
  languageLabel: 'भाषा निवडा',
  toolsTitle: 'इंटरअ‍ॅक्टिव्ह क्लिनिकल टूल्स व तपासणी तयारी मार्गदर्शक',
  toolsSubtitle:
    'लक्षणांनुसार योग्य NABL-मान्य तपासण्या शोधा, वेळेनुसार उपवास (फास्टिंग) चेकलिस्ट तयार करा, पिन कोड किंवा GPS ने जवळचे केंद्र शोधा आणि क्लिनिकल बायोमार्कर मोजा.',
  toolsBadge: 'क्लिनिकल टूल्स · मोफत रुग्ण सुविधा',
  tabSymptoms: 'लक्षण जुळवणी',
  tabPrep: 'उपवास व तयारी',
  tabCenters: 'जवळचे केंद्र',
  tabCalculators: 'बायोमार्कर कॅल्क्युलेटर',
  bookNow: 'तपासणी बुक करा',
  whatsappHelp: 'व्हॉट्सअ‍ॅप मदत',
  callHelpline: 'कॉल 088793 27184',
  symptomSearchPlaceholder: 'लक्षणे शोधा (उदा. पाठदुखी, थायरॉईड, शुगर, back pain)...',
  symptomAllSystems: 'सर्व शरीर प्रणाली',
  symptomMatchesTitle: 'सुचवलेल्या निदान तपासण्या',
  symptomNoMatches: 'कोणतीही जुळणारी स्थिती आढळली नाही. वेगळे लक्षण लिहा किंवा फिल्टर काढा.',
  urgentCareTitle: 'संभाव्य आणीबाणीच्या लक्षणांचा इशारा',
  urgentCareBody:
    'छातीत तीव्र दुखणे, श्वास घेण्यास त्रास, अचानक अशक्तपणा किंवा स्ट्रोकची लक्षणे असल्यास तात्काळ रुग्णालयात जा किंवा 108 / 112 वर कॉल करा. नियमित तपासणीची वाट पाहू नका.',
  prepSelectTestsLabel: 'तुमच्या भेटीसाठी एक किंवा अधिक तपासण्या निवडा',
  prepAppointmentTimeLabel: 'अपॉइंटमेंटची वेळ (24 तास)',
  prepTimelineTitle: 'तुमची वैयक्तिक वेळेनुसार तयारी चेकलिस्ट',
  prepFastingSummaryLabel: 'आवश्यक उपवास (फास्टिंग) कालावधी',
  prepNoFasting: 'निवडलेल्या तपासण्यांसाठी उपवास आवश्यक नाही',
  prepPrintBtn: 'चेकलिस्ट प्रिंट करा',
  prepWhatsappBtn: 'व्हॉट्सअ‍ॅपवर पाठवा',
  prepTipsTitle: 'भेटीसाठी उपयुक्त सूचना',
  centerSearchLabel: '6 अंकी पिन कोड किंवा परिसराचे नाव',
  centerSearchPlaceholder: 'उदा. 410210, खारघर, अंधेरी, बाणेर',
  centerModalityLabel: 'आवश्यक तपासणी / मॉडॅलिटी',
  centerAllModalities: 'सर्व निदान सुविधा',
  centerFindBtn: 'जवळची केंद्रे शोधा',
  centerUseGpsBtn: 'GPS लोकेशन वापरा',
  centerGpsLoading: 'शोध सुरू आहे...',
  centerNoMatches: 'कोणतेही केंद्र आढळले नाही. कृपया योग्य पिन कोड टाका किंवा फिल्टर बदला.',
  centerMapsBtn: 'गुगल मॅप्स',
  centerDetailsBtn: 'केंद्र तपशील',
  centerBookBtn: 'या केंद्रावर बुक करा',
  calcBmiTab: 'एशियन-इंडियन BMI',
  calcEgfrTab: 'CKD-EPI 2021 eGFR',
  calcHba1cTab: 'HbA1c ते eAG',
  calcFib4Tab: 'FIB-4 लिव्हर इंडेक्स',
  calcRecommendedTests: 'सुचवलेल्या पुढील तपासण्या',
  calcDisclaimer:
    'हा केवळ शैक्षणिक क्लिनिकल अंदाज आहे, वैद्यकीय निदान नाही. तपासणी किंवा कॉन्ट्रास्ट निर्णयासाठी कृपया नेहमी तुमच्या डॉक्टरांचा, MD रेडिओलॉजिस्ट किंवा MD पॅथोलॉजिस्टचा सल्ला घ्या.',
  reportsPortalTitle: 'सुरक्षित रुग्ण रिपोर्ट पोर्टल',
  reportsPortalSubtitle:
    'OTP पडताळणीद्वारे NABL-मान्य PDF रिपोर्ट डाउनलोड करा आणि बायोमार्करमधील बदल पहा.',
  reportsQuickAssist: 'तात्काळ मदत हवी असल्यास आमच्या 24×7 रिपोर्ट डेस्क 088793 27184 वर संपर्क साधा.',
  urgencyRoutine: 'नियमित',
  urgencyModerate: 'मध्यम प्राधान्य',
  urgencyUrgent: 'तातडीचे मूल्यांकन',
  loadingLabel: 'लोड होत आहे...',
  emptyStateHint: 'वैयक्तिक मार्गदर्शन पाहण्यासाठी शोध किंवा माहिती बदला.',
};

export const TRANSLATIONS: Record<SupportedLocale, Record<TranslationKey, string>> = {
  en: EN_TRANSLATIONS,
  hi: HI_TRANSLATIONS,
  mr: MR_TRANSLATIONS,
};

export function isSupportedLocale(value: unknown): value is SupportedLocale {
  return value === 'en' || value === 'hi' || value === 'mr';
}

export function translate(locale: SupportedLocale, key: TranslationKey): string {
  const dict = TRANSLATIONS[locale] ?? TRANSLATIONS.en;
  return dict[key] ?? TRANSLATIONS.en[key];
}
