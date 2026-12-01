import React, { useState } from 'react';
import {
  Award,
  Star,
  Lock,
  Sparkles,
  Target,
  HandHeart,
  ShieldCheck,
  Headphones,
  Clock,
  Calendar,
  MapPin,
  Phone,
  Video,
  MessageCircle,
  Users,
  CheckCircle2,
  X,
  ArrowRight,
  Compass
} from 'lucide-react';
import { ScrollProgressThread, ScrollReveal, ScrollParallax } from '../ScrollReveal';
import hanishPortrait from '../../assets/images/regenerated_image_1787726256429.png';
import priyaPortrait from '../../assets/images/astrologer_priya_portrait_1796125726677.jpg';
import rohanPortrait from '../../assets/images/astrologer_rohan_portrait_1796125726934.jpg';
import nehaPortrait from '../../assets/images/astrologer_neha_portrait_1796125727132.jpg';
import arjunPortrait from '../../assets/images/astrologer_arjun_portrait_1796125728638.jpg';
import heritageDeskImg from '../../assets/images/astrologers_heritage_desk_1796125728301.jpg';

interface AstrologersPageProps {
  onOpenBooking?: () => void;
}

interface AstrologerProfile {
  id: string;
  name: string;
  role: string;
  experience: string;
  expertise: string;
  portrait: string;
  portraitAlt: string;
}

interface ConsultationOption {
  id: 'one-question' | '30-min' | '45-min';
  title: string;
  price: string;
  description: string;
}

type ConsultationMode = 'Office (Indirapuram)' | 'Phone' | 'Video';

const HERO_PILLARS = [
  {
    id: 'trained',
    title: 'Trained & Certified',
    subtitle: 'Classical Vedic scholars',
    icon: 'award' as const
  },
  {
    id: 'experience',
    title: 'Real Experience',
    subtitle: '40,000+ chart readings',
    icon: 'star' as const
  },
  {
    id: 'confidential',
    title: 'Confidential Counsel',
    subtitle: '100% private sessions',
    icon: 'lock' as const
  },
  {
    id: 'remedies',
    title: 'Practical Remedies',
    subtitle: 'Simple & doable steps',
    icon: 'sparkles' as const
  }
];

const TEAM_POSTER_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-12-01_at_5.06.39_PM_5eda1958.jpeg';

const COMMITMENT_ITEMS = [
  { id: 'accurate', label: 'Accurate Analysis', icon: 'target' as const },
  { id: 'doable', label: 'Practical & Doable Remedies', icon: 'hands' as const },
  { id: 'privacy', label: 'Privacy & Confidentiality', icon: 'shield' as const },
  { id: 'support', label: 'Dedicated Support', icon: 'support' as const }
];

const ASTROLOGY_TEAM: AstrologerProfile[] = [
  {
    id: 'priya',
    name: 'Astrologer Priya',
    role: 'Vedic Astrology Specialist',
    experience: '7+ Years of Experience',
    expertise: 'Expertise: Match Making, Career & Relationship',
    portrait: priyaPortrait,
    portraitAlt: 'Astrologer Priya, Vedic Astrology Specialist at Acharya Ganesh'
  },
  {
    id: 'rohan',
    name: 'Astrologer Rohan',
    role: 'Kundli Analysis Expert',
    experience: '6+ Years of Experience',
    expertise: 'Expertise: Career, Wealth & Business',
    portrait: rohanPortrait,
    portraitAlt: 'Astrologer Rohan, Kundli Analysis Expert at Acharya Ganesh'
  },
  {
    id: 'neha',
    name: 'Astrologer Neha',
    role: 'Family & Marriage Specialist',
    experience: '5+ Years of Experience',
    expertise: 'Expertise: Marriage, Family, Children & Health',
    portrait: nehaPortrait,
    portraitAlt: 'Astrologer Neha, Family and Marriage Specialist at Acharya Ganesh'
  },
  {
    id: 'arjun',
    name: 'Astrologer Arjun',
    role: 'Career & Finance Specialist',
    experience: '5+ Years of Experience',
    expertise: 'Expertise: Career, Finance, Vastu & Life Guidance',
    portrait: arjunPortrait,
    portraitAlt: 'Astrologer Arjun, Career and Finance Specialist at Acharya Ganesh'
  }
];

const TRUST_PILLARS = [
  { id: 'cert', label: 'Certified & Trained Professionals', icon: 'award' as const },
  { id: 'mentored', label: 'Personally Mentored by Hanish Bagga', icon: 'users' as const },
  { id: 'cases', label: 'Experience in Real-Life Cases', icon: 'compass' as const },
  { id: 'ethical', label: 'Ethical & Reliable Guidance', icon: 'shield' as const },
  { id: 'practical', label: 'Practical & Result-Oriented Remedies', icon: 'sparkles' as const }
];

const CONSULTATION_OPTIONS: ConsultationOption[] = [
  {
    id: 'one-question',
    title: 'One Question',
    price: '₹750 + GST',
    description: 'Quick guidance for a specific question or concern.'
  },
  {
    id: '30-min',
    title: '30-Minute Session',
    price: '₹2,500 + GST',
    description: 'In-depth discussion and detailed guidance.'
  },
  {
    id: '45-min',
    title: '45-Minute Session (2 Chats)',
    price: '₹4,500 + GST',
    description: 'Comprehensive consultation with extended clarity and solutions.'
  }
];

const CONSULTATION_MODES: { label: ConsultationMode; icon: 'office' | 'phone' | 'video' }[] = [
  { label: 'Office (Indirapuram)', icon: 'office' },
  { label: 'Phone', icon: 'phone' },
  { label: 'Video', icon: 'video' }
];

const ZODIAC_GLYPHS = [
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

const LaurelHalfSvg: React.FC<{ side: 'left' | 'right'; colorClass?: string }> = ({
  side,
  colorClass = 'text-[#C88F26]'
}) => (
  <svg
    viewBox="0 0 28 72"
    fill="none"
    aria-hidden="true"
    className={`w-5 h-12 sm:w-6 sm:h-14 shrink-0 ${colorClass} ${
      side === 'right' ? '-scale-x-100' : ''
    }`}
  >
    <path
      d="M23 65C12 53 8 36 13 13"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path d="M12 18C6 16 4 11 8 8C12 10 14 14 12 18Z" fill="currentColor" opacity="0.88" />
    <path d="M10 29C4 26 2 21 6 18C10 20 12 25 10 29Z" fill="currentColor" opacity="0.9" />
    <path d="M10 40C4 38 2 32 7 30C11 32 13 36 10 40Z" fill="currentColor" opacity="0.9" />
    <path d="M13 51C6 50 4 44 9 41C13 43 15 47 13 51Z" fill="currentColor" opacity="0.88" />
    <path d="M18 60C11 60 8 55 13 51C17 53 19 56 18 60Z" fill="currentColor" opacity="0.85" />
  </svg>
);

const GoldDividerHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-center justify-center gap-3 sm:gap-5">
    <div className="hidden sm:flex items-center flex-1 max-w-[160px] justify-end">
      <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#D8A543] to-[#C88B22]" />
      <span className="w-2 h-2 rotate-45 bg-[#D8A543] shrink-0" aria-hidden="true" />
    </div>
    <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#7A131D] text-center tracking-tight">
      {children}
    </h2>
    <div className="hidden sm:flex items-center flex-1 max-w-[160px]">
      <span className="w-2 h-2 rotate-45 bg-[#D8A543] shrink-0" aria-hidden="true" />
      <div className="h-[1.5px] w-full bg-gradient-to-r from-[#C88B22] via-[#D8A543] to-transparent" />
    </div>
  </div>
);

const ZodiacChakraBackdrop: React.FC = () => (
  <svg
    viewBox="0 0 420 420"
    fill="none"
    aria-hidden="true"
    className="w-full h-full drop-shadow-[0_0_28px_rgba(242,190,71,0.34)]"
  >
    <defs>
      <radialGradient id="astroChakraGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F8D878" stopOpacity="0.28" />
        <stop offset="65%" stopColor="#C98D28" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#081326" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="astroGoldRing" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFE69A" />
        <stop offset="50%" stopColor="#E1A330" />
        <stop offset="100%" stopColor="#FCE08B" />
      </linearGradient>
    </defs>

    <circle cx="210" cy="210" r="204" fill="url(#astroChakraGlow)" />

    <g className="celestial-wheel-spin">
      <circle cx="210" cy="210" r="190" stroke="url(#astroGoldRing)" strokeWidth="2.2" strokeOpacity="0.72" />
      <circle cx="210" cy="210" r="178" stroke="#EAB848" strokeWidth="1" strokeDasharray="3 5" strokeOpacity="0.55" />
      <circle cx="210" cy="210" r="144" stroke="url(#astroGoldRing)" strokeWidth="1.8" strokeOpacity="0.65" />
      <circle cx="210" cy="210" r="102" stroke="#EAB848" strokeWidth="1.2" strokeOpacity="0.45" />

      {ZODIAC_GLYPHS.map((glyph, idx) => {
        const deg = idx * 30;
        const rad = ((deg - 90) * Math.PI) / 180;
        const nextRad = ((deg + 15 - 90) * Math.PI) / 180;
        const x1 = 210 + 102 * Math.cos(rad);
        const y1 = 210 + 102 * Math.sin(rad);
        const x2 = 210 + 190 * Math.cos(rad);
        const y2 = 210 + 190 * Math.sin(rad);
        const gx = 210 + 162 * Math.cos(nextRad);
        const gy = 210 + 162 * Math.sin(nextRad);

        return (
          <g key={glyph}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#EAB848"
              strokeWidth="1"
              strokeOpacity="0.48"
            />
            <text
              x={gx}
              y={gy}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#FFE497"
              fillOpacity="0.82"
              fontSize="16"
              fontFamily="Georgia, serif"
            >
              {glyph}
            </text>
          </g>
        );
      })}
    </g>
  </svg>
);

export const AstrologersPage: React.FC<AstrologersPageProps> = ({ onOpenBooking }) => {
  const [selectedAstrologer, setSelectedAstrologer] = useState<string>('Acharya Ganesh Team (Any Available Expert)');
  const [selectedSessionId, setSelectedSessionId] = useState<ConsultationOption['id']>('30-min');
  const [selectedMode, setSelectedMode] = useState<ConsultationMode>('Video');
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);

  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [concern, setConcern] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const activeSession =
    CONSULTATION_OPTIONS.find((opt) => opt.id === selectedSessionId) || CONSULTATION_OPTIONS[1];

  const openTeamConsultationModal = (astrologerName?: string, sessionId?: ConsultationOption['id']) => {
    if (astrologerName) {
      setSelectedAstrologer(astrologerName);
    }
    if (sessionId) {
      setSelectedSessionId(sessionId);
    }
    setIsSubmitted(false);
    setBookingDrawerOpen(true);
  };

  const handleSubmitConsultation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) return;
    setIsSubmitted(true);
  };

  const whatsappSummaryHref = `https://wa.me/917300004325?text=${encodeURIComponent(
    `Namaste Acharya Ganesh Team, I would like to confirm my ${activeSession.title} (${activeSession.price}) consultation with ${selectedAstrologer} via ${selectedMode}. Name: ${
      clientName || 'Client'
    }, Phone: ${clientPhone || 'N/A'}${birthDate ? `, DOB: ${birthDate}` : ''}${
      concern ? `, Question: ${concern}` : ''
    }.`
  )}`;

  return (
    <main className="flex-1 bg-[#FAF1E2] text-[#2B1B12] relative">
      <ScrollProgressThread />

      {/* 1. CENTERED DARK CELESTIAL HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#071124] via-[#0F2449] to-[#08152E] text-white border-b-2 border-[#D4A446]/60">
        {/* Centered celestial aura & fine starfield */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_62%_at_50%_58%,rgba(242,190,71,0.22),transparent_70%),radial-gradient(circle_at_15%_20%,rgba(110,160,255,0.12),transparent_48%),radial-gradient(circle_at_85%_20%,rgba(110,160,255,0.12),transparent_48%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(#FFE8A3_1px,transparent_1px)] [background-size:36px_36px]"
        />

        <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-10 sm:pb-12 lg:pt-11 lg:pb-12">
          {/* Centered Top Typography Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-3.5">
            <div className="flex items-center justify-center gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#F5CC65]/90">
              <span className="hidden sm:block h-px w-10 bg-gradient-to-r from-transparent to-[#D4A446]" aria-hidden="true" />
              <span>Acharya Ganesh · Vedic Counsel</span>
              <span className="hidden sm:block h-px w-10 bg-gradient-to-l from-transparent to-[#D4A446]" aria-hidden="true" />
            </div>

            <h1 className="font-serif-display text-3xl sm:text-5xl lg:text-[56px] leading-[1.06] font-bold tracking-tight">
              <span className="text-white/95">Meet Our </span>
              <span className="bg-gradient-to-b from-[#FFF2BE] via-[#F2BE47] to-[#D48D1A] bg-clip-text text-transparent drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
                Astrologers
              </span>
            </h1>

            <div className="inline-flex items-center justify-center rounded-md bg-gradient-to-r from-[#F9D86B] via-[#EAB63B] to-[#D79922] px-4 py-1.5 sm:px-5 sm:py-1.5 shadow-[0_6px_18px_rgba(234,182,59,0.28)]">
              <span className="text-xs sm:text-sm lg:text-base font-bold tracking-tight text-[#2B1206]">
                A Trusted &amp; Trained Consultation Team
              </span>
            </div>

            <p className="text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#EFF2F7] max-w-xl mx-auto pt-0.5">
              Get personalised guidance from <strong className="text-[#FCE08B] font-semibold">Hanish Bagga</strong> and our
              certified team of Vedic Astrology experts.
            </p>
          </div>

          {/* Centered Portrait Stage Flanked Symmetrically by 4 Pillars */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-5">
            {/* Desktop Left Wing (2 Pillars) */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-3.5">
              {HERO_PILLARS.slice(0, 2).map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-xl bg-[#0D1E42]/85 border border-[#D4A446]/45 px-4 py-3.5 flex items-center gap-3.5 shadow-[inset_0_1px_0_rgba(255,232,158,0.14)] backdrop-blur-xs"
                >
                  <span className="w-10 h-10 rounded-full bg-[#E5B84B]/15 border border-[#E5B84B]/45 flex items-center justify-center text-[#F6D277] shrink-0">
                    {pillar.icon === 'award' && <Award className="w-4.5 h-4.5" />}
                    {pillar.icon === 'star' && <Star className="w-4.5 h-4.5" />}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white leading-snug">{pillar.title}</div>
                    <div className="text-xs text-[#D6DFEE] leading-snug">{pillar.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Center Focal Portrait + Glowing Vedic Chakra */}
            <div className="lg:col-span-6 flex flex-col items-center justify-end">
              <ScrollParallax
                yRange={12}
                className="relative w-[280px] h-[270px] sm:w-[350px] sm:h-[330px] lg:w-[400px] lg:h-[375px] mx-auto"
              >
                <div className="relative w-full h-full flex items-end justify-center">
                  <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[270px] h-[270px] sm:w-[330px] sm:h-[330px] lg:w-[375px] lg:h-[375px]">
                    <ZodiacChakraBackdrop />
                  </div>

                  <div className="relative z-10 w-[240px] sm:w-[295px] lg:w-[340px] h-[94%] mx-auto flex items-end justify-center">
                    <img
                      src={hanishPortrait}
                      alt="Acharya Hanish Bagga, Founder and Lead Mentor at Acharya Ganesh"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain object-bottom translate-x-[3%] drop-shadow-[0_14px_30px_rgba(0,0,0,0.65)]"
                    />
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-12 bg-gradient-to-t from-[#08152E] via-[#08152E]/65 to-transparent"
                  />
                </div>
              </ScrollParallax>

              {/* Golden Horizon Accent + Primary Hero Action */}
              <div className="relative z-20 w-full max-w-md border-t border-[#D4A446]/55 pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => openTeamConsultationModal()}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#FAD96D] via-[#E8AA2C] to-[#FAD96D] hover:brightness-105 active:scale-[0.98] text-[#2B1206] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(242,190,71,0.3)] transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Consultation Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href="#choose-consultation"
                  className="text-xs sm:text-sm font-semibold text-[#FCE08B] hover:text-white underline underline-offset-4 transition-colors"
                >
                  View Session Plans
                </a>
              </div>
            </div>

            {/* Desktop Right Wing (2 Pillars) */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-3.5">
              {HERO_PILLARS.slice(2, 4).map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-xl bg-[#0D1E42]/85 border border-[#D4A446]/45 px-4 py-3.5 flex items-center gap-3.5 shadow-[inset_0_1px_0_rgba(255,232,158,0.14)] backdrop-blur-xs"
                >
                  <span className="w-10 h-10 rounded-full bg-[#E5B84B]/15 border border-[#E5B84B]/45 flex items-center justify-center text-[#F6D277] shrink-0">
                    {pillar.icon === 'lock' && <Lock className="w-4.5 h-4.5" />}
                    {pillar.icon === 'sparkles' && <Sparkles className="w-4.5 h-4.5" />}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white leading-snug">{pillar.title}</div>
                    <div className="text-xs text-[#D6DFEE] leading-snug">{pillar.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile/Tablet Unified 4-Pillar Grid */}
            <div className="grid grid-cols-2 gap-3 max-w-xl mx-auto w-full lg:hidden">
              {HERO_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-xl bg-[#0D1E42]/85 border border-[#D4A446]/45 px-3 py-3 flex items-center gap-2.5 text-left"
                >
                  <span className="w-8 h-8 rounded-full bg-[#E5B84B]/15 border border-[#E5B84B]/40 flex items-center justify-center text-[#F6D277] shrink-0">
                    {pillar.icon === 'award' && <Award className="w-4 h-4" />}
                    {pillar.icon === 'star' && <Star className="w-4 h-4" />}
                    {pillar.icon === 'lock' && <Lock className="w-4 h-4" />}
                    {pillar.icon === 'sparkles' && <Sparkles className="w-4 h-4" />}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13px] font-bold text-white leading-tight">
                      {pillar.title}
                    </div>
                    <div className="text-[11px] text-[#D6DFEE] leading-tight mt-0.5">
                      {pillar.subtitle}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR COMMITMENT HORIZONTAL STRIP */}
      <section className="bg-[#FBF6EC] border-b border-[#E3CCA0]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-0">
            <div className="lg:col-span-3 flex items-center justify-center lg:justify-start gap-1.5">
              <LaurelHalfSvg side="left" colorClass="text-[#C88F26]" />
              <div className="text-center font-serif-display font-bold text-[#6B121B] leading-tight text-lg sm:text-xl px-1">
                <span className="block text-base sm:text-lg">Our</span>
                <span>Commitment</span>
              </div>
              <LaurelHalfSvg side="right" colorClass="text-[#C88F26]" />
            </div>

            <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DEC798]">
              {COMMITMENT_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-center lg:justify-start gap-2.5 px-3 py-2.5 sm:py-1.5"
                >
                  <span className="w-8 h-8 rounded-full bg-[#F7E7C4] border border-[#D9AE57] flex items-center justify-center text-[#7A131D] shrink-0">
                    {item.icon === 'target' && <Target className="w-4 h-4" />}
                    {item.icon === 'hands' && <HandHeart className="w-4 h-4" />}
                    {item.icon === 'shield' && <ShieldCheck className="w-4 h-4" />}
                    {item.icon === 'support' && <Headphones className="w-4 h-4" />}
                  </span>
                  <span className="text-xs sm:text-[13px] font-semibold text-[#2E1A11] leading-snug">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR EXPERT ASTROLOGY TEAM */}
      <section className="relative py-12 sm:py-16 bg-[#FAF1E2] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_15%,rgba(229,184,75,0.28),transparent_55%)]"
        />

        <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <ScrollReveal variant="up">
            <div className="space-y-3 text-center">
              <GoldDividerHeading>Our Expert Astrology Team</GoldDividerHeading>
              <p className="text-sm sm:text-base text-[#3D2B1F] max-w-2xl mx-auto leading-relaxed">
                A team of experienced and trained astrologers, personally mentored and guided by{' '}
                <strong className="font-semibold text-[#6B121B]">Hanish Bagga</strong>, to provide reliable and
                result-oriented consultations.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {ASTROLOGY_TEAM.map((member, idx) => (
              <ScrollReveal
                key={member.id}
                variant="spring"
                delay={idx === 0 ? '0' : idx === 1 ? '75' : idx === 2 ? '150' : '200'}
              >
                <article className="h-full rounded-2xl bg-[#FDF9F0] border border-[#DCBA70] shadow-[0_10px_28px_-14px_rgba(92,46,10,0.2)] hover:shadow-[0_16px_34px_-14px_rgba(122,19,29,0.28)] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
                  {/* Portrait & Maroon Name Plate */}
                  <div className="relative aspect-[4/3.55] bg-[#E8D7BC] overflow-hidden">
                    <img
                      src={member.portrait}
                      alt={member.portraitAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />

                    {/* Corner label ribbon */}
                    <span className="absolute top-2.5 right-0 bg-[#E8B84B] text-[#2A1006] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-l-md shadow-sm border-y border-l border-[#FFF0BF]/60">
                      Team Astrologer
                    </span>

                    {/* Maroon name banner */}
                    <div className="absolute inset-x-3 bottom-2.5 rounded-lg bg-gradient-to-r from-[#5B0F17] via-[#831520] to-[#5B0F17] border border-[#D8A543]/70 py-1.5 px-3 text-center shadow-lg">
                      <h3 className="font-serif-display text-base sm:text-[17px] font-bold text-[#FBE8B6] tracking-wide">
                        {member.name}
                      </h3>
                    </div>
                  </div>

                  {/* Metadata Details */}
                  <div className="px-4 py-4 space-y-2.5 flex-1 text-left">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F5E2B7] border border-[#D4A446]/60 flex items-center justify-center text-[#7A131D] shrink-0">
                        <Award className="w-3 h-3" />
                      </span>
                      <span className="text-[13px] font-semibold text-[#2E1A11] leading-snug">
                        {member.role}
                      </span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F5E2B7] border border-[#D4A446]/60 flex items-center justify-center text-[#7A131D] shrink-0">
                        <Clock className="w-3 h-3" />
                      </span>
                      <span className="text-[13px] font-medium text-[#3D2B1F] tabular-nums leading-snug">
                        {member.experience}
                      </span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F5E2B7] border border-[#D4A446]/60 flex items-center justify-center text-[#7A131D] shrink-0">
                        <Target className="w-3 h-3" />
                      </span>
                      <span className="text-[12.5px] font-medium text-[#4A3525] leading-snug">
                        {member.expertise}
                      </span>
                    </div>
                  </div>

                  {/* Bottom CTA Button */}
                  <div className="px-4 pb-4">
                    <button
                      type="button"
                      onClick={() => openTeamConsultationModal(member.name)}
                      className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-[#650F17] via-[#891621] to-[#650F17] hover:brightness-110 active:scale-[0.98] text-white text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer"
                    >
                      <span>Book Consultation</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY OUR ASTROLOGERS ARE TRUSTED (ROYAL MAROON BAND) */}
      <section className="bg-gradient-to-r from-[#580B13] via-[#7A121C] to-[#580B13] border-y-2 border-[#D4A64A]/70 text-white">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4">
            <div className="lg:col-span-3 flex items-center justify-center lg:justify-start gap-1.5">
              <LaurelHalfSvg side="left" colorClass="text-[#F0C156]" />
              <h2 className="font-serif-display text-lg sm:text-xl font-bold text-[#FFF6DE] leading-snug text-center px-1">
                Why Our <span className="text-[#F5CC65] block">Astrologers</span> Are Trusted
              </h2>
              <LaurelHalfSvg side="right" colorClass="text-[#F0C156]" />
            </div>

            <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E3B452]/25">
              {TRUST_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="flex flex-col items-center text-center px-3 py-3 sm:py-1 gap-2"
                >
                  <span className="w-10 h-10 rounded-full bg-[#E5B84B]/15 border border-[#F0C156]/45 flex items-center justify-center text-[#F9D673]">
                    {pillar.icon === 'award' && <Award className="w-5 h-5" />}
                    {pillar.icon === 'users' && <Users className="w-5 h-5" />}
                    {pillar.icon === 'compass' && <Compass className="w-5 h-5" />}
                    {pillar.icon === 'shield' && <ShieldCheck className="w-5 h-5" />}
                    {pillar.icon === 'sparkles' && <Sparkles className="w-5 h-5" />}
                  </span>
                  <span className="text-xs sm:text-[13px] font-medium text-[#FAF3E3] leading-snug">
                    {pillar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4B. CONSULTATION WITH ACHARYA GANESH TEAM — DEDICATED VISUAL SHOWCASE */}
      <section className="py-12 sm:py-16 bg-[#F6EAD4] border-b border-[#E3CCA0]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <ScrollReveal variant="up">
            <div className="space-y-2.5 text-center">
              <GoldDividerHeading>Consultation With Acharya Ganesh Team</GoldDividerHeading>
              <p className="text-sm sm:text-base text-[#4A3525] max-w-2xl mx-auto">
                Structured one-on-one Vedic Astrology sessions guided by Hanish Bagga’s methodology and dedicated panel.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Additional Image Gallery Frame */}
            <ScrollReveal variant="scale" className="lg:col-span-6">
              <figure className="max-w-[460px] mx-auto rounded-2xl bg-[#18110C] border-2 border-[#D8A543] shadow-[0_20px_44px_-16px_rgba(92,46,10,0.35)] overflow-hidden">
                <img
                  src={TEAM_POSTER_IMAGE}
                  alt="Consultation with Acharya Ganesh Team featuring Hanish Bagga and certified Vedic astrologers with session plans"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </figure>
            </ScrollReveal>

            {/* High-Conversion Outcome Content & Direct Booking CTA */}
            <ScrollReveal variant="up" delay="75" className="lg:col-span-6 space-y-5">
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7A131D]">
                  Clarity Over Confusion
                </p>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#2E1A11] leading-snug">
                  Stop Guessing Important Decisions—Get Clear Vedic Direction
                </h3>
                <p className="text-sm sm:text-base text-[#4A3525] leading-relaxed">
                  Facing uncertainty in career growth, business timing, marriage compatibility, or financial stability?
                  One focused session with our trained astrologers pinpoints the planetary reason behind your situation and
                  gives you a clear, confident path forward.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    title: 'Exact Timing Windows',
                    desc: 'Know when to act, switch roles, launch, or pause based on your running Dasha.'
                  },
                  {
                    title: 'Root-Cause Kundli Reading',
                    desc: 'Honest, manual chart analysis without automated software printouts.'
                  },
                  {
                    title: 'Practical, Doable Remedies',
                    desc: 'Simple everyday remedies—no expensive rituals or fear-driven advice.'
                  },
                  {
                    title: '100% Private & Supported',
                    desc: 'Strict confidentiality with coordinator callback within 1 hour of booking.'
                  }
                ].map((point) => (
                  <div
                    key={point.title}
                    className="rounded-xl bg-[#FDF9F0] border border-[#DFBE76] p-3.5 space-y-1 shadow-[0_6px_16px_-12px_rgba(92,46,10,0.2)]"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#7A131D] shrink-0" />
                      <h4 className="font-serif-display text-sm sm:text-[15px] font-bold text-[#2E1A11]">
                        {point.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#5A4230] leading-relaxed pl-6">{point.desc}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#EFE0BE]/65 border border-[#D8B264] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#4A2510] tabular-nums">
                <span>40,000+ Consultations Completed</span>
                <span className="hidden sm:inline text-[#C88F26]">•</span>
                <span>4.9/5 Google Rating</span>
                <span className="hidden sm:inline text-[#C88F26]">•</span>
                <span>Slots Available Today</span>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openTeamConsultationModal()}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#650F17] via-[#891621] to-[#650F17] hover:brightness-110 active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <span>Book Your Private Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="tel:+917300004325"
                  className="px-5 py-3 rounded-xl border border-[#C88F26] bg-[#FDF9F0] text-sm font-semibold text-[#6B121B] hover:bg-[#F7E7C4] transition-colors inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call +91 73000-04325</span>
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. CHOOSE YOUR CONSULTATION & MODES */}
      <section id="choose-consultation" className="py-12 sm:py-16 bg-[#FCF6E9]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <ScrollReveal variant="up">
            <GoldDividerHeading>Choose Your Consultation</GoldDividerHeading>
          </ScrollReveal>

          {/* 3 Interactive Consultation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {CONSULTATION_OPTIONS.map((option) => {
              const isSelected = selectedSessionId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    setSelectedSessionId(option.id);
                    openTeamConsultationModal(undefined, option.id);
                  }}
                  className={`text-center rounded-2xl p-6 transition-all duration-300 cursor-pointer flex flex-col items-center justify-between gap-4 border-2 ${
                    isSelected
                      ? 'bg-white border-[#C8841E] shadow-[0_14px_30px_-14px_rgba(122,19,29,0.26)] -translate-y-0.5'
                      : 'bg-[#FFFDF7] border-[#E4BF6B] hover:border-[#C8841E] hover:-translate-y-0.5 shadow-[0_8px_20px_-14px_rgba(92,46,10,0.16)]'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-[#F8E7BF] border border-[#D4A446]/60 flex items-center justify-center text-[#7A131D]">
                      {option.id === 'one-question' && <MessageCircle className="w-4 h-4" />}
                      {option.id === '30-min' && <Clock className="w-4 h-4" />}
                      {option.id === '45-min' && <Calendar className="w-4 h-4" />}
                    </span>
                    <span className="font-serif-display text-lg sm:text-xl font-bold text-[#2E1A11]">
                      {option.title}
                    </span>
                  </div>

                  <div className="w-full max-w-[230px] rounded-lg bg-[#FBE5AF] border border-[#E5B84B] py-2 px-4 font-serif-display text-xl sm:text-2xl font-bold text-[#7A131D] tabular-nums">
                    {option.price}
                  </div>

                  <p className="text-xs sm:text-sm text-[#4A3525] leading-relaxed max-w-xs">
                    {option.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Consultation Modes Bar */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            <div className="rounded-lg bg-[#76131C] text-white text-xs sm:text-sm font-bold px-4 py-2.5 shadow-sm">
              Consultation Modes:
            </div>

            {CONSULTATION_MODES.map((mode) => {
              const active = selectedMode === mode.label;
              return (
                <button
                  key={mode.label}
                  type="button"
                  onClick={() => setSelectedMode(mode.label)}
                  className={`inline-flex items-center gap-2.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#FDF0CC] border-[#C8841E] text-[#6B121B] shadow-sm'
                      : 'bg-white border-[#E5CFA0] text-[#3D2B1F] hover:border-[#C8841E]'
                  }`}
                >
                  <span className="w-7 h-7 rounded-full bg-[#E8AA2C] text-[#2B1206] flex items-center justify-center shrink-0">
                    {mode.icon === 'office' && <MapPin className="w-3.5 h-3.5" />}
                    {mode.icon === 'phone' && <Phone className="w-3.5 h-3.5" />}
                    {mode.icon === 'video' && <Video className="w-3.5 h-3.5" />}
                  </span>
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. DARK CELESTIAL HERITAGE STATS & FINAL BOOKING CTA */}
      <section className="relative overflow-hidden bg-[#081326] text-white border-t-2 border-[#D4A446]/60">
        <img
          src={heritageDeskImg}
          alt="Classical astrological books, armillary globe, and warm heritage study lamp"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071124]/92 via-[#0B1C3A]/80 to-[#071124]/92"
        />

        <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
          {/* KPI Stats + Google Reviews Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
            <div className="flex items-center justify-center sm:justify-start gap-3.5 lg:border-r border-[#E3B452]/30 pr-4">
              <span className="w-11 h-11 rounded-full bg-[#E5B84B]/15 border border-[#E5B84B]/45 flex items-center justify-center text-[#F6D277] shrink-0">
                <Award className="w-5 h-5" />
              </span>
              <div>
                <div className="font-serif-display text-2xl sm:text-3xl font-bold text-[#F6D277] tabular-nums">
                  17+
                </div>
                <div className="text-xs sm:text-sm text-[#EFECE6]">Years of Expertise</div>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-3.5 lg:border-r border-[#E3B452]/30 pr-4">
              <span className="w-11 h-11 rounded-full bg-[#E5B84B]/15 border border-[#E5B84B]/45 flex items-center justify-center text-[#F6D277] shrink-0">
                <MessageCircle className="w-5 h-5" />
              </span>
              <div>
                <div className="font-serif-display text-2xl sm:text-3xl font-bold text-[#F6D277] tabular-nums">
                  40,000+
                </div>
                <div className="text-xs sm:text-sm text-[#EFECE6]">Consultations</div>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-3.5">
              <span className="w-11 h-11 rounded-full bg-[#E5B84B]/15 border border-[#E5B84B]/45 flex items-center justify-center text-[#F6D277] shrink-0">
                <Users className="w-5 h-5" />
              </span>
              <div>
                <div className="font-serif-display text-2xl sm:text-3xl font-bold text-[#F6D277] tabular-nums">
                  3 Lakh+
                </div>
                <div className="text-xs sm:text-sm text-[#EFECE6]">Lives Touched</div>
              </div>
            </div>

            {/* White Google Reviews Card */}
            <div className="mx-auto sm:mx-0 lg:ml-auto w-full max-w-[260px] rounded-xl bg-white text-[#1E1916] px-4 py-3 shadow-xl flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="w-8 h-8 shrink-0" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#1E1916]">Google Reviews</div>
                <div className="flex items-center gap-1 text-sm font-bold text-[#1E1916] tabular-nums">
                  <span>4.9/5</span>
                  <span className="text-[#E69C16] tracking-tight" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                </div>
                <div className="text-[11px] font-medium text-[#5A4D43] tabular-nums">
                  (4,000+ Reviews)
                </div>
              </div>
            </div>
          </div>

          {/* Primary Gold CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => openTeamConsultationModal()}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#FAD96D] via-[#E8AA2C] to-[#FAD96D] hover:brightness-105 active:scale-[0.98] text-[#2B1206] font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 shadow-[0_10px_30px_rgba(242,190,71,0.35)] border border-[#FFF2BE]/70 transition-all cursor-pointer"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Your Consultation Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {onOpenBooking && (
              <button
                type="button"
                onClick={onOpenBooking}
                className="text-xs sm:text-sm font-semibold text-[#F6D277] hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
              >
                Or book executive 1-on-1 slot with Acharya Ganesh
              </button>
            )}
          </div>
        </div>
      </section>

      {/* TEAM ASTROLOGER CONSULTATION MODAL */}
      {bookingDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
          onClick={() => setBookingDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-booking-modal-title"
        >
          <div
            className="relative w-full max-w-xl rounded-2xl bg-[#FDF9F0] border-2 border-[#D4A446] shadow-2xl p-6 sm:p-7 text-[#2B1B12] space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setBookingDrawerOpen(false)}
              aria-label="Close booking dialog"
              className="absolute top-4 right-4 p-2 rounded-lg text-[#5A4230] hover:bg-[#F3E2BA] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 pr-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A131D]">
                Acharya Ganesh Consultation Team
              </p>
              <h3 id="team-booking-modal-title" className="font-serif-display text-2xl font-bold text-[#2E1A11]">
                {isSubmitted ? 'Consultation Request Confirmed' : 'Book Your Astrology Session'}
              </h3>
            </div>

            {isSubmitted ? (
              <div className="space-y-4 py-2">
                <div className="rounded-xl bg-[#ECF7EE] border border-[#96CFA1] p-4 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1F7A32] shrink-0 mt-0.5" />
                  <div className="text-sm text-[#1E3B24] space-y-1">
                    <p className="font-bold">Thank you, {clientName}!</p>
                    <p>
                      Our coordinator will call <strong>{clientPhone}</strong> within 1 hour to lock your{' '}
                      <strong>{activeSession.title}</strong> ({activeSession.price}) with{' '}
                      <strong>{selectedAstrologer}</strong> via <strong>{selectedMode}</strong>.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappSummaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#1F7A32] text-white text-sm font-semibold text-center hover:brightness-110 transition"
                  >
                    Send Details on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setBookingDrawerOpen(false)}
                    className="py-2.5 px-5 rounded-xl border border-[#D4A446] text-sm font-semibold text-[#6B121B] hover:bg-[#F7E9C6] transition cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitConsultation} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="astrologer-select"
                      className="block text-xs font-bold text-[#4A3525] mb-1"
                    >
                      Preferred Astrologer
                    </label>
                    <select
                      id="astrologer-select"
                      value={selectedAstrologer}
                      onChange={(e) => setSelectedAstrologer(e.target.value)}
                      className="w-full rounded-lg border border-[#D6BA7C] bg-white px-3 py-2 text-sm text-[#2B1B12] focus:outline-none focus:border-[#7A131D]"
                    >
                      <option value="Acharya Ganesh Team (Any Available Expert)">
                        Any Available Expert
                      </option>
                      {ASTROLOGY_TEAM.map((m) => (
                        <option key={m.id} value={m.name}>
                          {m.name} ({m.role})
                        </option>
                      ))}
                      <option value="Hanish Bagga (Senior Review)">Hanish Bagga</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="session-select"
                      className="block text-xs font-bold text-[#4A3525] mb-1"
                    >
                      Consultation Package
                    </label>
                    <select
                      id="session-select"
                      value={selectedSessionId}
                      onChange={(e) => setSelectedSessionId(e.target.value as ConsultationOption['id'])}
                      className="w-full rounded-lg border border-[#D6BA7C] bg-white px-3 py-2 text-sm text-[#2B1B12] focus:outline-none focus:border-[#7A131D]"
                    >
                      {CONSULTATION_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.title} — {opt.price}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="client-name" className="block text-xs font-bold text-[#4A3525] mb-1">
                      Full Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-lg border border-[#D6BA7C] bg-white px-3 py-2 text-sm text-[#2B1B12] focus:outline-none focus:border-[#7A131D]"
                    />
                  </div>

                  <div>
                    <label htmlFor="client-phone" className="block text-xs font-bold text-[#4A3525] mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-lg border border-[#D6BA7C] bg-white px-3 py-2 text-sm text-[#2B1B12] focus:outline-none focus:border-[#7A131D]"
                    />
                  </div>

                  <div>
                    <label htmlFor="mode-select" className="block text-xs font-bold text-[#4A3525] mb-1">
                      Consultation Mode
                    </label>
                    <select
                      id="mode-select"
                      value={selectedMode}
                      onChange={(e) => setSelectedMode(e.target.value as ConsultationMode)}
                      className="w-full rounded-lg border border-[#D6BA7C] bg-white px-3 py-2 text-sm text-[#2B1B12] focus:outline-none focus:border-[#7A131D]"
                    >
                      {CONSULTATION_MODES.map((m) => (
                        <option key={m.label} value={m.label}>
                          {m.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="birth-date" className="block text-xs font-bold text-[#4A3525] mb-1">
                      Date of Birth
                    </label>
                    <input
                      id="birth-date"
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="w-full rounded-lg border border-[#D6BA7C] bg-white px-3 py-2 text-sm text-[#2B1B12] focus:outline-none focus:border-[#7A131D]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="client-concern" className="block text-xs font-bold text-[#4A3525] mb-1">
                    Brief Question or Life Area (Career, Marriage, Finance, Vastu)
                  </label>
                  <textarea
                    id="client-concern"
                    rows={2}
                    value={concern}
                    onChange={(e) => setConcern(e.target.value)}
                    placeholder="Share what you would like clarity on..."
                    className="w-full rounded-lg border border-[#D6BA7C] bg-white px-3 py-2 text-sm text-[#2B1B12] focus:outline-none focus:border-[#7A131D]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                  <span className="text-xs font-semibold text-[#6B121B] tabular-nums">
                    Selected: {activeSession.title} ({activeSession.price})
                  </span>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#650F17] via-[#891621] to-[#650F17] text-white text-sm font-bold hover:brightness-110 transition cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <span>Request Callback &amp; Slot</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
