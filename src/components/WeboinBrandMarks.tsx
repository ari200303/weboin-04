import React, { useId } from 'react';

export function WeboinLogo({ inverted = false, className = 'h-7' }: { inverted?: boolean; className?: string }) {
  const fg = inverted ? '#FFFFFF' : '#182452';
  const accent = inverted ? '#E2E8F0' : '#253978';

  return (
    <span className={`inline-flex items-center select-none ${className}`} aria-label="Weboin">
      <svg
        viewBox="0 0 180 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        role="img"
        aria-label="WEBOIN logo"
      >
        {/* W */}
        <path
          d="M4 6L12.5 31H17.5L23.5 14L29.5 31H34.5L43 6H37.8L31.9 24.1L25.9 6H21.1L15.1 24.1L9.2 6H4Z"
          fill={fg}
        />
        {/* E */}
        <path d="M47 6H68V10.6H52.2V16.1H66V20.5H52.2V26.4H68.5V31H47V6Z" fill={fg} />
        {/* B */}
        <path
          d="M74 6H87.8C93.2 6 96.4 8.7 96.4 12.7C96.4 15.5 94.7 17.6 92.2 18.2C95.4 18.9 97.6 21.1 97.6 24.4C97.6 28.6 94 31 88.2 31H74V6ZM79.2 16.3H86.6C89.5 16.3 91.1 15.1 91.1 13.1C91.1 11.2 89.6 10.2 86.7 10.2H79.2V16.3ZM79.2 26.8H87.3C90.5 26.8 92.2 25.6 92.2 23.6C92.2 21.4 90.4 20.2 87.2 20.2H79.2V26.8Z"
          fill={fg}
        />
        {/* Globe O */}
        <g transform="translate(115, 18.5)">
          <circle cx="0" cy="0" r="12.2" stroke={accent} strokeWidth="2.4" />
          <ellipse cx="0" cy="0" rx="5.5" ry="12" stroke={accent} strokeWidth="1.6" />
          <line x1="-12" y1="0" x2="12" y2="0" stroke={accent} strokeWidth="1.6" />
          <path d="M-10.3 -6.2C-5 -4.2 5 -4.2 10.3 -6.2" stroke={accent} strokeWidth="1.4" />
          <path d="M-10.3 6.2C-5 4.2 5 4.2 10.3 6.2" stroke={accent} strokeWidth="1.4" />
        </g>
        {/* I */}
        <path d="M134 6H139.4V31H134V6Z" fill={fg} />
        {/* N */}
        <path d="M146.5 6H151.8L165.4 23.3V6H170.5V31H165.6L151.6 13.3V31H146.5V6Z" fill={fg} />
      </svg>
    </span>
  );
}

export function PlatformIconTile({
  platform,
  className = '',
}: {
  platform: 'google-ads' | 'meta' | 'facebook' | 'seo' | 'instagram' | 'youtube' | 'google' | 'shopify';
  className?: string;
}) {
  const gradId = useId();
  return (
    <div
      className={`flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-white shadow-[0_10px_30px_rgba(13,33,89,0.08)] ring-1 ring-[#E5ECFA] ${className}`}
      aria-hidden="true"
    >
      {platform === 'google-ads' && (
        <svg viewBox="0 0 36 36" className="h-8 w-8">
          <path d="M11.2 28.2L20.8 7.5a3.2 3.2 0 1 1 5.8 2.7L17 30.9a3.2 3.2 0 1 1-5.8-2.7z" fill="#3B82F6" />
          <path d="M24.8 28.2L15.2 7.5a3.2 3.2 0 0 0-5.8 2.7L19 30.9a3.2 3.2 0 0 0 5.8-2.7z" fill="#FACC15" />
          <circle cx="11.5" cy="27.8" r="3.4" fill="#22C55E" />
        </svg>
      )}
      {platform === 'meta' && (
        <svg viewBox="0 0 36 36" className="h-8 w-8">
          <path
            d="M11.5 23.5c-2.6 0-4.2-2.2-4.2-5.1 0-3.5 2-6.4 4.6-6.4 2.4 0 4.3 2.7 6.1 6.1 1.8 3.4 3.6 5.4 6.1 5.4 2.7 0 4.6-2.5 4.6-5.5 0-3.3-2-6-4.5-6-2.2 0-3.9 2.2-5.5 5.2"
            stroke="#0064E0"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      )}
      {platform === 'facebook' && (
        <svg viewBox="0 0 36 36" className="h-8 w-8">
          <circle cx="18" cy="18" r="14" fill="#1877F2" />
          <path
            d="M20.2 32V20.8h3.7l.6-4.4h-4.3v-2.8c0-1.3.4-2.1 2.2-2.1h2.3V7.6c-.4-.1-1.8-.2-3.4-.2-3.3 0-5.6 2-5.6 5.8v3.2H12v4.4h3.7V32h4.5z"
            fill="#FFFFFF"
          />
        </svg>
      )}
      {platform === 'seo' && (
        <svg viewBox="0 0 40 24" className="h-6 w-10">
          <text x="1" y="18" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="15.5" letterSpacing="-0.5">
            <tspan fill="#2563EB">S</tspan>
            <tspan fill="#EA4335">E</tspan>
            <tspan fill="#F59E0B">O</tspan>
          </text>
        </svg>
      )}
      {platform === 'instagram' && (
        <svg viewBox="0 0 36 36" className="h-8 w-8">
          <defs>
            <linearGradient id={gradId} x1="0" y1="36" x2="36" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F58529" />
              <stop offset="50%" stopColor="#DD2A7B" />
              <stop offset="100%" stopColor="#515BD4" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="24" height="24" rx="7" stroke={`url(#${gradId})`} strokeWidth="2.8" fill="none" />
          <circle cx="18" cy="18" r="5.5" stroke={`url(#${gradId})`} strokeWidth="2.8" fill="none" />
          <circle cx="24.5" cy="11.5" r="1.6" fill="#DD2A7B" />
        </svg>
      )}
      {platform === 'youtube' && (
        <svg viewBox="0 0 36 36" className="h-8 w-8">
          <rect x="4" y="9" width="28" height="18" rx="5.5" fill="#FF0000" />
          <path d="M15 13.5l8 4.5-8 4.5v-9z" fill="#FFFFFF" />
        </svg>
      )}
      {platform === 'google' && (
        <svg viewBox="0 0 36 36" className="h-7 w-7">
          <path d="M30.5 18.4c0-.9-.1-1.8-.2-2.6H18v5h7c-.3 1.6-1.2 3-2.6 3.9v3.2h4.2c2.5-2.3 3.9-5.6 3.9-9.5z" fill="#4285F4" />
          <path d="M18 31c3.5 0 6.5-1.2 8.6-3.1l-4.2-3.2c-1.2.8-2.7 1.3-4.4 1.3-3.4 0-6.3-2.3-7.3-5.4H6.4v3.3C8.5 28.2 12.9 31 18 31z" fill="#34A853" />
          <path d="M10.7 20.6c-.3-.8-.4-1.7-.4-2.6s.1-1.8.4-2.6v-3.3H6.4C5.5 13.9 5 15.9 5 18s.5 4.1 1.4 5.9l4.3-3.3z" fill="#FBBC05" />
          <path d="M18 10c1.9 0 3.6.7 5 1.9l3.7-3.7C24.5 6.1 21.5 5 18 5c-5.1 0-9.5 2.8-11.6 7.1l4.3 3.3C11.7 12.3 14.6 10 18 10z" fill="#EA4335" />
        </svg>
      )}
      {platform === 'shopify' && (
        <svg viewBox="0 0 36 36" className="h-8 w-8">
          <path d="M11 12l2-3c.6-.9 1.6-1.5 2.7-1.5h4.6c1.1 0 2.1.6 2.7 1.5l2 3" stroke="#5E8E3E" strokeWidth="2.2" fill="none" />
          <path d="M8.5 12h19l2 17.5a1.5 1.5 0 0 1-1.5 1.7H8a1.5 1.5 0 0 1-1.5-1.7L8.5 12z" fill="#7AB55C" />
          <text x="18" y="25.5" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="sans-serif">
            S
          </text>
        </svg>
      )}
    </div>
  );
}

export function FlagIcon({ code }: { code: string }) {
  if (code === 'IN') {
    return (
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] shadow-xs" aria-hidden="true">
        <rect width="24" height="5.33" fill="#FF9933" />
        <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
        <rect y="10.67" width="24" height="5.33" fill="#138808" />
        <circle cx="12" cy="8" r="1.8" stroke="#000080" strokeWidth="0.7" fill="none" />
      </svg>
    );
  }
  if (code === 'GB') {
    return (
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] shadow-xs" aria-hidden="true">
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="2.8" />
        <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.2" />
        <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4.2" />
        <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.2" />
      </svg>
    );
  }
  if (code === 'US') {
    return (
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] shadow-xs" aria-hidden="true">
        <rect width="24" height="16" fill="#B22234" />
        <rect y="2.3" width="24" height="2" fill="#FFFFFF" />
        <rect y="6.3" width="24" height="2" fill="#FFFFFF" />
        <rect y="10.3" width="24" height="2" fill="#FFFFFF" />
        <rect y="14.3" width="24" height="1.7" fill="#FFFFFF" />
        <rect width="10" height="8.5" fill="#3C3B6E" />
      </svg>
    );
  }
  if (code === 'AE') {
    return (
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] shadow-xs" aria-hidden="true">
        <rect x="6" width="18" height="5.33" fill="#00732F" />
        <rect x="6" y="5.33" width="18" height="5.34" fill="#FFFFFF" />
        <rect x="6" y="10.67" width="18" height="5.33" fill="#000000" />
        <rect width="6" height="16" fill="#FF0000" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] shadow-xs" aria-hidden="true">
      <rect width="24" height="8" fill="#EF3340" />
      <rect y="8" width="24" height="8" fill="#FFFFFF" />
      <circle cx="6.2" cy="4" r="2.2" fill="#FFFFFF" />
      <circle cx="7" cy="4" r="1.9" fill="#EF3340" />
    </svg>
  );
}

export function ClientLogoMark({ id }: { id: string }) {
  switch (id) {
    case 'maxgold':
      return (
        <span className="inline-flex items-center px-3 py-1.5 rounded bg-[#B91C1C] font-display text-sm font-extrabold tracking-wide text-[#FDE047]">
          MAX GOLD
        </span>
      );
    case 'raymond':
      return (
        <span className="inline-flex items-center px-3.5 py-1 rounded bg-[#DC2626] font-serif text-lg font-bold italic tracking-tight text-white">
          Raymond
        </span>
      );
    case 'nithya':
      return (
        <span className="inline-flex flex-col items-center leading-none">
          <span className="font-serif text-sm font-bold text-[#991B1B]">Nithya</span>
          <span className="font-serif text-base font-bold text-[#991B1B] -mt-0.5">Amirtham</span>
        </span>
      );
    case 'zerowatts':
      return (
        <span className="inline-flex flex-col items-center justify-center h-11 w-11 rounded-md bg-[#EAB308] text-white font-display font-extrabold leading-none">
          <span className="text-[11px] tracking-tighter">ZERO</span>
          <span className="text-[9px] tracking-wider">WATTS</span>
        </span>
      );
    case 'housing':
      return (
        <span className="inline-flex items-center gap-1 font-display text-xs font-extrabold tracking-tight text-[#5B21B6]">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-sm bg-[#FACC15] text-[10px] text-[#3B0764]">
            H
          </span>
          HOUSING.COM
        </span>
      );
    case 'imageking':
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded bg-[#0F172A] font-display text-xs font-extrabold tracking-wide text-white">
          IMAGE<span className="text-[#EF4444] ml-0.5">KING</span>
        </span>
      );
    case 'british':
      return (
        <span className="inline-flex items-center gap-1.5 font-serif text-[11px] font-bold leading-tight text-[#1E3A8A] text-left">
          <span className="h-6 w-5 shrink-0 rounded-b-full bg-[#1E3A8A] flex items-center justify-center text-[9px] text-white font-display">
            BU
          </span>
          <span>
            BRITISH
            <br />
            UNIVERSITY
          </span>
        </span>
      );
    case 'phifer':
      return (
        <span className="font-display text-lg font-extrabold tracking-[0.14em] text-[#0369A1]">
          PHIFER
        </span>
      );
    case 'cello':
      return (
        <span className="inline-flex items-center px-3.5 py-1 bg-[#E11D48] font-display text-xl font-extrabold tracking-tight text-white lowercase">
          cello<sup className="text-[8px] font-normal ml-0.5">®</sup>
        </span>
      );
    case 'casagrand':
      return (
        <span className="inline-flex items-center font-display text-sm font-bold tracking-[0.06em] text-[#1E293B]">
          CASAGRAND
          <span className="ml-0.5 inline-block h-3.5 w-2 rounded-tr-sm bg-[#F59E0B]" />
        </span>
      );
    case 'belford':
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded bg-[#F5ECE8] font-serif text-[10.5px] font-bold tracking-[0.08em] text-[#7C2D12]">
          BELFORD <span className="mx-1 text-[#9A3412]">I</span> ENGLAND
        </span>
      );
    case 'asiakitchen':
      return (
        <span className="inline-flex items-center gap-1.5 text-left">
          <span className="inline-flex h-5 w-4 items-center justify-center rounded-xs bg-[#B91C1C] font-serif text-[10px] font-bold text-white">
            AK
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[10px] font-extrabold tracking-[0.04em] text-[#1E293B]">
              ASIA KITCHEN
            </span>
            <span className="text-[7px] tracking-[0.08em] text-[#B91C1C]">BY MAINLAND CHINA</span>
          </span>
        </span>
      );
    case 'acko':
      return (
        <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#5B21B6] to-[#6D28D9] px-3.5 py-1 font-display text-sm font-extrabold tracking-[0.08em] text-white lowercase ring-2 ring-[#22C55E]">
          acko
        </span>
      );
    case 'aarzoo':
      return (
        <span className="inline-flex flex-col items-center rounded bg-[#DC2626] px-3 py-1 leading-none">
          <span className="font-serif text-sm font-bold tracking-[0.14em] text-[#FEF3C7]">AARZOO</span>
          <span className="mt-0.5 text-[6px] tracking-[0.14em] text-[#FEE2E2]">DINING INDULGENCE</span>
        </span>
      );
    case 'iitmadras':
      return (
        <span className="inline-flex items-center gap-1.5 text-left">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#7F1D1D] bg-[#FEF3C7] font-serif text-[8px] font-bold text-[#7F1D1D]">
            IITM
          </span>
          <span className="font-serif text-xs font-bold text-[#1E293B]">IIT Madras</span>
        </span>
      );
    case 'invibe':
      return (
        <span className="inline-flex items-center gap-1.5 text-left">
          <span className="inline-flex h-7 w-5 items-center justify-center border-x-2 border-y border-[#78350F] font-serif text-[11px] font-bold text-[#78350F]">
            II
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[10px] font-extrabold tracking-[0.06em] text-[#1E293B]">
              INVIBE
            </span>
            <span className="text-[7px] tracking-[0.1em] text-[#78350F]">INTERIORS</span>
          </span>
        </span>
      );
    case 'jvp':
      return (
        <span className="inline-flex items-center gap-1">
          <span className="inline-flex flex-col leading-none text-[9px] font-black">
            <span className="text-[#C026D3]">▲</span>
            <span className="-mt-1 text-[#F59E0B]">▲</span>
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-[#1E293B]">JVP</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-sm bg-[#15803D] font-serif text-sm font-bold italic text-[#FEF08A]">
          Pista House
        </span>
      );
  }
}

export function PartnerBadge({ partner }: { partner: 'google' | 'meta' | 'shopify' }) {
  if (partner === 'google') {
    return (
      <div className="inline-flex items-center gap-2.5 rounded-xl bg-white/6 px-5 py-3 ring-1 ring-white/12 transition-colors hover:bg-white/12">
        <svg viewBox="0 0 36 36" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path d="M30.5 18.4c0-.9-.1-1.8-.2-2.6H18v5h7c-.3 1.6-1.2 3-2.6 3.9v3.2h4.2c2.5-2.3 3.9-5.6 3.9-9.5z" fill="#4285F4" />
          <path d="M18 31c3.5 0 6.5-1.2 8.6-3.1l-4.2-3.2c-1.2.8-2.7 1.3-4.4 1.3-3.4 0-6.3-2.3-7.3-5.4H6.4v3.3C8.5 28.2 12.9 31 18 31z" fill="#34A853" />
          <path d="M10.7 20.6c-.3-.8-.4-1.7-.4-2.6s.1-1.8.4-2.6v-3.3H6.4C5.5 13.9 5 15.9 5 18s.5 4.1 1.4 5.9l4.3-3.3z" fill="#FBBC05" />
          <path d="M18 10c1.9 0 3.6.7 5 1.9l3.7-3.7C24.5 6.1 21.5 5 18 5c-5.1 0-9.5 2.8-11.6 7.1l4.3 3.3C11.7 12.3 14.6 10 18 10z" fill="#EA4335" />
        </svg>
        <div className="leading-tight text-left">
          <div className="text-xs font-medium text-blue-200/80">Google</div>
          <div className="font-display text-sm font-bold text-white">Partner</div>
        </div>
      </div>
    );
  }
  if (partner === 'meta') {
    return (
      <div className="inline-flex items-center gap-2.5 rounded-xl bg-white/6 px-5 py-3 ring-1 ring-white/12 transition-colors hover:bg-white/12">
        <svg viewBox="0 0 36 36" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path
            d="M11.5 23.5c-2.6 0-4.2-2.2-4.2-5.1 0-3.5 2-6.4 4.6-6.4 2.4 0 4.3 2.7 6.1 6.1 1.8 3.4 3.6 5.4 6.1 5.4 2.7 0 4.6-2.5 4.6-5.5 0-3.3-2-6-4.5-6-2.2 0-3.9 2.2-5.5 5.2"
            stroke="#38BDF8"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <div className="leading-tight text-left">
          <div className="font-display text-sm font-bold text-white">Meta</div>
          <div className="text-[11px] text-blue-200/80">Business Partner</div>
        </div>
      </div>
    );
  }
  return (
    <div className="inline-flex items-center gap-2.5 rounded-xl bg-white/6 px-5 py-3 ring-1 ring-white/12 transition-colors hover:bg-white/12">
      <svg viewBox="0 0 36 36" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path d="M11 12l2-3c.6-.9 1.6-1.5 2.7-1.5h4.6c1.1 0 2.1.6 2.7 1.5l2 3" stroke="#86EFAC" strokeWidth="2.2" fill="none" />
        <path d="M8.5 12h19l2 17.5a1.5 1.5 0 0 1-1.5 1.7H8a1.5 1.5 0 0 1-1.5-1.7L8.5 12z" fill="#7AB55C" />
        <text x="18" y="25.5" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="sans-serif">
          S
        </text>
      </svg>
      <div className="leading-tight text-left">
        <div className="font-display text-sm font-bold lowercase text-white">shopify</div>
        <div className="text-[10px] tracking-[0.18em] text-blue-200/80 uppercase">Partner</div>
      </div>
    </div>
  );
}
