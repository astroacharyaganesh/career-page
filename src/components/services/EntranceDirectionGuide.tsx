import React, { useState } from 'react';
import { Check, ChevronDown, ChevronRight, X } from 'lucide-react';
import vastuMainDoorImg from '../../assets/images/vastu_main_door_1790322028938.jpg';
import { ScrollParallax, ScrollReveal } from '../ScrollReveal';

export interface EntranceDirectionItem {
  id: string;
  labelLines: [string, string?];
  bannerTitle: string;
  compassAngleDeg: number;
  auspiciousEffects: string[];
  possibleIssues: string[];
}

export const DEFAULT_ENTRANCE_DIRECTIONS: EntranceDirectionItem[] = [
  {
    id: 'north-ne',
    labelLines: ['North /', 'North-East'],
    bannerTitle: 'North / North-East Entrance',
    compassAngleDeg: 22,
    auspiciousEffects: [
      'Growth & new opportunities',
      'Mental peace & positivity'
    ],
    possibleIssues: [
      'Unnecessary expenses',
      'Delay in important work'
    ]
  },
  {
    id: 'east',
    labelLines: ['East'],
    bannerTitle: 'East Entrance',
    compassAngleDeg: 90,
    auspiciousEffects: [
      'Social recognition & career progress',
      'Fresh morning vitality & harmony'
    ],
    possibleIssues: [
      'Blocked growth or low visibility',
      'Frequent fatigue & family friction'
    ]
  },
  {
    id: 'south-se',
    labelLines: ['South /', 'South-East'],
    bannerTitle: 'South / South-East Entrance',
    compassAngleDeg: 158,
    auspiciousEffects: [
      'Steady cash flow & bold execution',
      'Confidence & leadership stability'
    ],
    possibleIssues: [
      'Sudden financial drain or stress',
      'Restlessness & delayed decisions'
    ]
  },
  {
    id: 'west-nw',
    labelLines: ['West /', 'North-West'],
    bannerTitle: 'West / North-West Entrance',
    compassAngleDeg: 292,
    auspiciousEffects: [
      'Consistent gains & business stability',
      'Supportive partnerships & goodwill'
    ],
    possibleIssues: [
      'Income fluctuations or overdue dues',
      'Overthinking & unstable routines'
    ]
  }
];

interface EntranceDirectionGuideProps {
  heading?: string;
  subheadingBadge?: string;
  leadText?: string;
  imageSrc?: string;
  imageAlt?: string;
  showImage?: boolean;
  directions?: EntranceDirectionItem[];
}

const GoldCompassRose: React.FC<{ activeAngleDeg: number; className?: string }> = ({
  activeAngleDeg,
  className = 'w-24 h-24'
}) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="compassGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF5CC" stopOpacity="0.95" />
        <stop offset="65%" stopColor="#F8DC88" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#F8DC88" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="goldLeafLight" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFE999" />
        <stop offset="100%" stopColor="#D89220" />
      </linearGradient>
      <linearGradient id="goldLeafDark" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#B87314" />
        <stop offset="100%" stopColor="#7B4308" />
      </linearGradient>
    </defs>

    <circle cx="60" cy="60" r="52" fill="url(#compassGlow)" />
    <circle cx="60" cy="60" r="34" fill="none" stroke="#C8821D" strokeWidth="2.2" />
    <circle cx="60" cy="60" r="28" fill="none" stroke="#DFAC4C" strokeWidth="1" />

    {/* Minor Diagonal Star Points */}
    <polygon points="82,38 64,56 60,60 56,56" fill="#C98824" opacity="0.85" />
    <polygon points="82,38 60,60 64,64" fill="#8C510B" opacity="0.85" />
    <polygon points="38,82 56,64 60,60 64,64" fill="#C98824" opacity="0.85" />
    <polygon points="38,82 60,60 56,56" fill="#8C510B" opacity="0.85" />
    <polygon points="38,38 56,64 60,60 64,56" fill="#C98824" opacity="0.85" />
    <polygon points="82,82 64,56 60,60 56,64" fill="#8C510B" opacity="0.85" />

    {/* Cardinal Gold Compass Star */}
    <polygon points="60,22 66,54 60,60" fill="url(#goldLeafLight)" />
    <polygon points="60,22 54,54 60,60" fill="url(#goldLeafDark)" />
    <polygon points="60,98 66,66 60,60" fill="url(#goldLeafDark)" />
    <polygon points="60,98 54,66 60,60" fill="url(#goldLeafLight)" />
    <polygon points="98,60 66,54 60,60" fill="url(#goldLeafLight)" />
    <polygon points="98,60 66,66 60,60" fill="url(#goldLeafDark)" />
    <polygon points="22,60 54,54 60,60" fill="url(#goldLeafDark)" />
    <polygon points="22,60 54,66 60,60" fill="url(#goldLeafLight)" />

    {/* Active Bearing Indicator */}
    <g
      transform={`rotate(${activeAngleDeg} 60 60)`}
      className="transition-transform duration-200"
    >
      <polygon points="60,27 63,56 60,60 57,56" fill="#7A141D" stroke="#FFF3C4" strokeWidth="0.8" />
    </g>

    <circle cx="60" cy="60" r="4.2" fill="#FFF2BE" stroke="#8C500A" strokeWidth="1.4" />

    {/* Cardinal Direction Letters */}
    <text x="60" y="15" textAnchor="middle" fontSize="13" fontWeight="800" fill="#2A0E08">N</text>
    <text x="60" y="114" textAnchor="middle" fontSize="13" fontWeight="800" fill="#2A0E08">S</text>
    <text x="108" y="64.5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#2A0E08">E</text>
    <text x="11" y="64.5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#2A0E08">W</text>
  </svg>
);

export const EntranceDirectionGuide: React.FC<EntranceDirectionGuideProps> = ({
  heading = 'Check Your Main Door Direction',
  subheadingBadge = 'Know the Vastu Impact of Your Entrance',
  leadText = 'Select your main door direction to see key Vastu insights.',
  imageSrc = vastuMainDoorImg,
  imageAlt = 'Auspicious wooden main door entrance with marigold garland and warm brass lighting',
  showImage = true,
  directions = DEFAULT_ENTRANCE_DIRECTIONS
}) => {
  const [selectedId, setSelectedId] = useState<string>(directions[0]?.id ?? '');
  const [mobileOpenGroup, setMobileOpenGroup] = useState<'auspicious' | 'issues' | 'both'>('auspicious');

  const activeDirection = directions.find((dir) => dir.id === selectedId) || directions[0];

  if (!activeDirection) return null;

  const isAuspiciousOpen = mobileOpenGroup === 'auspicious' || mobileOpenGroup === 'both';
  const isIssuesOpen = mobileOpenGroup === 'issues' || mobileOpenGroup === 'both';

  const handleToggleMobileGroup = (group: 'auspicious' | 'issues') => {
    if (group === 'auspicious') {
      setMobileOpenGroup((prev) => (prev === 'auspicious' ? 'issues' : 'auspicious'));
    } else {
      setMobileOpenGroup((prev) => (prev === 'issues' ? 'auspicious' : 'issues'));
    }
  };

  return (
    <div className="space-y-6">
      {/* Centered Header Block: Display Heading + Gold Scalloped Pill + Lead Instruction */}
      <ScrollReveal variant="emerge">
        <div className="flex flex-col items-center text-center space-y-2.5">
          <div className="inline-flex items-center justify-center gap-3 w-full max-w-3xl">
            <span aria-hidden="true" className="hidden sm:inline-block h-px flex-1 max-w-[90px] bg-gradient-to-r from-transparent to-[#CFA053]" />
            <span aria-hidden="true" className="hidden sm:inline text-[10px] text-[#C88422]">◆</span>
            <h3 className="font-serif-display text-2xl sm:text-3xl lg:text-[40px] font-bold text-[#6A1016] leading-[1.1] tracking-tight text-balance">
              {heading}
            </h3>
            <span aria-hidden="true" className="hidden sm:inline text-[10px] text-[#C88422]">◆</span>
            <span aria-hidden="true" className="hidden sm:inline-block h-px flex-1 max-w-[90px] bg-gradient-to-l from-transparent to-[#CFA053]" />
          </div>

          <div className="inline-flex items-center justify-center rounded-full border border-[#BD7F1B] bg-gradient-to-b from-[#FCE08B] via-[#EBB644] to-[#D69626] px-6 sm:px-8 py-1.5 shadow-sm">
            <span className="font-serif-display text-sm sm:text-lg font-bold text-[#3A0C0F] leading-tight">
              {subheadingBadge}
            </span>
          </div>

          <p className="text-sm sm:text-base font-medium text-[#2E1A0F] max-w-xl">
            {leadText}
          </p>
        </div>
      </ScrollReveal>

      {/* Main Split: Left Direction Controls + Effects Panel | Right Door Showcase */}
      <div className={showImage ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch' : 'max-w-5xl mx-auto'}>
        {/* Left Interactive Direction Column */}
        <div className={showImage ? 'lg:col-span-8 flex flex-col justify-between space-y-5' : 'flex flex-col space-y-5'}>
          {/* Row of 4 Direction Selector Cards + Compass Rose */}
          <ScrollReveal variant="spring" delay="100">
            <div className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4">
            <div
              role="tablist"
              aria-label="Select main entrance direction"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 w-full sm:flex-1"
            >
              {directions.map((dir) => {
                const isSelected = dir.id === activeDirection.id;
                return (
                  <button
                    key={dir.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(dir.id)}
                    className={`relative rounded-2xl px-2.5 py-3.5 flex flex-col items-center justify-center text-center gap-2 transition-all duration-200 cursor-pointer min-h-[100px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A141D] focus-visible:ring-offset-2 ${
                      isSelected
                        ? 'border-2 border-[#A65C12] bg-gradient-to-b from-[#FCE696] via-[#F7CE62] to-[#EAB036] shadow-[0_12px_24px_-12px_rgba(166,92,18,0.55)] -translate-y-0.5'
                        : 'border border-[#E0BE86] bg-[#FFF8EB] hover:bg-[#FFFDF7] hover:border-[#C58C35] shadow-xs'
                    }`}
                  >
                    {/* Floating Maroon Checkmark Medallion when Selected */}
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full border-2 border-[#FCE4A0] bg-gradient-to-b from-[#7E141D] to-[#530C12] text-[#FFFDF7] flex items-center justify-center shadow-sm"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}

                    {/* Circular Directional Pointer Badge */}
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                        isSelected
                          ? 'border-[#9B5510] bg-[#FFF9E6] text-[#B95B0E] shadow-xs'
                          : 'border-[#D2922E] bg-gradient-to-b from-[#FFF5D4] to-[#FCE096] text-[#C86B14]'
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current">
                        <path
                          d="M12 2L19 20L12 16L5 20L12 2Z"
                          transform={`rotate(${dir.compassAngleDeg} 12 12)`}
                        />
                      </svg>
                    </span>

                    {/* Direction Title */}
                    <span className="text-xs sm:text-[13px] font-bold text-[#2A1008] leading-tight">
                      {dir.labelLines[0]}
                      {dir.labelLines[1] && <span className="block">{dir.labelLines[1]}</span>}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Golden N / E / S / W Compass Graphic with Scroll Rotation (Desktop / Tablet Row End) */}
            <div className="hidden sm:flex shrink-0 items-center justify-center">
              <ScrollParallax rotateRange={26} yRange={-8} className="vastu-compass-breathe">
                <GoldCompassRose
                  activeAngleDeg={activeDirection.compassAngleDeg}
                  className="w-24 h-24 lg:w-26 lg:h-26"
                />
              </ScrollParallax>
            </div>
            </div>
          </ScrollReveal>

          {/* Desktop & Tablet View: Arched Maroon Header + Split Ivory Card */}
          <ScrollReveal variant="scale" delay="200" className="hidden sm:block">
            <div className={`flex ${showImage ? 'justify-start sm:pl-6' : 'justify-center'}`}>
              <div className="relative overflow-hidden inline-flex items-center justify-center rounded-t-[24px] border-2 border-b-0 border-[#D4A24C] bg-gradient-to-r from-[#580D13] via-[#84161F] to-[#580D13] px-7 sm:px-10 py-2 shadow-sm">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-[#FFE999]/35 to-transparent vastu-gold-sheen"
                />
                <h4 className="relative font-serif-display text-lg sm:text-xl font-bold text-[#FFF7E2] leading-tight">
                  {activeDirection.bannerTitle}
                </h4>
              </div>
            </div>

            <div
              role="tabpanel"
              aria-label={activeDirection.bannerTitle}
              className="rounded-2xl sm:rounded-3xl border border-[#DFBF8B] bg-[#FFFDF8] px-5 sm:px-7 py-5 shadow-[0_14px_30px_-18px_rgba(88,42,14,0.25)]"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 md:divide-x md:divide-[#E6D1AA]">
                {/* Auspicious Effects */}
                <div className="md:pr-6 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#49A832] to-[#1E7516] text-white shadow-xs"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <h5 className="text-base sm:text-lg font-bold text-[#146B14] leading-tight">
                      Auspicious Effects
                    </h5>
                  </div>
                  <ul className="space-y-2 pl-0.5">
                    {activeDirection.auspiciousEffects.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm font-medium text-[#2A190E] leading-snug">
                        <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#1E821B] stroke-[2.75]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Possible Issues (if misaligned) */}
                <div className="md:pl-6 space-y-2.5">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#E12D2D] to-[#A11212] text-white shadow-xs"
                    >
                      <X className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <h5 className="text-base sm:text-lg font-bold text-[#941317] leading-tight">
                      Possible Issues{' '}
                      <span className="text-xs font-semibold text-[#7A181D]">
                        (if misaligned)
                      </span>
                    </h5>
                  </div>
                  <ul className="space-y-2 pl-0.5">
                    {activeDirection.possibleIssues.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm font-medium text-[#2A190E] leading-snug">
                        <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#C81E1E] stroke-[2.75]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Mobile Responsive Compact Accordion Card (Matches Mobile Mockup) */}
          <div className="sm:hidden rounded-2xl border border-[#CFA053] bg-[#FFFDF8] overflow-hidden shadow-sm">
            <div className="bg-gradient-to-r from-[#580D13] via-[#84161F] to-[#580D13] px-4 py-2.5 flex items-center justify-between text-[#FFF7E2]">
              <h4 className="font-serif-display text-base font-bold leading-tight">
                {activeDirection.bannerTitle}
              </h4>
              <ChevronDown className="w-4 h-4 text-[#FCE29E]" aria-hidden="true" />
            </div>

            <div className="divide-y divide-[#EBDCB8]">
              {/* Auspicious Effects Expandable Row */}
              <div>
                <button
                  type="button"
                  onClick={() => handleToggleMobileGroup('auspicious')}
                  aria-expanded={isAuspiciousOpen}
                  className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-[#FDF6E8] transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#49A832] to-[#1E7516] text-white"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span className="text-sm font-bold text-[#146B14]">Auspicious Effects</span>
                  </span>
                  <ChevronRight
                    className={`w-4 h-4 text-[#8D4B12] transition-transform ${isAuspiciousOpen ? 'rotate-90' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {isAuspiciousOpen && (
                  <ul className="px-4 pb-3 pl-12 space-y-1.5">
                    {activeDirection.auspiciousEffects.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs font-medium text-[#2A190E]">
                        <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#1E821B] stroke-[2.75]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Possible Issues Expandable Row */}
              <div>
                <button
                  type="button"
                  onClick={() => handleToggleMobileGroup('issues')}
                  aria-expanded={isIssuesOpen}
                  className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-[#FDF6E8] transition-colors"
                >
                  <span className="flex items-center gap-2.5 flex-wrap">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#E12D2D] to-[#A11212] text-white"
                    >
                      <X className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span className="text-sm font-bold text-[#941317]">
                      Possible Issues <span className="text-xs font-semibold">(if misaligned)</span>
                    </span>
                  </span>
                  <ChevronRight
                    className={`w-4 h-4 text-[#8D4B12] transition-transform ${isIssuesOpen ? 'rotate-90' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {isIssuesOpen && (
                  <ul className="px-4 pb-3 pl-12 space-y-1.5">
                    {activeDirection.possibleIssues.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs font-medium text-[#2A190E]">
                        <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#C81E1E] stroke-[2.75]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Desktop Main Door Architectural Showcase */}
        {showImage && (
          <div className="hidden lg:flex lg:col-span-4 items-stretch">
            <div className="relative w-full overflow-hidden rounded-3xl border-2 border-[#D4A24C] bg-[#3B160B] shadow-[0_18px_36px_-16px_rgba(88,42,14,0.32)]">
              <img
                src={imageSrc}
                alt={imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full min-h-[280px] object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240905]/45 via-transparent to-transparent"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
