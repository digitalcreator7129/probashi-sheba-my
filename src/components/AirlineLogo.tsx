import React from 'react';

interface AirlineLogoProps {
  airlineId: string;
  className?: string;
}

export function AirlineLogo({airlineId, className = 'w-10 h-10'}: AirlineLogoProps) {
  switch (airlineId) {
    case 'biman':
      return (
        <img
          src="/assets/aistudio/IMG_6fb342d0-9fa9-491f-b742-902946ecc2bd_83074cb5.jpg"
          alt="Biman Bangladesh Airlines logo"
          referrerPolicy="no-referrer"
          className={`${className} rounded-xl icon-3d object-cover bg-white border border-black/10`}
        />
      );

    case 'us-bangla':
      return (
        <img
          src="/assets/aistudio/Us_bangla_c1d88cd1.jpg"
          alt="US-Bangla Airlines logo"
          referrerPolicy="no-referrer"
          className={`${className} rounded-xl icon-3d object-contain p-0.5 bg-white border border-black/10`}
        />
      );

    case 'airasia':
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${className} rounded-full icon-3d`}
          aria-label="AirAsia emblem"
        >
          <rect width="40" height="40" rx="20" fill="#FF0000" />
          <text
            x="20"
            y="24.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="11"
            letterSpacing="-0.4"
          >
            airasia
          </text>
        </svg>
      );

    case 'malaysia-airlines':
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${className} rounded-xl icon-3d`}
          aria-label="Malaysia Airlines Wau Bulan emblem"
        >
          <rect width="40" height="40" rx="10" fill="#FFFFFF" />
          <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="9.25" stroke="#1E3A8A" strokeOpacity="0.2" strokeWidth="1.5" />
          {/* Stylized Wau Bulan dual-wing kite motif */}
          <path
            d="M20 9.5C15.5 14 10.5 17 8.5 21.5C12.5 21 16.5 22.5 20 27.5C18.5 22 18.8 16.5 20 9.5Z"
            fill="#00205B"
          />
          <path
            d="M20 9.5C24.5 14 29.5 17 31.5 21.5C27.5 21 23.5 22.5 20 27.5C21.5 22 21.2 16.5 20 9.5Z"
            fill="#D22630"
          />
          <path d="M15.5 28.5C18.5 27.5 21.5 27.5 24.5 28.5L20 31.5L15.5 28.5Z" fill="#00205B" />
        </svg>
      );

    case 'batik-air':
    default:
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${className} rounded-xl icon-3d`}
          aria-label="Batik Air Malaysia emblem"
        >
          <rect width="40" height="40" rx="10" fill="#4C1D95" />
          {/* Stylized Batik petal & wing motif */}
          <path
            d="M20 9C22.8 13.2 22.8 17.8 20 21C17.2 17.8 17.2 13.2 20 9Z"
            fill="#F43F5E"
          />
          <path
            d="M9.5 19.5C13.8 17.2 17.8 18.2 20 21C16.2 22.8 12.2 22.2 9.5 19.5Z"
            fill="#F59E0B"
          />
          <path
            d="M30.5 19.5C26.2 17.2 22.2 18.2 20 21C23.8 22.8 27.8 22.2 30.5 19.5Z"
            fill="#F59E0B"
          />
          <path
            d="M13 28.5C15.2 24.2 18 22 20 21C22 22 24.8 24.2 27 28.5C22.5 27.2 17.5 27.2 13 28.5Z"
            fill="#EC4899"
          />
        </svg>
      );
  }
}
