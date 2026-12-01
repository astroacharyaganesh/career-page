import React, { useState } from 'react';
import { Calendar, ChevronRight, ArrowRight, ShieldCheck, TrendingUp } from 'lucide-react';
import vastuMainDoorImg from '../../assets/images/vastu_main_door_1790322028938.jpg';
import {
  EntranceDirectionGuide,
  type EntranceDirectionItem
} from './EntranceDirectionGuide';

export interface ServiceHighlightCheckItem {
  id: string;
  titleLine1: string;
  titleLine2?: string;
  mobileTitle: string;
  detail: string;
  illustration: 'pada' | 'threshold' | 'nameplate' | 'colours' | 'shoerack';
}

export interface AstroVastuServiceHighlightProps {
  eyebrow?: string;
  heading?: string;
  subheadingBadge?: string;
  imageSrc?: string;
  imageAlt?: string;
  pillars?: {
    id: string;
    line1: string;
    line2: string;
    kind: 'growth' | 'energy' | 'protection';
  }[];
  checksBannerHeading?: string;
  checks?: ServiceHighlightCheckItem[];
  showDirectionGuide?: boolean;
  directionGuideHeading?: string;
  directionGuideSubheading?: string;
  directionGuideLead?: string;
  directions?: EntranceDirectionItem[];
  ctaLabel?: string;
  onOpenBooking: () => void;
}

const DEFAULT_PILLARS: NonNullable<AstroVastuServiceHighlightProps['pillars']> = [
  { id: 'opportunities', line1: 'Better', line2: 'Opportunities', kind: 'growth' },
  { id: 'energy', line1: 'Positive', line2: 'Energy', kind: 'energy' },
  { id: 'stability', line1: 'Stability', line2: '& Protection', kind: 'protection' }
];

const DEFAULT_CHECKS: ServiceHighlightCheckItem[] = [
  {
    id: 'pada-32',
    titleLine1: 'Dwar',
    titleLine2: '(32-Pada) Check',
    mobileTitle: 'Dwar (32-Pada) Check',
    detail: 'Pinpoints your exact entrance pada out of 32 classical Vedic divisions using true magnetic degree verification.',
    illustration: 'pada'
  },
  {
    id: 'threshold',
    titleLine1: 'Threshold',
    titleLine2: 'Strip Review',
    mobileTitle: 'Threshold Strip Review',
    detail: 'Recommends the precise copper, brass, or stainless steel threshold remedy without breaking your flooring.',
    illustration: 'threshold'
  },
  {
    id: 'nameplate',
    titleLine1: 'Nameplate',
    titleLine2: 'Placement',
    mobileTitle: 'Nameplate Placement',
    detail: 'Aligns nameplate material, font clarity, height, and illumination to welcome recognition and abundance.',
    illustration: 'nameplate'
  },
  {
    id: 'colours',
    titleLine1: 'Door',
    titleLine2: 'Colour Guidance',
    mobileTitle: 'Door Colour Guidance',
    detail: 'Matches main door wood tones, paint shades, and frame accents with the ruling elemental direction.',
    illustration: 'colours'
  },
  {
    id: 'shoerack',
    titleLine1: 'Shoe Rack',
    titleLine2: 'Placement',
    mobileTitle: 'Shoe Rack Placement',
    detail: 'Ensures footwear, doormats, and entryway storage do not block incoming prana or crowd positive padas.',
    illustration: 'shoerack'
  }
];

const CheckIllustration: React.FC<{ kind: ServiceHighlightCheckItem['illustration']; compact?: boolean }> = ({
  kind,
  compact = false
}) => {
  const sizeClass = compact ? 'w-10 h-8' : 'w-20 h-16';

  if (kind === 'pada') {
    return (
      <svg viewBox="0 0 88 68" className={sizeClass} aria-hidden="true">
        <polygon points="16,10 72,10 82,58 6,58" fill="#FFFDF8" stroke="#7A181D" strokeWidth="2" />
        <line x1="30" y1="10" x2="25" y2="58" stroke="#B65B3A" strokeWidth="1.2" />
        <line x1="44" y1="10" x2="44" y2="58" stroke="#B65B3A" strokeWidth="1.2" />
        <line x1="58" y1="10" x2="63" y2="58" stroke="#B65B3A" strokeWidth="1.2" />
        <line x1="13" y1="24" x2="75" y2="24" stroke="#B65B3A" strokeWidth="1.2" />
        <line x1="10" y1="40" x2="78" y2="40" stroke="#B65B3A" strokeWidth="1.2" />
        <circle cx="44" cy="34" r="13" fill="#FFF7E2" stroke="#7A181D" strokeWidth="2" />
        <text x="44" y="38.5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#5A0D12">
          32
        </text>
      </svg>
    );
  }

  if (kind === 'threshold') {
    return (
      <svg viewBox="0 0 88 68" className={sizeClass} aria-hidden="true">
        <polygon points="10,40 48,22 78,34 40,54" fill="#FBE5BA" stroke="#A65E18" strokeWidth="1.8" />
        <polygon points="10,40 40,54 40,60 10,46" fill="#D59546" stroke="#8C4B12" strokeWidth="1.5" />
        <polygon points="40,54 78,34 78,40 40,60" fill="#C27D2C" stroke="#8C4B12" strokeWidth="1.5" />
        <line x1="30" y1="30" x2="60" y2="43" stroke="#9B5016" strokeWidth="1.3" />
        <rect x="33" y="25" width="22" height="5" rx="1" transform="rotate(-14 33 25)" fill="#FFF5DA" stroke="#B66B20" strokeWidth="1.2" />
      </svg>
    );
  }

  if (kind === 'nameplate') {
    return (
      <svg viewBox="0 0 88 68" className={sizeClass} aria-hidden="true">
        <defs>
          <linearGradient id="brassPlateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBE192" />
            <stop offset="50%" stopColor="#E4AD44" />
            <stop offset="100%" stopColor="#C1821E" />
          </linearGradient>
        </defs>
        <rect x="10" y="16" width="68" height="36" rx="5" fill="url(#brassPlateGrad)" stroke="#7E4C0E" strokeWidth="1.8" />
        <rect x="14" y="20" width="60" height="28" rx="3" fill="none" stroke="#FFF4C8" strokeWidth="1" strokeOpacity="0.65" />
        <circle cx="17" cy="34" r="2" fill="#5D3509" />
        <circle cx="71" cy="34" r="2" fill="#5D3509" />
        <text x="44" y="39.5" textAnchor="middle" fontSize="15" fontWeight="800" fill="#321606" fontFamily="serif">
          A-102
        </text>
      </svg>
    );
  }

  if (kind === 'colours') {
    return (
      <svg viewBox="0 0 88 68" className={sizeClass} aria-hidden="true">
        <g transform="translate(44,54)">
          <rect x="-8" y="-44" width="16" height="44" rx="2" transform="rotate(-44)" fill="#4D2614" stroke="#321509" strokeWidth="1" />
          <rect x="-8" y="-44" width="16" height="44" rx="2" transform="rotate(-22)" fill="#9E2A1C" stroke="#5A140C" strokeWidth="1" />
          <rect x="-8" y="-44" width="16" height="44" rx="2" transform="rotate(0)" fill="#C9591A" stroke="#7A320A" strokeWidth="1" />
          <rect x="-8" y="-44" width="16" height="44" rx="2" transform="rotate(22)" fill="#E39D38" stroke="#996114" strokeWidth="1" />
          <rect x="-8" y="-44" width="16" height="44" rx="2" transform="rotate(44)" fill="#E6C99E" stroke="#9A7D52" strokeWidth="1" />
          <circle cx="0" cy="-2" r="3" fill="#FFF4D8" stroke="#784212" strokeWidth="1.5" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 88 68" className={sizeClass} aria-hidden="true">
      <rect x="10" y="24" width="54" height="32" rx="3" fill="#9D541E" stroke="#5E2E0C" strokeWidth="1.8" />
      <rect x="14" y="29" width="46" height="10" rx="1.5" fill="#4E260C" />
      <rect x="14" y="42" width="46" height="10" rx="1.5" fill="#4E260C" />
      <ellipse cx="22" cy="36" rx="4.5" ry="2.2" fill="#E8DFD3" />
      <ellipse cx="34" cy="36" rx="4.5" ry="2.2" fill="#3B2A20" />
      <ellipse cx="48" cy="36" rx="4.5" ry="2.2" fill="#D5C8B8" />
      <ellipse cx="22" cy="49" rx="4.5" ry="2.2" fill="#2A1D16" />
      <ellipse cx="36" cy="49" rx="4.5" ry="2.2" fill="#C9B8A3" />
      <ellipse cx="50" cy="49" rx="4.5" ry="2.2" fill="#4F3524" />
      <rect x="64" y="16" width="14" height="10" rx="2" fill="#F2EDE4" stroke="#B6A896" strokeWidth="1.2" />
      <path d="M71 16 C67 10 64 9 62 12 C65 14 68 15 71 16 Z" fill="#3E8E3A" />
      <path d="M71 16 C75 10 78 9 80 12 C77 14 74 15 71 16 Z" fill="#2F7A2B" />
      <path d="M71 16 C70 9 72 6 73 10 C73 12 72 14 71 16 Z" fill="#4FA64B" />
    </svg>
  );
};

const PillarIcon: React.FC<{ kind: 'growth' | 'energy' | 'protection' }> = ({ kind }) => {
  if (kind === 'growth') {
    return (
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#D78B28] bg-[#FFF8EB] text-[#A24E12] shadow-xs">
        <TrendingUp className="w-5 h-5" aria-hidden="true" />
      </span>
    );
  }
  if (kind === 'energy') {
    return (
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#C74347] bg-[#FFF4F4] text-[#9E1F27] shadow-xs">
        <svg viewBox="0 0 28 28" className="w-6 h-6 stroke-current fill-none" strokeWidth="1.8" aria-hidden="true">
          <path d="M14 4 C16.8 8.5 17.5 13 14 18 C10.5 13 11.2 8.5 14 4 Z" />
          <path d="M14 18 C9.5 16.5 6.5 13 5.5 8.5 C9.5 9.5 12.2 12.5 14 18 Z" />
          <path d="M14 18 C18.5 16.5 21.5 13 22.5 8.5 C18.5 9.5 15.8 12.5 14 18 Z" />
          <path d="M6 21 Q14 24 22 21" strokeLinecap="round" />
        </svg>
      </span>
    );
  }
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#7E1B20] bg-[#FCF2F2] text-[#641016] shadow-xs">
      <ShieldCheck className="w-5 h-5" aria-hidden="true" />
    </span>
  );
};

export const AstroVastuServiceHighlightSection: React.FC<AstroVastuServiceHighlightProps> = ({
  eyebrow = 'ASTRO VASTU SERVICE',
  heading = 'Main Door Vastu',
  subheadingBadge = 'Vastu Analysis & Practical Remedies',
  imageSrc = vastuMainDoorImg,
  imageAlt = 'Traditional decorated Main Door entrance showcasing auspicious Vastu placement, lighting, and plants',
  pillars = DEFAULT_PILLARS,
  checksBannerHeading = 'What We Check in Your Main Entrance',
  checks = DEFAULT_CHECKS,
  showDirectionGuide = true,
  directionGuideHeading,
  directionGuideSubheading,
  directionGuideLead,
  directions,
  ctaLabel = 'Get Complete Main Entrance Vastu Analysis',
  onOpenBooking
}) => {
  const [activeCheckId, setActiveCheckId] = useState<string>(checks[0]?.id ?? '');
  const activeCheck = checks.find((c) => c.id === activeCheckId) || checks[0];

  return (
    <section
      aria-labelledby="astro-vastu-service-highlight-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#FBF4E5] via-[#F7EBDA] to-[#FAF2E3] border-b border-[#D8B476] text-[#3B0D10]"
    >
      {/* Subtle Radiating Sunburst Architectural Accent */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full opacity-[0.14]" fill="none">
          <circle cx="180" cy="40" r="240" stroke="#C89342" strokeWidth="1" />
          <circle cx="180" cy="40" r="340" stroke="#C89342" strokeWidth="0.8" strokeDasharray="4 6" />
          <path d="M0 440 Q 600 360 1200 440" stroke="#C89342" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
        {/* Top Row: Astro Vastu Service Intro & Benefit Pillars */}
        <div className="flex flex-col items-center text-center space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#D4A24C] bg-gradient-to-r from-[#530D12] via-[#701319] to-[#530D12] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FBE19C] shadow-xs">
            <span aria-hidden="true" className="text-[#E6B24C]">◆</span>
            <span>{eyebrow}</span>
            <span aria-hidden="true" className="text-[#E6B24C]">◆</span>
          </div>

          <div className="space-y-2.5">
            <h2
              id="astro-vastu-service-highlight-heading"
              className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#3D0C0F] leading-[1.06] tracking-tight"
            >
              {heading}
            </h2>

            <div className="inline-flex items-center justify-center rounded-full border border-[#BD7F1B] bg-gradient-to-b from-[#FCE08B] via-[#EBB644] to-[#D69626] px-6 py-1.5 shadow-sm">
              <span className="font-serif-display text-base sm:text-xl font-bold text-[#3A0C0F] leading-tight">
                {subheadingBadge}
              </span>
            </div>
          </div>

          {/* 3-Column Benefit Pillars Strip */}
          <div className="w-full max-w-3xl pt-1 grid grid-cols-3 divide-x divide-[#D4AF72]">
            {pillars.map((pillar) => (
              <div key={pillar.id} className="px-2 sm:px-6 flex flex-col items-center text-center gap-2">
                <PillarIcon kind={pillar.kind} />
                <p className="text-xs sm:text-sm font-bold text-[#2D140B] leading-snug">
                  {pillar.line1}
                  <span className="block">{pillar.line2}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Ornamental Divider */}
        <div aria-hidden="true" className="flex items-center justify-center gap-3 max-w-3xl mx-auto">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#CFA053] to-[#CFA053]" />
          <span className="text-[11px] text-[#B8771E]">◆</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#CFA053] to-[#CFA053]" />
        </div>

        {/* Interactive Check Your Main Door Direction Section (Positioned ABOVE What We Check) */}
        {showDirectionGuide && (
          <EntranceDirectionGuide
            heading={directionGuideHeading}
            subheadingBadge={directionGuideSubheading}
            leadText={directionGuideLead}
            imageSrc={imageSrc}
            imageAlt={imageAlt}
            directions={directions}
          />
        )}

        {/* Bottom Block: Royal Maroon Band Header + 5 Entrance Check Cards + CTA */}
        <div className="space-y-5">
          {/* Desktop & Tablet Unified Maroon Showcase Header + 5 Cards Band */}
          <div className="hidden sm:block">
            <div className="rounded-3xl border-2 border-[#D4A24C] bg-gradient-to-r from-[#580D13] via-[#7C141C] to-[#580D13] px-5 pt-4 pb-16 text-center shadow-md">
              <div className="inline-flex items-center justify-center gap-3 w-full">
                <span aria-hidden="true" className="h-px w-20 bg-gradient-to-r from-transparent to-[#F3C96C]" />
                <span aria-hidden="true" className="text-xs text-[#F3C96C]">◆</span>
                <h3 className="font-serif-display text-2xl lg:text-[28px] font-bold text-[#FFF9EE] leading-tight">
                  {checksBannerHeading}
                </h3>
                <span aria-hidden="true" className="text-xs text-[#F3C96C]">◆</span>
                <span aria-hidden="true" className="h-px w-20 bg-gradient-to-l from-transparent to-[#F3C96C]" />
              </div>
            </div>

            <div className="-mt-11 px-3 lg:px-5 grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {checks.map((check) => {
                const isSelected = check.id === activeCheck.id;
                return (
                  <button
                    key={check.id}
                    type="button"
                    onClick={() => setActiveCheckId(check.id)}
                    className={`rounded-2xl border px-3.5 py-5 flex flex-col items-center justify-center text-center gap-2.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-2 border-[#C88422] bg-[#FFFDF8] shadow-[0_14px_28px_-12px_rgba(88,13,19,0.35)] -translate-y-0.5'
                        : 'border-[#DFBF8B] bg-[#FFF8EB] hover:bg-[#FFFDF8] hover:border-[#CFA053] shadow-sm'
                    }`}
                  >
                    <CheckIllustration kind={check.illustration} />
                    <p className="text-sm font-bold text-[#3A0D10] leading-snug">
                      {check.titleLine1}
                      {check.titleLine2 && <span className="block">{check.titleLine2}</span>}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Responsive Compact List View Inside Royal Maroon Container */}
          <div className="sm:hidden rounded-2xl border-2 border-[#CFA053] bg-gradient-to-b from-[#6A1118] to-[#530C12] p-2.5 shadow-md">
            <h3 className="font-serif-display text-lg font-bold text-[#FFF9EE] text-center px-2 pt-1 pb-2.5 leading-snug">
              {checksBannerHeading}
            </h3>

            <div className="rounded-xl border border-[#DFBF8B] bg-[#FFFDF8] divide-y divide-[#EBDCB8] overflow-hidden">
              {checks.map((check) => {
                const isSelected = check.id === activeCheck.id;
                return (
                  <button
                    key={check.id}
                    type="button"
                    onClick={() => setActiveCheckId(check.id)}
                    className={`w-full px-3.5 py-3 text-left transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#FDF4E2]' : 'bg-[#FFFDF8]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <CheckIllustration kind={check.illustration} compact />
                        <span className="text-sm font-bold text-[#3A0D10] truncate">
                          {check.mobileTitle}
                        </span>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 text-[#8D4B12] transition-transform ${
                          isSelected ? 'rotate-90' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    {isSelected && (
                      <p className="mt-2 pl-13 text-xs text-[#543E2C] leading-relaxed">
                        {check.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Concise Active Check Insight Line on Desktop */}
          {activeCheck && (
            <p className="hidden sm:block text-center text-xs sm:text-sm text-[#543E2C] max-w-2xl mx-auto">
              <strong className="text-[#5B0E14]">{activeCheck.mobileTitle}:</strong>{' '}
              {activeCheck.detail}
            </p>
          )}

          {/* Full-Width Centered Royal Maroon CTA Pill */}
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#CFA053] bg-gradient-to-r from-[#580D13] via-[#7C141C] to-[#580D13] hover:brightness-110 px-5 sm:px-10 py-3.5 text-sm sm:text-base font-bold text-[#FFFDF7] text-center max-w-full shadow-[0_12px_28px_-10px_rgba(92,15,20,0.5)] transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#FCE29E]" aria-hidden="true" />
              <span>{ctaLabel}</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#FCE29E]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
