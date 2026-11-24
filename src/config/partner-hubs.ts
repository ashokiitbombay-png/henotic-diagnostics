export type HubRegionGroup = 'navi-mumbai' | 'mumbai' | 'thane' | 'pune';

export interface PartnerHub {
  id: string;
  name: string;
  subtitle: string;
  type: 'flagship' | 'imaging' | 'pathology' | 'cardiology';
  address: string;
  locality: string;
  pincode: string;
  phone: string;
  hours: string;
  gbpUrl: string;
  mapsUrl: string;
  embedUrl: string;
  services: string[];
  regionGroup: HubRegionGroup;
  latitude: number;
  longitude: number;
  isFlagship?: boolean;
}

export const PARTNER_HUBS: PartnerHub[] = [
  // 1. KHARGHAR MAIN CENTER (Always present as Flagship Hub)
  {
    id: 'kharghar-flagship',
    name: 'Henotic Diagnostics - Kharghar',
    subtitle: 'Main Flagship & Corporate Booking Hub',
    type: 'flagship',
    address:
      'Second floor, Millennium Empire, Business Park, Plot No 47, D Mart Rd, Sector 15, Kharghar, Navi Mumbai, Maharashtra 410210',
    locality: 'Sector 15, Kharghar, Navi Mumbai',
    pincode: '410210',
    phone: '08879327184',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/cfhShzzofe7LmgiPN',
    mapsUrl: 'https://maps.app.goo.gl/Ex2RG9afjvuEJp7y5',
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.4687576643887!2d73.07795039999999!3d19.043116999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c3812919666b%3A0xa377f33beeed1944!2sHenotic%20Diagnostics!5e0!3m2!1sen!2sin!4v1786048629791!5m2!1sen!2sin',
    services: ['blood-test', 'ultrasound', 'pet-ct', 'mri-scan', 'ct-scan', '2d-echo', 'ecg', 'tmt', 'urology'],
    regionGroup: 'navi-mumbai',
    latitude: 19.0445195,
    longitude: 73.0787376,
    isFlagship: true,
  },
  // 2. TURBHE CENTER
  {
    id: 'turbhe',
    name: 'Henotic Diagnostics - Turbhe',
    subtitle: 'Pathology & Laboratory Hub',
    type: 'pathology',
    address: 'RPT House, Turbhe Village Rd, Sector 24, Turbhe, Navi Mumbai, Maharashtra 400703',
    locality: 'Sector 24, Turbhe, Navi Mumbai',
    pincode: '400703',
    phone: '022 4045 0000',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/sDKfcWxJSfRRL30Tw',
    mapsUrl: 'https://maps.app.goo.gl/sEtxnwGHVtFuojEz5',
    embedUrl: 'https://maps.google.com/maps?q=RPT%20House,%20Sector%2024,%20Turbhe,%20Navi%20Mumbai&z=15&output=embed',
    services: ['blood-test', 'pathology'],
    regionGroup: 'navi-mumbai',
    latitude: 19.064,
    longitude: 73.017,
  },
  // 3. KHARGHAR SECTOR 18
  {
    id: 'kharghar-sector-18',
    name: 'Henotic Diagnostics - Kharghar (Sector 18)',
    subtitle: 'Pathology & Clinical Lab',
    type: 'pathology',
    address:
      'Office No. 1 & 2, First Floor, Giriraj Icon, Sector 18 Rd, near Sanjivani International School, Sector 18, Kharghar, Navi Mumbai, Maharashtra 410210',
    locality: 'Sector 18, Kharghar, Navi Mumbai',
    pincode: '410210',
    phone: '093223 32368',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/WFmPvAC1Lb53vwwni',
    mapsUrl: 'https://maps.app.goo.gl/nAE8YksYLpafq6cZ7',
    embedUrl:
      'https://maps.google.com/maps?q=Giriraj%20Icon,%20Sector%2018,%20Kharghar,%20Navi%20Mumbai&z=15&output=embed',
    services: ['blood-test', 'pathology'],
    regionGroup: 'navi-mumbai',
    latitude: 19.0555,
    longitude: 73.0715,
  },
  // 4. VIDYAVIHAR CENTER
  {
    id: 'vidyavihar',
    name: 'Henotic Diagnostics - Vidyavihar',
    subtitle: 'Central Pathology Lab',
    type: 'pathology',
    address:
      'Unit number 8, First Floor, Neelkanth Corporate Park, Ramdev Pir Rd, Neelkanth Kingdom, Vidyavihar West, Vidyavihar, Mumbai, Maharashtra 400086',
    locality: 'Vidyavihar West, Mumbai',
    pincode: '400086',
    phone: '09700369700',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/qLWY5FaZvsE6IJbF7',
    mapsUrl: 'https://maps.app.goo.gl/BAn3tehizSieTbHE6',
    embedUrl:
      'https://maps.google.com/maps?q=Neelkanth%20Corporate%20Park,%20Vidyavihar%20West,%20Mumbai&z=15&output=embed',
    services: ['blood-test', 'pathology'],
    regionGroup: 'mumbai',
    latitude: 19.079,
    longitude: 72.897,
  },
  // 5. KHARGHAR WE CARE
  {
    id: 'kharghar-sector-15-usg',
    name: 'Henotic Diagnostics - Kharghar (Sector 15)',
    subtitle: 'Advanced Sonography & Imaging Center',
    type: 'imaging',
    address: 'Millennium Empire, Plot no 47, near D Mart Road, Sector 15, Kharghar, Navi Mumbai, Maharashtra 410210',
    locality: 'Sector 15, Kharghar, Navi Mumbai',
    pincode: '410210',
    phone: '089761 33001',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/oQB9Kyll6JxblLOlT',
    mapsUrl: 'https://maps.app.goo.gl/qtxciKDUpHkxRH6h8',
    embedUrl:
      'https://maps.google.com/maps?q=Millennium%20Empire,%20Sector%2015,%20Kharghar,%20Navi%20Mumbai&z=15&output=embed',
    services: ['ultrasound', 'pregnancy-sonography', 'anomaly-scan', 'usg-scan'],
    regionGroup: 'navi-mumbai',
    latitude: 19.0445195,
    longitude: 73.0787376,
  },
  // 6. BELAPUR AGRAWAL
  {
    id: 'cbd-belapur',
    name: 'Henotic Diagnostics - CBD Belapur',
    subtitle: 'Advanced Imaging & Nuclear Medicine Center',
    type: 'imaging',
    address:
      'Ground Floor, Hilton Centre, Shop No. 13 & 7, Plot No. 66, Sector 11, CBD Belapur, Navi Mumbai, Maharashtra 400614',
    locality: 'Sector 11, CBD Belapur, Navi Mumbai',
    pincode: '400614',
    phone: '8692918081',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/t8ZAPGem2llVUk8Lh',
    mapsUrl: 'https://maps.app.goo.gl/NWs87cJjGrnYbTXe7',
    embedUrl:
      'https://maps.google.com/maps?q=Hilton%20Centre,%20Sector%2011,%20CBD%20Belapur,%20Navi%20Mumbai&z=15&output=embed',
    services: ['ultrasound', 'pregnancy-sonography', 'anomaly-scan', 'pet-ct', 'mri-scan', 'ct-scan'],
    regionGroup: 'navi-mumbai',
    latitude: 19.018,
    longitude: 73.039,
  },
  // 7. KHARGHAR NDC
  {
    id: 'kharghar-ndc',
    name: 'Henotic Diagnostics - Kharghar (NDC)',
    subtitle: 'Advanced Sonography & Cardiology Center',
    type: 'imaging',
    address: 'Shop No 1 & 2, Keystone Elita, Plot no. 49, D Mart Rd, Sector 15, Kharghar, Navi Mumbai, Maharashtra 400210',
    locality: 'Sector 15, Kharghar, Navi Mumbai',
    pincode: '410210',
    phone: '086570 17320',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/t6eK5i6AOgSndAN8c',
    mapsUrl: 'https://maps.app.goo.gl/z3wFKLqF1pw4Hc3q9',
    embedUrl:
      'https://maps.google.com/maps?q=Keystone%20Elita,%20Sector%2015,%20Kharghar,%20Navi%20Mumbai&z=15&output=embed',
    services: ['ultrasound', '2d-echo', 'ecg', 'tmt'],
    regionGroup: 'navi-mumbai',
    latitude: 19.0445,
    longitude: 73.078,
  },
  // 8. SEAWOODS NDC
  {
    id: 'seawoods',
    name: 'Henotic Diagnostics - Seawoods',
    subtitle: 'Diagnostic Imaging Center',
    type: 'imaging',
    address:
      '2nd floor, Plot not 19, Neurogen, Brain and Spine Institute, Seawoods West, Sector 40, Seawoods, Navi Mumbai, Maharashtra 400706',
    locality: 'Sector 40, Seawoods, Navi Mumbai',
    pincode: '400706',
    phone: '086570 17320',
    hours: 'Everyday 8 am – 9 pm',
    gbpUrl: 'https://share.google/9CeZoAywTNqpwm1wC',
    mapsUrl: 'https://maps.app.goo.gl/7UZyaWvgawsPJdGM6',
    embedUrl:
      'https://maps.google.com/maps?q=Neurogen%20Brain%20and%20Spine%20Institute,%20Seawoods&z=15&output=embed',
    services: ['ultrasound', 'pregnancy-sonography', 'anomaly-scan', 'usg-scan'],
    regionGroup: 'navi-mumbai',
    latitude: 19.019,
    longitude: 73.019,
  },
  // 9. GHATKOPAR WEST JEEYO
  {
    id: 'ghatkopar-west',
    name: 'Henotic Diagnostics - Ghatkopar West',
    subtitle: 'PET-CT & Nuclear Imaging Center',
    type: 'imaging',
    address:
      'Sarvodaya Hospital Premises, Lal Bahadur Shastri Marg, Gandhi Nagar, Kirti Vihar, Ghatkopar West, Mumbai, Maharashtra 400086',
    locality: 'Ghatkopar West, Mumbai',
    pincode: '400086',
    phone: '099675 26768',
    hours: 'Everyday 6:30 am – 6:30 pm',
    gbpUrl: 'https://share.google/XYjWwS8OY8SRIFmzA',
    mapsUrl: 'https://maps.app.goo.gl/e7wLNkWGsPiqUzaT7',
    embedUrl:
      'https://maps.google.com/maps?q=Sarvodaya%20Hospital,%20Ghatkopar%20West,%20Mumbai&z=15&output=embed',
    services: ['pet-ct'],
    regionGroup: 'mumbai',
    latitude: 19.086,
    longitude: 72.902,
  },
  // 10. CHEMBUR MEDCARE
  {
    id: 'chembur',
    name: 'Henotic Diagnostics - Chembur',
    subtitle: 'PET-CT & Advanced Imaging Center',
    type: 'imaging',
    address:
      'Ground Floor, Sushrut Hospital & Research Centre, 365, Sant Vershaw Kakkaya Marg, Swastik Park, Chembur, Mumbai, Maharashtra 400071',
    locality: 'Chembur, Mumbai',
    pincode: '400071',
    phone: '088699 06990',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/RjuPj9NdR0V0H6I8Y',
    mapsUrl: 'https://maps.app.goo.gl/kmWCDDfPv247Nbb5A',
    embedUrl: 'https://maps.google.com/maps?q=Sushrut%20Hospital,%20Chembur,%20Mumbai&z=15&output=embed',
    services: ['pet-ct'],
    regionGroup: 'mumbai',
    latitude: 19.052,
    longitude: 72.899,
  },
  // 11. PANVEL LOTUS
  {
    id: 'panvel-lotus',
    name: 'Henotic Diagnostics - Panvel',
    subtitle: '3T MRI & 128-Slice CT Center',
    type: 'imaging',
    address:
      'Shop no 1 & 2, Kanak Samruddhi, LOTUS MRI AND CT SCAN, Plot No 36, near Gandhi Hospital, behind Purohit Hospital Street, MCCH Society, Panvel, Navi Mumbai, Maharashtra 410206',
    locality: 'Panvel, Navi Mumbai',
    pincode: '410206',
    phone: '8082452452',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/Nneg82aYPtt1zECiS',
    mapsUrl: 'https://maps.app.goo.gl/z1X4RYyT4jbpim3UA',
    embedUrl: 'https://maps.google.com/maps?q=Lotus%20MRI%20and%20CT%20Scan,%20Panvel&z=15&output=embed',
    services: ['mri-scan', 'ct-scan'],
    regionGroup: 'navi-mumbai',
    latitude: 18.9964,
    longitude: 73.123,
  },
  // 12. KHARGHAR MEDICOVER
  {
    id: 'kharghar-sector-10',
    name: 'Henotic Diagnostics - Kharghar (Sector 10)',
    subtitle: '3T MRI & Advanced Diagnostics Center',
    type: 'imaging',
    address: 'Sector 10, Kharghar, Navi Mumbai, Maharashtra 410210',
    locality: 'Sector 10, Kharghar, Navi Mumbai',
    pincode: '410210',
    phone: '040 6833 4455',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/Dy4xSDRv1k71asmhN',
    mapsUrl: 'https://maps.app.goo.gl/5Dom4kKA2M52gnXB6',
    embedUrl:
      'https://maps.google.com/maps?q=Medicover%20Hospitals,%20Sector%2010,%20Kharghar&z=15&output=embed',
    services: ['mri-scan', 'ct-scan'],
    regionGroup: 'navi-mumbai',
    latitude: 19.048,
    longitude: 73.067,
  },
  // 13. ROADPALI WHITE LOTUS
  {
    id: 'roadpali',
    name: 'Henotic Diagnostics - Roadpali',
    subtitle: 'Advanced Hospital Scan & Imaging Center',
    type: 'imaging',
    address: 'Plot no 1, Roadpali Rd, opposite Police head quarter, Sector 20, Kalamboli, Panvel, Maharashtra 410218',
    locality: 'Roadpali, Kalamboli, Navi Mumbai',
    pincode: '410218',
    phone: '088793 07930',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/ieL48igFRWKzPZrok',
    mapsUrl: 'https://maps.app.goo.gl/VcGQ31k1ZYsvU1AD7',
    embedUrl:
      'https://maps.google.com/maps?q=White%20Lotus%20International%20Hospital,%20Kalamboli&z=15&output=embed',
    services: ['mri-scan', 'ct-scan'],
    regionGroup: 'navi-mumbai',
    latitude: 19.025,
    longitude: 73.105,
  },
  // 14. SANPADA MEDCARE
  {
    id: 'sanpada',
    name: 'Henotic Diagnostics - Sanpada',
    subtitle: 'Advanced MRI & CT Imaging Center',
    type: 'imaging',
    address:
      'Ground floor, Moraj Palm Paradise, Shop no. B-4, Plot no 8 & 8A, Sector 18, Sanpada, Navi Mumbai, Maharashtra 400705',
    locality: 'Sector 18, Sanpada, Navi Mumbai',
    pincode: '400705',
    phone: '86553 51854',
    hours: '7 AM – 7 PM',
    gbpUrl: 'https://share.google/nO928czqAXr9OwyqX',
    mapsUrl: 'https://maps.app.goo.gl/F59ofYrHaDqKKrjK9',
    embedUrl:
      'https://maps.google.com/maps?q=Moraj%20Palm%20Paradise,%20Sanpada,%20Navi%20Mumbai&z=15&output=embed',
    services: ['mri-scan', 'ct-scan'],
    regionGroup: 'navi-mumbai',
    latitude: 19.062,
    longitude: 73.009,
  },
  // 15. KHARGHAR HEART MATE
  {
    id: 'kharghar-sector-7',
    name: 'Henotic Diagnostics - Kharghar (Sector 7)',
    subtitle: 'Advanced Cardiology Center',
    type: 'cardiology',
    address:
      'Shop No 13, Tharwani Heritage, next to Police Station, Sector 7, Kharghar, Navi Mumbai, Maharashtra 410210',
    locality: 'Sector 7, Kharghar, Navi Mumbai',
    pincode: '410210',
    phone: '098496 34502',
    hours: 'Everyday 11 am – 9 pm',
    gbpUrl: 'https://share.google/aLr92KgFMB3c0djak',
    mapsUrl: 'https://maps.app.goo.gl/68LDEfwTfdTAi1X9A',
    embedUrl:
      'https://maps.google.com/maps?q=Tharwani%20Heritage,%20Sector%207,%20Kharghar&z=15&output=embed',
    services: ['2d-echo', 'ecg', 'tmt'],
    regionGroup: 'navi-mumbai',
    latitude: 19.043,
    longitude: 73.066,
  },
  // 16. BELAPUR HEART FITT
  {
    id: 'belapur-cardiac',
    name: 'Henotic Diagnostics - Belapur (Sector 11)',
    subtitle: 'Cardiology & Cardiac Wellness Clinic',
    type: 'cardiology',
    address:
      'Shop No.22, Balaji Bhavan, Plot No. 42A, Sector 11, CBD Belapur, Navi Mumbai, Maharashtra 400614',
    locality: 'Sector 11, CBD Belapur, Navi Mumbai',
    pincode: '400614',
    phone: '08879327184',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/SSLQBfe1WA6odExuJ',
    mapsUrl: 'https://maps.app.goo.gl/PU3Dtt8yfriLMYTe8',
    embedUrl:
      'https://maps.google.com/maps?q=Balaji%20Bhavan,%20Sector%2011,%20CBD%20Belapur&z=15&output=embed',
    services: ['2d-echo', 'ecg', 'tmt'],
    regionGroup: 'navi-mumbai',
    latitude: 19.0185,
    longitude: 73.0395,
  },
  // 17. MEDIVISION THANE
  {
    id: 'thane-west-medivision',
    name: 'Medivision Diagnostic Centre - Thane',
    subtitle: 'Pathology Lab & Preventive Health Screening',
    type: 'pathology',
    address:
      'Bldg.No3 Inshan residency opposite hanuman mandir / gaodevi market, Gokhale Rd, behind Kumar shirts, Naupada, Thane West, Maharashtra 400602',
    locality: 'Naupada, Thane West',
    pincode: '400602',
    phone: '+91 77158 00344',
    hours: 'Everyday 7:30 am – 9:00 pm',
    gbpUrl: 'https://share.google/1A3X8C5JKXusRABg0',
    mapsUrl: 'https://share.google/1A3X8C5JKXusRABg0',
    embedUrl: 'https://maps.google.com/maps?q=Naupada,%20Thane%20West,%20Maharashtra%20400602&z=15&output=embed',
    services: ['blood-test', 'pathology'],
    regionGroup: 'thane',
    latitude: 19.1972,
    longitude: 72.9722,
  },
  // 18. AV SCAN DADAR
  {
    id: 'dadar-av-scan',
    name: 'AV Scan Diagnostic Centre - Dadar',
    subtitle: 'MRI, CT Scan, Sonography & Comprehensive Diagnostics',
    type: 'imaging',
    address:
      'Ground Floor, Shilpa Apartments Opposite Silver Apartment, Shankar Ghanekar Marg Dadar, Prabhadevi, Worli, Mumbai, Maharashtra 400028',
    locality: 'Dadar / Prabhadevi, South Mumbai',
    pincode: '400028',
    phone: '098200 51511',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/YP48dpfVAXQu33Adu',
    mapsUrl: 'https://share.google/YP48dpfVAXQu33Adu',
    embedUrl:
      'https://maps.google.com/maps?q=Shilpa%20Apartments,%20Shankar%20Ghanekar%20Marg,%20Prabhadevi,%20Mumbai&z=15&output=embed',
    services: ['mri-scan', 'ct-scan', 'ultrasound', '2d-echo', 'blood-test'],
    regionGroup: 'mumbai',
    latitude: 19.019,
    longitude: 72.842,
  },
  // 19. INDRAYANI PANVEL
  {
    id: 'panvel-indrayani',
    name: 'Indrayani Imaging Centre & PathLabs - Panvel',
    subtitle: 'Advanced Imaging & Pathology Centre',
    type: 'imaging',
    address: 'Sector - 1, Khanda Colony, Panvel, Maharashtra 410206',
    locality: 'Khanda Colony, Panvel, Navi Mumbai',
    pincode: '410206',
    phone: '08879327184',
    hours: 'Everyday 7:00 am – 10:00 pm',
    gbpUrl: 'https://share.google/F5pUoLMjMMtaFGJmO',
    mapsUrl: 'https://share.google/F5pUoLMjMMtaFGJmO',
    embedUrl:
      'https://maps.google.com/maps?q=Sector%201,%20Khanda%20Colony,%20Panvel,%20Maharashtra%20410206&z=15&output=embed',
    services: ['mri-scan', 'ct-scan', 'ultrasound', 'blood-test', 'pathology'],
    regionGroup: 'navi-mumbai',
    latitude: 19.004,
    longitude: 73.118,
  },
  // 20. GASTROHUB ANDHERI WEST
  {
    id: 'andheri-west-gastrohub',
    name: 'Gastrohub - Andheri West',
    subtitle: 'Gastroenterology, Endoscopy & Diagnostic Center',
    type: 'imaging',
    address:
      'Chsl, First Floor, Platinum Tower, Nakshatra Hospital, No : 4 Ganesh Chowk, Shiv Krupa, Shanti Nagar, D.N.Nagar, Andheri West, Mumbai, Maharashtra 400053',
    locality: 'Andheri West, Mumbai',
    pincode: '400053',
    phone: '08879327184',
    hours: 'Everyday 8:00 am – 9:00 pm',
    gbpUrl: 'https://share.google/ZbaAXAR6Er4A9Q34a',
    mapsUrl: 'https://share.google/ZbaAXAR6Er4A9Q34a',
    embedUrl:
      'https://maps.google.com/maps?q=Nakshatra%20Hospital,%20D.N.Nagar,%20Andheri%20West,%20Mumbai&z=15&output=embed',
    services: ['blood-test', 'pathology', 'ultrasound'],
    regionGroup: 'mumbai',
    latitude: 19.129,
    longitude: 72.829,
  },
  // 21. HR SCAN BADLAPUR
  {
    id: 'badlapur-hr-scan',
    name: 'HR Scan Centre - Badlapur',
    subtitle: 'Advanced CT Scan, Ultrasound & Diagnostic Centre',
    type: 'imaging',
    address: 'Trident A Building Raut chowk, Mohan Palms Rd, Shirgaon, Badlapur, Maharashtra 421503',
    locality: 'Badlapur, Thane',
    pincode: '421503',
    phone: '08879327184',
    hours: 'Open 24 hours',
    gbpUrl: 'https://share.google/2z6tCpg2k3D89uHyF',
    mapsUrl: 'https://share.google/2z6tCpg2k3D89uHyF',
    embedUrl:
      'https://maps.google.com/maps?q=Trident%20A%20Building,%20Shirgaon,%20Badlapur&z=15&output=embed',
    services: ['ct-scan', 'ultrasound', 'blood-test'],
    regionGroup: 'thane',
    latitude: 19.155,
    longitude: 73.265,
  },
  // 22. SPECT LAB BAVDHAN PUNE
  {
    id: 'pune-bavdhan-spect',
    name: 'Spect Lab - Bavdhan, Pune',
    subtitle: 'Diagnostic Pathology & Imaging Laboratory',
    type: 'pathology',
    address:
      'Sr. No. 268, Bengaluru - Mumbai Hwy, behind Crystal Honda Showroom, Sunarwadi, Bhunde Vasti, Bavdhan, Pune, Maharashtra 411021',
    locality: 'Bavdhan, Pune',
    pincode: '411021',
    phone: '08879327184',
    hours: 'Everyday 7:00 am – 10:00 pm',
    gbpUrl: 'https://share.google/ElcJ6YnIxl7gSFqRe',
    mapsUrl: 'https://share.google/ElcJ6YnIxl7gSFqRe',
    embedUrl: 'https://maps.google.com/maps?q=Bavdhan,%20Pune,%20Maharashtra%20411021&z=15&output=embed',
    services: ['blood-test', 'pathology'],
    regionGroup: 'pune',
    latitude: 18.5135,
    longitude: 73.7798,
  },
  // 23. DR RAJESH DHAKE PUNE
  {
    id: 'pune-wakad-thergaon',
    name: 'Dr Rajesh Dhake - Urologist in Pune',
    subtitle: 'Urology Consultation & Diagnostic Care',
    type: 'flagship',
    address:
      'Shop. No. 107, First Floor, KHINVASARA TRADE CENTER, Wakad Rd, near Dange Chowk Road, Mangal Nagar, Thergaon, Pune, Pimpri-Chinchwad, Maharashtra 411033',
    locality: 'Thergaon / Wakad, Pune',
    pincode: '411033',
    phone: '08879327184',
    hours: 'Everyday 9:00 am – 9:00 pm',
    gbpUrl: 'https://share.google/tvTIrZfXv9ykawvD7',
    mapsUrl: 'https://share.google/tvTIrZfXv9ykawvD7',
    embedUrl: 'https://maps.google.com/maps?q=Khinvasara%20Trade%20Center,%20Thergaon,%20Pune&z=15&output=embed',
    services: ['ultrasound', 'blood-test', 'urology'],
    regionGroup: 'pune',
    latitude: 18.5987,
    longitude: 73.7654,
  },
];

const CT_TOKEN_RE = /(?:^|-)ct(?:$|-)|hrct|cect|ncct|computed-tomography/;

export function mapServiceToHubCategory(serviceSlug: string): string {
  const s = serviceSlug.toLowerCase();
  if (
    s.includes('pet') ||
    s.includes('nuclear') ||
    s.includes('psma') ||
    s.includes('dopa') ||
    s.includes('dota') ||
    s.includes('fapi') ||
    s.includes('dtpa') ||
    s.includes('dmsa') ||
    s.includes('mag3') ||
    s.includes('ec-scan') ||
    s.includes('ec-renal') ||
    s.includes('spect') ||
    s.includes('bone-scan') ||
    s.includes('bone-scintigraphy') ||
    s.includes('thyroid-scan') ||
    s.includes('thyroid-scintigraphy') ||
    s.includes('thyroid-uptake') ||
    s.includes('parathyroid-scan') ||
    s.includes('myocardial-perfusion') ||
    s.includes('lung-perfusion') ||
    s.includes('gastric-emptying') ||
    s.includes('hepatobiliary') ||
    s.includes('gfr-test')
  ) {
    return 'pet-ct';
  }
  if (s.includes('mri') || s.includes('mrcp') || s.includes('mr-')) {
    return 'mri-scan';
  }
  if (CT_TOKEN_RE.test(s) || s.includes('dexa') || s.includes('bone-density') || s.includes('bmd-')) {
    return 'ct-scan';
  }
  if (s.includes('uroflowmetry') || s.includes('urodynamic') || s.includes('cystometry')) {
    return 'urology';
  }
  if (
    s.includes('ultra') ||
    s.includes('sono') ||
    s.includes('pregnancy') ||
    s.includes('anomaly') ||
    s.includes('nt-scan') ||
    s.includes('dating-scan') ||
    s.includes('growth-scan') ||
    s.includes('fetal') ||
    s.includes('mammography') ||
    s.includes('usg') ||
    s.includes('doppler') ||
    s.includes('follicular') ||
    s.includes('fibroscan') ||
    s.includes('elastography') ||
    s.includes('hsg') ||
    s.includes('ssg') ||
    s.includes('fertility-scan') ||
    s.includes('biophysical') ||
    s.includes('bpp') ||
    s.includes('cervical-length') ||
    s.includes('first-trimester') ||
    s.includes('early-pregnancy') ||
    s.includes('antenatal') ||
    s.includes('target-scan') ||
    s.includes('level-2')
  ) {
    return 'ultrasound';
  }
  if (
    s.includes('echo') ||
    s.includes('ecg') ||
    s.includes('electrocardiogram') ||
    s.includes('tmt') ||
    s.includes('holter') ||
    s.includes('stress') ||
    s.includes('bp-monitoring') ||
    s.includes('cardiac') ||
    s.includes('heart-screening')
  ) {
    return '2d-echo';
  }
  if (
    s.includes('blood') ||
    s.includes('body-check') ||
    s.includes('checkup') ||
    s.includes('check-up') ||
    s.includes('pathology') ||
    s.includes('cbc') ||
    s.includes('thyroid') ||
    s.includes('lipid') ||
    s.includes('liver-function') ||
    s.includes('kidney-function') ||
    s.includes('hba1c') ||
    s.includes('vitamin') ||
    s.includes('iron') ||
    s.includes('hormone') ||
    s.includes('allergy') ||
    s.includes('tumor-marker') ||
    s.includes('dengue') ||
    s.includes('urine') ||
    s.includes('stool') ||
    s.includes('nipt') ||
    s.includes('nips') ||
    s.includes('prenatal') ||
    s.includes('down-syndrome') ||
    s.includes('genetic') ||
    s.includes('karyotype') ||
    s.includes('chromosom') ||
    s.includes('exome') ||
    s.includes('genome') ||
    s.includes('transcriptome') ||
    s.includes('sequencing') ||
    s.includes('microbiome') ||
    s.includes('diabetes') ||
    s.includes('cancer-screening') ||
    s.includes('screening')
  ) {
    return 'blood-test';
  }
  return 'default';
}

export function regionToHubGroup(regionSlug: string): HubRegionGroup {
  const r = regionSlug.toLowerCase();
  if (r === 'pune') return 'pune';
  if (r === 'thane') return 'thane';
  if (r === 'navi-mumbai' || r === 'raigad') return 'navi-mumbai';
  return 'mumbai';
}
