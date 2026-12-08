import React, {useEffect, useState} from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  ClipboardCheck,
  Copy,
  ExternalLink,
  FileCheck2,
  Grid2x2,
  Home,
  Info,
  Languages,
  MapPin,
  Moon,
  PhoneCall,
  Sun,
} from 'lucide-react';
import {AirlineLogo} from './components/AirlineLogo';
import {CardBackgroundLayer} from './components/CardBackdropArt';
import {CurrencyConverter} from './components/CurrencyConverter';
import {ServiceGuideModal, ServiceIcon} from './components/ServiceGuideModal';
import {
  AIRLINE_TICKET_PORTALS,
  cardBgFlight,
  DOCUMENT_CHECKLIST,
  EMERGENCY_CONTACTS,
  OFFICIAL_SERVICES,
  type EmergencyContact,
  type Language,
  type OfficialService,
  type ServiceCategory,
  type TabId,
} from './data/portalData';

const STORAGE_KEY_LANG = 'probashi_sheba_lang';
const STORAGE_KEY_THEME = 'probashi_sheba_theme';

type ThemeMode = 'light' | 'dark';

const NAV_ITEMS: {
  id: TabId;
  labelEn: string;
  labelBn: string;
  icon: React.ComponentType<{className?: string}>;
}[] = [
  {id: 'home', labelEn: 'Home', labelBn: 'হোম', icon: Home},
  {id: 'services', labelEn: 'Services', labelBn: 'সেবাসমূহ', icon: Grid2x2},
  {id: 'emergency', labelEn: 'Emergency', labelBn: 'জরুরি', icon: PhoneCall},
  {id: 'about', labelEn: 'About', labelBn: 'সম্পর্কে', icon: Info},
];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_LANG);
      if (saved === 'en' || saved === 'bn') {
        return saved;
      }
    } catch {
      // Ignore storage errors in restricted WebView contexts
    }
    return 'bn';
  });
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_THEME);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {
      // Ignore storage errors in restricted WebView contexts
    }
    return 'light';
  });
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedService, setSelectedService] = useState<OfficialService | null>(null);
  const [serviceFilter, setServiceFilter] = useState<ServiceCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isBn = lang === 'bn';
  const isDark = theme === 'dark';

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch {
      // Ignore storage errors in restricted WebView contexts
    }
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#04140E' : '#083326');
    }
    try {
      window.localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch {
      // Ignore storage errors in restricted WebView contexts
    }
  }, [isDark, theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const switchTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleServiceSelect = (service: OfficialService) => {
    if (service.id === 'flight-ticket-check') {
      switchTab('flight-tickets');
      return;
    }
    setSelectedService(service);
  };

  const handleCopyPhone = async (contact: EmergencyContact) => {
    try {
      await navigator.clipboard.writeText(contact.phoneDisplay);
      setCopiedId(contact.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === contact.id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API may be unavailable in some WebViews
    }
  };

  const handleOpenExternalPortalModal = (
    titleBn: string,
    titleEn: string,
    domain: string,
    url: string
  ) => {
    setSelectedService({
      id: `external-${domain}`,
      category: 'visa-work',
      titleBn,
      titleEn,
      portalName: titleEn,
      domain,
      url,
      summaryBn: `${titleBn} এর অফিসিয়াল পোর্টাল।`,
      summaryEn: `Official portal for ${titleEn}.`,
      keepReadyBn: 'যোগাযোগ বা অভিযোগের জন্য আপনার পাসপোর্ট নম্বর এবং সংশ্লিষ্ট কাগজপত্র সাথে রাখুন।',
      keepReadyEn: 'Keep your Passport Number and relevant employment documents ready.',
      iconName: 'calling-visa',
      bgScrim: 'bg-gradient-to-br from-[#ECFDF5]/92 via-[#ECFDF5]/75 to-transparent dark:from-[#09291E]/92 dark:via-[#09291E]/75 to-transparent',
      backdropType: 'embassy',
      colorTheme: {
        card: 'bg-[#ECFDF5] border-[#059669]/25 [--card-lip:#059669] dark:bg-[#09291E] dark:border-emerald-500/30 dark:[--card-lip:#03120D]',
        icon: 'bg-[#065F46] text-[#FDE68A] dark:bg-emerald-800',
        subtitle: 'text-[#065F46] dark:text-emerald-300',
        divider: 'border-[#059669]/15 dark:border-emerald-400/20',
        action: 'text-[#065F46] dark:text-emerald-300',
      },
      steps: [
        {
          bn: `নিচের বাটনে ক্লিক করে অফিসিয়াল পোর্টাল (${domain}) ওপেন করুন।`,
          en: `Tap the button below to open the official portal (${domain}).`,
        },
        {
          bn: 'ওয়েবসাইটের নির্দেশনা অনুযায়ী আপনার তথ্য বা আবেদন ফর্ম পূরণ করুন।',
          en: 'Follow the official instructions on the website to submit your inquiry.',
        },
      ],
    });
  };

  const filteredServices =
    serviceFilter === 'all'
      ? OFFICIAL_SERVICES
      : OFFICIAL_SERVICES.filter((service) => service.category === serviceFilter);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7F5] dark:bg-[#04140E] text-[#0E241C] dark:text-[#E7F2EC] transition-colors">
      {/* Top Navigation Bar */}
      <header className="bg-white dark:bg-[#071D15] border-b border-[#0B3B2B]/10 dark:border-emerald-500/15 transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-2.5 sm:gap-6">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => switchTab('home')}
            className="inline-flex items-center gap-2 font-display text-base sm:text-xl font-bold tracking-tight text-[#083326] dark:text-[#E7F2EC] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B2B] dark:focus-visible:ring-emerald-400 rounded-lg"
          >
            <img
              src="/assets/aistudio/20261208_195536_3289c6d8.png"
              alt="Probashi Sheba MY logo"
              referrerPolicy="no-referrer"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl object-contain shrink-0"
            />
            <span>
              {isBn ? 'প্রবাসী সেবা' : 'Probashi Sheba'}{' '}
              <span className="text-[#B8860B] dark:text-[#F5C451]">MY</span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B2B] dark:focus-visible:ring-emerald-400 ${
                    isActive
                      ? 'border-[#B8860B] dark:border-[#F5C451] text-[#083326] dark:text-[#F5C451]'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-[#083326] dark:hover:text-emerald-200'
                  }`}
                >
                  {isBn ? item.labelBn : item.labelEn}
                </button>
              );
            })}
          </nav>

          {/* Top Controls: Night Mode Toggle + Language Switcher + Emergency CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={isDark}
              aria-label={
                isDark
                  ? isBn
                    ? 'লাইট মোড চালু করুন'
                    : 'Switch to Light Mode'
                  : isBn
                    ? 'নাইট মোড চালু করুন'
                    : 'Switch to Night Mode'
              }
              title={
                isDark
                  ? isBn
                    ? 'লাইট মোড'
                    : 'Light Mode'
                  : isBn
                    ? 'নাইট মোড'
                    : 'Night Mode'
              }
              className="min-h-[38px] min-w-[38px] px-2 py-1.5 rounded-xl bg-[#EEF2EF] hover:bg-[#E1EAE4] dark:bg-[#0D2E22] dark:hover:bg-[#133D2E] border border-[#0B3B2B]/12 dark:border-emerald-500/25 text-[#083326] dark:text-[#F5C451] flex items-center justify-center shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B2B] dark:focus-visible:ring-emerald-400"
            >
              {isDark ? (
                <Sun className="w-4 h-4 shrink-0" />
              ) : (
                <Moon className="w-4 h-4 shrink-0" />
              )}
            </button>

            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center p-0.5 rounded-xl bg-[#EEF2EF] dark:bg-[#0D2E22] border border-[#0B3B2B]/12 dark:border-emerald-500/25"
            >
              <Languages className="w-3.5 h-3.5 text-[#083326] dark:text-emerald-300 ml-1.5 mr-1 hidden sm:block shrink-0" />
              <button
                type="button"
                onClick={() => setLang('bn')}
                aria-pressed={lang === 'bn'}
                className={`min-h-[34px] px-2 sm:px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === 'bn'
                    ? 'bg-[#083326] dark:bg-emerald-700 text-[#F5C451] shadow-sm'
                    : 'text-slate-700 dark:text-slate-200 hover:text-[#083326] dark:hover:text-white'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[34px] px-2 sm:px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#083326] dark:bg-emerald-700 text-[#F5C451] shadow-sm'
                    : 'text-slate-700 dark:text-slate-200 hover:text-[#083326] dark:hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="tel:999"
              className="min-h-[38px] px-2.5 sm:px-4 py-1.5 rounded-xl bg-[#083326] hover:bg-[#0B4534] dark:bg-emerald-800 dark:hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#F5C451] shrink-0" />
              <span>{isBn ? '৯৯৯' : '999'}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-3 sm:pt-5 pb-24 md:pb-12 space-y-5">
        {activeTab === 'home' && (
          <>
            {/* Compact Top Hero Section */}
            <section
              aria-label="Probashi Sheba MY Overview"
              className="relative overflow-hidden rounded-2xl bg-[#083326] text-white px-4 py-3.5 sm:px-6 sm:py-4 border border-[#D4AF37]/30 card-3d-static [--card-lip:#041A13]"
            >
              <CardBackgroundLayer backdropType="hero" />
              <div className="relative z-10">
                <p className="text-[11px] font-medium text-[#F5C451]">
                  {isBn
                    ? 'প্রবাসী সেবা মালয়েশিয়া · Probashi Sheba MY'
                    : 'Probashi Sheba MY · Expatriate Utility Portal'}
                </p>
                <h1 className="mt-0.5 text-lg sm:text-xl font-bold tracking-tight text-white leading-snug text-balance">
                  {isBn
                    ? 'মালয়েশিয়া প্রবাসীদের নির্ভরযোগ্য তথ্য ও সেবা পোর্টাল'
                    : 'Trusted Service Guide for Bangladeshis in Malaysia'}
                </h1>
              </div>
            </section>

            {/* Separate Compact Currency Converter Card */}
            <CurrencyConverter lang={lang} />

            {/* Core Services Grid */}
            <section aria-labelledby="core-services-heading" className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 id="core-services-heading" className="text-lg sm:text-xl font-bold text-[#0E241C] dark:text-[#E7F2EC]">
                    {isBn ? 'প্রয়োজনীয় প্রবাসী সেবাসমূহ' : 'Essential Expatriate Services'}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {isBn
                      ? 'যেকোনো কার্ডে ট্যাপ করে নিয়ম ও লিংক দেখুন'
                      : 'Tap any card to view guide and open portal'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => switchTab('services')}
                  className="min-h-[36px] px-2.5 py-1 text-xs font-semibold text-[#0B3B2B] hover:text-[#06281E] dark:text-emerald-300 dark:hover:text-emerald-200 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isBn ? 'সব সেবা' : 'All Services'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
                {OFFICIAL_SERVICES.map((service) => {
                  const isWideCard =
                    service.id === 'health-insurance' || service.id === 'emergency-numbers';

                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => handleServiceSelect(service)}
                      className={`group relative overflow-hidden text-left rounded-2xl border card-3d cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B2B] ${
                        isWideCard
                          ? 'col-span-full p-3.5 sm:p-4 flex items-center justify-between gap-3 sm:gap-4'
                          : 'p-3 sm:p-3.5 flex flex-col justify-between gap-2.5'
                      } ${service.colorTheme.card}`}
                    >
                      <CardBackgroundLayer
                        bgImage={service.bgImage}
                        bgScrim={service.bgScrim}
                        backdropType={service.backdropType}
                      />

                      {isWideCard ? (
                        <>
                          <div className="relative z-10 flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1">
                            <div
                              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl icon-3d overflow-hidden flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-[1.04] ${service.colorTheme.icon}`}
                            >
                              <ServiceIcon iconName={service.iconName} className="w-5 h-5" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="text-sm sm:text-base font-bold text-[#0E241C] dark:text-[#E7F2EC] leading-snug truncate">
                                {isBn ? service.titleBn : service.titleEn}
                              </h3>
                              <p className={`text-[11px] sm:text-xs font-medium truncate ${service.colorTheme.subtitle}`}>
                                {isBn ? service.titleEn : service.titleBn}
                              </p>
                              <p className="mt-0.5 text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 truncate">
                                {isBn ? service.summaryBn : service.summaryEn}
                              </p>
                            </div>
                          </div>

                          <div
                            className={`relative z-10 shrink-0 flex items-center gap-1 text-xs font-semibold whitespace-nowrap ${service.colorTheme.action}`}
                          >
                            <span className="hidden sm:inline">{isBn ? 'চেক করুন' : 'Open Guide'}</span>
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="relative z-10 space-y-2 w-full">
                            <div className="flex items-center justify-between gap-2">
                              <div
                                className={`w-9 h-9 rounded-xl icon-3d overflow-hidden flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-[1.04] ${service.colorTheme.icon}`}
                              >
                                <ServiceIcon iconName={service.iconName} className="w-4 h-4 sm:w-5 sm:h-5" />
                              </div>
                              <ChevronRight
                                className={`w-4 h-4 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0 ${service.colorTheme.subtitle}`}
                              />
                            </div>

                            <div>
                              <h3 className="text-sm sm:text-base font-bold text-[#0E241C] dark:text-[#E7F2EC] leading-snug line-clamp-2">
                                {isBn ? service.titleBn : service.titleEn}
                              </h3>
                              <p className={`mt-0.5 text-[11px] sm:text-xs font-medium truncate ${service.colorTheme.subtitle}`}>
                                {isBn ? service.titleEn : service.titleBn}
                              </p>
                            </div>
                          </div>

                          <div
                            className={`relative z-10 w-full pt-2 border-t flex items-center justify-between text-[11px] font-semibold ${service.colorTheme.divider} ${service.colorTheme.action}`}
                          >
                            <span className="truncate">{isBn ? 'চেক করুন' : 'Open Guide'}</span>
                            <span>→</span>
                          </div>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Quick Emergency Contacts Preview */}
            <section aria-labelledby="quick-emergency-heading" className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 id="quick-emergency-heading" className="text-lg sm:text-xl font-bold text-[#0E241C] dark:text-[#E7F2EC]">
                    {isBn ? 'জরুরি হেল্পলাইন · সরাসরি কল' : 'Emergency Quick-Dial'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => switchTab('emergency')}
                  className="min-h-[36px] px-2.5 py-1 text-xs font-semibold text-[#0B3B2B] hover:text-[#06281E] dark:text-emerald-300 dark:hover:text-emerald-200 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{isBn ? 'সব নম্বর' : 'All Numbers'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {EMERGENCY_CONTACTS.slice(0, 3).map((contact) => (
                  <div
                    key={contact.id}
                    className={`relative overflow-hidden rounded-2xl p-3.5 border card-3d-static flex flex-col justify-between gap-2.5 ${contact.cardTheme}`}
                  >
                    <CardBackgroundLayer backdropType={contact.backdropType} />
                    <div className="relative z-10 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-[#0E241C] dark:text-[#E7F2EC] truncate">
                          {isBn ? contact.titleBn : contact.titleEn}
                        </h3>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 truncate">{contact.hoursText}</p>
                      </div>
                      <span className="font-mono text-sm font-bold tabular-nums text-[#0E241C] dark:text-[#E7F2EC] shrink-0">
                        {contact.phoneDisplay}
                      </span>
                    </div>

                    <a
                      href={contact.phoneHref}
                      className={`relative z-10 min-h-[40px] px-3 py-2 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${contact.buttonTheme}`}
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-[#F5C451] shrink-0" />
                      <span>{isBn ? 'এখনই কল করুন' : 'Call Now'}</span>
                    </a>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'flight-tickets' && (
          <section aria-labelledby="flight-tickets-heading" className="space-y-4">
            {/* Top Back Action */}
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => switchTab('home')}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 dark:bg-[#082017] dark:hover:bg-[#0D2E22] border border-[#0B3B2B]/15 dark:border-emerald-500/25 text-xs sm:text-sm font-semibold text-[#083326] dark:text-emerald-200 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>{isBn ? 'হোমে ফিরে যান' : 'Back to Home'}</span>
              </button>

              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                {isBn ? 'মালয়েশিয়া ↔ বাংলাদেশ' : 'Malaysia ↔ Bangladesh'}
              </span>
            </div>

            {/* Full-Width Hero Banner matching Home */}
            <div className="relative overflow-hidden rounded-2xl bg-[#083326] text-white px-4 py-3.5 sm:px-6 sm:py-4 border border-[#D4AF37]/30 card-3d-static [--card-lip:#041A13]">
              <CardBackgroundLayer
                bgImage={cardBgFlight}
                bgScrim="bg-gradient-to-r from-[#083326]/95 via-[#083326]/82 to-[#083326]/45"
                imgClassName="object-cover object-right"
              />
              <div className="relative z-10">
                <p className="text-[11px] font-medium text-[#F5C451]">
                  {isBn
                    ? 'বিমান টিকেট যাচাই · Flight Ticket Verification'
                    : 'Flight Ticket Verification · BD ↔ MY'}
                </p>
                <h1
                  id="flight-tickets-heading"
                  className="mt-0.5 text-lg sm:text-xl font-bold tracking-tight text-white leading-snug text-balance"
                >
                  {isBn
                    ? 'বাংলাদেশগামী ও আগমনকারী বিমানের টিকেট চেক'
                    : 'Check Flight Tickets (Bangladesh ↔ Malaysia)'}
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-emerald-100/90 max-w-2xl">
                  {isBn
                    ? 'আপনার বিমানের কার্ডে ক্লিক করলে সরাসরি টিকেট ও PNR চেক করার পেজ ওপেন হবে।'
                    : 'Tap your airline card below to open its direct Manage Booking / PNR check page.'}
                </p>
              </div>
            </div>

            {/* Keep Ready Reminder */}
            <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#082017] border border-[#0B3B2B]/12 dark:border-emerald-500/25 card-3d-static [--card-lip:#0B3B2B] dark:[--card-lip:#020D08] px-4 py-3 flex items-start gap-3">
              <CardBackgroundLayer backdropType="checklist" />
              <FileCheck2 className="relative z-10 w-5 h-5 text-[#083326] dark:text-emerald-300 shrink-0 mt-0.5" />
              <div className="relative z-10 space-y-0.5">
                <p className="text-xs sm:text-sm font-bold text-[#0E241C] dark:text-[#E7F2EC]">
                  {isBn
                    ? 'সাথে রাখুন: টিকেটের ৬-অক্ষরের PNR কোড ও পাসপোর্ট অনুযায়ী নামের শেষ অংশ (Last Name)'
                    : 'Keep Ready: 6-character PNR / Booking Code and Last Name (as on passport)'}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300">
                  {isBn
                    ? 'ম্যানেজ বুকিং পেজে PNR ও Last Name বসিয়ে আপনার ফ্লাইটের তারিখ, সময় ও কনফার্মেশন দেখে নিন।'
                    : 'Enter your PNR and Last Name on the airline page to verify flight date, time & confirmation.'}
                </p>
              </div>
            </div>

            {/* Separate Colored Airline Cards matching Home Page Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
              {AIRLINE_TICKET_PORTALS.map((airline) => (
                <a
                  key={airline.id}
                  href={airline.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative overflow-hidden text-left rounded-2xl p-3 sm:p-3.5 border card-3d flex flex-col justify-between gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B2B] ${airline.colorTheme.card}`}
                >
                  <CardBackgroundLayer
                    bgImage={airline.bgImage}
                    bgScrim={airline.bgScrim}
                    imgClassName={airline.imgClassName}
                    backdropType="flight-route"
                  />
                  <div className="relative z-10 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <AirlineLogo
                          airlineId={airline.id}
                          className="w-10 h-10 shrink-0 transition-transform duration-150 group-hover:scale-[1.04]"
                        />
                        <span
                          className={`font-mono text-xs font-bold tabular-nums ${airline.colorTheme.subtitle}`}
                        >
                          {airline.code}
                        </span>
                      </div>
                      <ExternalLink
                        className={`w-4 h-4 opacity-60 group-hover:opacity-100 transition-all shrink-0 ${airline.colorTheme.subtitle}`}
                      />
                    </div>

                    <div>
                      <h2 className="text-sm sm:text-base font-bold text-[#0E241C] dark:text-[#E7F2EC] leading-snug line-clamp-2">
                        {isBn ? airline.nameBn : airline.nameEn}
                      </h2>
                      <p
                        className={`mt-0.5 text-[11px] sm:text-xs font-medium truncate ${airline.colorTheme.subtitle}`}
                      >
                        {isBn ? airline.actionBn : airline.actionEn}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300 font-mono truncate">
                        {airline.routeHint} · {airline.domain}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`relative z-10 pt-2 border-t flex items-center justify-between text-[11px] font-semibold ${airline.colorTheme.divider} ${airline.colorTheme.action}`}
                  >
                    <span className="truncate">
                      {isBn ? 'টিকেট চেক করুন' : 'Check Ticket'}
                    </span>
                    <span>→</span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'services' && (
          <section aria-labelledby="services-page-heading" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 id="services-page-heading" className="text-2xl sm:text-3xl font-bold text-[#0E241C] dark:text-[#E7F2EC]">
                  {isBn ? 'সেবাসমূহ ও ব্যবহারের নিয়ম' : 'Services Directory & Guides'}
                </h1>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {isBn
                    ? 'অফিসিয়াল পোর্টালে যাওয়ার আগে প্রতিটি সেবার নির্দেশিকা ও প্রয়োজনীয় কাগজপত্র দেখে নিন।'
                    : 'Review required documents and step-by-step instructions before opening each portal.'}
                </p>
              </div>

              {/* Interactive Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter services by category"
                className="inline-flex items-center gap-1 p-1 bg-[#E8EDE9] dark:bg-[#0D2E22] rounded-xl self-start sm:self-auto border border-transparent dark:border-emerald-500/20"
              >
                {(
                  [
                    {id: 'all', labelBn: 'সব', labelEn: 'All'},
                    {id: 'visa-work', labelBn: 'ভিসা ও কাজ', labelEn: 'Visa & Work'},
                    {id: 'passport-health', labelBn: 'পাসপোর্ট ও টিকেট', labelEn: 'Passport & Travel'},
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={serviceFilter === tab.id}
                    onClick={() => setServiceFilter(tab.id)}
                    className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      serviceFilter === tab.id
                        ? 'bg-[#083326] dark:bg-emerald-700 text-white shadow-sm'
                        : 'text-slate-700 dark:text-slate-200 hover:text-[#083326] dark:hover:text-white'
                    }`}
                  >
                    {isBn ? tab.labelBn : tab.labelEn}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredServices.map((service) => {
                const isWideCard =
                  service.id === 'health-insurance' || service.id === 'emergency-numbers';

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleServiceSelect(service)}
                    className={`group relative overflow-hidden text-left rounded-2xl p-3.5 sm:p-4 border card-3d cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B2B] ${
                      isWideCard
                        ? 'col-span-full flex items-center justify-between gap-3 sm:gap-4'
                        : 'flex flex-col justify-between gap-3'
                    } ${service.colorTheme.card}`}
                  >
                    <CardBackgroundLayer
                      bgImage={service.bgImage}
                      bgScrim={service.bgScrim}
                      backdropType={service.backdropType}
                    />
                    {isWideCard ? (
                      <>
                        <div className="relative z-10 flex items-center gap-3.5 min-w-0 flex-1">
                          <div
                            className={`w-11 h-11 rounded-xl icon-3d overflow-hidden flex items-center justify-center shrink-0 ${service.colorTheme.icon}`}
                          >
                            <ServiceIcon iconName={service.iconName} className="w-5 h-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] text-slate-600 dark:text-slate-300 truncate">
                              {service.portalName} · {service.domain}
                            </p>
                            <h2 className="mt-0.5 text-base font-bold text-[#0E241C] dark:text-[#E7F2EC] leading-snug truncate">
                              {isBn ? service.titleBn : service.titleEn}
                            </h2>
                            <p className={`text-xs font-semibold truncate ${service.colorTheme.subtitle}`}>
                              {isBn ? service.titleEn : service.titleBn}
                            </p>
                            <p className="mt-1 text-xs text-slate-700 dark:text-slate-200 leading-relaxed line-clamp-1">
                              {isBn ? service.summaryBn : service.summaryEn}
                            </p>
                          </div>
                        </div>

                        <div
                          className={`relative z-10 shrink-0 flex items-center gap-1 text-xs font-semibold whitespace-nowrap ${service.colorTheme.action}`}
                        >
                          <span>{isBn ? 'দেখুন →' : 'Open →'}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="relative z-10 flex items-start gap-3 w-full">
                          <div
                            className={`w-10 h-10 rounded-xl icon-3d overflow-hidden flex items-center justify-center shrink-0 ${service.colorTheme.icon}`}
                          >
                            <ServiceIcon iconName={service.iconName} className="w-5 h-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] text-slate-600 dark:text-slate-300 truncate">
                              {service.portalName} · {service.domain}
                            </p>
                            <h2 className="mt-0.5 text-base font-bold text-[#0E241C] dark:text-[#E7F2EC] leading-snug">
                              {isBn ? service.titleBn : service.titleEn}
                            </h2>
                            <p className={`text-xs font-semibold truncate ${service.colorTheme.subtitle}`}>
                              {isBn ? service.titleEn : service.titleBn}
                            </p>
                            <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-200 leading-relaxed line-clamp-2">
                              {isBn ? service.summaryBn : service.summaryEn}
                            </p>
                          </div>
                        </div>

                        <div
                          className={`relative z-10 w-full pt-2.5 border-t flex items-center justify-between text-xs font-semibold ${service.colorTheme.divider} ${service.colorTheme.action}`}
                        >
                          <span>
                            {isBn ? 'নির্দেশিকা ও পোর্টাল' : 'Guide & Portal'}
                          </span>
                          <span>{isBn ? 'দেখুন →' : 'Open →'}</span>
                        </div>
                      </>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Worker Document Checklist */}
            <div className="relative overflow-hidden bg-white dark:bg-[#082017] rounded-2xl p-5 sm:p-6 border border-[#0B3B2B]/12 dark:border-emerald-500/25 card-3d-static [--card-lip:#0B3B2B] dark:[--card-lip:#020D08] space-y-4">
              <CardBackgroundLayer backdropType="checklist" />
              <div className="relative z-10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#083326] dark:bg-emerald-800 text-[#F5C451] icon-3d flex items-center justify-center shrink-0">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#0E241C] dark:text-[#E7F2EC]">
                    {isBn ? 'প্রবাসীদের জরুরি কাগজপত্র চেকলিস্ট' : 'Essential Document Safety Checklist'}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {isBn ? 'সবসময় ফোনে সংরক্ষণ করে রাখুন' : 'Keep backed up on your phone'}
                  </p>
                </div>
              </div>

              <ul className="relative z-10 divide-y divide-slate-100 dark:divide-emerald-500/15">
                {DOCUMENT_CHECKLIST.map((item, idx) => (
                  <li key={idx} className="py-3 first:pt-1 last:pb-0 flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-[#083326] dark:bg-emerald-800 text-[#F5C451] font-mono text-xs font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-[#0E241C] dark:text-[#E7F2EC]">
                        {isBn ? item.bn : item.en}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                        {isBn ? item.en : item.bn}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {activeTab === 'emergency' && (
          <section aria-labelledby="emergency-page-heading" className="space-y-6">
            <div className="relative overflow-hidden rounded-3xl bg-[#083326] text-white p-5 sm:p-7 border border-[#D4AF37]/30 card-3d-static [--card-lip:#041A13]">
              <CardBackgroundLayer backdropType="emergency-dark" />
              <div className="relative z-10">
                <p className="text-xs font-medium text-[#F5C451]">
                  {isBn ? 'মালয়েশিয়া জরুরি সহায়তা' : 'Malaysia Emergency Directory'}
                </p>
                <h1 id="emergency-page-heading" className="mt-1 text-2xl sm:text-3xl font-bold leading-snug">
                  {isBn ? 'সরাসরি কল করার জরুরি নম্বরসমূহ' : 'Direct Click-to-Call Emergency Numbers'}
                </h1>
                <p className="mt-2 text-sm text-emerald-100/85 max-w-2xl leading-relaxed">
                  {isBn
                    ? 'যেকোনো "কল করুন" বাটনে ট্যাপ করে সরাসরি ফোন করুন। জরুরি সহায়তার সময় আপনার অবস্থান ও পাসপোর্টের তথ্য সাথে রাখুন।'
                    : 'Tap any "Call Now" button below to dial directly from your phone. Keep your location address and passport photo ready.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {EMERGENCY_CONTACTS.map((contact) => {
                const isCopied = copiedId === contact.id;
                return (
                  <div
                    key={contact.id}
                    className={`relative overflow-hidden rounded-2xl p-4 border card-3d-static flex flex-col justify-between gap-3 ${contact.cardTheme}`}
                  >
                    <CardBackgroundLayer backdropType={contact.backdropType} />
                    <div className="relative z-10 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <span>{contact.hoursText}</span>
                        <span className="font-mono font-semibold text-[#0E241C] dark:text-[#E7F2EC] tabular-nums">
                          {contact.phoneDisplay}
                        </span>
                      </div>

                      <div>
                        <h2 className="text-lg font-bold text-[#0E241C] dark:text-[#E7F2EC]">
                          {isBn ? contact.titleBn : contact.titleEn}
                        </h2>
                        <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                          {isBn ? contact.titleEn : contact.titleBn}
                        </p>
                      </div>

                      <p className="text-sm text-slate-700 dark:text-slate-200">
                        {isBn ? contact.subtitleBn : contact.subtitleEn}
                      </p>

                      {contact.address && (
                        <p className="pt-1 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#0B3B2B] dark:text-emerald-300 shrink-0 mt-0.5" />
                          <span>{contact.address}</span>
                        </p>
                      )}
                    </div>

                    <div className="relative z-10 pt-3 border-t border-black/10 dark:border-white/15 flex flex-wrap items-center gap-2.5">
                      <a
                        href={contact.phoneHref}
                        className={`flex-1 min-h-[48px] px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${contact.buttonTheme}`}
                      >
                        <PhoneCall className="w-4 h-4 text-[#F5C451] shrink-0" />
                        <span>
                          {isBn ? `কল করুন ${contact.phoneDisplay}` : `Call ${contact.phoneDisplay}`}
                        </span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopyPhone(contact)}
                        aria-label={`Copy ${contact.phoneDisplay}`}
                        className="min-h-[48px] px-3.5 py-2.5 rounded-xl bg-white/80 hover:bg-white dark:bg-black/30 dark:hover:bg-black/45 border border-black/10 dark:border-white/15 text-slate-700 dark:text-slate-100 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-4 h-4 text-[#0B3B2B] dark:text-emerald-300" />
                            <span>{isBn ? 'কপি হয়েছে' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>{isBn ? 'কপি' : 'Copy'}</span>
                          </>
                        )}
                      </button>

                      {contact.portalUrl && contact.portalDomain && (
                        <button
                          type="button"
                          onClick={() =>
                            handleOpenExternalPortalModal(
                              contact.titleBn,
                              contact.titleEn,
                              contact.portalDomain!,
                              contact.portalUrl!
                            )
                          }
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white/75 hover:bg-white dark:bg-black/30 dark:hover:bg-black/45 border border-[#0B3B2B]/15 dark:border-white/15 text-xs font-semibold text-[#0B3B2B] dark:text-emerald-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <span>
                            {isBn
                              ? `অফিসিয়াল ওয়েবসাইট দেখুন (${contact.portalDomain})`
                              : `Visit Official Website (${contact.portalDomain})`}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'about' && (
          <section aria-labelledby="about-page-heading" className="space-y-6">
            <div className="relative overflow-hidden bg-white dark:bg-[#082017] rounded-3xl p-6 sm:p-8 border border-[#0B3B2B]/12 dark:border-emerald-500/25 card-3d-static [--card-lip:#0B3B2B] dark:[--card-lip:#020D08] space-y-5">
              <CardBackgroundLayer backdropType="embassy" />
              <div className="relative z-10 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl overflow-hidden bg-white dark:bg-[#0C2B20] icon-3d flex items-center justify-center shrink-0">
                  <img
                    src="/assets/aistudio/20261208_195536_3289c6d8.png"
                    alt="Probashi Sheba MY logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h1 id="about-page-heading" className="text-2xl font-bold text-[#0E241C] dark:text-[#E7F2EC]">
                    {isBn
                      ? 'প্রবাসী সেবা মালয়েশিয়া'
                      : 'Probashi Sheba MY'}
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    {isBn
                      ? 'Probashi Sheba MY · বাংলাদেশি প্রবাসীদের তথ্য সহায়ক পোর্টাল'
                      : 'Bangladeshi Expatriate Informational Utility Portal'}
                  </p>
                </div>
              </div>

              <div className="relative z-10 space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                {isBn ? (
                  <p>
                    <strong>প্রবাসী সেবা মালয়েশিয়া (Probashi Sheba MY)</strong> হলো মালয়েশিয়ায় বসবাসরত ও কর্মরত বাংলাদেশি প্রবাসীদের জন্য তৈরি একটি সহজ, দ্বিভাষিক তথ্য সহায়ক অ্যাপ। অনেক সময় ভিসা, CIDB কার্ড, FOMEMA মেডিকেল রিপোর্ট, বিমানের টিকেট বা পাসপোর্ট স্ট্যাটাস যাচাই করতে গিয়ে প্রবাসীরা দালাল বা ভুয়া ওয়েবসাইটের প্রতারণার শিকার হন। সঠিক লিংকে পৌঁছাতে এই অ্যাপ সহায়তা করে।
                  </p>
                ) : (
                  <p>
                    <strong>Probashi Sheba MY</strong> is a bilingual informational utility built for Bangladeshi expatriates in Malaysia. It helps workers and travellers avoid fake links and middlemen by providing clear instructions before opening official Visa, CIDB, FOMEMA, Passport, Airline, and Emergency portals.
                  </p>
                )}
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="relative overflow-hidden rounded-2xl bg-[#ECFDF5] dark:bg-[#09291E] border border-[#059669]/25 dark:border-emerald-500/30 card-3d-static [--card-lip:#059669] dark:[--card-lip:#03120D] p-4 space-y-1.5">
                  <CardBackgroundLayer backdropType="health" />
                  <h2 className="relative z-10 text-sm font-bold text-[#065F46] dark:text-emerald-300">
                    {isBn ? 'তথ্য সুরক্ষা নিশ্চয়তা' : 'Privacy Guarantee'}
                  </h2>
                  <p className="relative z-10 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {isBn
                      ? 'এই অ্যাপ আপনার পাসপোর্ট নম্বর, ব্যক্তিগত তথ্য বা লোকেশন কোনো সার্ভারে সংগ্রহ বা সংরক্ষণ করে না। সকল যাচাই সরাসরি সংশ্লিষ্ট অফিসিয়াল ওয়েবসাইটে সম্পন্ন হয়।'
                      : 'This app does not collect or store your passport number, personal details, or location on any server. All checks happen directly on the external portals.'}
                  </p>
                </div>

                <div className="relative overflow-hidden rounded-2xl bg-[#EFF6FF] dark:bg-[#0F1F3D] border border-[#2563EB]/25 dark:border-blue-500/30 card-3d-static [--card-lip:#2563EB] dark:[--card-lip:#060E1F] p-4 space-y-1.5">
                  <CardBackgroundLayer backdropType="immigration" />
                  <h2 className="relative z-10 text-sm font-bold text-[#1E40AF] dark:text-blue-300">
                    {isBn ? 'অফিসিয়াল ডোমেইন চেনার উপায়' : 'Verifying Official Domains'}
                  </h2>
                  <p className="relative z-10 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {isBn ? (
                      <>
                        মালয়েশিয়ার সরকারি ওয়েবসাইটের শেষে সর্বদা <span className="font-mono font-semibold">.gov.my</span> এবং বাংলাদেশের সরকারি পোর্টালের শেষে <span className="font-mono font-semibold">.gov.bd</span> থাকে।
                      </>
                    ) : (
                      <>
                        Official Malaysian government websites end in <span className="font-mono font-semibold">.gov.my</span> and Bangladesh government portals end in <span className="font-mono font-semibold">.gov.bd</span>.
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Mandatory Non-Affiliation Disclaimer Banner */}
        <footer
          aria-label="Disclaimer"
          className="relative overflow-hidden rounded-2xl bg-[#FFFDF6] dark:bg-[#1A1608] border border-[#D4AF37]/45 dark:border-amber-500/35 card-3d-static [--card-lip:#D4AF37] dark:[--card-lip:#0F0C04] p-4 sm:p-5 flex items-start gap-3.5"
        >
          <CardBackgroundLayer backdropType="disclaimer" />
          <AlertTriangle className="relative z-10 w-5 h-5 text-[#B8860B] dark:text-[#F5C451] shrink-0 mt-0.5" />
          <div className="relative z-10 space-y-1">
            <p className="text-xs sm:text-sm font-semibold text-[#0E241C] dark:text-[#F7EFE0] leading-relaxed">
              {isBn
                ? 'দাবিত্যাগ: এটি একটি তথ্যভিত্তিক সহায়ক অ্যাপ। মালয়েশিয়া সরকার বা বাংলাদেশ হাইকমিশনের সাথে এর কোনো প্রাতিষ্ঠানিক সম্পর্ক নেই।'
                : 'Disclaimer: This is an informational utility app and is not affiliated with the Malaysian Government or Bangladesh High Commission.'}
            </p>
            <p className="text-xs text-slate-600 dark:text-amber-100/75 leading-relaxed">
              {isBn
                ? 'Disclaimer: This is an informational utility app and is not affiliated with the Malaysian Government or Bangladesh High Commission.'
                : 'দাবিত্যাগ: এটি একটি তথ্যভিত্তিক সহায়ক অ্যাপ। মালয়েশিয়া সরকার বা বাংলাদেশ হাইকমিশনের সাথে এর কোনো প্রাতিষ্ঠানিক সম্পর্ক নেই।'}
            </p>
          </div>
        </footer>
      </main>

      {/* Mobile App-Like Fixed Bottom Navigation */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#071D15]/95 backdrop-blur-md border-t border-[#0B3B2B]/12 dark:border-emerald-500/20 pb-safe transition-colors"
      >
        <div className="grid grid-cols-4 h-16 items-center">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 px-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B3B2B] dark:focus-visible:ring-emerald-400 ${
                  isActive
                    ? 'text-[#083326] dark:text-[#F5C451]'
                    : 'text-slate-500 dark:text-slate-400 hover:text-[#083326] dark:hover:text-emerald-200'
                }`}
              >
                <div
                  className={`px-3 py-1 rounded-full transition-colors ${
                    isActive ? 'bg-[#083326] dark:bg-emerald-800 text-[#F5C451]' : 'bg-transparent'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
                  {isBn ? item.labelBn : item.labelEn}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Google Play Compliant Service Instructions Modal */}
      <ServiceGuideModal
        service={selectedService}
        lang={lang}
        onClose={() => setSelectedService(null)}
        onOpenEmergencyTab={() => switchTab('emergency')}
      />
    </div>
  );
}
