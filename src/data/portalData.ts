import type {BackdropType} from '../components/CardBackdropArt';
import cardBgBirthCert from '../assets/images/card_bg_birth_cert_1796645641395.jpg';
import cardBgCallingVisa from '../assets/images/card_bg_calling_visa_1796639465041.jpg';
import cardBgCidb from '../assets/images/card_bg_cidb_1796638105517.jpg';
import cardBgFlight from '../assets/images/card_bg_flight_1796638104968.jpg';
import cardBgFomema from '../assets/images/card_bg_fomema_1796638105760.jpg';
import cardBgNid from '../assets/images/card_bg_nid_1796645642378.jpg';
import cardBgPassport from '../assets/images/card_bg_passport_1796638106251.jpg';
import cardBgTourist from '../assets/images/card_bg_tourist_1796638106316.jpg';
import cardBgVisa from '../assets/images/card_bg_visa_1796638105736.jpg';

export {cardBgFlight};

export type Language = 'bn' | 'en';

export type TabId = 'home' | 'services' | 'emergency' | 'about' | 'flight-tickets';

export type ServiceCategory = 'all' | 'visa-work' | 'passport-health';

export interface GuideStep {
  bn: string;
  en: string;
}

export interface OfficialService {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  titleBn: string;
  titleEn: string;
  portalName: string;
  domain: string;
  url: string;
  secondaryLink?: {
    labelBn: string;
    labelEn: string;
    url: string;
    domain: string;
  };
  summaryBn: string;
  summaryEn: string;
  keepReadyBn: string;
  keepReadyEn: string;
  steps: GuideStep[];
  isEmergencyCard?: boolean;
  airlineLinks?: {
    nameBn: string;
    nameEn: string;
    routeHint: string;
    domain: string;
    url: string;
  }[];
  iconName:
    | 'visa'
    | 'calling-visa'
    | 'tourist-visa'
    | 'cidb'
    | 'fomema'
    | 'passport'
    | 'flight-ticket'
    | 'nid-card'
    | 'birth-certificate'
    | 'health'
    | 'emergency';
  bgImage?: string;
  bgScrim: string;
  backdropType?: BackdropType;
  colorTheme: {
    card: string;
    icon: string;
    subtitle: string;
    divider: string;
    action: string;
  };
}

export interface EmergencyContact {
  id: string;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  phoneDisplay: string;
  phoneHref: string;
  hoursText: string;
  address?: string;
  priority: 'critical' | 'embassy' | 'labour';
  portalUrl?: string;
  portalDomain?: string;
  backdropType: BackdropType;
  cardTheme: string;
  buttonTheme: string;
}

export const OFFICIAL_SERVICES: OfficialService[] = [
  {
    id: 'visa-check',
    category: 'visa-work',
    titleBn: 'ভিসা স্ট্যাটাস চেক',
    titleEn: 'Visa Status Check (MyIMMs)',
    portalName: 'MyIMMs Immigration Portal',
    domain: 'share.google',
    url: 'https://share.google/GcrB7MumjSUy8pRvf',
    summaryBn: 'কলিং ভিসা, PLKS ও ইমিগ্রেশন অনুমোদনের বর্তমান অবস্থা যাচাই করুন।',
    summaryEn: 'Verify Calling Visa, PLKS, and Immigration permit status online.',
    keepReadyBn: 'আপনার পাসপোর্ট নম্বর এবং নিয়োগকর্তার রেজিস্ট্রেশন নম্বর সাথে রাখুন।',
    keepReadyEn: 'Keep your Passport Number and Employer Registration / Application Number ready.',
    iconName: 'visa',
    bgImage: cardBgVisa,
    bgScrim: 'bg-gradient-to-br from-[#ECFDF5]/95 via-[#ECFDF5]/80 to-[#ECFDF5]/35 dark:from-[#09291E]/95 dark:via-[#09291E]/82 dark:to-[#09291E]/40',
    colorTheme: {
      card: 'bg-[#ECFDF5] hover:bg-[#E2FAEE] border-[#059669]/35 hover:border-[#059669]/60 [--card-lip:#059669] dark:bg-[#09291E] dark:hover:bg-[#0C3325] dark:border-emerald-500/30 dark:hover:border-emerald-400/55 dark:[--card-lip:#03120D]',
      icon: 'bg-[#065F46] text-[#FDE68A] dark:bg-emerald-800',
      subtitle: 'text-[#065F46] dark:text-emerald-300',
      divider: 'border-[#059669]/15 dark:border-emerald-400/20',
      action: 'text-[#065F46] dark:text-emerald-300',
    },
    steps: [
      {
        bn: 'নিচের বাটনে ক্লিক করে মালয়েশিয়া ইমিগ্রেশনের অফিসিয়াল MyIMMs ওয়েবসাইটে যান।',
        en: 'Tap the button below to open the official Malaysian Immigration MyIMMs portal.',
      },
      {
        bn: 'জাতীয়তা (Warganegara) হিসেবে BANGLADESH নির্বাচন করুন এবং স্পেস ছাড়া পাসপোর্ট নম্বর লিখুন।',
        en: 'Select BANGLADESH as nationality and enter your Passport Number without spaces.',
      },
      {
        bn: 'সিকিউরিটি ক্যাপচা পূরণ করে "Carian" বা "Search" বাটনে ক্লিক করে স্ট্যাটাস (Lulus / Bayar / Cetak) দেখুন।',
        en: 'Complete the security code if shown and click "Carian" / "Search" to view your status.',
      },
    ],
  },
  {
    id: 'calling-visa-check',
    category: 'visa-work',
    titleBn: 'কলিং ভিসা চেক',
    titleEn: 'Calling Visa Check (VDR / MyPASS)',
    portalName: 'MyPASS Immigration & FWCMS',
    domain: 'imigresen-online.imi.gov.my',
    url: 'https://imigresen-online.imi.gov.my/mypass/daftar?semakanStatusPendaftaran',
    secondaryLink: {
      labelBn: 'FWCMS কলিং ভিসা ও eVDR পোর্টাল',
      labelEn: 'FWCMS Calling Visa & eVDR Portal',
      url: 'https://fwcms.com.my/',
      domain: 'fwcms.com.my',
    },
    summaryBn: 'নতুন কর্মীদের কলিং ভিসা (VDR / eVDR) অনুমোদন ও আবেদনের বর্তমান অবস্থা যাচাই করুন।',
    summaryEn: 'Check foreign worker Calling Visa (VDR / eVDR) approval and application status.',
    keepReadyBn: 'পাসপোর্ট নম্বর, নিয়োগকর্তার কোম্পানির রেজিস্ট্রেশন নম্বর এবং VDR / Calling Visa রেফারেন্স নম্বর সাথে রাখুন।',
    keepReadyEn: 'Keep your Passport Number, Employer Registration No., and VDR / Calling Visa reference ready.',
    iconName: 'calling-visa',
    bgImage: cardBgCallingVisa,
    bgScrim: 'bg-gradient-to-br from-[#ECFEFF]/95 via-[#ECFEFF]/80 to-[#ECFEFF]/35 dark:from-[#0A2438]/95 dark:via-[#0A2438]/82 dark:to-[#0A2438]/40',
    colorTheme: {
      card: 'bg-[#ECFEFF] hover:bg-[#CFFAFE]/70 border-[#0891B2]/35 hover:border-[#0891B2]/60 [--card-lip:#0891B2] dark:bg-[#0A2438] dark:hover:bg-[#0E2E47] dark:border-cyan-500/30 dark:hover:border-cyan-400/55 dark:[--card-lip:#04111D]',
      icon: 'bg-[#0E7490] text-white dark:bg-cyan-700',
      subtitle: 'text-[#155E75] dark:text-cyan-300',
      divider: 'border-[#0891B2]/15 dark:border-cyan-400/20',
      action: 'text-[#155E75] dark:text-cyan-300',
    },
    steps: [
      {
        bn: 'নিচের বাটনে ক্লিক করে মালয়েশিয়া ইমিগ্রেশনের MyPASS পোর্টালে (imigresen-online.imi.gov.my) যান।',
        en: 'Tap the button below to open the official Malaysian Immigration MyPASS inquiry portal.',
      },
      {
        bn: 'পাসপোর্ট নম্বর ও নিয়োগকর্তার আবেদন বা রেফারেন্স নম্বর দিয়ে কলিং ভিসা (VDR) আবেদনের অবস্থা অনুসন্ধান করুন।',
        en: 'Enter your Passport Number or application reference to check Calling Visa (VDR) processing status.',
      },
      {
        bn: 'FWCMS-এর মাধ্যমে প্রসেসিং বা eVDR অনুমোদনের তথ্য জানতে নিচের FWCMS পোর্টাল লিংকটি ব্যবহার করুন।',
        en: 'For FWCMS biometric and eVDR updates, you can also check the official FWCMS portal link below.',
      },
    ],
  },
  {
    id: 'tourist-visa-check',
    category: 'visa-work',
    titleBn: 'ট্যুরিস্ট ভিসা চেক',
    titleEn: 'Tourist Visa Check (eVISA)',
    portalName: 'Malaysia eVISA Verification',
    domain: 'share.google',
    url: 'https://share.google/5zPArTRsvnwatQBDg',
    summaryBn: 'মালয়েশিয়া ট্যুরিস্ট বা ই-ভিসার (eVISA) বৈধতা ও স্ট্যাটাস যাচাই করুন।',
    summaryEn: 'Verify Malaysia Tourist Visa / eVISA status and authenticity online.',
    keepReadyBn: 'আপনার পাসপোর্ট নম্বর এবং ই-ভিসা (eVISA) রেফারেন্স / স্টিকার নম্বর সাথে রাখুন।',
    keepReadyEn: 'Keep your Passport Number and eVISA / Visa Reference Number ready.',
    iconName: 'tourist-visa',
    bgImage: cardBgTourist,
    bgScrim: 'bg-gradient-to-br from-[#EFF6FF]/95 via-[#EFF6FF]/80 to-[#EFF6FF]/35 dark:from-[#0F1F3D]/95 dark:via-[#0F1F3D]/82 dark:to-[#0F1F3D]/40',
    colorTheme: {
      card: 'bg-[#EFF6FF] hover:bg-[#E4EEFF] border-[#2563EB]/35 hover:border-[#2563EB]/60 [--card-lip:#2563EB] dark:bg-[#0F1F3D] dark:hover:bg-[#14284E] dark:border-blue-500/30 dark:hover:border-blue-400/55 dark:[--card-lip:#060E1F]',
      icon: 'bg-[#1D4ED8] text-white dark:bg-blue-700',
      subtitle: 'text-[#1E40AF] dark:text-blue-300',
      divider: 'border-[#2563EB]/15 dark:border-blue-400/20',
      action: 'text-[#1E40AF] dark:text-blue-300',
    },
    steps: [
      {
        bn: 'নিচের বাটনে ক্লিক করে ট্যুরিস্ট ভিসা (eVISA) যাচাই করার অফিসিয়াল পোর্টালে যান।',
        en: 'Tap the button below to open the Tourist Visa / eVISA verification portal.',
      },
      {
        bn: 'আপনার পাসপোর্ট নম্বর এবং ভিসা স্টিকার/রেফারেন্স নম্বর সঠিকভাবে লিখুন।',
        en: 'Enter your Passport Number and Visa / eVISA reference number carefully.',
      },
      {
        bn: 'ক্যাপচা বা নিরাপত্তা কোড পূরণ করে ভিসার বর্তমান স্ট্যাটাস ও মেয়াদ দেখে নিন।',
        en: 'Complete any verification code and submit to view your Tourist Visa status.',
      },
    ],
  },
  {
    id: 'cidb-check',
    category: 'visa-work',
    titleBn: 'CIDB গ্রিন কার্ড চেক',
    titleEn: 'CIDB Green Card Check',
    portalName: 'CIMS CIDB Malaysia',
    domain: 'share.google',
    url: 'https://share.google/TjUUFg99EbH4swBa2',
    summaryBn: 'নির্মাণ কর্মীদের CIDB গ্রিন কার্ডের মেয়াদ ও নিবন্ধন তথ্য যাচাই করুন।',
    summaryEn: 'Check construction worker Green Card validity and registration details.',
    keepReadyBn: 'আপনার পাসপোর্ট নম্বর অথবা CIDB কার্ড নম্বর সাথে রাখুন।',
    keepReadyEn: 'Keep your Passport Number or CIDB Registration Number ready.',
    iconName: 'cidb',
    bgImage: cardBgCidb,
    bgScrim: 'bg-gradient-to-br from-[#FFFBEB]/95 via-[#FFFBEB]/80 to-[#FFFBEB]/35 dark:from-[#271C0B]/95 dark:via-[#271C0B]/82 dark:to-[#271C0B]/40',
    colorTheme: {
      card: 'bg-[#FFFBEB] hover:bg-[#FEF3C7]/70 border-[#D97706]/35 hover:border-[#D97706]/60 [--card-lip:#D97706] dark:bg-[#271C0B] dark:hover:bg-[#33240E] dark:border-amber-500/30 dark:hover:border-amber-400/55 dark:[--card-lip:#140E04]',
      icon: 'bg-[#B45309] text-white dark:bg-amber-700',
      subtitle: 'text-[#92400E] dark:text-amber-300',
      divider: 'border-[#D97706]/15 dark:border-amber-400/20',
      action: 'text-[#92400E] dark:text-amber-300',
    },
    steps: [
      {
        bn: 'অফিসিয়াল CIMS CIDB পোর্টালে প্রবেশ করে "Semakan / Search" মেনুতে যান।',
        en: 'Open the official CIMS CIDB portal and go to the "Semakan / Search" section.',
      },
      {
        bn: '"Personel Binaan (Construction Personnel)" অপশন বেছে নিন।',
        en: 'Select "Personel Binaan" (Construction Personnel) verification.',
      },
      {
        bn: 'আপনার পাসপোর্ট নম্বর লিখে অনুসন্ধান করুন এবং কার্ডের মেয়াদ ও ক্যাটাগরি যাচাই করুন।',
        en: 'Enter your Passport Number to check Green Card expiry date and trade category.',
      },
    ],
  },
  {
    id: 'fomema-check',
    category: 'passport-health',
    titleBn: 'FOMEMA মেডিকেল চেক',
    titleEn: 'FOMEMA Medical Check',
    portalName: 'FOMEMA Official Portal',
    domain: 'share.google',
    url: 'https://share.google/fLGOcdzpuOjm2uQQl',
    summaryBn: 'বিদেশি কর্মীদের মেডিকেল রিপোর্ট (FIT / UNFIT) এবং স্ট্যাটাস দেখুন।',
    summaryEn: 'Verify foreign worker medical examination status (FIT / UNFIT).',
    keepReadyBn: 'পাসপোর্ট নম্বর এবং FOMEMA ওয়ার্কার কোড বা রশিদ সাথে রাখুন।',
    keepReadyEn: 'Keep your Passport Number and Worker Code / FOMEMA registration slip ready.',
    iconName: 'fomema',
    bgImage: cardBgFomema,
    bgScrim: 'bg-gradient-to-br from-[#F0FDFA]/95 via-[#F0FDFA]/80 to-[#F0FDFA]/35 dark:from-[#0A2A27]/95 dark:via-[#0A2A27]/82 dark:to-[#0A2A27]/40',
    colorTheme: {
      card: 'bg-[#F0FDFA] hover:bg-[#CCFBF1]/60 border-[#0D9488]/35 hover:border-[#0D9488]/60 [--card-lip:#0D9488] dark:bg-[#0A2A27] dark:hover:bg-[#0E3632] dark:border-teal-500/30 dark:hover:border-teal-400/55 dark:[--card-lip:#041413]',
      icon: 'bg-[#0F766E] text-white dark:bg-teal-700',
      subtitle: 'text-[#0F766E] dark:text-teal-300',
      divider: 'border-[#0D9488]/15 dark:border-teal-400/20',
      action: 'text-[#0F766E] dark:text-teal-300',
    },
    steps: [
      {
        bn: 'FOMEMA পোর্টালে গিয়ে "Check Worker Status" বা "Semakan Status Pekerja" অপশনে ক্লিক করুন।',
        en: 'Open the FOMEMA portal and choose "Check Worker Status".',
      },
      {
        bn: 'পাসপোর্ট নম্বর এবং দেশ (Bangladesh) সঠিকভাবে ইনপুট দিন।',
        en: 'Enter your Passport Number and select Country (Bangladesh).',
      },
      {
        bn: 'মেডিকেল রেজাল্ট FIT হয়েছে কিনা এবং ইমিগ্রেশনে পাঠানো হয়েছে কিনা তা দেখে নিন।',
        en: 'Confirm whether your medical status is FIT and transmitted to Immigration.',
      },
    ],
  },
  {
    id: 'passport-check',
    category: 'passport-health',
    titleBn: 'পাসপোর্ট স্ট্যাটাস চেক',
    titleEn: 'Bangladesh Passport Check',
    portalName: 'Bangladesh e-Passport & High Commission',
    domain: 'epassport.gov.bd',
    url: 'https://www.epassport.gov.bd/authorization/application-status',
    secondaryLink: {
      labelBn: 'বাংলাদেশ হাইকমিশন কুয়ালালামপুর ওয়েবসাইট',
      labelEn: 'Bangladesh High Commission KL Portal',
      url: 'https://kualalumpur.mofa.gov.bd/',
      domain: 'kualalumpur.mofa.gov.bd',
    },
    summaryBn: 'বাংলাদেশ ই-পাসপোর্ট আবেদন ও কুয়ালালামপুর হাইকমিশনের ডেলিভারি তথ্য দেখুন।',
    summaryEn: 'Track Bangladesh e-Passport printing and High Commission KL collection status.',
    keepReadyBn: 'আবেদন আইডি (Application ID / OID) এবং জন্মতারিখ সাথে রাখুন।',
    keepReadyEn: 'Keep your Application ID (OID) / Delivery Slip and Date of Birth ready.',
    iconName: 'passport',
    bgImage: cardBgPassport,
    bgScrim: 'bg-gradient-to-br from-[#EEF2FF]/95 via-[#EEF2FF]/80 to-[#EEF2FF]/35 dark:from-[#171C3A]/95 dark:via-[#171C3A]/82 dark:to-[#171C3A]/40',
    colorTheme: {
      card: 'bg-[#EEF2FF] hover:bg-[#E0E7FF]/75 border-[#4F46E5]/35 hover:border-[#4F46E5]/60 [--card-lip:#4F46E5] dark:bg-[#171C3A] dark:hover:bg-[#1E244B] dark:border-indigo-500/30 dark:hover:border-indigo-400/55 dark:[--card-lip:#0A0D1E]',
      icon: 'bg-[#3730A3] text-white dark:bg-indigo-700',
      subtitle: 'text-[#3730A3] dark:text-indigo-300',
      divider: 'border-[#4F46E5]/15 dark:border-indigo-400/20',
      action: 'text-[#3730A3] dark:text-indigo-300',
    },
    steps: [
      {
        bn: 'আপনার ডেলিভারি স্লিপে থাকা Application ID (OID) এবং জন্মতারিখ হাতের কাছে রাখুন।',
        en: 'Keep your Application ID (OID) from the delivery slip and Date of Birth ready.',
      },
      {
        bn: 'ই-পাসপোর্ট স্ট্যাটাস পেজে গিয়ে Application ID ও জন্মতারিখ দিয়ে ক্যাপচা পূরণ করুন।',
        en: 'Enter your Application ID, Date of Birth, and complete the captcha on the e-Passport portal.',
      },
      {
        bn: 'কুয়ালালামপুর হাইকমিশনের পাসপোর্ট সংগ্রহের তালিকা ও নোটিশ দেখতে নিচের হাইকমিশন লিংক ব্যবহার করুন।',
        en: 'You can also visit the Bangladesh High Commission KL website for MRP/e-Passport collection notices.',
      },
    ],
  },
  {
    id: 'flight-ticket-check',
    category: 'passport-health',
    titleBn: 'বিমানের টিকেট চেক (BD ↔ MY)',
    titleEn: 'Flight Ticket Check (Bangladesh ↔ Malaysia)',
    portalName: 'Airlines Manage Booking',
    domain: 'Biman · US-Bangla · AirAsia · MAS · Batik',
    url: 'https://fo-usba.ttinteractive.com/Zenith/FrontOffice/usbangla/Home/FindBooking',
    summaryBn: 'বাংলাদেশগামী ও বাংলাদেশ থেকে আগমনকারী বিমানের টিকেট (PNR) সরাসরি চেক করুন।',
    summaryEn: 'Check ticket status & PNR directly for flights to and from Bangladesh.',
    keepReadyBn: 'আপনার টিকেটের ৬-অক্ষরের বুকিং রেফারেন্স (PNR) এবং পাসপোর্ট অনুযায়ী নামের শেষ অংশ (Last Name) সাথে রাখুন।',
    keepReadyEn: 'Keep your 6-character Booking Reference (PNR) and Last Name (as on passport) ready.',
    iconName: 'flight-ticket',
    bgImage: cardBgFlight,
    bgScrim: 'bg-gradient-to-br from-[#F5F3FF]/95 via-[#F5F3FF]/78 to-[#F5F3FF]/30 dark:from-[#211538]/95 dark:via-[#211538]/82 dark:to-[#211538]/40',
    colorTheme: {
      card: 'bg-[#F5F3FF] hover:bg-[#EDE9FE]/80 border-[#7C3AED]/35 hover:border-[#7C3AED]/60 [--card-lip:#7C3AED] dark:bg-[#211538] dark:hover:bg-[#2B1B4A] dark:border-violet-500/30 dark:hover:border-violet-400/55 dark:[--card-lip:#10091E]',
      icon: 'bg-[#6D28D9] text-white dark:bg-violet-700',
      subtitle: 'text-[#5B21B6] dark:text-violet-300',
      divider: 'border-[#7C3AED]/15 dark:border-violet-400/20',
      action: 'text-[#5B21B6] dark:text-violet-300',
    },
    airlineLinks: [
      {
        nameBn: 'বিমান বাংলাদেশ এয়ারলাইন্স',
        nameEn: 'Biman Bangladesh Airlines · Manage My Trip',
        routeHint: 'DAC ↔ KUL',
        domain: 'biman-airlines.com',
        url: 'https://www.biman-airlines.com/#flight#check-in',
      },
      {
        nameBn: 'ইউএস-বাংলা এয়ারলাইন্স',
        nameEn: 'US-Bangla Airlines · Find Booking (PNR)',
        routeHint: 'DAC ↔ KUL',
        domain: 'usbair.com',
        url: 'https://fo-usba.ttinteractive.com/Zenith/FrontOffice/usbangla/Home/FindBooking',
      },
      {
        nameBn: 'এয়ারএশিয়া (AirAsia)',
        nameEn: 'AirAsia · Check Booking & Web Check-In',
        routeHint: 'DAC ↔ KUL',
        domain: 'airasia.com',
        url: 'https://www.airasia.com/check-in/en/gb',
      },
      {
        nameBn: 'মালয়েশিয়া এয়ারলাইন্স',
        nameEn: 'Malaysia Airlines · My Booking',
        routeHint: 'DAC ↔ KUL',
        domain: 'malaysiaairlines.com',
        url: 'https://www.malaysiaairlines.com/my/en/home.html#manage-booking',
      },
      {
        nameBn: 'বাটিক এয়ার মালয়েশিয়া',
        nameEn: 'Batik Air Malaysia · Manage Booking',
        routeHint: 'DAC ↔ KUL',
        domain: 'mb.batikair.com.my',
        url: 'https://mb.batikair.com.my/manage-booking/login',
      },
    ],
    steps: [
      {
        bn: 'আপনার টিকেটে থাকা এয়ারলাইন্সটির নাম নির্বাচন করুন (যেমন: Biman, US-Bangla, AirAsia, Malaysia Airlines বা Batik Air)।',
        en: 'Select the airline shown on your flight ticket below.',
      },
      {
        bn: 'টিকেট চেক পেজ ওপেন হলে "Manage Booking / Manage My Trip" অপশনে আপনার PNR কোড এবং Last Name লিখুন।',
        en: 'On the airline Manage Booking page, enter your PNR code and Last Name.',
      },
      {
        bn: 'ফ্লাইটের তারিখ, সময়, ব্যাগেজ ও কনফার্মেশন স্ট্যাটাস (Confirmed) সরাসরি মিলিয়ে নিন।',
        en: 'Verify your departure date, flight time, baggage allowance, and Confirmed status.',
      },
    ],
  },
  {
    id: 'nid-card-check',
    category: 'passport-health',
    titleBn: 'NID Card (এনআইডি কার্ড)',
    titleEn: 'NID Card (National ID)',
    portalName: 'Bangladesh NID Services',
    domain: 'services.nidw.gov.bd',
    url: 'https://share.google/TwZK0EdiUyFwKAfMQ',
    summaryBn: 'জাতীয় পরিচয়পত্র (NID Card) অনলাইন সেবা, তথ্য যাচাই ও কার্ড ডাউনলোড করুন।',
    summaryEn: 'Access Bangladesh National ID (NID Card) verification and online services.',
    keepReadyBn: 'আপনার ১০ বা ১৭ ডিজিটের এনআইডি (NID) নম্বর, জন্মতারিখ ও নিবন্ধিত মোবাইল নম্বর সাথে রাখুন।',
    keepReadyEn: 'Keep your 10 or 17-digit NID Number, Date of Birth, and registered mobile number ready.',
    iconName: 'nid-card',
    bgImage: cardBgNid,
    bgScrim: 'bg-gradient-to-br from-[#F0F9FF]/95 via-[#F0F9FF]/80 to-[#F0F9FF]/35 dark:from-[#0B2239]/95 dark:via-[#0B2239]/82 dark:to-[#0B2239]/40',
    colorTheme: {
      card: 'bg-[#F0F9FF] hover:bg-[#E0F2FE] border-[#0284C7]/35 hover:border-[#0284C7]/60 [--card-lip:#0284C7] dark:bg-[#0B2239] dark:hover:bg-[#0F2C49] dark:border-sky-500/30 dark:hover:border-sky-400/55 dark:[--card-lip:#04101D]',
      icon: 'bg-[#0369A1] text-white dark:bg-sky-700',
      subtitle: 'text-[#075985] dark:text-sky-300',
      divider: 'border-[#0284C7]/15 dark:border-sky-400/20',
      action: 'text-[#075985] dark:text-sky-300',
    },
    steps: [
      {
        bn: 'নিচের বাটনে ক্লিক করে বাংলাদেশ নির্বাচন কমিশনের NID অফিসিয়াল পোর্টালে যান।',
        en: 'Tap the button below to open the official Bangladesh Election Commission NID portal.',
      },
      {
        bn: 'আপনার এনআইডি নম্বর বা ভোটার স্লিপ নম্বর ও জন্মতারিখ দিয়ে অ্যাকাউন্টে লগইন বা রেজিস্ট্রেশন করুন।',
        en: 'Log in or register using your NID / Voter Form Number and Date of Birth.',
      },
      {
        bn: 'তথ্য যাচাই শেষে আপনার ডিজিটাল এনআইডি কার্ড (NID Card) কপি দেখুন বা ডাউনলোড করুন।',
        en: 'Verify your details and download or review your NID card copy online.',
      },
    ],
  },
  {
    id: 'birth-certificate-check',
    category: 'passport-health',
    titleBn: 'Birth Certificate (জন্ম নিবন্ধন)',
    titleEn: 'Birth Certificate Verification',
    portalName: 'BDRIS e-Verify Bangladesh',
    domain: 'everify.bdris.gov.bd',
    url: 'https://share.google/Ydev8sm3CNdARiDKo',
    summaryBn: '১৭-ডিজিটের জন্ম নিবন্ধন নম্বর দিয়ে আপনার জন্ম সনদ অনলাইনে যাচাই করুন।',
    summaryEn: 'Verify Bangladesh Birth Certificate authenticity online using your 17-digit registration number.',
    keepReadyBn: 'আপনার ১৭-ডিজিটের জন্ম নিবন্ধন নম্বর এবং সনদে থাকা সঠিক জন্মতারিখ সাথে রাখুন।',
    keepReadyEn: 'Keep your 17-digit Birth Registration Number and Date of Birth ready.',
    iconName: 'birth-certificate',
    bgImage: cardBgBirthCert,
    bgScrim: 'bg-gradient-to-br from-[#F7FEE7]/95 via-[#F7FEE7]/80 to-[#F7FEE7]/35 dark:from-[#18290C]/95 dark:via-[#18290C]/82 dark:to-[#18290C]/40',
    colorTheme: {
      card: 'bg-[#F7FEE7] hover:bg-[#ECFCCB]/85 border-[#65A30D]/35 hover:border-[#65A30D]/60 [--card-lip:#65A30D] dark:bg-[#18290C] dark:hover:bg-[#203610] dark:border-lime-500/30 dark:hover:border-lime-400/55 dark:[--card-lip:#0B1405]',
      icon: 'bg-[#4D7C0F] text-white dark:bg-lime-700',
      subtitle: 'text-[#3F6212] dark:text-lime-300',
      divider: 'border-[#65A30D]/15 dark:border-lime-400/20',
      action: 'text-[#3F6212] dark:text-lime-300',
    },
    steps: [
      {
        bn: 'নিচের বাটনে ক্লিক করে জন্ম ও মৃত্যু নিবন্ধনের অফিসিয়াল যাচাই পোর্টালে (everify.bdris.gov.bd) যান।',
        en: 'Tap the button below to open the official BDRIS Birth Certificate verification portal.',
      },
      {
        bn: 'নির্ধারিত ঘরে ১৭-ডিজিটের জন্ম নিবন্ধন নম্বর (Birth Registration Number) এবং জন্মতারিখ লিখুন।',
        en: 'Enter your 17-digit Birth Registration Number and Date of Birth in the form.',
      },
      {
        bn: 'নিরাপত্তা ক্যাপচা উত্তর দিয়ে "Search" বাটনে ক্লিক করে আপনার জন্ম সনদের সঠিকতা যাচাই করুন।',
        en: 'Solve the verification captcha and click "Search" to confirm your Birth Certificate record.',
      },
    ],
  },
  {
    id: 'health-insurance',
    category: 'passport-health',
    titleBn: 'স্বাস্থ্য, RT-PCR ও বীমা তথ্য',
    titleEn: 'Health, RT-PCR & Insurance Info',
    portalName: 'PERKESO (SOCSO) & MOH Malaysia',
    domain: 'perkeso.gov.my',
    url: 'https://www.perkeso.gov.my/',
    secondaryLink: {
      labelBn: 'মালয়েশিয়া স্বাস্থ্য মন্ত্রণালয় (MOH)',
      labelEn: 'Ministry of Health Malaysia (MOH)',
      url: 'https://www.moh.gov.my/',
      domain: 'moh.gov.my',
    },
    summaryBn: 'বিদেশি কর্মীদের PERKESO (SOCSO), SPIKPA হাসপাতাল বীমা ও স্বাস্থ্য সেবা নির্দেশিকা।',
    summaryEn: 'Foreign worker PERKESO (SOCSO), SPIKPA hospitalisation insurance & health screening links.',
    keepReadyBn: 'আপনার পাসপোর্ট নম্বর, নিয়োগকর্তার নাম ও SPIKPA / SOCSO নম্বর সাথে রাখুন।',
    keepReadyEn: 'Keep your Passport Number, Employer details, and SPIKPA / SOCSO reference ready.',
    iconName: 'health',
    bgScrim: 'bg-gradient-to-br from-[#FFF1F2]/92 via-[#FFF1F2]/75 to-transparent dark:from-[#2D1119]/92 dark:via-[#2D1119]/75 dark:to-transparent',
    backdropType: 'health',
    colorTheme: {
      card: 'bg-[#FFF1F2] hover:bg-[#FFE4E6]/75 border-[#E11D48]/35 hover:border-[#E11D48]/60 [--card-lip:#E11D48] dark:bg-[#2D1119] dark:hover:bg-[#3A1620] dark:border-rose-500/30 dark:hover:border-rose-400/55 dark:[--card-lip:#17070C]',
      icon: 'bg-[#BE123C] text-white dark:bg-rose-700',
      subtitle: 'text-[#9F1239] dark:text-rose-300',
      divider: 'border-[#E11D48]/15 dark:border-rose-400/20',
      action: 'text-[#9F1239] dark:text-rose-300',
    },
    steps: [
      {
        bn: 'মালয়েশিয়ায় বৈধ বিদেশি কর্মীরা কর্মক্ষেত্রে দুর্ঘটনার জন্য PERKESO (SOCSO) সুবিধার আওতাভুক্ত।',
        en: 'Documented foreign workers in Malaysia are covered under PERKESO (SOCSO) for workplace injury.',
      },
      {
        bn: 'হাসপাতালে ভর্তির খরচের জন্য SPIKPA (বিদেশি কর্মী স্বাস্থ্য বীমা) কার্ড বা পলিসি নম্বর সংরক্ষণ করুন।',
        en: 'Keep your SPIKPA (Foreign Worker Hospitalisation Insurance) policy number for government hospitals.',
      },
      {
        bn: 'RT-PCR বা স্বাস্থ্য পরীক্ষার প্রয়োজনে অনুমোদিত Klinik Kesihatan বা FOMEMA প্যানেল ক্লিনিক ব্যবহার করুন।',
        en: 'For RT-PCR or medical screening, visit a licensed Klinik Kesihatan or MOH-approved clinic.',
      },
    ],
  },
  {
    id: 'emergency-numbers',
    category: 'visa-work',
    titleBn: 'মালয়েশিয়া জরুরি নম্বর',
    titleEn: 'Malaysia Emergency Numbers',
    portalName: 'Direct Click-to-Call Helplines',
    domain: '999 · High Commission KL · JTKSM',
    url: 'tel:999',
    summaryBn: 'পুলিশ, অ্যাম্বুলেন্স (৯৯৯), বাংলাদেশ হাইকমিশন ও শ্রম বিভাগে সরাসরি কল করুন।',
    summaryEn: 'Direct click-to-call buttons for Police/Ambulance (999), High Commission KL & Labour Dept.',
    keepReadyBn: 'জরুরি কলে কথা বলার সময় আপনার সঠিক অবস্থান (Location) এবং পাসপোর্টের ছবি প্রস্তুত রাখুন।',
    keepReadyEn: 'Before calling, keep your exact address/location and passport copy ready.',
    iconName: 'emergency',
    bgScrim: 'bg-gradient-to-br from-[#FEF2F2]/92 via-[#FEF2F2]/75 to-transparent dark:from-[#2D1214]/92 dark:via-[#2D1214]/75 dark:to-transparent',
    backdropType: 'emergency',
    colorTheme: {
      card: 'bg-[#FEF2F2] hover:bg-[#FEE2E2]/75 border-[#DC2626]/35 hover:border-[#DC2626]/60 [--card-lip:#DC2626] dark:bg-[#2D1214] dark:hover:bg-[#3B171A] dark:border-red-500/30 dark:hover:border-red-400/55 dark:[--card-lip:#170809]',
      icon: 'bg-[#B91C1C] text-white dark:bg-red-700',
      subtitle: 'text-[#991B1B] dark:text-red-300',
      divider: 'border-[#DC2626]/15 dark:border-red-400/20',
      action: 'text-[#991B1B] dark:text-red-300',
    },
    isEmergencyCard: true,
    steps: [
      {
        bn: 'যেকোনো জীবন-সংশয়, পুলিশ বা অ্যাম্বুলেন্স সহায়তার জন্য সরাসরি 999 নম্বরে কল করুন।',
        en: 'Dial 999 immediately for Police, Ambulance, or life-threatening emergencies in Malaysia.',
      },
      {
        bn: 'পাসপোর্ট, কনস্যুলার সেবা বা প্রবাসী সহায়তার জন্য কুয়ালালামপুর বাংলাদেশ হাইকমিশনে কল করুন।',
        en: 'Contact the Bangladesh High Commission in Kuala Lumpur (+603-2604 0946) for consular support.',
      },
      {
        bn: 'বেতন বকেয়া বা শ্রম সংক্রান্ত অভিযোগের জন্য মালয়েশিয়া শ্রম বিভাগে (JTKSM) যোগাযোগ করুন।',
        en: 'Contact the Labour Department (JTKSM) for unpaid wages or workplace rights complaints.',
      },
    ],
  },
];

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    id: 'my-999',
    titleBn: 'পুলিশ ও অ্যাম্বুলেন্স (জরুরি)',
    titleEn: 'Malaysia Police & Ambulance',
    subtitleBn: 'সারা মালয়েশিয়ায় ২৪ ঘণ্টা জরুরি সহায়তা (MERS 999)',
    subtitleEn: '24/7 Nationwide Emergency Response (MERS 999)',
    phoneDisplay: '999',
    phoneHref: 'tel:999',
    hoursText: '24 Hours · Toll-Free',
    priority: 'critical',
    backdropType: 'emergency',
    cardTheme: 'bg-[#FEF2F2] border-[#DC2626]/35 [--card-lip:#DC2626] dark:bg-[#2D1214] dark:border-red-500/30 dark:[--card-lip:#170809]',
    buttonTheme: 'bg-[#991B1B] hover:bg-[#7F1D1D] text-white dark:bg-red-700 dark:hover:bg-red-600',
  },
  {
    id: 'bd-high-commission',
    titleBn: 'বাংলাদেশ হাইকমিশন, কুয়ালালামপুর',
    titleEn: 'Bangladesh High Commission, Kuala Lumpur',
    subtitleBn: 'কনস্যুলার, পাসপোর্ট ও প্রবাসী কল্যাণ শাখা',
    subtitleEn: 'Consular, Passport & Labour Welfare Wing',
    phoneDisplay: '+603-2604 0946',
    phoneHref: 'tel:+60326040946',
    hoursText: 'Mon–Fri · 9:00 AM – 5:00 PM',
    address: 'No. 5B & 5C, Jalan Sultan Yahya Petra, 54100 Kuala Lumpur',
    priority: 'embassy',
    portalUrl: 'https://kualalumpur.mofa.gov.bd/',
    portalDomain: 'kualalumpur.mofa.gov.bd',
    backdropType: 'embassy',
    cardTheme: 'bg-[#ECFDF5] border-[#059669]/35 [--card-lip:#059669] dark:bg-[#09291E] dark:border-emerald-500/30 dark:[--card-lip:#03120D]',
    buttonTheme: 'bg-[#065F46] hover:bg-[#064E3B] text-white dark:bg-emerald-700 dark:hover:bg-emerald-600',
  },
  {
    id: 'jtksm-labour',
    titleBn: 'মালয়েশিয়া শ্রম বিভাগ (JTKSM)',
    titleEn: 'Department of Labour Peninsular Malaysia',
    subtitleBn: 'বেতন বকেয়া, কাজের সময় ও কর্মক্ষেত্রের অভিযোগ',
    subtitleEn: 'Salary disputes, working hours & labour complaints',
    phoneDisplay: '+603-8886 5000',
    phoneHref: 'tel:+60388865000',
    hoursText: 'Mon–Fri · 8:00 AM – 5:00 PM',
    address: 'Level 5, Block D3, Complex D, 62530 Putrajaya',
    priority: 'labour',
    portalUrl: 'https://jtksm.mohr.gov.my/',
    portalDomain: 'jtksm.mohr.gov.my',
    backdropType: 'labour',
    cardTheme: 'bg-[#FFFBEB] border-[#D97706]/35 [--card-lip:#D97706] dark:bg-[#271C0B] dark:border-amber-500/30 dark:[--card-lip:#140E04]',
    buttonTheme: 'bg-[#92400E] hover:bg-[#78350F] text-white dark:bg-amber-700 dark:hover:bg-amber-600',
  },
  {
    id: 'my-994-bomba',
    titleBn: 'ফায়ার সার্ভিস ও উদ্ধার (Bomba)',
    titleEn: 'Fire & Rescue Department (Bomba)',
    subtitleBn: 'অগ্নিকাণ্ড ও দুর্ঘটনায় জরুরি উদ্ধার সহায়তা',
    subtitleEn: '24/7 Fire & Rescue Emergency',
    phoneDisplay: '994',
    phoneHref: 'tel:994',
    hoursText: '24 Hours · Toll-Free',
    priority: 'critical',
    backdropType: 'fire',
    cardTheme: 'bg-[#FFF7ED] border-[#EA580C]/35 [--card-lip:#EA580C] dark:bg-[#2A160B] dark:border-orange-500/30 dark:[--card-lip:#140A04]',
    buttonTheme: 'bg-[#C2410C] hover:bg-[#9A3412] text-white dark:bg-orange-700 dark:hover:bg-orange-600',
  },
  {
    id: 'imi-hotline',
    titleBn: 'মালয়েশিয়া ইমিগ্রেশন কল সেন্টার (MyGCC)',
    titleEn: 'Immigration Malaysia Call Centre (MyGCC)',
    subtitleBn: 'ভিসা ও ইমিগ্রেশন সাধারণ জিজ্ঞাসা',
    subtitleEn: 'General Visa & Immigration Inquiries',
    phoneDisplay: '+603-8000 8000',
    phoneHref: 'tel:+60380008000',
    hoursText: 'Mon–Fri · 8:00 AM – 5:00 PM',
    priority: 'labour',
    backdropType: 'immigration',
    cardTheme: 'bg-[#EFF6FF] border-[#2563EB]/35 [--card-lip:#2563EB] dark:bg-[#0F1F3D] dark:border-blue-500/30 dark:[--card-lip:#060E1F]',
    buttonTheme: 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white dark:bg-blue-700 dark:hover:bg-blue-600',
  },
];

export const DOCUMENT_CHECKLIST = [
  {
    bn: 'পাসপোর্টের প্রথম পৃষ্ঠা ও বর্তমান ভিসা (PLKS) স্টিকারের পরিষ্কার ছবি মোবাইলে সংরক্ষণ করুন।',
    en: 'Keep clear photos of your Passport bio-page and current Visa (PLKS) sticker.',
  },
  {
    bn: 'নিয়োগকর্তার কোম্পানির নাম, ঠিকানা এবং এইচআর/সুপারভাইজারের ফোন নম্বর লিখে রাখুন।',
    en: 'Save your employer company name, address, and HR/supervisor phone number.',
  },
  {
    bn: 'FOMEMA মেডিকেল রশিদ, CIDB গ্রিন কার্ড ও PERKESO (SOCSO) নম্বর নিরাপদে সংরক্ষণ করুন।',
    en: 'Keep copies of your FOMEMA receipt, CIDB Green Card, and PERKESO (SOCSO) ID.',
  },
  {
    bn: 'যেকোনো ফি বা ভিসা নবায়নের আগে সরাসরি অফিসিয়াল .gov.my পোর্টালে আপনার স্ট্যাটাস যাচাই করুন।',
    en: 'Always verify your status directly on official .gov.my portals before paying any agent.',
  },
];

export interface AirlinePortal {
  id: string;
  code: string;
  nameBn: string;
  nameEn: string;
  actionBn: string;
  actionEn: string;
  routeHint: string;
  domain: string;
  url: string;
  bgImage: string;
  bgScrim: string;
  imgClassName: string;
  colorTheme: {
    card: string;
    icon: string;
    subtitle: string;
    divider: string;
    action: string;
  };
}

export const AIRLINE_TICKET_PORTALS: AirlinePortal[] = [
  {
    id: 'biman',
    code: 'BG',
    nameBn: 'বিমান বাংলাদেশ এয়ারলাইন্স',
    nameEn: 'Biman Bangladesh Airlines',
    actionBn: 'ম্যানেজ ট্রিপ / চেক-ইন',
    actionEn: 'Manage My Trip & Check-In',
    routeHint: 'DAC ↔ KUL',
    domain: 'biman-airlines.com',
    url: 'https://www.biman-airlines.com/#flight#check-in',
    bgImage: cardBgFlight,
    bgScrim: 'bg-gradient-to-br from-[#ECFDF5]/95 via-[#ECFDF5]/80 to-[#ECFDF5]/35 dark:from-[#09291E]/95 dark:via-[#09291E]/82 dark:to-[#09291E]/40',
    imgClassName: 'object-cover object-right',
    colorTheme: {
      card: 'bg-[#ECFDF5] hover:bg-[#E2FAEE] border-[#059669]/35 hover:border-[#059669]/60 [--card-lip:#059669] dark:bg-[#09291E] dark:hover:bg-[#0C3325] dark:border-emerald-500/30 dark:hover:border-emerald-400/55 dark:[--card-lip:#03120D]',
      icon: 'bg-[#065F46] text-[#FDE68A]',
      subtitle: 'text-[#065F46] dark:text-emerald-300',
      divider: 'border-[#059669]/15 dark:border-emerald-400/20',
      action: 'text-[#065F46] dark:text-emerald-300',
    },
  },
  {
    id: 'us-bangla',
    code: 'BS',
    nameBn: 'ইউএস-বাংলা এয়ারলাইন্স',
    nameEn: 'US-Bangla Airlines',
    actionBn: 'সরাসরি PNR টিকেট চেক',
    actionEn: 'Direct Find Booking (PNR)',
    routeHint: 'DAC ↔ KUL',
    domain: 'usbair.com',
    url: 'https://fo-usba.ttinteractive.com/Zenith/FrontOffice/usbangla/Home/FindBooking',
    bgImage: cardBgFlight,
    bgScrim: 'bg-gradient-to-br from-[#EFF6FF]/95 via-[#EFF6FF]/80 to-[#EFF6FF]/35 dark:from-[#0F1F3D]/95 dark:via-[#0F1F3D]/82 dark:to-[#0F1F3D]/40',
    imgClassName: 'object-cover object-center',
    colorTheme: {
      card: 'bg-[#EFF6FF] hover:bg-[#E4EEFF] border-[#2563EB]/35 hover:border-[#2563EB]/60 [--card-lip:#2563EB] dark:bg-[#0F1F3D] dark:hover:bg-[#14284E] dark:border-blue-500/30 dark:hover:border-blue-400/55 dark:[--card-lip:#060E1F]',
      icon: 'bg-[#1D4ED8] text-white',
      subtitle: 'text-[#1E40AF] dark:text-blue-300',
      divider: 'border-[#2563EB]/15 dark:border-blue-400/20',
      action: 'text-[#1E40AF] dark:text-blue-300',
    },
  },
  {
    id: 'airasia',
    code: 'AK',
    nameBn: 'এয়ারএশিয়া (AirAsia)',
    nameEn: 'AirAsia',
    actionBn: 'বুকিং ও ওয়েব চেক-ইন',
    actionEn: 'Check Booking & Check-In',
    routeHint: 'DAC ↔ KUL',
    domain: 'airasia.com',
    url: 'https://www.airasia.com/check-in/en/gb',
    bgImage: cardBgFlight,
    bgScrim: 'bg-gradient-to-br from-[#FEF2F2]/95 via-[#FEF2F2]/80 to-[#FEF2F2]/35 dark:from-[#2D1214]/95 dark:via-[#2D1214]/82 dark:to-[#2D1214]/40',
    imgClassName: 'object-cover object-bottom',
    colorTheme: {
      card: 'bg-[#FEF2F2] hover:bg-[#FEE2E2]/75 border-[#DC2626]/35 hover:border-[#DC2626]/60 [--card-lip:#DC2626] dark:bg-[#2D1214] dark:hover:bg-[#3B171A] dark:border-red-500/30 dark:hover:border-red-400/55 dark:[--card-lip:#170809]',
      icon: 'bg-[#B91C1C] text-white',
      subtitle: 'text-[#991B1B] dark:text-red-300',
      divider: 'border-[#DC2626]/15 dark:border-red-400/20',
      action: 'text-[#991B1B] dark:text-red-300',
    },
  },
  {
    id: 'malaysia-airlines',
    code: 'MH',
    nameBn: 'মালয়েশিয়া এয়ারলাইন্স',
    nameEn: 'Malaysia Airlines',
    actionBn: 'ম্যানেজ বুকিং (My Booking)',
    actionEn: 'Manage Booking',
    routeHint: 'DAC ↔ KUL',
    domain: 'malaysiaairlines.com',
    url: 'https://www.malaysiaairlines.com/my/en/home.html#manage-booking',
    bgImage: cardBgFlight,
    bgScrim: 'bg-gradient-to-br from-[#EEF2FF]/95 via-[#EEF2FF]/80 to-[#EEF2FF]/35 dark:from-[#171C3A]/95 dark:via-[#171C3A]/82 dark:to-[#171C3A]/40',
    imgClassName: 'object-cover object-right-bottom',
    colorTheme: {
      card: 'bg-[#EEF2FF] hover:bg-[#E0E7FF]/75 border-[#4F46E5]/35 hover:border-[#4F46E5]/60 [--card-lip:#4F46E5] dark:bg-[#171C3A] dark:hover:bg-[#1E244B] dark:border-indigo-500/30 dark:hover:border-indigo-400/55 dark:[--card-lip:#0A0D1E]',
      icon: 'bg-[#3730A3] text-white',
      subtitle: 'text-[#3730A3] dark:text-indigo-300',
      divider: 'border-[#4F46E5]/15 dark:border-indigo-400/20',
      action: 'text-[#3730A3] dark:text-indigo-300',
    },
  },
  {
    id: 'batik-air',
    code: 'OD',
    nameBn: 'বাটিক এয়ার মালয়েশিয়া',
    nameEn: 'Batik Air Malaysia',
    actionBn: 'ম্যানেজ বুকিং লগইন',
    actionEn: 'Manage Booking Login',
    routeHint: 'DAC ↔ KUL',
    domain: 'mb.batikair.com.my',
    url: 'https://mb.batikair.com.my/manage-booking/login',
    bgImage: cardBgFlight,
    bgScrim: 'bg-gradient-to-br from-[#F5F3FF]/95 via-[#F5F3FF]/80 to-[#F5F3FF]/35 dark:from-[#211538]/95 dark:via-[#211538]/82 dark:to-[#211538]/40',
    imgClassName: 'object-cover object-top',
    colorTheme: {
      card: 'bg-[#F5F3FF] hover:bg-[#EDE9FE]/80 border-[#7C3AED]/35 hover:border-[#7C3AED]/60 [--card-lip:#7C3AED] dark:bg-[#211538] dark:hover:bg-[#2B1B4A] dark:border-violet-500/30 dark:hover:border-violet-400/55 dark:[--card-lip:#10091E]',
      icon: 'bg-[#6D28D9] text-white',
      subtitle: 'text-[#5B21B6] dark:text-violet-300',
      divider: 'border-[#7C3AED]/15 dark:border-violet-400/20',
      action: 'text-[#5B21B6] dark:text-violet-300',
    },
  },
];

