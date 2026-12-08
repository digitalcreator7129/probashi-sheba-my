import React, {useEffect} from 'react';
import {
  BadgeCheck,
  ExternalLink,
  FileCheck2,
  HeartPulse,
  HardHat,
  IdCard,
  PhoneCall,
  Plane,
  ScrollText,
  Stethoscope,
  Ticket,
  X,
} from 'lucide-react';
import logoBdPassport from '../assets/images/logo_bd_passport_1796646590428.jpg';
import {EMERGENCY_CONTACTS, type Language, type OfficialService} from '../data/portalData';

interface ServiceGuideModalProps {
  service: OfficialService | null;
  lang: Language;
  onClose: () => void;
  onOpenEmergencyTab: () => void;
}

export function ServiceIcon({
  iconName,
  className = 'w-6 h-6',
}: {
  iconName: OfficialService['iconName'];
  className?: string;
}) {
  switch (iconName) {
    case 'visa':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full p-1"
          aria-label="Visa emblem"
        >
          <rect
            x="2.5"
            y="6.5"
            width="31"
            height="23"
            rx="4.5"
            stroke="#FDE68A"
            strokeWidth="2"
          />
          <rect
            x="5"
            y="9"
            width="26"
            height="18"
            rx="2.5"
            stroke="#FDE68A"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <text
            x="18"
            y="21.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="9.5"
            letterSpacing="0.8"
          >
            VISA
          </text>
        </svg>
      );
    case 'calling-visa':
      return <BadgeCheck className={className} />;
    case 'tourist-visa':
      return <Plane className={className} />;
    case 'cidb':
      return <HardHat className={className} />;
    case 'fomema':
      return <Stethoscope className={className} />;
    case 'passport':
      return (
        <img
          src={logoBdPassport}
          alt="Bangladesh e-Passport cover"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-[inherit]"
        />
      );
    case 'flight-ticket':
      return <Ticket className={className} />;
    case 'nid-card':
      return <IdCard className={className} />;
    case 'birth-certificate':
      return <ScrollText className={className} />;
    case 'health':
      return <HeartPulse className={className} />;
    case 'emergency':
      return <PhoneCall className={className} />;
  }
}

export function ServiceGuideModal({
  service,
  lang,
  onClose,
  onOpenEmergencyTab,
}: ServiceGuideModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const quickEmergencyItems = EMERGENCY_CONTACTS.slice(0, 3);
  const isBn = lang === 'bn';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#051F17]/65 dark:bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-guide-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[90vh] flex flex-col bg-white dark:bg-[#082017] text-[#0E241C] dark:text-[#E7F2EC] rounded-t-3xl sm:rounded-3xl border border-[#0B3B2B]/15 dark:border-emerald-500/25 shadow-2xl overflow-hidden transition-transform duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile bottom-sheet drag affordance */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-emerald-700" aria-hidden="true" />
        </div>

        {/* Modal Header */}
        <div className="px-5 sm:px-6 pt-3 sm:pt-5 pb-4 border-b border-slate-100 dark:border-emerald-500/15 flex items-start justify-between gap-3 shrink-0">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className={`w-11 h-11 rounded-2xl icon-3d overflow-hidden flex items-center justify-center shrink-0 ${service.colorTheme.icon}`}>
              <ServiceIcon iconName={service.iconName} className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-[#0B3B2B]/70 dark:text-emerald-300/80 font-medium truncate">
                {service.portalName} · {service.domain}
              </p>
              <h2 id="service-guide-title" className="text-lg sm:text-xl font-bold text-[#0E241C] dark:text-[#E7F2EC] leading-snug">
                {isBn ? service.titleBn : service.titleEn}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {isBn ? service.titleEn : service.titleBn}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close instructions modal"
            className="min-h-[44px] min-w-[44px] rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-emerald-900/50 flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B2B] dark:focus-visible:ring-emerald-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="px-5 sm:px-6 py-4 overflow-y-auto space-y-4">
          {/* Keep Ready Box */}
          <div className="rounded-2xl bg-[#F4F8F5] dark:bg-[#0C2B20] border border-[#0B3B2B]/15 dark:border-emerald-500/25 card-3d-static [--card-lip:#0B3B2B] dark:[--card-lip:#03120D] p-4 flex items-start gap-3">
            <FileCheck2 className="w-5 h-5 text-[#0B3B2B] dark:text-emerald-300 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-[#0B3B2B] dark:text-emerald-300">
                {isBn ? 'সাথে রাখুন' : 'Keep Ready'}
              </h3>
              <p className="text-sm text-[#0E241C] dark:text-[#E7F2EC] leading-relaxed">
                {isBn ? service.keepReadyBn : service.keepReadyEn}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {isBn ? service.keepReadyEn : service.keepReadyBn}
              </p>
            </div>
          </div>

          {/* Step-by-step How to Check */}
          <div>
            <h3 className="text-sm font-bold text-[#0E241C] dark:text-[#E7F2EC] mb-3">
              {isBn ? 'কীভাবে চেক করবেন' : 'How to Check'}
            </h3>
            <ol className="space-y-3">
              {service.steps.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 pb-3 border-b border-slate-100 dark:border-emerald-500/15 last:border-b-0 last:pb-0"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#0B3B2B]/8 dark:bg-emerald-900/60 text-[#0B3B2B] dark:text-emerald-300 font-mono text-xs font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                    0{index + 1}
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-[#0E241C] dark:text-[#E7F2EC] leading-relaxed">
                      {isBn ? step.bn : step.en}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {isBn ? step.en : step.bn}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Airline Ticket Check Direct Links OR Quick-Call Buttons OR External Notice */}
          {service.airlineLinks && service.airlineLinks.length > 0 ? (
            <div className="space-y-2.5 pt-1">
              <h3 className="text-sm font-bold text-[#0E241C] dark:text-[#E7F2EC]">
                {isBn ? 'সরাসরি এয়ারলাইন্স টিকেট চেক পেজ' : 'Direct Airline Ticket Check Pages'}
              </h3>
              <div className="space-y-2">
                {service.airlineLinks.map((airline) => (
                  <a
                    key={airline.url}
                    href={airline.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[54px] px-4 py-2.5 rounded-xl bg-[#F8FAF8] hover:bg-[#EFF5F1] dark:bg-[#0D2B20] dark:hover:bg-[#12382A] border border-[#0B3B2B]/15 hover:border-[#0B3B2B]/35 dark:border-emerald-500/25 dark:hover:border-emerald-400/50 card-3d [--card-lip:#0B3B2B] dark:[--card-lip:#03120D] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0E241C] dark:text-[#E7F2EC] truncate">
                        {isBn ? airline.nameBn : airline.nameEn}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
                        {isBn ? airline.nameEn : airline.nameBn} · {airline.domain}
                      </p>
                    </div>
                    <span className="px-3 py-1.5 rounded-lg bg-[#083326] dark:bg-emerald-800 text-[#F5C451] text-xs font-semibold flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                      <span>{isBn ? 'চেক করুন' : 'Check'}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ) : service.isEmergencyCard ? (
            <div className="space-y-2.5 pt-1">
              <h3 className="text-sm font-bold text-[#0E241C] dark:text-[#E7F2EC]">
                {isBn ? 'সরাসরি কল করুন' : 'Direct Click-to-Call'}
              </h3>
              <div className="space-y-2">
                {quickEmergencyItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.phoneHref}
                    className="min-h-[52px] px-4 py-2.5 rounded-xl bg-[#F8FAF8] hover:bg-[#EFF5F1] dark:bg-[#0D2B20] dark:hover:bg-[#12382A] border border-[#0B3B2B]/15 dark:border-emerald-500/25 card-3d [--card-lip:#0B3B2B] dark:[--card-lip:#03120D] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0E241C] dark:text-[#E7F2EC] truncate">
                        {isBn ? item.titleBn : item.titleEn}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
                        {isBn ? item.titleEn : item.titleBn}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold tabular-nums text-[#0B3B2B] dark:text-emerald-300 flex items-center gap-1.5 shrink-0">
                      <PhoneCall className="w-4 h-4 text-[#B8860B] dark:text-[#F5C451]" />
                      {item.phoneDisplay}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/35 border border-[#D4AF37]/35 dark:border-amber-500/35 px-3.5 py-2.5 text-xs text-slate-700 dark:text-amber-100/90 leading-relaxed">
              <strong className="text-[#0E241C] dark:text-amber-200">
                {isBn ? 'বহিঃস্থ অফিসিয়াল পোর্টাল:' : 'External Official Portal:'}
              </strong>{' '}
              {isBn ? (
                <>
                  আপনি এখন Probashi Sheba MY থেকে বের হয়ে সরাসরি অফিসিয়াল ওয়েবসাইটে (<span className="font-mono">{service.domain}</span>) যাচ্ছেন।
                </>
              ) : (
                <>
                  You are leaving Probashi Sheba MY to open the external website (<span className="font-mono">{service.domain}</span>).
                </>
              )}
            </div>
          )}
        </div>

        {/* Sticky Footer CTA */}
        <div className="px-5 sm:px-6 py-4 bg-slate-50 dark:bg-[#051811] border-t border-slate-100 dark:border-emerald-500/15 flex flex-col gap-2.5 shrink-0 pb-safe">
          {service.isEmergencyCard ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenEmergencyTab();
              }}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#0B3B2B] hover:bg-[#082C20] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4 text-[#F5C451] shrink-0" />
              <span>{isBn ? 'সব জরুরি নম্বর দেখুন' : 'View All Emergency Numbers'}</span>
            </button>
          ) : service.airlineLinks && service.airlineLinks.length > 0 ? null : (
            <>
              <a
                href={service.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#0B3B2B] hover:bg-[#082C20] dark:bg-emerald-700 dark:hover:bg-emerald-600 active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all whitespace-nowrap shadow-sm"
              >
                <span>{isBn ? 'অফিসিয়াল ওয়েবসাইটে যান' : 'Proceed to Official Website'}</span>
                <ExternalLink className="w-4 h-4 text-[#F5C451] shrink-0" />
              </a>

              {service.secondaryLink && (
                <a
                  href={service.secondaryLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 dark:bg-[#0D2B20] dark:hover:bg-[#133A2B] border border-[#0B3B2B]/20 dark:border-emerald-500/25 text-[#0B3B2B] dark:text-emerald-200 font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span className="truncate">
                    {isBn ? service.secondaryLink.labelBn : service.secondaryLink.labelEn}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              )}
            </>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] px-4 py-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:text-white dark:hover:bg-emerald-900/40 text-xs font-medium transition-colors cursor-pointer"
          >
            {isBn ? 'বন্ধ করুন' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
