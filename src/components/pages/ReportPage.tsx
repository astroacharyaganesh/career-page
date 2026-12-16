import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  Car,
  CheckCircle2,
  Compass,
  Download,
  Heart,
  HeartPulse,
  Languages,
  Loader2,
  Plane,
  Printer,
  RotateCcw,
  ShieldCheck,
  Target,
  UserCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollProgressThread } from '../ScrollReveal';
import {
  generateVarshphalReport,
  type VarshphalReportData
} from '../../data/varshphalEngine';
import {
  ensureBrowserLanguageFonts,
  getLanguageOption,
  REPORT_LANGUAGE_OPTIONS,
  type ReportLanguageCode
} from '../../data/varshphalLocales';
import { generateVarshphalPdfBlob } from '../../data/varshphalPdfGenerator';
import { VarshphalReportDocument } from '../reports/VarshphalReportDocument';
import heritageDeskBg from '../../assets/images/astrologers_heritage_desk_1796125728301.jpg';
import astroCardCareer from '../../assets/images/astro_card_career_1796806987000.jpg';
import astroCardHealth from '../../assets/images/astro_card_health_1796806985653.jpg';
import astroCardRelationship from '../../assets/images/astro_card_relationship_1796806986488.jpg';
import astroCardTravel from '../../assets/images/astro_card_travel_1796806987166.jpg';
import astroCardVehicle from '../../assets/images/journey_foundation_diya_1795866703071.jpg';
import hanishPortrait from '../../assets/images/regenerated_image_1787726256429.png';

interface ReportPageProps {
  onOpenBooking?: () => void;
}

const BANNER_ZODIAC_GLYPHS = [
  '♈\uFE0E',
  '♉\uFE0E',
  '♊\uFE0E',
  '♋\uFE0E',
  '♌\uFE0E',
  '♍\uFE0E',
  '♎\uFE0E',
  '♏\uFE0E',
  '♐\uFE0E',
  '♑\uFE0E',
  '♒\uFE0E',
  '♓\uFE0E'
];

const roundCoord = (value: number): number => Math.round(value * 100) / 100;

interface ReportAreaItem {
  id: string;
  title: string;
  points: [string, string, string];
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  image: string;
  imageAlt: string;
  vedicHousesFocus: string;
  timingGuidance: string;
  remedyNote: string;
}

const REPORT_LIFE_AREAS: ReportAreaItem[] = [
  {
    id: 'Career',
    title: 'Career',
    points: [
      'Study & educational path',
      'Job shift & promotion timing',
      'Business & income growth'
    ],
    icon: Briefcase,
    image: astroCardCareer,
    imageAlt: 'Classical Vedic Kundli birth chart parchment with antique brass Sun medallion and warm diya lamp',
    vedicHousesFocus: '10th House (Karma Bhava), 6th House, Saturn & Dashamsha (D10) alignment',
    timingGuidance:
      'Strong progressive momentum aligns during favourable Jupiter and 10th-lord sub-periods (Antardasha). Focused preparation over the next 45–90 days supports growth.',
    remedyNote:
      'Offer water to the rising Sun (Surya Arghya) on Sunday mornings and stay consistent with priority planning on Saturdays.'
  },
  {
    id: 'Health',
    title: 'Health',
    points: [
      'Vitality & energy trends',
      'Stress & immunity balance',
      'Careful transit periods'
    ],
    icon: HeartPulse,
    image: astroCardHealth,
    imageAlt: 'Illuminated Vedic lunar Nakshatra mandala parchment with copper Moon crescent and Rudraksha mala',
    vedicHousesFocus: 'Lagna (1st House), 6th House & Lunar vitality balance',
    timingGuidance:
      'Balance demanding Rahu/Saturn transit weeks by keeping meal timings regular and prioritising calm rest before lunar transitions.',
    remedyNote:
      'Observe light evening meals on Mondays and maintain calm morning pranayama for steady pranic vitality alongside medical care.'
  },
  {
    id: 'Relationship',
    title: 'Relationship',
    points: [
      'Love & chart compatibility',
      'Marriage & commitment windows',
      'Partnership harmony path'
    ],
    icon: Heart,
    image: astroCardRelationship,
    imageAlt: 'Traditional golden Navamsha Vedic marriage scroll beside antique gold bands and lit brass diya',
    vedicHousesFocus: '7th House (Kalatra Bhava), Venus, Jupiter & Navamsha (D9) harmony',
    timingGuidance:
      'Emotional harmony deepens as supportive Moon-Venus transits align with your 7th-lord period—avoid rushed decisions during heated Mars days.',
    remedyNote:
      'Practise calm honest dialogue on Fridays and offer white sweets or grains modestly to cultivate Shukra harmony.'
  },
  {
    id: 'Travel',
    title: 'Travel',
    points: [
      'Foreign travel possibilities',
      'Relocation & visa timing',
      'Auspicious journey dates'
    ],
    icon: Plane,
    image: astroCardTravel,
    imageAlt: 'Antique brass celestial astrolabe and magnetic compass resting on a golden Vedic constellation chart map',
    vedicHousesFocus: '9th House (Long Journeys), 12th House (Foreign Residence) & Rahu-Moon axis',
    timingGuidance:
      'Overseas travel and relocation windows brighten noticeably during active 9th-house or 12th-house sub-periods paired with waxing Moon days.',
    remedyNote:
      'Organise travel plans on Thursdays and donate a small portion of grains before embarking on long journeys.'
  },
  {
    id: 'Vehicle Purchase',
    title: 'Vehicle Purchase',
    points: [
      'Best Muhurta purchase timing',
      'Favourable vehicle colours',
      'Long-term road safety'
    ],
    icon: Car,
    image: astroCardVehicle,
    imageAlt: 'Carved wooden Vedic zodiac mandala wheel beside glowing brass diya oil lamp and classic Jyotish texts',
    vedicHousesFocus: '4th House (Vahana & Comfort), Venus & Mars chart strength',
    timingGuidance:
      'Vehicle acquisition favours periods clear of 4th-house affliction, especially during clean Shukla Paksha Pushya or Rohini lunar days.',
    remedyNote:
      'Choose balanced neutral or warm shades suited to your ascendant lord and perform a simple temple blessing on delivery day.'
  }
];

const REPORT_DELIVERABLES = [
  {
    title: 'D1 Lagna & D9 Navamsha Charts',
    desc: 'North-Indian Kundli charts with full 10-planet sidereal degrees and house table.',
    icon: Compass
  },
  {
    title: '2027 Timing Map & Year Glance',
    desc: 'Month-by-month matrix across Health, Relationships, Career, Education, Travel & Vehicle.',
    icon: Target
  },
  {
    title: 'Favourable & Caution Dates',
    desc: 'Daily 09:00–18:00 IST Chandrabala & Tarabala shortlist plus full Chandra Gochar tables.',
    icon: Calendar
  },
  {
    title: 'Instant 35-Page PDF Report',
    desc: 'Direct vector PDF download formatted identically to the Varshphal 2027 master edition.',
    icon: Download
  }
];

const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    title: 'Review Complete Coverage',
    desc: 'Charts, 2027 timing map, monthly transits & Chandra Gochar—all in 35 pages.',
    icon: Target
  },
  {
    num: '02',
    title: 'Enter Birth Details',
    desc: 'Fill 6 simple details and complete the ₹499 trial preview.',
    icon: Calendar
  },
  {
    num: '03',
    title: 'Download 35-Page PDF',
    desc: 'Automatically download your personalised 35-page PDF and unlock consultation savings.',
    icon: Download
  }
];

export const ReportPage: React.FC<ReportPageProps> = ({ onOpenBooking }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [reportLanguage, setReportLanguage] = useState<ReportLanguageCode>('en');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSimulatingPayment, setIsSimulatingPayment] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [generatedReport, setGeneratedReport] = useState<VarshphalReportData | null>(null);
  const [generatedPdfBlob, setGeneratedPdfBlob] = useState<Blob | null>(null);
  const [activeDeliverableIdx, setActiveDeliverableIdx] = useState(0);
  const [isDeliverablesPaused, setIsDeliverablesPaused] = useState(false);

  const formSectionRef = useRef<HTMLElement>(null);
  const previewSectionRef = useRef<HTMLElement>(null);
  const fullNameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isDeliverablesPaused || typeof window === 'undefined') return;
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveDeliverableIdx((prev) => (prev + 1) % REPORT_DELIVERABLES.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [isDeliverablesPaused]);

  const scrollToForm = () => {
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      fullNameInputRef.current?.focus();
    }, 350);
  };

  const handleLanguageChange = (nextLang: ReportLanguageCode) => {
    setReportLanguage(nextLang);
    if (nextLang !== 'en') {
      void ensureBrowserLanguageFonts(nextLang);
    }
    if (generatedReport) {
      const updated = generateVarshphalReport({
        fullName: generatedReport.fullName,
        email: generatedReport.email,
        phone: generatedReport.phone,
        birthDate: generatedReport.birthDateIso,
        birthTime: generatedReport.birthTimeRaw,
        birthPlace: birthPlace.trim() || generatedReport.birthPlaceDisplay,
        language: nextLang
      });
      setGeneratedReport(updated);
      setGeneratedPdfBlob(null);
    }
  };

  const handleGenerateReport = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const phoneDigits = phone.replace(/\D/g, '');
    const trimmedPlace = birthPlace.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (phoneDigits.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!birthDate) {
      setErrorMsg('Please select your date of birth.');
      return;
    }
    if (!birthTime) {
      setErrorMsg('Please enter your time of birth for accurate analysis.');
      return;
    }
    if (!trimmedPlace) {
      setErrorMsg('Please enter your birth place.');
      return;
    }

    setErrorMsg('');
    setIsSimulatingPayment(true);
    if (reportLanguage !== 'en') {
      void ensureBrowserLanguageFonts(reportLanguage);
    }

    // Simulated trial payment flow (no actual money deduction — developer trial demonstration)
    window.setTimeout(async () => {
      const reportData = generateVarshphalReport({
        fullName: trimmedName,
        email: trimmedEmail,
        phone: phone.trim(),
        birthDate,
        birthTime,
        birthPlace: trimmedPlace,
        language: reportLanguage
      });

      setGeneratedReport(reportData);
      setIsSimulatingPayment(false);

      try {
        setIsGeneratingPdf(true);
        const pdfBlob = await generateVarshphalPdfBlob(reportData);
        setGeneratedPdfBlob(pdfBlob);
        triggerBlobPdfDownload(pdfBlob, reportData.fullName, reportData.language);
      } finally {
        setIsGeneratingPdf(false);
      }

      window.setTimeout(() => {
        previewSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }, 550);
  };

  const triggerBlobPdfDownload = (blob: Blob, name: string, langCode: ReportLanguageCode) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = name.trim().replace(/[^a-zA-Z0-9]+/g, '-');
    const langOpt = getLanguageOption(langCode);
    link.href = url;
    link.download = `${safeName || 'Varshphal'}-Varshphal-2027-${langOpt.fileTag}-35pages.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleDownloadDirectPdf = async () => {
    if (!generatedReport || isGeneratingPdf) return;
    if (generatedPdfBlob) {
      triggerBlobPdfDownload(generatedPdfBlob, generatedReport.fullName, generatedReport.language);
      return;
    }
    try {
      setIsGeneratingPdf(true);
      const pdfBlob = await generateVarshphalPdfBlob(generatedReport);
      setGeneratedPdfBlob(pdfBlob);
      triggerBlobPdfDownload(pdfBlob, generatedReport.fullName, generatedReport.language);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrintPdfReport = () => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    document.body.classList.add('varshphal-printing');
    const cleanup = () => {
      document.body.classList.remove('varshphal-printing');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.setTimeout(() => {
      window.print();
      window.setTimeout(cleanup, 1200);
    }, 60);
  };

  return (
    <main className="flex-1 bg-[#FAF3E6] text-[#2B1910] relative">
      <div className="varshphal-no-print">
        <ScrollProgressThread />
      </div>

      {/* 1. HERO BANNER */}
      <section
        id="report-hero"
        className="varshphal-no-print relative overflow-hidden bg-gradient-to-r from-[#1A0509] via-[#3A0D16] to-[#26080E] text-white border-b-2 border-[#D4A446]/60"
      >
        {/* Crisp High-Res Desk & Bookshelf Ambient Right Layer */}
        <img
          src={heritageDeskBg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[60%] h-full object-cover object-center opacity-25 mix-blend-luminosity"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A0509] via-[#340A13]/88 to-[#24070C]/55"
        />

        {/* Radiant Moving & Rolling Golden Zodiac Chakra Mandala */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 sm:right-[4%] lg:right-[18%] top-1/2 -translate-y-1/2 w-[360px] sm:w-[470px] lg:w-[570px] aspect-square opacity-60 sm:opacity-65 select-none"
        >
          {/* Breathing Solar Amber Halo */}
          <div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(255,198,84,0.44)_0%,rgba(224,132,32,0.2)_42%,transparent_72%)] sacred-aura-pulse" />

          {/* Layer 1: Outer Clockwise Rolling Zodiac Wheel with Degree Ticks & 12 Signs */}
          <svg
            viewBox="0 0 360 360"
            className="absolute inset-0 w-full h-full fill-none banner-chakra-roll drop-shadow-[0_0_22px_rgba(245,186,70,0.32)]"
          >
            <defs>
              <linearGradient id="bannerChakraGold" x1="0" y1="0" x2="360" y2="360" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF0B5" />
                <stop offset="45%" stopColor="#F2C057" />
                <stop offset="100%" stopColor="#B86E18" />
              </linearGradient>
              <radialGradient id="bannerChakraBand" cx="50%" cy="50%" r="50%">
                <stop offset="68%" stopColor="#F4C862" stopOpacity="0" />
                <stop offset="76%" stopColor="#F4C862" stopOpacity="0.14" />
                <stop offset="94%" stopColor="#F4C862" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#B86E18" stopOpacity="0.06" />
              </radialGradient>
            </defs>

            <circle
              cx="180"
              cy="180"
              r="172"
              fill="url(#bannerChakraBand)"
              stroke="url(#bannerChakraGold)"
              strokeWidth="1.7"
            />
            <circle cx="180" cy="180" r="163" stroke="#F4C862" strokeOpacity="0.7" strokeWidth="0.85" strokeDasharray="3 3" />
            <circle cx="180" cy="180" r="133" stroke="url(#bannerChakraGold)" strokeWidth="1.4" />
            <circle cx="180" cy="180" r="127" stroke="#F4C862" strokeOpacity="0.55" strokeWidth="0.75" />

            {/* 72 Astronomical Degree Ticks */}
            {Array.from({ length: 72 }).map((_, idx) => {
              const angle = (idx * 5 * Math.PI) / 180;
              const isMajor = idx % 6 === 0;
              const inner = isMajor ? 163 : 167.5;
              return (
                <line
                  key={`tick-${idx}`}
                  x1={roundCoord(180 + Math.cos(angle) * inner)}
                  y1={roundCoord(180 + Math.sin(angle) * inner)}
                  x2={roundCoord(180 + Math.cos(angle) * 172)}
                  y2={roundCoord(180 + Math.sin(angle) * 172)}
                  stroke="#FBE192"
                  strokeOpacity={isMajor ? '0.9' : '0.45'}
                  strokeWidth={isMajor ? '1.3' : '0.7'}
                />
              );
            })}

            {/* 12 Zodiac House Spokes & Glowing Glyphs */}
            {BANNER_ZODIAC_GLYPHS.map((glyph, idx) => {
              const spokeAngle = (idx * 30 * Math.PI) / 180;
              const glyphAngle = ((idx * 30 + 15) * Math.PI) / 180;
              const gx = roundCoord(180 + Math.cos(glyphAngle) * 148);
              const gy = roundCoord(180 + Math.sin(glyphAngle) * 148);
              const dotX = roundCoord(180 + Math.cos(spokeAngle) * 127);
              const dotY = roundCoord(180 + Math.sin(spokeAngle) * 127);

              return (
                <g key={idx}>
                  <line
                    x1={roundCoord(180 + Math.cos(spokeAngle) * 127)}
                    y1={roundCoord(180 + Math.sin(spokeAngle) * 127)}
                    x2={roundCoord(180 + Math.cos(spokeAngle) * 172)}
                    y2={roundCoord(180 + Math.sin(spokeAngle) * 172)}
                    stroke="#F4C862"
                    strokeOpacity="0.7"
                    strokeWidth="1"
                  />
                  <circle cx={dotX} cy={dotY} r="2.2" fill="#FFE69A" />
                  <text
                    x={gx}
                    y={gy}
                    fill="#FDE396"
                    fillOpacity="0.92"
                    fontSize="16"
                    fontWeight="600"
                    textAnchor="middle"
                    dominantBaseline="central"
                    transform={`rotate(${idx * 30 + 105}, ${gx}, ${gy})`}
                  >
                    {glyph}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Layer 2: Middle Counter-Rotating Nakshatra & Sacred Yantra Ring */}
          <svg
            viewBox="0 0 360 360"
            className="absolute inset-0 w-full h-full fill-none banner-chakra-counter-roll"
          >
            <circle cx="180" cy="180" r="118" stroke="#F4C862" strokeOpacity="0.6" strokeWidth="1" strokeDasharray="3.5 4.5" />
            <circle cx="180" cy="180" r="94" stroke="#EFC356" strokeOpacity="0.65" strokeWidth="1.2" />

            {/* 24 Star Beads Along Nakshatra Orbit */}
            {Array.from({ length: 24 }).map((_, idx) => {
              const angle = (idx * 15 * Math.PI) / 180;
              return (
                <circle
                  key={`nak-${idx}`}
                  cx={roundCoord(180 + Math.cos(angle) * 112)}
                  cy={roundCoord(180 + Math.sin(angle) * 112)}
                  r={idx % 2 === 0 ? '2' : '1.2'}
                  fill="#FFE69C"
                  fillOpacity={idx % 2 === 0 ? '0.85' : '0.5'}
                />
              );
            })}

            {/* Interlaced 8-Point Sacred Yantra Squares */}
            <rect
              x="114"
              y="114"
              width="132"
              height="132"
              stroke="#F7D37A"
              strokeOpacity="0.52"
              strokeWidth="1.15"
            />
            <rect
              x="114"
              y="114"
              width="132"
              height="132"
              stroke="#F7D37A"
              strokeOpacity="0.52"
              strokeWidth="1.15"
              transform="rotate(45 180 180)"
            />
          </svg>

          {/* Layer 3: Inner Clockwise Rolling Solar Lotus Core */}
          <svg
            viewBox="0 0 360 360"
            className="absolute inset-0 w-full h-full fill-none banner-chakra-inner-roll"
          >
            <circle cx="180" cy="180" r="68" stroke="#FAD97A" strokeOpacity="0.72" strokeWidth="1.2" />
            <circle cx="180" cy="180" r="46" stroke="#F4C862" strokeOpacity="0.65" strokeWidth="1" strokeDasharray="2.5 3" />

            {/* 16 Alternating Sun-Ray Spokes */}
            {Array.from({ length: 16 }).map((_, idx) => {
              const angle = (idx * 22.5 * Math.PI) / 180;
              const outerR = idx % 2 === 0 ? 92 : 68;
              return (
                <line
                  key={`ray-${idx}`}
                  x1={roundCoord(180 + Math.cos(angle) * 24)}
                  y1={roundCoord(180 + Math.sin(angle) * 24)}
                  x2={roundCoord(180 + Math.cos(angle) * outerR)}
                  y2={roundCoord(180 + Math.sin(angle) * outerR)}
                  stroke="#FFE08C"
                  strokeOpacity={idx % 2 === 0 ? '0.72' : '0.45'}
                  strokeWidth={idx % 2 === 0 ? '1.15' : '0.8'}
                />
              );
            })}

            <circle cx="180" cy="180" r="24" fill="#F4C862" fillOpacity="0.18" stroke="#FFE79E" strokeWidth="1.4" />
            <circle cx="180" cy="180" r="8" fill="#FFE69A" fillOpacity="0.7" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 lg:pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-end">
            {/* Left Column: Exact Headline, Areas Strip, Birth Details + PDF Icons & CTA */}
            <div className="lg:col-span-7 pb-6 sm:pb-10 lg:pb-14 space-y-4 sm:space-y-5 self-center">
              <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.08] tracking-tight">
                <span className="text-white block">Get Your Personalised</span>
                <span className="text-[#EFC356] block">Astrology Report</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#F7EFE4] leading-snug">
                One report covering the key areas of your life.
              </p>

              {/* Cream-Gold All-Included Strip */}
              <div className="inline-flex flex-wrap items-center rounded-xl bg-[#FCE7A2] text-[#281105] px-3 py-2 shadow-md">
                {(
                  [
                    { id: 'Career', icon: Briefcase },
                    { id: 'Health', icon: HeartPulse },
                    { id: 'Relationship', icon: Heart },
                    { id: 'Travel', icon: Plane },
                    { id: 'Vehicle Purchase', icon: Car }
                  ] as const
                ).map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <React.Fragment key={item.id}>
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#B68B2E] px-1.5 sm:px-2 text-xs">
                          |
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={scrollToForm}
                        className="inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-md text-xs sm:text-[13px] font-semibold text-[#281105] hover:bg-[#E8C973]/60 transition cursor-pointer whitespace-nowrap"
                      >
                        <IconComp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.id}</span>
                      </button>
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Dual Highlights: Based on Your Birth Details | Downloadable PDF */}
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-1">
                <div className="flex items-center gap-3">
                  <svg
                    viewBox="0 0 40 40"
                    className="w-10 h-10 stroke-[#EFC356] fill-none shrink-0"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="34" height="34" rx="2" />
                    <line x1="3" y1="3" x2="37" y2="37" />
                    <line x1="37" y1="3" x2="3" y2="37" />
                    <polygon points="20,3 37,20 20,37 3,20" />
                  </svg>
                  <span className="text-xs sm:text-sm font-medium text-[#F6ECE0] leading-tight">
                    Based on Your
                    <br />
                    Birth Details
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden sm:block h-10 w-px bg-[#F4CA64]/30"
                />

                <div className="flex items-center gap-3">
                  <Download className="w-8 h-8 text-[#EFC356] shrink-0" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-medium text-[#F6ECE0] leading-tight">
                    Downloadable
                    <br />
                    PDF
                  </span>
                </div>
              </div>

              {/* Primary Gold Pill Button — Prominent on Both Mobile & Desktop */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#FAD96D] via-[#F2B737] to-[#FAD96D] hover:brightness-105 active:scale-[0.98] text-[#1C0B03] text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(242,190,71,0.34)] transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Get My Report</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>

            {/* Right Column: Larger High-Res Portrait of Astrologer Hanish Bagga */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end items-end relative">
              <div className="w-[300px] sm:w-[370px] lg:w-[440px] xl:w-[475px] h-[300px] sm:h-[370px] lg:h-[430px] xl:h-[460px] flex items-end justify-center relative">
                <img
                  src={hanishPortrait}
                  alt="Astrologer Hanish Bagga, Founder of Acharya Ganesh"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.7)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ALL 5 LIFE AREAS — LEFTWARD ROLLING CELESTIAL SHOWCASE */}
      <section
        id="what-clarity"
        className="varshphal-no-print relative overflow-hidden py-14 sm:py-16 bg-gradient-to-b from-[#FAF0DC] via-[#FDF8EC] to-[#F7EACF]"
      >
        {/* Subtle Corner Zodiac Arch Linework (Matches Reference Aesthetic) */}
        <svg
          viewBox="0 0 220 220"
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-64 sm:w-80 h-64 sm:h-80 stroke-[#CFA053]/30 fill-none"
        >
          <circle cx="110" cy="110" r="105" strokeWidth="1" />
          <circle cx="110" cy="110" r="82" strokeWidth="0.9" />
          <circle cx="110" cy="110" r="58" strokeWidth="0.8" />
          {Array.from({ length: 12 }).map((_, i) => {
            const rad = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={110 + 58 * Math.cos(rad)}
                y1={110 + 58 * Math.sin(rad)}
                x2={110 + 105 * Math.cos(rad)}
                y2={110 + 105 * Math.sin(rad)}
                strokeWidth="0.8"
              />
            );
          })}
        </svg>

        <svg
          viewBox="0 0 220 220"
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-64 sm:w-80 h-64 sm:h-80 stroke-[#CFA053]/30 fill-none"
        >
          <circle cx="110" cy="110" r="105" strokeWidth="1" />
          <circle cx="110" cy="110" r="82" strokeWidth="0.9" />
          <circle cx="110" cy="110" r="58" strokeWidth="0.8" />
          {Array.from({ length: 12 }).map((_, i) => {
            const rad = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={110 + 58 * Math.cos(rad)}
                y1={110 + 58 * Math.sin(rad)}
                x2={110 + 105 * Math.cos(rad)}
                y2={110 + 105 * Math.sin(rad)}
                strokeWidth="0.8"
              />
            );
          })}
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3 mb-9 sm:mb-11">
          <div className="flex items-center justify-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#5E2814]">
            <span
              aria-hidden="true"
              className="hidden sm:block h-px w-16 bg-gradient-to-r from-transparent to-[#CFA053]"
            />
            <span aria-hidden="true" className="text-[#C89235]">
              ✦
            </span>
            <span>Personalized Astrology Reports</span>
            <span aria-hidden="true" className="text-[#C89235]">
              ✦
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:block h-px w-16 bg-gradient-to-l from-transparent to-[#CFA053]"
            />
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#440B10] leading-[1.12]">
            What Do You Want{' '}
            <span className="italic relative inline-block px-1">
              Clarity
              <svg
                viewBox="0 0 140 12"
                aria-hidden="true"
                className="w-full h-2.5 -mt-0.5 text-[#D89D32] fill-none"
              >
                <path
                  d="M2 8 Q 70 1 138 7"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            On?
          </h2>

          <p className="text-sm sm:text-base text-[#4A2E1A] max-w-2xl mx-auto">
            Get personalized, astrology-backed guidance on the areas that matter most to you.
          </p>
        </div>

        {/* Continuous Rightward Rolling Carousel Strip (Pauses smoothly on hover/focus) */}
        <div className="relative z-10 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
          <div className="report-roll-track flex w-max items-stretch py-2">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex shrink-0 items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6"
              >
                {REPORT_LIFE_AREAS.map((area) => {
                  const IconComp = area.icon;
                  return (
                    <article
                      key={`${dupIdx}-${area.id}`}
                      className="w-[272px] sm:w-[292px] lg:w-[304px] shrink-0 rounded-[22px] bg-gradient-to-b from-[#FFFDF9] to-[#FCF2DC] border border-[#E5C689] hover:border-[#C58C35] shadow-[0_14px_32px_-14px_rgba(120,72,22,0.22)] transition-transform duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
                    >
                      <div>
                        {/* Card Top Artwork with Curved Warm Arch Bottom */}
                        <div className="relative h-40 sm:h-44 bg-[#2D140B] overflow-hidden">
                          <img
                            src={area.image}
                            alt={area.imageAlt}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          <svg
                            viewBox="0 0 320 26"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 left-0 w-full h-6 text-[#FFFDF9]"
                          >
                            <path d="M0,26 Q160,0 320,26 L320,26 L0,26 Z" fill="currentColor" />
                          </svg>
                        </div>

                        {/* Overlapping Circular Crimson-Gold Medallion */}
                        <div className="relative z-10 -mt-7 flex justify-center">
                          <span className="w-14 h-14 rounded-full bg-gradient-to-br from-[#8E161E] to-[#4A0A0F] border-2 border-[#FCE49C] ring-4 ring-[#FFFDF8] flex items-center justify-center text-[#FCE49C] shadow-lg">
                            <IconComp className="w-6 h-6" aria-hidden="true" />
                          </span>
                        </div>

                        {/* Title + 3 Clean Scannable Bullet Points (No Comma Strings) */}
                        <div className="px-5 pt-3 pb-4">
                          <h3 className="font-serif-display text-xl sm:text-[22px] font-bold text-[#420C10] text-center mb-3">
                            {area.title}
                          </h3>

                          <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#4E3422]">
                            {area.points.map((point) => (
                              <li key={point} className="flex items-start gap-2 leading-snug">
                                <span
                                  aria-hidden="true"
                                  className="text-[#C89235] text-[10px] mt-1 shrink-0"
                                >
                                  ✦
                                </span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Hairline Gold Diamond Divider + Crimson Pill CTA */}
                      <div className="px-5 pb-5 space-y-3.5">
                        <div className="flex items-center justify-center gap-2 text-[#CFA053]">
                          <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-[#DEC08D]" />
                          <span aria-hidden="true" className="text-[10px]">
                            ✦
                          </span>
                          <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-[#DEC08D]" />
                        </div>

                        <button
                          type="button"
                          tabIndex={dupIdx === 1 ? -1 : 0}
                          onClick={scrollToForm}
                          className="w-full py-2.5 px-5 rounded-full bg-gradient-to-r from-[#8E161E] via-[#680E14] to-[#4C090E] hover:brightness-110 active:scale-[0.98] text-white text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center gap-2 shadow-[0_6px_18px_rgba(104,14,20,0.3)] transition-all cursor-pointer whitespace-nowrap"
                        >
                          <span>Get Report</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Celestial Lunar Ornament */}
        <div className="relative z-10 max-w-lg mx-auto px-4 mt-8 flex items-center justify-center gap-3 text-[#C89235]">
          <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4A446]" />
          <span aria-hidden="true" className="text-xs">
            ✦
          </span>
          <span aria-hidden="true" className="text-sm">
            ☽
          </span>
          <span aria-hidden="true" className="w-3 h-3 rounded-full bg-gradient-to-br from-[#F4CA64] to-[#B67A20]" />
          <span aria-hidden="true" className="text-sm">
            ☾
          </span>
          <span aria-hidden="true" className="text-xs">
            ✦
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4A446]" />
        </div>
      </section>

      {/* 3. SPLIT DELIVERABLES & STREAMLINED COMPLETE PDF REPORT FORM */}
      <section id="report-form" ref={formSectionRef} className="varshphal-no-print pb-14 sm:pb-20 bg-[#FAF3E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
            {/* Left Column: What You'll Receive in Your Report (Interactive Spotlight & Celestial Motion) */}
            <div
              onMouseEnter={() => setIsDeliverablesPaused(true)}
              onMouseLeave={() => setIsDeliverablesPaused(false)}
              onFocus={() => setIsDeliverablesPaused(true)}
              onBlur={() => setIsDeliverablesPaused(false)}
              className="lg:col-span-5 rounded-2xl border border-[#DFC08B] bg-gradient-to-b from-[#FFFDF7] via-[#FAF0DB] to-[#F3E1BE] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-[0_20px_44px_-20px_rgba(92,46,10,0.26)]"
            >
              {/* Delicate Inner Manuscript Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#D8B472]/40"
              />

              {/* Subtle Top-Right Rolling Sacred Chakra Watermark */}
              <svg
                viewBox="0 0 220 220"
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 stroke-[#C88E32]/20 fill-none banner-chakra-roll"
              >
                <circle cx="110" cy="110" r="102" strokeWidth="1" />
                <circle cx="110" cy="110" r="80" strokeWidth="0.9" strokeDasharray="3 4" />
                <circle cx="110" cy="110" r="56" strokeWidth="0.9" />
                {Array.from({ length: 12 }).map((_, i) => {
                  const rad = (i * 30 * Math.PI) / 180;
                  return (
                    <line
                      key={i}
                      x1={roundCoord(110 + 56 * Math.cos(rad))}
                      y1={roundCoord(110 + 56 * Math.sin(rad))}
                      x2={roundCoord(110 + 102 * Math.cos(rad))}
                      y2={roundCoord(110 + 102 * Math.sin(rad))}
                      strokeWidth="0.8"
                    />
                  );
                })}
              </svg>

              <div className="relative z-10 space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8E350B]">
                    <span aria-hidden="true" className="text-[#C89235]">
                      ✦
                    </span>
                    <span>Complete 35-Page Varshphal Dossier</span>
                  </div>

                  <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#3D0C0F] leading-[1.15]">
                    What You’ll Receive in{' '}
                    <span className="italic text-[#7A181E]">Your Report</span>
                  </h2>
                </div>

                {/* Hairline Ornamental Divider */}
                <div aria-hidden="true" className="flex items-center gap-2 text-[#CFA053]">
                  <span className="h-px flex-1 bg-gradient-to-r from-[#D4A446]/70 via-[#D4A446]/35 to-transparent" />
                  <span className="text-[10px]">✦</span>
                </div>

                <div className="space-y-3">
                  {REPORT_DELIVERABLES.map((item, idx) => {
                    const IconComponent = item.icon;
                    const isActive = activeDeliverableIdx === idx;
                    const stepNum = `0${idx + 1}`;
                    return (
                      <motion.button
                        key={item.title}
                        type="button"
                        onMouseEnter={() => setActiveDeliverableIdx(idx)}
                        onFocus={() => setActiveDeliverableIdx(idx)}
                        onClick={scrollToForm}
                        animate={{
                          scale: isActive ? 1.012 : 1,
                          x: isActive ? 3 : 0
                        }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className={`group/item relative w-full text-left rounded-xl border p-3.5 sm:p-4 flex items-start gap-3.5 sm:gap-4 transition-colors duration-300 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E350B] ${
                          isActive
                            ? 'bg-[#FFFDF9] border-[#D49F43] shadow-[0_12px_26px_-14px_rgba(142,53,11,0.28)]'
                            : 'bg-[#FFFDF8]/65 border-[#E4C796]/75 hover:bg-[#FFFDF9] hover:border-[#D49F43]'
                        }`}
                      >
                        {/* Warm Gold Glint Sweep on Active Item */}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F6D37B]/25 to-transparent vastu-gold-sheen"
                          />
                        )}

                        <span
                          className={`relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isActive
                              ? 'bg-gradient-to-br from-[#8E161E] to-[#4A0A0F] border-[#EFC356] text-[#FCE49C] shadow-[0_6px_16px_rgba(104,14,20,0.3)] rotate-[4deg] scale-105'
                              : 'bg-[#FAF0DC] border-[#DEC08D] text-[#8E350B] group-hover/item:bg-gradient-to-br group-hover/item:from-[#8E161E] group-hover/item:to-[#4A0A0F] group-hover/item:border-[#EFC356] group-hover/item:text-[#FCE49C]'
                          }`}
                        >
                          <IconComponent className="w-5 h-5" aria-hidden="true" />
                        </span>

                        <div className="relative z-10 flex-1 min-w-0">
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="text-sm sm:text-[16px] font-bold text-[#2E180D] leading-snug">
                              {item.title}
                            </h3>
                            <span
                              className={`font-serif-display text-xs font-bold tabular-nums transition-colors duration-300 shrink-0 ${
                                isActive ? 'text-[#8E161E]' : 'text-[#A87634]'
                              }`}
                            >
                              {stepNum}
                            </span>
                          </div>
                          <p className="text-xs sm:text-[13px] text-[#5A4230] mt-1 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Complete 35-Page Animated Royal Maroon & Gold Dossier Strip */}
              <button
                type="button"
                onClick={scrollToForm}
                className="group/dossier relative z-10 mt-6 w-full text-left rounded-xl bg-gradient-to-r from-[#28070B] via-[#460D14] to-[#28070B] border border-[#D4A446]/65 p-4 text-white overflow-hidden shadow-[0_12px_28px_-12px_rgba(58,9,13,0.55)] hover:border-[#F2C66D] transition-all cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFE89C]/18 to-transparent vastu-gold-sheen"
                />

                <div className="relative z-10 flex items-center gap-3.5">
                  {/* Rotating Mini Chakra Emblem */}
                  <div className="w-11 h-11 rounded-full bg-[#1C0407]/75 border border-[#EFC356]/75 flex items-center justify-center shrink-0">
                    <svg
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                      className="w-8 h-8 stroke-[#F4C862] fill-none banner-chakra-roll"
                    >
                      <circle cx="24" cy="24" r="20" strokeWidth="1.2" />
                      <circle cx="24" cy="24" r="13" strokeWidth="1" strokeDasharray="2 2" />
                      <circle cx="24" cy="24" r="4" fill="#FFE498" fillOpacity="0.8" />
                      {Array.from({ length: 8 }).map((_, i) => {
                        const rad = (i * 45 * Math.PI) / 180;
                        return (
                          <line
                            key={i}
                            x1={roundCoord(24 + 6 * Math.cos(rad))}
                            y1={roundCoord(24 + 6 * Math.sin(rad))}
                            x2={roundCoord(24 + 20 * Math.cos(rad))}
                            y2={roundCoord(24 + 20 * Math.sin(rad))}
                            strokeWidth="1"
                          />
                        );
                      })}
                    </svg>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="text-xs sm:text-[13px] font-bold text-[#FAD97A] leading-tight">
                      35-Page Personalised Varshphal PDF
                    </div>
                    <div className="text-[11px] text-[#F6EBDC]/90 mt-1 leading-snug">
                      D1/D9 Kundli · 2027 Timing Map · Monthly Transits · Chandra Gochar
                    </div>
                  </div>

                  <ArrowRight
                    className="w-4 h-4 text-[#FAD97A] shrink-0 transition-transform duration-200 group-hover/dossier:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </div>

            {/* Right Column: Compact 6-Field Form or Trial Report Result */}
            <div className="lg:col-span-7 rounded-2xl border border-[#DEC292] bg-[#FFFDF9] p-6 sm:p-8 shadow-[0_18px_42px_-18px_rgba(92,46,10,0.22)] flex flex-col justify-center">
              {generatedReport ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EAD7B7] pb-4">
                    <div className="space-y-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                        Trial Payment Simulated (₹499 · ₹0 Deducted) · {generatedReport.demoTxnId}
                      </p>
                      <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#3D0C0F]">
                        Your 35-Page Varshphal Report Is Ready
                      </h2>
                      <p className="text-xs text-[#5A4230]">
                        Prepared for <strong>{generatedReport.fullName}</strong> (
                        {generatedReport.birthDateDisplay} · {generatedReport.birthTimeDisplay},{' '}
                        {generatedReport.birthPlaceDisplay}) · Ref {generatedReport.referenceCode}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5 whitespace-nowrap">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      <span>
                        35 Pages · {getLanguageOption(generatedReport.language).nativeLabel}
                      </span>
                    </span>
                  </div>

                  {/* Real Calculated Sidereal Lagna, Rashi & Nakshatra */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl bg-[#FAF2E2] border border-[#E2C698] p-4">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A593C] block">
                        Janma Lagna (D1 / D9)
                      </span>
                      <span className="font-serif-display text-base font-bold text-[#3D0C0F]">
                        {generatedReport.lagna.d1Rashi} {generatedReport.lagna.d1DegreeFormatted}
                      </span>
                      <span className="block text-[11px] text-[#6B4A2D]">
                        D9: {generatedReport.lagna.d9Rashi}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A593C] block">
                        Janma Rashi (Moon)
                      </span>
                      <span className="font-serif-display text-base font-bold text-[#3D0C0F]">
                        {generatedReport.moon.d1Rashi} ({generatedReport.moon.d1RashiVedic})
                      </span>
                      <span className="block text-[11px] text-[#6B4A2D] tabular-nums">
                        {generatedReport.moon.d1DegreeFormatted} · House {generatedReport.moon.d1House}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A593C] block">
                        Birth Nakshatra
                      </span>
                      <span className="font-serif-display text-base font-bold text-[#3D0C0F] tabular-nums">
                        {generatedReport.nakshatraName} · Pada {generatedReport.nakshatraPada}
                      </span>
                      <span className="block text-[11px] text-[#6B4A2D]">
                        Lord: {generatedReport.nakshatraLord}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#FAF2E2]/70 border border-[#EAD7B7] px-4 py-2.5">
                    <label
                      htmlFor="result-report-language"
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#3D0C0F]"
                    >
                      <Languages className="w-4 h-4 text-[#8E350B]" aria-hidden="true" />
                      <span>PDF Language:</span>
                    </label>
                    <select
                      id="result-report-language"
                      value={generatedReport.language}
                      onChange={(e) => handleLanguageChange(e.target.value as ReportLanguageCode)}
                      className="rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3 py-1.5 text-xs font-semibold text-[#2B1910] focus:border-[#8E350B] focus:outline-none cursor-pointer"
                    >
                      {REPORT_LANGUAGE_OPTIONS.map((opt) => (
                        <option key={opt.code} value={opt.code}>
                          {opt.dropdownLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#4A2E1A] leading-relaxed">
                    Your complete <strong>35-page A4 report</strong> has been calculated with your
                    D1 &amp; D9 diamond charts, 10-planet birth placements table, 2027 Timing Map,
                    monthly favourable &amp; caution dates (09:00–18:00 IST), sidereal planetary
                    transits, and full Chandra Gochar tables below.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleDownloadDirectPdf}
                      disabled={isGeneratingPdf}
                      className="px-6 py-3 rounded-full bg-gradient-to-r from-[#8E350B] via-[#A94412] to-[#8E350B] hover:brightness-110 disabled:opacity-75 text-white text-sm font-bold inline-flex items-center gap-2 shadow-md transition cursor-pointer whitespace-nowrap"
                    >
                      {isGeneratingPdf ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Download className="w-4 h-4" />
                      )}
                      <span>
                        {isGeneratingPdf ? 'Preparing 35-Page PDF...' : 'Download 35-Page PDF'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handlePrintPdfReport}
                      className="px-5 py-3 rounded-full border border-[#CFA053] bg-[#FAF2E2] hover:bg-[#F3E2BA] text-[#4A1216] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition cursor-pointer whitespace-nowrap"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print Copy</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setGeneratedReport(null);
                        setGeneratedPdfBlob(null);
                      }}
                      className="px-4 py-3 text-xs font-semibold text-[#6B4A2D] hover:text-[#3D0C0F] inline-flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Try Another</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleGenerateReport} className="space-y-5" noValidate>
                  <div className="space-y-1">
                    <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#3D0C0F]">
                      Get Your 35-Page Varshphal PDF
                    </h2>
                    <p className="text-xs sm:text-sm text-[#5A4230]">
                      Enter your birth details once to generate your complete 35-page Varshphal 2027 PDF.
                    </p>
                  </div>

                  {/* Clean 6-Field Layout */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="report-full-name"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1.5"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        ref={fullNameInputRef}
                        id="report-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2B1910] placeholder:text-[#9A8A7B] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="report-email"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1.5"
                      >
                        Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="report-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2B1910] placeholder:text-[#9A8A7B] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="report-phone"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1.5"
                      >
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="report-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2B1910] placeholder:text-[#9A8A7B] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="report-dob"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1.5"
                      >
                        Date of Birth <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="report-dob"
                        type="date"
                        required
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2B1910] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="report-birth-time"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1.5"
                      >
                        Time of Birth <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="report-birth-time"
                        type="time"
                        required
                        value={birthTime}
                        onChange={(e) => setBirthTime(e.target.value)}
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2B1910] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="report-birth-place"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1.5"
                      >
                        Birth Place <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="report-birth-place"
                        type="text"
                        required
                        value={birthPlace}
                        onChange={(e) => setBirthPlace(e.target.value)}
                        placeholder="City, State"
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2B1910] placeholder:text-[#9A8A7B] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="report-language"
                        className="flex items-center gap-1.5 text-xs font-bold text-[#3D0C0F] mb-1.5"
                      >
                        <Languages className="w-3.5 h-3.5 text-[#8E350B]" aria-hidden="true" />
                        <span>Report Language (PDF &amp; Preview)</span>
                      </label>
                      <select
                        id="report-language"
                        value={reportLanguage}
                        onChange={(e) => handleLanguageChange(e.target.value as ReportLanguageCode)}
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2.5 text-sm font-medium text-[#2B1910] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15 cursor-pointer"
                      >
                        {REPORT_LANGUAGE_OPTIONS.map((opt) => (
                          <option key={opt.code} value={opt.code}>
                            {opt.dropdownLabel}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
                    >
                      {errorMsg}
                    </p>
                  )}

                  {/* Trial ₹499 Price + Fake Payment Action Bar */}
                  <div className="pt-2 border-t border-[#EAD7B7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-0.5 tabular-nums">
                      <div className="flex items-baseline gap-2">
                        <span className="font-serif-display text-3xl sm:text-4xl font-bold text-[#3D0C0F] leading-none">
                          ₹499
                        </span>
                        <span className="text-xs font-semibold text-[#8E350B]">
                          Trial Demo Mode
                        </span>
                      </div>
                      <p className="text-[11px] text-[#6B4A2D]">
                        Simulated payment for developer preview — no money deducted.
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={isSimulatingPayment}
                      className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-[#8E350B] via-[#A94412] to-[#8E350B] hover:brightness-110 active:scale-[0.98] disabled:opacity-75 text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isSimulatingPayment ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Processing Trial ₹499...</span>
                        </>
                      ) : (
                        <>
                          <span>Pay ₹499 &amp; Get PDF Report</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FULL 35-PAGE PERSONALISED VARSHPHAL REPORT PREVIEW & PDF OUTPUT */}
      {generatedReport && (
        <section
          id="varshphal-preview-section"
          ref={previewSectionRef}
          className="bg-[#EADFD0] border-y-2 border-[#CFA053]/70 py-8 sm:py-10 print:bg-white print:border-0 print:py-0"
        >
          {/* Non-printing sticky action bar */}
          <div className="varshphal-no-print max-w-[820px] mx-auto px-4 mb-6">
            <div className="rounded-xl bg-[#270D09] text-white px-5 py-4 shadow-lg border border-[#613127] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#E6AE6F]">
                  35-PAGE VARSHPHAL 2027 DOCUMENT PREVIEW
                </div>
                <div className="font-serif-display text-lg sm:text-xl text-white">
                  {generatedReport.fullName} — {generatedReport.lagna.d1Rashi} Lagna &amp;{' '}
                  {generatedReport.moon.d1Rashi} Moon
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadDirectPdf}
                  disabled={isGeneratingPdf}
                  className="px-4 py-2 rounded-lg bg-[#E59E36] hover:bg-[#EDA943] disabled:opacity-75 text-[#27120C] text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                >
                  {isGeneratingPdf ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                  <span>{isGeneratingPdf ? 'Building PDF...' : 'Download 35-Page PDF'}</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrintPdfReport}
                  className="px-3.5 py-2 rounded-lg border border-[#7A493A] bg-[#361510] hover:bg-[#491D16] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Copy</span>
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal overflow guard on small screens while keeping exact 210mm x 297mm pages */}
          <div className="varshphal-scroll-shell overflow-x-auto px-3 sm:px-6 pb-4">
            <VarshphalReportDocument report={generatedReport} onOpenBooking={onOpenBooking} />
          </div>
        </section>
      )}

      {/* 4. EXCLUSIVE REPORT BENEFIT BANNER */}
      <section className="varshphal-no-print relative overflow-hidden bg-gradient-to-r from-[#1A080C] via-[#3A0F18] to-[#1C0910] text-white border-y-2 border-[#D4A446]/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_68%_at_86%_50%,rgba(242,190,71,0.22),transparent_70%),radial-gradient(ellipse_42%_60%_at_18%_60%,rgba(242,190,71,0.14),transparent_70%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Portrait of Hanish Bagga */}
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div className="w-[210px] sm:w-[240px] h-[220px] sm:h-[245px] flex items-end justify-center relative">
                <img
                  src={hanishPortrait}
                  alt="Astrologer Hanish Bagga, Founder of Acharya Ganesh"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.65)]"
                />
              </div>
            </div>

            {/* Center Offer Copy + 20% OFF Lockup */}
            <div className="lg:col-span-5 text-center lg:text-left space-y-3">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#FAD96D]">
                Exclusive Report Benefit
              </p>

              <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-[1.12] text-balance">
                Want to Discuss Your Report Personally?
              </h2>

              <p className="text-xs sm:text-sm text-[#F2EAE0]">
                After downloading your personalised report, unlock
              </p>

              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start rounded-xl overflow-hidden border border-[#EAB63B]/80 shadow-lg">
                <span className="bg-gradient-to-r from-[#FAD96D] to-[#E8AA2C] text-[#281105] font-serif-display text-xl sm:text-2xl font-extrabold px-4 py-1.5 tabular-nums">
                  20% OFF
                </span>
                <span className="bg-[#360E16] text-[#FFFDF7] font-serif-display text-base sm:text-lg font-bold px-4 py-1.5">
                  Personal Consultation
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#FCE29E]">
                with <strong className="font-bold text-white">Astrologer Hanish Bagga</strong>
              </p>

              <p className="text-xs text-[#DFD5CA]">
                Take your report further with personalised expert guidance.
              </p>
            </div>

            {/* Right Action CTA */}
            <div className="lg:col-span-3 flex justify-center lg:justify-end">
              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-gradient-to-r from-[#FAD96D] via-[#E8AA2C] to-[#FAD96D] hover:brightness-105 active:scale-[0.98] text-[#281105] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(242,190,71,0.3)] transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Unlock 20% Consultation Discount</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS + WHY THIS REPORT FOOTER BAR */}
      <section className="varshphal-no-print py-12 sm:py-16 bg-[#FAF3E6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="hidden sm:block h-px w-20 bg-gradient-to-r from-transparent to-[#CFA053]"
            />
            <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#3D0C0F] text-center">
              How It Works
            </h2>
            <span
              aria-hidden="true"
              className="hidden sm:block h-px w-20 bg-gradient-to-l from-transparent to-[#CFA053]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const IconComponent = step.icon;
              return (
                <div key={step.num} className="relative flex items-start gap-4">
                  <span className="w-14 h-14 rounded-full border border-[#DEC08D] bg-[#FFFDF8] flex items-center justify-center text-[#9E5E14] shrink-0 shadow-xs">
                    <IconComponent className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <span className="font-serif-display text-xl font-bold text-[#9E5E14] tabular-nums block">
                      {step.num}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#2D140B]">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-[#5A4230] leading-relaxed">{step.desc}</p>
                  </div>
                  {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block text-xl font-bold text-[#D4B07A] self-center ml-auto"
                    >
                      »»
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Why This Report? Trust Ribbon */}
          <div className="rounded-2xl border border-[#E0C394] bg-[#F5E8D2]/90 px-5 sm:px-8 py-4 sm:py-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
              <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#3D0C0F]">
                Why This Report?
              </h3>

              <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold text-[#2E180D] lg:border-l border-[#D8B476] lg:pl-4">
                <Award className="w-5 h-5 text-[#9E5E14] shrink-0" aria-hidden="true" />
                <span>17+ Years Experience</span>
              </div>

              <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold text-[#2E180D] lg:border-l border-[#D8B476] lg:pl-4">
                <Compass className="w-5 h-5 text-[#9E5E14] shrink-0" aria-hidden="true" />
                <span>Personalised Birth Chart Analysis</span>
              </div>

              <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold text-[#2E180D] lg:border-l border-[#D8B476] lg:pl-4">
                <ShieldCheck className="w-5 h-5 text-[#9E5E14] shrink-0" aria-hidden="true" />
                <span>Private &amp; Confidential</span>
              </div>

              <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold text-[#2E180D] lg:border-l border-[#D8B476] lg:pl-4">
                <UserCheck className="w-5 h-5 text-[#9E5E14] shrink-0" aria-hidden="true" />
                <span>Expert Consultation Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
