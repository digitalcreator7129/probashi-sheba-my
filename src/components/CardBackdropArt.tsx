import React from 'react';

export type BackdropType =
  | 'health'
  | 'emergency'
  | 'emergency-dark'
  | 'embassy'
  | 'labour'
  | 'fire'
  | 'immigration'
  | 'currency'
  | 'hero'
  | 'checklist'
  | 'flight-route'
  | 'disclaimer';

interface CardBackgroundLayerProps {
  bgImage?: string;
  bgScrim?: string;
  backdropType?: BackdropType;
  imgClassName?: string;
}

export function CardBackdropSvg({type}: {type: BackdropType}) {
  switch (type) {
    case 'health':
      return (
        <svg
          viewBox="0 0 240 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-0 bottom-0 w-44 h-32 sm:w-48 sm:h-36 pointer-events-none opacity-35"
          aria-hidden="true"
        >
          {/* Medical Shield & Heartbeat ECG */}
          <path
            d="M178 24C198 32 214 34 222 35V82C222 114 198 134 178 144C158 134 134 114 134 82V35C142 34 158 32 178 24Z"
            fill="#FB7185"
            fillOpacity="0.22"
            stroke="#E11D48"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
          <rect x="171" y="54" width="14" height="44" rx="3" fill="#E11D48" fillOpacity="0.35" />
          <rect x="156" y="69" width="44" height="14" rx="3" fill="#E11D48" fillOpacity="0.35" />
          <path
            d="M20 118H74L88 94L104 134L118 104L130 118H154"
            stroke="#E11D48"
            strokeOpacity="0.45"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'emergency':
      return (
        <svg
          viewBox="0 0 240 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-0 bottom-0 w-44 h-32 sm:w-48 sm:h-36 pointer-events-none opacity-40"
          aria-hidden="true"
        >
          {/* Emergency Beacon Waves & Cross */}
          <circle cx="184" cy="86" r="56" stroke="#DC2626" strokeOpacity="0.18" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="184" cy="86" r="38" fill="#EF4444" fillOpacity="0.14" stroke="#DC2626" strokeOpacity="0.3" strokeWidth="2" />
          <path
            d="M176 64H192V78H206V94H192V108H176V94H162V78H176V64Z"
            fill="#DC2626"
            fillOpacity="0.32"
          />
          <path
            d="M142 42C154 30 168 24 184 24C200 24 214 30 226 42"
            stroke="#DC2626"
            strokeOpacity="0.38"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'emergency-dark':
      return (
        <svg
          viewBox="0 0 360 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-0 top-0 h-full w-72 pointer-events-none opacity-25"
          aria-hidden="true"
        >
          <circle cx="270" cy="80" r="95" stroke="#F5C451" strokeWidth="1.5" strokeDasharray="8 6" />
          <circle cx="270" cy="80" r="62" stroke="#F5C451" strokeWidth="1.5" />
          <path d="M262 52H278V72H298V88H278V108H262V88H242V72H262V52Z" fill="#F5C451" fillOpacity="0.35" />
        </svg>
      );

    case 'embassy':
      return (
        <svg
          viewBox="0 0 240 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-0 bottom-0 w-44 h-32 pointer-events-none opacity-35"
          aria-hidden="true"
        >
          {/* Diplomatic Pillars & Pediment */}
          <path d="M126 56L178 28L230 56H126Z" fill="#059669" fillOpacity="0.22" stroke="#065F46" strokeOpacity="0.38" strokeWidth="1.8" />
          <rect x="134" y="62" width="12" height="62" rx="2" fill="#059669" fillOpacity="0.2" />
          <rect x="158" y="62" width="12" height="62" rx="2" fill="#059669" fillOpacity="0.2" />
          <rect x="184" y="62" width="12" height="62" rx="2" fill="#059669" fillOpacity="0.2" />
          <rect x="208" y="62" width="12" height="62" rx="2" fill="#059669" fillOpacity="0.2" />
          <rect x="122" y="128" width="112" height="10" rx="2" fill="#065F46" fillOpacity="0.25" />
          <circle cx="178" cy="45" r="5" fill="#DC2626" fillOpacity="0.45" />
        </svg>
      );

    case 'labour':
      return (
        <svg
          viewBox="0 0 240 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-0 bottom-0 w-44 h-32 pointer-events-none opacity-35"
          aria-hidden="true"
        >
          {/* Justice Scales & Workplace Protection */}
          <path d="M180 28V126" stroke="#B45309" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
          <path d="M138 48H222" stroke="#B45309" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
          <path d="M144 48L130 88H158L144 48Z" fill="#D97706" fillOpacity="0.2" stroke="#B45309" strokeOpacity="0.4" strokeWidth="1.6" />
          <path d="M216 48L202 88H230L216 48Z" fill="#D97706" fillOpacity="0.2" stroke="#B45309" strokeOpacity="0.4" strokeWidth="1.6" />
          <rect x="156" y="124" width="48" height="10" rx="3" fill="#B45309" fillOpacity="0.3" />
        </svg>
      );

    case 'fire':
      return (
        <svg
          viewBox="0 0 240 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-0 bottom-0 w-44 h-32 pointer-events-none opacity-35"
          aria-hidden="true"
        >
          <path
            d="M184 28C194 48 214 62 214 90C214 114 198 134 176 134C154 134 140 116 140 94C140 76 150 62 160 52C158 68 168 74 174 64C178 54 178 40 184 28Z"
            fill="#EA580C"
            fillOpacity="0.26"
            stroke="#C2410C"
            strokeOpacity="0.42"
            strokeWidth="2"
          />
          <circle cx="176" cy="100" r="14" fill="#FDBA74" fillOpacity="0.45" />
        </svg>
      );

    case 'immigration':
      return (
        <svg
          viewBox="0 0 240 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-0 bottom-0 w-44 h-32 pointer-events-none opacity-35"
          aria-hidden="true"
        >
          <circle cx="182" cy="84" r="46" stroke="#2563EB" strokeOpacity="0.35" strokeWidth="2" />
          <ellipse cx="182" cy="84" rx="22" ry="46" stroke="#2563EB" strokeOpacity="0.3" strokeWidth="1.6" />
          <path d="M136 84H228" stroke="#2563EB" strokeOpacity="0.3" strokeWidth="1.6" />
          <path d="M144 62H220" stroke="#2563EB" strokeOpacity="0.22" strokeWidth="1.5" />
          <path d="M144 106H220" stroke="#2563EB" strokeOpacity="0.22" strokeWidth="1.5" />
        </svg>
      );

    case 'currency':
      return (
        <svg
          viewBox="0 0 360 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-0 top-0 h-full w-64 sm:w-80 pointer-events-none opacity-25 dark:opacity-30 text-[#083326] dark:text-emerald-300"
          aria-hidden="true"
        >
          <circle cx="290" cy="48" r="56" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="6 5" />
          <circle cx="290" cy="48" r="36" fill="#F5C451" fillOpacity="0.22" stroke="#B8860B" strokeOpacity="0.4" strokeWidth="1.5" />
          <path
            d="M276 58V38H292C296 38 299 41 299 45C299 49 296 52 292 52H276M289 52L299 60"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M170 132C205 110 245 104 330 112"
            stroke="#10B981"
            strokeOpacity="0.3"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'hero':
      return (
        <svg
          viewBox="0 0 420 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-0 top-0 h-full w-72 sm:w-96 pointer-events-none opacity-25"
          aria-hidden="true"
        >
          {/* Stylized Twin Towers Skyline & Crescent Motif */}
          <rect x="275" y="34" width="18" height="106" rx="2" fill="#F5C451" fillOpacity="0.25" />
          <rect x="315" y="34" width="18" height="106" rx="2" fill="#F5C451" fillOpacity="0.25" />
          <path d="M284 16L275 34H293L284 16Z" fill="#F5C451" fillOpacity="0.35" />
          <path d="M324 16L315 34H333L324 16Z" fill="#F5C451" fillOpacity="0.35" />
          <rect x="293" y="74" width="22" height="5" fill="#F5C451" fillOpacity="0.4" />
          <rect x="345" y="58" width="24" height="82" rx="2" fill="#10B981" fillOpacity="0.2" />
          <rect x="242" y="68" width="22" height="72" rx="2" fill="#10B981" fillOpacity="0.2" />
          <circle cx="215" cy="42" r="24" stroke="#F5C451" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
      );

    case 'flight-route':
      return (
        <svg
          viewBox="0 0 220 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-2 bottom-2 w-36 h-24 pointer-events-none opacity-35"
          aria-hidden="true"
        >
          <path
            d="M24 112C72 72 132 54 196 36"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
          <circle cx="24" cy="112" r="4" fill="currentColor" fillOpacity="0.4" />
          <circle cx="196" cy="36" r="4" fill="currentColor" fillOpacity="0.4" />
        </svg>
      );

    case 'checklist':
      return (
        <svg
          viewBox="0 0 240 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-0 top-0 h-full w-48 pointer-events-none opacity-25 dark:opacity-30 text-[#083326] dark:text-emerald-300"
          aria-hidden="true"
        >
          <rect x="136" y="18" width="76" height="98" rx="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
          <path d="M154 44H194M154 64H194M154 84H182" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'disclaimer':
      return (
        <svg
          viewBox="0 0 240 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-2 top-0 h-full w-40 pointer-events-none opacity-20"
          aria-hidden="true"
        >
          <path
            d="M170 20L214 96H126L170 20Z"
            stroke="#B8860B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M170 48V70" stroke="#B8860B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="170" cy="82" r="2.5" fill="#B8860B" />
        </svg>
      );
  }
}

export function CardBackgroundLayer({
  bgImage,
  bgScrim,
  backdropType,
  imgClassName = 'object-cover object-center',
}: CardBackgroundLayerProps) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[inherit]" aria-hidden="true">
      {bgImage && (
        <img
          src={bgImage}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`w-full h-full ${imgClassName} opacity-50 dark:opacity-35 transition-transform duration-300 group-hover:scale-105`}
        />
      )}
      {bgScrim && <div className={`absolute inset-0 ${bgScrim}`} />}
      {backdropType && <CardBackdropSvg type={backdropType} />}
    </div>
  );
}
