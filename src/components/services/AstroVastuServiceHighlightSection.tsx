import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  ChevronRight,
  Home,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import vastuMainDoorImg from '../../assets/images/vastu_main_door_1790322028938.jpg';
import { ScrollParallax, ScrollReveal } from '../ScrollReveal';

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
  mobileSubheadingBadge?: string;
  introQuote?: string;
  warningPrefix?: string;
  warningHighlight?: string;
  warningSuffix?: string;
  imageSrc?: string;
  imageAlt?: string;
  pillars?: {
    id: string;
    desktopLines: [string, string, string];
    mobileLines: [string, string];
    kind: 'growth' | 'energy' | 'protection';
  }[];
  checksBannerHeading?: string;
  mobileChecksHeading?: string;
  checks?: ServiceHighlightCheckItem[];
  ctaLabel?: string;
  mobileCtaLabel?: string;
  showChecksSection?: boolean;
  onOpenBooking: () => void;
}

export interface WhatWeCheckMainEntranceProps {
  checksBannerHeading?: string;
  mobileChecksHeading?: string;
  checks?: ServiceHighlightCheckItem[];
  ctaLabel?: string;
  mobileCtaLabel?: string;
  onOpenBooking: () => void;
}

const DEFAULT_PILLARS: NonNullable<AstroVastuServiceHighlightProps['pillars']> = [
  {
    id: 'opportunities',
    desktopLines: ['Attract', 'Growth &', 'New Opportunities'],
    mobileLines: ['Better', 'Opportunities'],
    kind: 'growth'
  },
  {
    id: 'energy',
    desktopLines: ['Bring', 'Positive', 'Energy'],
    mobileLines: ['Positive', 'Energy'],
    kind: 'energy'
  },
  {
    id: 'stability',
    desktopLines: ['Enhance', 'Stability &', 'Protection'],
    mobileLines: ['Stability', '& Protection'],
    kind: 'protection'
  }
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
  const sizeClass = compact ? 'w-10 h-8 shrink-0' : 'w-20 h-16';

  if (kind === 'pada') {
    return (
      <svg viewBox="0 0 88 68" className={sizeClass} aria-hidden="true">
        <polygon points="16,10 72,10 82,58 6,58" fill="#FFFDF8" stroke="#9B1C22" strokeWidth="2" />
        <line x1="30" y1="10" x2="25" y2="58" stroke="#B93C32" strokeWidth="1.2" />
        <line x1="44" y1="10" x2="44" y2="58" stroke="#B93C32" strokeWidth="1.2" />
        <line x1="58" y1="10" x2="63" y2="58" stroke="#B93C32" strokeWidth="1.2" />
        <line x1="13" y1="24" x2="75" y2="24" stroke="#B93C32" strokeWidth="1.2" />
        <line x1="10" y1="40" x2="78" y2="40" stroke="#B93C32" strokeWidth="1.2" />
        <circle cx="44" cy="34" r="13" fill="#FFFDF8" stroke="#9B1C22" strokeWidth="2" />
        <text x="44" y="38.5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#5A0D12">
          32
        </text>
      </svg>
    );
  }

  if (kind === 'threshold') {
    return (
      <svg viewBox="0 0 88 68" className={sizeClass} aria-hidden="true">
        <polygon points="10,44 26,26 76,26 68,44" fill="#FBE5BA" stroke="#A65E18" strokeWidth="1.8" />
        <polygon points="10,44 68,44 68,52 10,52" fill="#8C261A" stroke="#5D160F" strokeWidth="1.5" />
        <polygon points="68,44 76,26 76,34 68,52" fill="#701C12" stroke="#5D160F" strokeWidth="1.5" />
        <polygon points="18,41 30,29 68,29 62,41" fill="#F5CA78" stroke="#B66B20" strokeWidth="1" />
      </svg>
    );
  }

  if (kind === 'nameplate') {
    return (
      <svg viewBox="0 0 88 68" className={sizeClass} aria-hidden="true">
        <defs>
          <linearGradient id="brassPlateGradV2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBE192" />
            <stop offset="50%" stopColor="#E4AD44" />
            <stop offset="100%" stopColor="#C1821E" />
          </linearGradient>
        </defs>
        <rect x="10" y="16" width="68" height="36" rx="5" fill="url(#brassPlateGradV2)" stroke="#7E4C0E" strokeWidth="1.8" />
        <rect x="14" y="20" width="60" height="28" rx="3" fill="none" stroke="#FFF4C8" strokeWidth="1" strokeOpacity="0.65" />
        <circle cx="17" cy="34" r="2" fill="#5D3509" />
        <circle cx="71" cy="34" r="2" fill="#5D3509" />
        <text x="44" y="39.5" textAnchor="middle" fontSize="15" fontWeight="800" fill="#2A1205" fontFamily="serif">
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

const PillarGlyph: React.FC<{ kind: 'growth' | 'energy' | 'protection'; className?: string }> = ({
  kind,
  className = 'w-5 h-5'
}) => {
  if (kind === 'growth') {
    return <TrendingUp className={className} aria-hidden="true" />;
  }
  if (kind === 'energy') {
    return (
      <svg viewBox="0 0 28 28" className={`${className} stroke-current fill-none`} strokeWidth="1.9" aria-hidden="true">
        <path d="M14 4 C16.8 8.5 17.5 13 14 18 C10.5 13 11.2 8.5 14 4 Z" />
        <path d="M14 18 C9.5 16.5 6.5 13 5.5 8.5 C9.5 9.5 12.2 12.5 14 18 Z" />
        <path d="M14 18 C18.5 16.5 21.5 13 22.5 8.5 C18.5 9.5 15.8 12.5 14 18 Z" />
        <path d="M6 21 Q14 24 22 21" strokeLinecap="round" />
      </svg>
    );
  }
  return <ShieldCheck className={className} aria-hidden="true" />;
};

const LaurelSprigSvg: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <svg
    viewBox="0 0 24 54"
    aria-hidden="true"
    className={`w-4 h-10 shrink-0 fill-[#DDA333] opacity-90 ${flip ? '-scale-x-100' : ''}`}
  >
    <path d="M16 48 C10 38 9 22 14 7" stroke="#C68B22" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <ellipse cx="9" cy="40" rx="4.5" ry="2.2" transform="rotate(-35 9 40)" />
    <ellipse cx="8" cy="30" rx="4.5" ry="2.2" transform="rotate(-28 8 30)" />
    <ellipse cx="9" cy="20" rx="4.2" ry="2.1" transform="rotate(-22 9 20)" />
    <ellipse cx="12" cy="11" rx="3.8" ry="1.9" transform="rotate(-14 12 11)" />
  </svg>
);

export const AstroVastuServiceHighlightSection: React.FC<AstroVastuServiceHighlightProps> = ({
  eyebrow = 'ASTRO VASTU SERVICE',
  heading = 'Main Door Vastu',
  subheadingBadge = 'Unlock Prosperity, Protection & Positive Energy',
  mobileSubheadingBadge = 'Vastu Analysis & Remedies',
  introQuote = 'Your main entrance is the first point of energy into your home. The right Vastu guidance can improve growth, positivity and protection.',
  warningPrefix = 'Even a small entrance mistake can affect the',
  warningHighlight = 'complete Vastu balance',
  warningSuffix = 'of your home.',
  imageSrc = vastuMainDoorImg,
  imageAlt = 'Traditional decorated Main Door entrance showcasing auspicious Vastu placement, lighting, and plants',
  pillars = DEFAULT_PILLARS,
  checksBannerHeading = 'What We Check in Your Main Entrance',
  mobileChecksHeading = 'What We Check',
  checks = DEFAULT_CHECKS,
  ctaLabel = 'Get Complete Main Entrance Vastu Analysis',
  mobileCtaLabel = 'Get Complete Analysis',
  showChecksSection = true,
  onOpenBooking
}) => {
  return (
    <section
      aria-labelledby="astro-vastu-service-highlight-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#FBF4E5] via-[#F7EBDA] to-[#FAF2E3] border-b border-[#D8B476] text-[#3B0D10]"
    >
      {/* Subtle Decorative Royal Maroon & Gold Corner Ribbon Accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg viewBox="0 0 200 160" className="hidden lg:block absolute -top-2 -left-2 w-44 h-36 opacity-85" fill="none">
          <path d="M0 0 H155 C95 22 45 62 0 135 Z" fill="#630E15" />
          <path d="M155 0 C95 22 45 62 0 135" stroke="#E5B14B" strokeWidth="5" />
        </svg>
        <svg viewBox="0 0 220 120" className="hidden lg:block absolute -bottom-2 -right-2 w-56 h-28 opacity-85" fill="none">
          <path d="M220 120 H40 C110 95 170 55 220 5 Z" fill="#630E15" />
          <path d="M40 120 C110 95 170 55 220 5" stroke="#E5B14B" strokeWidth="5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6 sm:space-y-7">
        {/* ================= DESKTOP & TABLET TOP GRID ================= */}
        <div className="hidden sm:grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
          {/* Left Column (Centered Stack matching Mockup) */}
          <ScrollReveal variant="left" className="lg:col-span-7">
            <div className="flex flex-col items-center text-center space-y-4">
              {/* Maroon & Gold Eyebrow Pill */}
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#D4A24C] bg-gradient-to-r from-[#530D12] via-[#701319] to-[#530D12] px-5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#FFF4D2] shadow-sm">
                <Home className="w-3.5 h-3.5 text-[#FAD26A]" aria-hidden="true" />
                <span>{eyebrow}</span>
              </div>

              {/* Bold Maroon Title + Gold Curved Subtitle Ribbon */}
              <div className="space-y-2.5">
                <h2
                  id="astro-vastu-service-highlight-heading"
                  className="font-serif-display text-4xl lg:text-[54px] font-bold text-[#5A0C12] leading-[1.03] tracking-tight"
                >
                  {heading}
                </h2>

                <div className="relative overflow-hidden inline-flex items-center justify-center rounded-full border border-[#B87A18] bg-gradient-to-b from-[#FCE07B] via-[#F3BE3B] to-[#DE9B1E] px-7 py-1.5 shadow-sm">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/55 to-transparent vastu-gold-sheen"
                  />
                  <span className="relative font-serif-display text-base lg:text-[21px] font-bold text-[#2D090B] leading-tight">
                    {subheadingBadge}
                  </span>
                </div>
              </div>

              {/* Warm Ivory Quote Callout Banner */}
              <div className="w-full max-w-xl rounded-xl border border-[#DFBF8B] bg-[#FFFBF2]/95 px-5 py-3 shadow-xs">
                <p className="text-sm lg:text-[15px] font-semibold text-[#3C1B0D] leading-snug">
                  {introQuote}
                </p>
              </div>

              {/* 3 Gold-Rimmed Arched Cards with Floating Medallions & Laurel Leaves */}
              <div className="w-full max-w-2xl pt-5 grid grid-cols-3 gap-3.5 lg:gap-4">
                {pillars.map((pillar, idx) => (
                  <ScrollReveal
                    key={pillar.id}
                    variant="spring"
                    delay={idx === 0 ? '0' : idx === 1 ? '100' : '200'}
                  >
                    <div className="relative h-full rounded-2xl border border-[#D9A752] bg-gradient-to-b from-[#FFFDF7] to-[#FCEFD3] pt-7 pb-4 px-2 flex flex-col items-center justify-center text-center shadow-[0_12px_24px_-14px_rgba(120,66,18,0.35)] hover:-translate-y-1 transition-transform duration-200">
                      {/* Top Overlapping Circular Maroon-Gold Medallion */}
                      <span className="absolute -top-5 left-1/2 -translate-x-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#FCE08B] bg-gradient-to-b from-[#961820] via-[#6B0E14] to-[#4A080C] text-[#FAD26A] shadow-md">
                        <PillarGlyph kind={pillar.kind} className="w-5 h-5" />
                      </span>

                      <div className="flex items-center justify-center gap-1">
                        <LaurelSprigSvg />
                        <p className="text-xs lg:text-[13px] font-bold text-[#2D140B] leading-tight">
                          <span className="block">{pillar.desktopLines[0]}</span>
                          <span className="block">{pillar.desktopLines[1]}</span>
                          <span className="block">{pillar.desktopLines[2]}</span>
                        </p>
                        <LaurelSprigSvg flip />
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Gold-Rimmed Framed Entrance Door Photo with Scroll Depth */}
          <ScrollReveal variant="emerge" delay="150" className="lg:col-span-5 flex items-stretch">
            <div className="w-full overflow-hidden rounded-[28px] border-2 border-[#D4A24C] bg-[#3B160B] shadow-[0_18px_38px_-14px_rgba(88,42,14,0.32)]">
              <ScrollParallax scaleRange={0.06} yRange={-10} className="w-full h-[320px] lg:h-[360px]">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </ScrollParallax>
            </div>
          </ScrollReveal>
        </div>

        {/* ================= MOBILE TOP LAYOUT (Matches Mobile Mockup) ================= */}
        <div className="sm:hidden flex flex-col items-center text-center space-y-4">
          {/* Eyebrow with flanking diamond accents */}
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#D4A24C] bg-gradient-to-r from-[#530D12] via-[#701319] to-[#530D12] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFF4D2] shadow-sm">
            <span aria-hidden="true" className="text-[10px] text-[#FBE19C]">◆</span>
            <Home className="w-3.5 h-3.5 text-[#FAD26A]" aria-hidden="true" />
            <span>{eyebrow}</span>
            <span aria-hidden="true" className="text-[10px] text-[#FBE19C]">◆</span>
          </div>

          {/* Title + Gold Subtitle Banner */}
          <div className="space-y-2.5 px-1">
            <h2 className="font-serif-display text-[32px] font-bold text-[#5A0C12] leading-none tracking-tight">
              {heading}
            </h2>

            <div className="inline-flex items-center justify-center rounded-2xl border border-[#B87A18] bg-gradient-to-b from-[#FCE07B] via-[#F3BE3B] to-[#DE9B1E] px-4 py-1.5 shadow-sm max-w-full">
              <span className="font-serif-display text-[14px] font-bold text-[#2D090B] leading-snug text-center">
                {subheadingBadge || mobileSubheadingBadge}
              </span>
            </div>
          </div>

          {/* Framed Entrance Photo Directly Under Subtitle on Mobile */}
          <div className="w-full overflow-hidden rounded-2xl border-2 border-[#D4A24C] bg-[#3B160B] shadow-md">
            <img
              src={imageSrc}
              alt={imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-48 object-cover object-center"
            />
          </div>

          {/* Compact 3-Column Divided Pillars Strip with Circular Medallions */}
          <div className="w-full pt-1 grid grid-cols-3 divide-x divide-[#D4AF72]">
            {pillars.map((pillar) => {
              const badgeColors =
                pillar.kind === 'growth'
                  ? 'border-[#D78B28] text-[#7A181D]'
                  : pillar.kind === 'energy'
                  ? 'border-transparent text-[#A11B24]'
                  : 'border-[#8D4B12] text-[#7A181D]';
              return (
                <div key={pillar.id} className="px-1.5 flex flex-col items-center text-center gap-1.5">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF8] border-2 shadow-xs ${badgeColors}`}
                  >
                    <PillarGlyph
                      kind={pillar.kind}
                      className={pillar.kind === 'energy' ? 'w-7 h-7' : 'w-5 h-5'}
                    />
                  </span>
                  <p className="text-xs font-bold text-[#2D140B] leading-snug">
                    <span className="block">{pillar.mobileLines[0]}</span>
                    <span className="block">{pillar.mobileLines[1]}</span>
                  </p>
                </div>
              );
            })}
          </div>

          {/* Warm Ivory Quote Callout Banner on Mobile */}
          <div className="w-full rounded-xl border border-[#DFBF8B] bg-[#FFFBF2] px-4 py-3 shadow-xs">
            <p className="text-[13px] font-semibold text-[#3C1B0D] leading-relaxed text-center">
              {introQuote}
            </p>
          </div>
        </div>

        {/* ================= WARNING BANNER STRIP (Desktop, Tablet & Mobile) ================= */}
        <ScrollReveal variant="up" delay="100">
          <div className="rounded-2xl sm:rounded-full border border-[#D4A24C] bg-gradient-to-r from-[#530C12] via-[#7A131B] to-[#530C12] px-4 sm:px-7 py-2.5 shadow-md flex items-center justify-center gap-2.5 sm:gap-3 text-left sm:text-center max-w-5xl mx-auto">
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FBE08B] bg-[#B71C1C] text-[#FAD26A] shadow-xs"
            >
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.4]" />
            </span>
            <p className="text-xs sm:text-sm lg:text-base font-semibold text-[#FFF7E2] leading-snug">
              {warningPrefix}{' '}
              <span className="font-bold text-[#FAD26A]">{warningHighlight}</span>{' '}
              {warningSuffix}
            </p>
          </div>
        </ScrollReveal>

        {showChecksSection ? (
          <WhatWeCheckContent
            checksBannerHeading={checksBannerHeading}
            mobileChecksHeading={mobileChecksHeading}
            checks={checks}
            ctaLabel={ctaLabel}
            mobileCtaLabel={mobileCtaLabel}
            onOpenBooking={onOpenBooking}
          />
        ) : (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={onOpenBooking}
              className="relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#CFA053] bg-gradient-to-r from-[#580D13] via-[#84161F] to-[#580D13] hover:brightness-110 px-5 sm:px-10 py-3 sm:py-3.5 text-sm sm:text-base font-bold text-[#FFFDF7] text-center shadow-[0_12px_28px_-10px_rgba(92,15,20,0.5)] transition-all cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-[#FFE999]/35 to-transparent vastu-gold-sheen"
              />
              <Calendar className="relative w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#FCE29E]" aria-hidden="true" />
              <span className="relative sm:hidden whitespace-nowrap">{mobileCtaLabel}</span>
              <span className="relative hidden sm:inline">{ctaLabel}</span>
              <ArrowRight className="relative w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#FCE29E]" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

const WhatWeCheckContent: React.FC<WhatWeCheckMainEntranceProps> = ({
  checksBannerHeading = 'What We Check in Your Main Entrance',
  mobileChecksHeading = 'What We Check',
  checks = DEFAULT_CHECKS,
  ctaLabel = 'Get Complete Main Entrance Vastu Analysis',
  mobileCtaLabel = 'Get Complete Analysis',
  onOpenBooking
}) => {
  const [activeCheckId, setActiveCheckId] = useState<string>(checks[0]?.id ?? '');
  const [mobileExpandedCheckId, setMobileExpandedCheckId] = useState<string | null>(null);
  const activeCheck = checks.find((c) => c.id === activeCheckId) || checks[0];

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Desktop & Tablet Unified Maroon Header + 5 Cards */}
      <ScrollReveal variant="up" delay="100" className="hidden sm:block">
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
          {checks.map((check, idx) => {
            const isSelected = check.id === activeCheck.id;
            const delayMap = ['0', '75', '150', '200', '300'] as const;
            return (
              <ScrollReveal
                key={check.id}
                variant="spring"
                delay={delayMap[idx] ?? '0'}
              >
                <button
                  type="button"
                  onClick={() => setActiveCheckId(check.id)}
                  className={`w-full h-full rounded-2xl border px-3.5 py-5 flex flex-col items-center justify-center text-center gap-2.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-2 border-[#C88422] bg-[#FFFDF8] shadow-[0_14px_28px_-12px_rgba(88,13,19,0.35)] -translate-y-0.5'
                      : 'border-[#DFBF8B] bg-[#FFF8EB] hover:bg-[#FFFDF8] hover:border-[#CFA053] hover:-translate-y-1 shadow-sm'
                  }`}
                >
                  <CheckIllustration kind={check.illustration} />
                  <p className="text-sm font-bold text-[#3A0D10] leading-snug">
                    {check.titleLine1}
                    {check.titleLine2 && <span className="block">{check.titleLine2}</span>}
                  </p>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </ScrollReveal>

      {/* Mobile Compact List Card Matching Mobile Mockup */}
      <div className="sm:hidden rounded-2xl border-2 border-[#CFA053] bg-gradient-to-b from-[#6A1118] to-[#530C12] overflow-hidden shadow-md">
        <div className="flex items-center justify-center gap-2.5 px-3 py-2.5">
          <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-[#F3C96C]" />
          <span aria-hidden="true" className="text-[10px] text-[#F3C96C]">◆</span>
          <h3 className="font-serif-display text-lg font-bold text-[#FFF9EE] text-center leading-snug">
            {mobileChecksHeading}
          </h3>
          <span aria-hidden="true" className="text-[10px] text-[#F3C96C]">◆</span>
          <span aria-hidden="true" className="h-px w-8 bg-gradient-to-l from-transparent to-[#F3C96C]" />
        </div>

        <div className="rounded-t-2xl border-t border-[#DFBF8B] bg-[#FFFDF8] divide-y divide-[#EBDCB8]">
          {checks.map((check) => {
            const isExpanded = mobileExpandedCheckId === check.id;
            return (
              <button
                key={check.id}
                type="button"
                aria-expanded={isExpanded}
                onClick={() =>
                  setMobileExpandedCheckId((prev) => (prev === check.id ? null : check.id))
                }
                className={`w-full px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                  isExpanded ? 'bg-[#FDF4E2]' : 'bg-[#FFFDF8]'
                }`}
              >
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckIllustration kind={check.illustration} compact />
                    <span className="text-sm font-bold text-[#2E1308] truncate">
                      {check.mobileTitle}
                    </span>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 text-[#7A141D] transition-transform ${
                      isExpanded ? 'rotate-90' : ''
                    }`}
                    aria-hidden="true"
                  />
                </div>
                {isExpanded && (
                  <p className="mt-1.5 pl-13 text-xs text-[#543E2C] leading-relaxed">
                    {check.detail}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Check Detail Caption on Desktop */}
      {activeCheck && (
        <p className="hidden sm:block text-center text-xs sm:text-sm text-[#543E2C] max-w-2xl mx-auto">
          <strong className="text-[#5B0E14]">{activeCheck.mobileTitle}:</strong>{' '}
          {activeCheck.detail}
        </p>
      )}

      {/* Full-Width Centered Royal Maroon CTA Pill with Golden Glint */}
      <ScrollReveal variant="spring" delay="150">
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={onOpenBooking}
            className="relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#CFA053] bg-gradient-to-r from-[#580D13] via-[#84161F] to-[#580D13] hover:brightness-110 px-5 sm:px-10 py-3 sm:py-3.5 text-sm sm:text-base font-bold text-[#FFFDF7] text-center shadow-[0_12px_28px_-10px_rgba(92,15,20,0.5)] transition-all cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-[#FFE999]/35 to-transparent vastu-gold-sheen"
            />
            <Calendar className="relative w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#FCE29E]" aria-hidden="true" />
            <span className="relative sm:hidden whitespace-nowrap">{mobileCtaLabel}</span>
            <span className="relative hidden sm:inline">{ctaLabel}</span>
            <ArrowRight className="relative w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#FCE29E]" aria-hidden="true" />
          </button>
        </div>
      </ScrollReveal>
    </div>
  );
};

export const WhatWeCheckMainEntranceSection: React.FC<WhatWeCheckMainEntranceProps> = (props) => (
  <section
    id="what-we-check"
    aria-label="What we check in your main entrance"
    className="relative bg-gradient-to-b from-[#FBF4E5] via-[#F7EBDA] to-[#FAF2E3] border-b border-[#D8B476] py-8 sm:py-10"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <WhatWeCheckContent {...props} />
    </div>
  </section>
);
