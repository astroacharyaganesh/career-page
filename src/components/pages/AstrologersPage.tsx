import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Phone,
  X
} from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { ScrollProgressThread } from '../ScrollReveal';
import {
  ScrollDepthLayer,
  ScrollScrubHeroDriver,
  ScrollyChapterObserver,
  SpatialScrollDeckCard,
  SpatialTiltCard,
  useSequentialPriceTyping
} from '../astrologers/SpatialMotionPrimitives';
import hanishPortrait from '../../assets/images/regenerated_image_1787726256429.png';
import priyaPortrait from '../../assets/images/astrologer_priya_portrait_1796125726677.jpg';
import rohanPortrait from '../../assets/images/astrologer_rohan_portrait_1796125726934.jpg';
import nehaPortrait from '../../assets/images/astrologer_neha_portrait_1796125727132.jpg';
import arjunPortrait from '../../assets/images/astrologer_arjun_portrait_1796125728638.jpg';
import heritageDeskImg from '../../assets/images/astrologers_heritage_desk_1796125728301.jpg';

interface AstrologersPageProps {
  onOpenBooking?: () => void;
}

type TeamFilter = 'all' | 'career' | 'marriage' | 'vastu';

interface AstrologerProfile {
  id: string;
  name: string;
  role: string;
  experience: string;
  expertise: string;
  category: Exclude<TeamFilter, 'all'>;
  portrait: string;
  portraitAlt: string;
}

interface ConsultationOption {
  id: 'one-question' | 'full-consultation' | 'two-charts';
  indexLabel: string;
  title: string;
  price: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

type ConsultationMode = 'Office (Indirapuram)' | 'Phone' | 'Video';

const HERO_PILLARS = [
  {
    id: 'trained',
    num: '01',
    title: 'Trained & Certified',
    subtitle: 'Classical Parashari & Dashamsha scholars'
  },
  {
    id: 'experience',
    num: '02',
    title: '40,000+ Readings',
    subtitle: 'Decades of documented chart outcomes'
  },
  {
    id: 'confidential',
    num: '03',
    title: '100% Private Sessions',
    subtitle: 'Discreet one-on-one life counsel'
  },
  {
    id: 'remedies',
    num: '04',
    title: 'Practical Remedies',
    subtitle: 'Simple, non-fear-based daily alignment'
  }
];

const TEAM_POSTER_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-12-01_at_5.06.39_PM_5eda1958.jpeg';

const SCROLL_CHAPTERS = [
  {
    num: '01.',
    heading: 'Manual Birth Chart Reading',
    summary:
      'Every Kundli is examined by hand across Lagna, Navamsha, Dashamsha, and running Vimshottari Dasha—never automated software printouts.',
    detail: 'Pinpoints exact planetary triggers behind career, marriage, and finances.'
  },
  {
    num: '02.',
    heading: 'Mentored Directly by Hanish Bagga',
    summary:
      'Our senior specialists study and calibrate real-world horoscopes directly under Acharya Hanish Bagga before taking independent sessions.',
    detail: 'Consistent classical accuracy across every specialist on the panel.'
  },
  {
    num: '03.',
    heading: 'Clear Timing Before Major Decisions',
    summary:
      'Know when to switch roles, expand business capital, relocate, or commit to marriage with clear planetary windows rather than guesswork.',
    detail: 'Structured answers tailored to your specific questions and life stage.'
  },
  {
    num: '04.',
    heading: 'Doable, Everyday Vedic Remedies',
    summary:
      'We focus strictly on simple, practical, and affordable remedies aligned with your chart—never expensive rituals or fear-driven advice.',
    detail: 'Full session guidance on a single transparent fee with dedicated callback support.'
  }
];

const ASTROLOGY_TEAM: AstrologerProfile[] = [
  {
    id: 'priya',
    name: 'Astrologer Priya',
    role: 'Vedic Astrology Specialist',
    experience: '7+ Years Experience',
    expertise: 'Match Making, Career & Relationship Guidance',
    category: 'marriage',
    portrait: priyaPortrait,
    portraitAlt: 'Astrologer Priya, Vedic Astrology Specialist at Acharya Ganesh'
  },
  {
    id: 'rohan',
    name: 'Astrologer Rohan',
    role: 'Kundli Analysis Expert',
    experience: '6+ Years Experience',
    expertise: 'Career Growth, Wealth & Business Timing',
    category: 'career',
    portrait: rohanPortrait,
    portraitAlt: 'Astrologer Rohan, Kundli Analysis Expert at Acharya Ganesh'
  },
  {
    id: 'neha',
    name: 'Astrologer Neha',
    role: 'Family & Marriage Specialist',
    experience: '5+ Years Experience',
    expertise: 'Marriage Compatibility, Family & Health',
    category: 'marriage',
    portrait: nehaPortrait,
    portraitAlt: 'Astrologer Neha, Family and Marriage Specialist at Acharya Ganesh'
  },
  {
    id: 'arjun',
    name: 'Astrologer Arjun',
    role: 'Career & Astro-Vastu Specialist',
    experience: '5+ Years Experience',
    expertise: 'Career Transitions, Finance & Home Vastu Alignment',
    category: 'vastu',
    portrait: arjunPortrait,
    portraitAlt: 'Astrologer Arjun, Career and Vastu Specialist at Acharya Ganesh'
  }
];

const TEAM_FILTERS: { id: TeamFilter; label: string }[] = [
  { id: 'all', label: 'All Specialists' },
  { id: 'career', label: 'Career & Wealth' },
  { id: 'marriage', label: 'Marriage & Family' },
  { id: 'vastu', label: 'Astro-Vastu' }
];

const TRUST_CAPABILITIES = [
  { num: '01', text: 'Certified Parashari, Dashamsha & Lal Kitab practitioners' },
  { num: '02', text: 'Personally mentored by Acharya Hanish Bagga' },
  { num: '03', text: 'Zero automated software printouts or scripted forecasts' },
  { num: '04', text: 'Coordinator follow-up within 1 hour of consultation request' }
];

const DISCIPLINE_MARQUEE = [
  'Parashari Jyotish',
  'Dashamsha Career Mapping',
  'Lal Kitab Remedies',
  'Kundli Match Making',
  'Business & Wealth Timing',
  'Astro-Vastu Alignment',
  'Dasha & Transit Analysis',
  'Private 1-on-1 Counsel'
];

const CONSULTATION_OPTIONS: ConsultationOption[] = [
  {
    id: 'one-question',
    indexLabel: '01 · Focused Insight',
    title: 'One Question',
    price: '₹750 + GST',
    description: 'Direct, manual chart clarity for one urgent question or immediate life decision.',
    highlights: [
      'Manual Lagna & Dasha verification',
      'Direct answer with practical remedy',
      'Coordinator call back within 1 hour'
    ]
  },
  {
    id: 'full-consultation',
    indexLabel: '02 · Complete Single-Fee Session',
    title: 'Full Consultation',
    price: '₹2,500 + GST',
    featured: true,
    description:
      'In-depth birth chart review and complete guidance on one single fee with no fixed time cutoff.',
    highlights: [
      'Unlimited clarity across key life areas',
      'Career, finance, health & marriage timing',
      'Tailored Lal Kitab & Vedic remedies'
    ]
  },
  {
    id: 'two-charts',
    indexLabel: '03 · Comprehensive Two-Chart Audit',
    title: 'Two-Chart Consultation',
    price: '₹4,500 + GST',
    description:
      'Extended joint analysis for marriage compatibility, business partnerships, or family planning.',
    highlights: [
      'Dual Kundli & Navamsha cross-matching',
      'Shared financial & Dasha alignment',
      'Full remedy plan for both individuals'
    ]
  }
];

const CONSULTATION_MODES: ConsultationMode[] = ['Office (Indirapuram)', 'Phone', 'Video'];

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

const ZodiacChakraBackdrop: React.FC = () => (
  <svg
    viewBox="0 0 420 420"
    fill="none"
    aria-hidden="true"
    className="w-full h-full drop-shadow-[0_0_34px_rgba(242,190,71,0.35)]"
  >
    <defs>
      <radialGradient id="morflaxChakraGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F8D878" stopOpacity="0.34" />
        <stop offset="60%" stopColor="#D4952A" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#070709" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="morflaxGoldRing" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF0B8" />
        <stop offset="50%" stopColor="#E1A330" />
        <stop offset="100%" stopColor="#FCE08B" />
      </linearGradient>
    </defs>

    <circle cx="210" cy="210" r="204" fill="url(#morflaxChakraGlow)" />

    <g className="celestial-wheel-spin">
      <circle
        cx="210"
        cy="210"
        r="192"
        stroke="url(#morflaxGoldRing)"
        strokeWidth="2"
        strokeOpacity="0.78"
      />
      <circle
        cx="210"
        cy="210"
        r="178"
        stroke="#EAB848"
        strokeWidth="1"
        strokeDasharray="3 6"
        strokeOpacity="0.58"
      />
      <circle
        cx="210"
        cy="210"
        r="144"
        stroke="url(#morflaxGoldRing)"
        strokeWidth="1.6"
        strokeOpacity="0.68"
      />
      <circle cx="210" cy="210" r="102" stroke="#EAB848" strokeWidth="1.1" strokeOpacity="0.48" />

      {ZODIAC_GLYPHS.map((glyph, idx) => {
        const deg = idx * 30;
        const rad = ((deg - 90) * Math.PI) / 180;
        const nextRad = ((deg + 15 - 90) * Math.PI) / 180;
        const x1 = 210 + 102 * Math.cos(rad);
        const y1 = 210 + 102 * Math.sin(rad);
        const x2 = 210 + 192 * Math.cos(rad);
        const y2 = 210 + 192 * Math.sin(rad);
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
              strokeOpacity="0.45"
            />
            <text
              x={gx}
              y={gy}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#FFE497"
              fillOpacity="0.88"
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
  const [activeChapter, setActiveChapter] = useState(0);
  const [teamFilter, setTeamFilter] = useState<TeamFilter>('all');
  const [selectedAstrologer, setSelectedAstrologer] = useState<string>(
    'Acharya Ganesh Team (Any Available Expert)'
  );
  const [selectedSessionId, setSelectedSessionId] =
    useState<ConsultationOption['id']>('full-consultation');
  const [selectedMode, setSelectedMode] = useState<ConsultationMode>('Video');
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);

  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [concern, setConcern] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const consultationSectionRef = useRef<HTMLElement>(null);
  const isConsultationInView = useInView(consultationSectionRef, {
    once: true,
    amount: 0.35
  });
  const consultationPrices = useMemo(
    () => CONSULTATION_OPTIONS.map((opt) => opt.price),
    []
  );
  const { displayedPrices, activeTypingIndex } = useSequentialPriceTyping(
    consultationPrices,
    isConsultationInView,
    {
      initialDelayMs: 650,
      charIntervalMs: 82,
      betweenItemsMs: 300
    }
  );

  const filteredTeam = useMemo(() => {
    if (teamFilter === 'all') return ASTROLOGY_TEAM;
    return ASTROLOGY_TEAM.filter((member) => member.category === teamFilter);
  }, [teamFilter]);

  const activeSession =
    CONSULTATION_OPTIONS.find((opt) => opt.id === selectedSessionId) || CONSULTATION_OPTIONS[1];

  const activeChapterData = SCROLL_CHAPTERS[activeChapter] || SCROLL_CHAPTERS[0];

  const openTeamConsultationModal = (
    astrologerName?: string,
    sessionId?: ConsultationOption['id']
  ) => {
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
    `Namaste Acharya Ganesh Team, I would like to book ${activeSession.title} (${activeSession.price}) with ${selectedAstrologer} via ${selectedMode}. Name: ${
      clientName || 'Client'
    }, Phone: ${clientPhone || 'N/A'}${birthDate ? `, DOB: ${birthDate}` : ''}${
      concern ? `, Question: ${concern}` : ''
    }.`
  )}`;

  return (
    <main className="flex-1 bg-[#070709] text-[#F5F5F7] relative overflow-x-clip">
      <ScrollProgressThread />

      {/* 1. MORFLAX-INSPIRED OBSIDIAN 3D SPATIAL HERO STAGE */}
      <ScrollScrubHeroDriver className="relative overflow-hidden bg-[#070709] border-b border-white/[0.08]">
        {({ rotateZ, tiltX, scale, pillarLeftY, pillarRightY }) => (
          <section className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
            {/* Subtle Spatial Studio Architectural Grid & Radial Warm Spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:64px_64px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_54%_at_50%_62%,rgba(242,190,71,0.2),transparent_72%),radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(122,19,29,0.22),transparent_70%)]"
            />

            <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* Balanced Centered Editorial Headline */}
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <p className="text-xs sm:text-[13px] font-medium tracking-[0.16em] text-[#E6B84C]">
                  Acharya Ganesh · Trained Vedic Astrology Panel
                </p>

                <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-[64px] leading-[1.04] font-bold tracking-tight text-balance">
                  <span className="text-[#F5F5F7]">Meet Our </span>
                  <span className="bg-gradient-to-b from-[#FFF4C8] via-[#F2BE47] to-[#C88218] bg-clip-text text-transparent">
                    Astrologers
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-[#C7C9D3] max-w-xl mx-auto leading-relaxed">
                  Personalised manual birth chart guidance from{' '}
                  <strong className="text-[#F8DC88] font-semibold">Hanish Bagga</strong> and our
                  certified team of Vedic Astrology specialists.
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => openTeamConsultationModal()}
                    className="px-7 py-3 rounded-xl bg-gradient-to-r from-[#FAD96D] via-[#E8AA2C] to-[#FAD96D] hover:brightness-105 active:scale-[0.98] text-[#1A0D04] text-sm font-bold inline-flex items-center gap-2 shadow-[0_12px_32px_rgba(242,190,71,0.28)] transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#choose-consultation"
                    className="px-4 py-2.5 text-sm font-medium text-[#E5E7EB] hover:text-[#FAD96D] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Packages
                  </a>
                </div>
              </div>

              {/* 3D Scroll-Driven Spatial Portrait Centerpiece + Floating Depth Cards */}
              <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-5">
                {/* Left Floating Spatial Depth Wing */}
                <motion.div
                  style={{ y: pillarLeftY }}
                  className="hidden lg:flex lg:col-span-3 flex-col gap-4 will-change-transform motion-reduce:transform-none"
                >
                  {HERO_PILLARS.slice(0, 2).map((pillar) => (
                    <SpatialTiltCard
                      key={pillar.id}
                      spotlightColor="rgba(250, 217, 109, 0.22)"
                      className="rounded-2xl bg-gradient-to-b from-[#1F222E] to-[#151720] border border-white/[0.16] hover:border-[#FAD96D]/55 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_20px_50px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md transition-colors"
                    >
                      <div className="space-y-2">
                        <span className="text-xs font-mono tabular-nums font-semibold text-[#FAD96D]">
                          {pillar.num}
                        </span>
                        <h2 className="font-serif-display text-lg sm:text-xl font-bold text-white leading-snug">
                          {pillar.title}
                        </h2>
                        <p className="text-xs sm:text-[13px] text-[#DCE0EC] leading-relaxed">
                          {pillar.subtitle}
                        </p>
                      </div>
                    </SpatialTiltCard>
                  ))}
                </motion.div>

                {/* Center Focal 3D Scroll-Scrubbed Stage: Hanish Bagga Centered Inside Zodiac Chakra */}
                <div className="lg:col-span-6 flex flex-col items-center justify-center perspective-[1400px]">
                  <motion.div
                    style={{
                      rotateX: tiltX,
                      scale,
                      transformStyle: 'preserve-3d'
                    }}
                    className="relative w-[300px] h-[300px] sm:w-[390px] sm:h-[380px] lg:w-[440px] lg:h-[420px] mx-auto flex items-end justify-center will-change-transform motion-reduce:transform-none"
                  >
                    {/* Scroll-Driven Rotating Golden Chakra */}
                    <motion.div
                      style={{ rotate: rotateZ }}
                      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[290px] h-[290px] sm:w-[365px] sm:h-[365px] lg:w-[415px] lg:h-[415px] will-change-transform motion-reduce:transform-none"
                    >
                      <ZodiacChakraBackdrop />
                    </motion.div>

                    {/* Centered Founder Portrait Inside Chakra */}
                    <div className="relative z-10 w-[250px] sm:w-[320px] lg:w-[365px] h-[94%] mx-auto flex items-end justify-center">
                      <img
                        src={hanishPortrait}
                        alt="Acharya Hanish Bagga, Founder and Lead Mentor at Acharya Ganesh"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain object-bottom translate-x-[3%] drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)]"
                      />
                    </div>

                    {/* Studio Ground Pedestal Vignette */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 bottom-0 z-20 h-16 bg-gradient-to-t from-[#070709] via-[#070709]/80 to-transparent"
                    />
                  </motion.div>

                  {/* Unboxed Studio Attribution Line */}
                  <div className="relative z-20 mt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-[#B6BAC7] tabular-nums">
                    <span className="font-semibold text-[#F8DC88]">Acharya Hanish Bagga</span>
                    <span aria-hidden="true">·</span>
                    <span>Founder &amp; Lead Mentor</span>
                    <span aria-hidden="true">·</span>
                    <span>17+ Years Experience</span>
                  </div>
                </div>

                {/* Right Floating Spatial Depth Wing */}
                <motion.div
                  style={{ y: pillarRightY }}
                  className="hidden lg:flex lg:col-span-3 flex-col gap-4 will-change-transform motion-reduce:transform-none"
                >
                  {HERO_PILLARS.slice(2, 4).map((pillar) => (
                    <SpatialTiltCard
                      key={pillar.id}
                      spotlightColor="rgba(250, 217, 109, 0.22)"
                      className="rounded-2xl bg-gradient-to-b from-[#1F222E] to-[#151720] border border-white/[0.16] hover:border-[#FAD96D]/55 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_20px_50px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md transition-colors"
                    >
                      <div className="space-y-2">
                        <span className="text-xs font-mono tabular-nums font-semibold text-[#FAD96D]">
                          {pillar.num}
                        </span>
                        <h2 className="font-serif-display text-lg sm:text-xl font-bold text-white leading-snug">
                          {pillar.title}
                        </h2>
                        <p className="text-xs sm:text-[13px] text-[#DCE0EC] leading-relaxed">
                          {pillar.subtitle}
                        </p>
                      </div>
                    </SpatialTiltCard>
                  ))}
                </motion.div>

                {/* Mobile/Tablet Unified Pillar Grid */}
                <div className="grid grid-cols-2 gap-3 max-w-xl mx-auto w-full lg:hidden">
                  {HERO_PILLARS.map((pillar) => (
                    <div
                      key={pillar.id}
                      className="rounded-xl bg-gradient-to-b from-[#1F222E] to-[#161822] border border-white/[0.16] p-4 space-y-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                    >
                      <span className="text-[11px] font-mono tabular-nums font-semibold text-[#FAD96D] block">
                        {pillar.num}
                      </span>
                      <div className="text-sm font-bold text-white leading-snug">{pillar.title}</div>
                      <div className="text-xs text-[#DCE0EC] leading-snug">{pillar.subtitle}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </ScrollScrubHeroDriver>

      {/* 2. KINETIC HORIZONTAL DISCIPLINES MARQUEE */}
      <div className="bg-[#0B0C10] border-b border-white/[0.06] py-3.5 overflow-hidden">
        <div className="flex w-max promo-marquee-track">
          {[...DISCIPLINE_MARQUEE, ...DISCIPLINE_MARQUEE].map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex items-center gap-6 px-5 text-xs sm:text-[13px] font-medium text-[#B8BCC8] whitespace-nowrap"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#EAB63B]">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. STICKY 3D SCROLLYTELLING SHOWCASE — CONSULTATION WITH ACHARYA GANESH TEAM */}
      <section
        id="consultation-experience"
        className="relative py-16 sm:py-24 bg-[#070709] border-b border-white/[0.07]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_25%_35%,rgba(242,190,71,0.09),transparent_70%)]"
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-10 sm:mb-14">
            <p className="text-xs font-medium tracking-[0.14em] text-[#EAB63B]">
              Consultation Experience · Scroll To Inspect
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.1] text-balance">
              Consultation With Acharya Ganesh Team
            </h2>
            <p className="text-sm sm:text-base text-[#B6BAC7] leading-relaxed">
              Structured one-on-one Vedic Astrology sessions guided by Hanish Bagga’s classical
              framework—giving you clarity before every major life move.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Sticky Left 3D Spatial Viewport (Desktop sticky, static natural flow on mobile) */}
            <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-5">
              <SpatialTiltCard
                maxTilt={6}
                spotlightColor="rgba(242, 190, 71, 0.16)"
                className="rounded-3xl bg-[#101116] border border-white/[0.1] p-4 sm:p-5 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.9)] overflow-hidden"
              >
                {/* Live Responsive 3D Frame Reacting to Active Scroll Chapter */}
                <motion.div
                  animate={{
                    rotateY: activeChapter % 2 === 0 ? -1.5 : 1.5,
                    scale: 1 + activeChapter * 0.006
                  }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative rounded-2xl overflow-hidden bg-[#0A0B0E] border border-[#EAB63B]/25"
                >
                  <img
                    src={TEAM_POSTER_IMAGE}
                    alt="Consultation with Acharya Ganesh Team featuring Hanish Bagga and certified Vedic astrologers"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0B0E] via-[#0A0B0E]/60 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-mono tabular-nums text-[#F2BE47]">
                        {activeChapterData.num} Active Focus
                      </span>
                      <p className="text-sm sm:text-base font-bold text-white leading-snug">
                        {activeChapterData.heading}
                      </p>
                    </div>
                    <span className="text-xs text-[#D4D6E0] tabular-nums hidden sm:inline">
                      {activeChapter + 1} / {SCROLL_CHAPTERS.length}
                    </span>
                  </div>
                </motion.div>

                {/* Viewport Bottom Action & Tabular Evidence Bar */}
                <div className="mt-4 pt-3.5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#B8BCC8] tabular-nums">
                    40,000+ Consultations · 4.9/5 Google Rating · Direct Team Access
                  </div>
                  <a
                    href="tel:+917300004326"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FAD96D] hover:text-white transition-colors tabular-nums whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>+91 73000-04326</span>
                  </a>
                </div>
              </SpatialTiltCard>
            </div>

            {/* Right Scrollytelling Step Stack */}
            <div className="lg:col-span-6 space-y-5 lg:py-4">
              {SCROLL_CHAPTERS.map((chapter, idx) => {
                const isActive = activeChapter === idx;
                return (
                  <ScrollyChapterObserver
                    key={chapter.num}
                    index={idx}
                    isActive={isActive}
                    onActivate={setActiveChapter}
                    onSelect={setActiveChapter}
                  >
                    <div
                      className={`rounded-2xl p-6 sm:p-8 border transition-all duration-300 ${
                        isActive
                          ? 'bg-gradient-to-br from-[#FFFDF7] via-[#FBF1DA] to-[#F4E1B8] border-[#EAB63B] text-[#1C110A] shadow-[0_26px_65px_-16px_rgba(242,190,71,0.36)]'
                          : 'bg-gradient-to-b from-[#1C1E2A] to-[#151721] border-white/[0.16] hover:border-[#FAD96D]/50 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4 mb-3">
                        <span
                          className={`text-sm font-mono tabular-nums font-bold ${
                            isActive ? 'text-[#7A131D]' : 'text-[#FAD96D]'
                          }`}
                        >
                          {chapter.num}
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            isActive ? 'text-[#5C4433]' : 'text-[#CBD0DE]'
                          }`}
                        >
                          Acharya Ganesh Panel
                        </span>
                      </div>

                      <h3
                        className={`font-serif-display text-xl sm:text-2xl font-bold mb-2.5 leading-snug ${
                          isActive ? 'text-[#1C110A]' : 'text-white'
                        }`}
                      >
                        {chapter.heading}
                      </h3>

                      <p
                        className={`text-sm sm:text-[15px] leading-relaxed mb-4 ${
                          isActive ? 'text-[#3D2B1F]' : 'text-[#DCE0EC]'
                        }`}
                      >
                        {chapter.summary}
                      </p>

                      <div
                        className={`pt-3 border-t flex items-center gap-2 text-xs font-semibold ${
                          isActive
                            ? 'border-[#C88B22]/30 text-[#6B121B]'
                            : 'border-white/[0.12] text-[#F1F3F9]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-[#7A131D]' : 'text-[#FAD96D]'
                          }`}
                        />
                        <span>{chapter.detail}</span>
                      </div>
                    </div>
                  </ScrollyChapterObserver>
                );
              })}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openTeamConsultationModal()}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FAD96D] via-[#E8AA2C] to-[#FAD96D] hover:brightness-105 text-[#1A0D04] text-sm font-bold inline-flex items-center gap-2 shadow-lg transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Book Your Private Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="tel:+917300004326"
                  className="px-5 py-3 rounded-xl border border-white/[0.15] bg-[#12131A] hover:border-[#FAD96D]/60 text-sm font-semibold text-white transition-colors inline-flex items-center gap-2 tabular-nums whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#FAD96D]" />
                  <span>Call +91 73000-04326</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 3D INTERACTIVE SPECIALIST BENTO GRID + METHODOLOGY PROOF */}
      <section className="py-16 sm:py-24 bg-[#0A0B0F] border-b border-white/[0.07]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header + Functional Specialization Segmented Filter */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#EAB63B]">
                Certified Specialists
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-white leading-tight text-balance">
                Our Expert Astrology Team
              </h2>
              <p className="text-sm sm:text-base text-[#B6BAC7] leading-relaxed">
                Select a specialist directly or let our coordinator match you with the ideal Vedic
                expert for your birth chart.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter astrologers by specialization"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#12131A] border border-white/[0.08] self-start"
            >
              {TEAM_FILTERS.map((filterItem) => {
                const active = teamFilter === filterItem.id;
                return (
                  <button
                    key={filterItem.id}
                    type="button"
                    onClick={() => setTeamFilter(filterItem.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#F2BE47] text-[#1A0D04] shadow-sm'
                        : 'text-[#B6BAC7] hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {filterItem.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 3D Pointer-Tilt Specialist Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {filteredTeam.map((member) => (
              <motion.div
                key={member.id}
                layout
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="h-full"
              >
                <SpatialTiltCard
                  maxTilt={7}
                  spotlightColor="rgba(181, 101, 29, 0.14)"
                  className="rounded-2xl bg-gradient-to-b from-[#FFFDF8] to-[#F7EEDC] border border-[#E6C27A]/80 hover:border-[#C8841E] overflow-hidden flex flex-col justify-between transition-colors shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] text-[#1D120C]"
                >
                  <div>
                    <div className="relative aspect-[4/3.6] bg-[#EAE0CE] overflow-hidden">
                      <img
                        src={member.portrait}
                        alt={member.portraitAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E100A]/85 via-[#1E100A]/15 to-transparent"
                      />
                      <div className="absolute inset-x-4 bottom-3">
                        <h3 className="font-serif-display text-xl font-bold text-white tracking-tight drop-shadow-sm">
                          {member.name}
                        </h3>
                      </div>
                    </div>

                    <div className="px-5 pt-4 pb-5 space-y-2.5">
                      <div className="text-xs text-[#7A131D] font-bold tabular-nums">
                        {member.role} · {member.experience}
                      </div>
                      <p className="text-sm text-[#3B291E] font-medium leading-relaxed">
                        {member.expertise}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => openTeamConsultationModal(member.name)}
                      className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#6A1019] via-[#8A1622] to-[#6A1019] hover:brightness-110 active:scale-[0.98] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>Book Consultation</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </SpatialTiltCard>
              </motion.div>
            ))}
          </div>

          {/* Asymmetric Bento Trust Strip (2-col Feature + Numbered Capabilities) */}
          <div className="pt-4 grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#6B1019] via-[#831520] to-[#45090F] border border-[#EAB63B]/50 p-6 sm:p-8 flex flex-col justify-between gap-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.75)]">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#FAD96D]">
                  Why Our Panel Is Trusted
                </p>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                  Classical Rigor Without Fear or Hype
                </h3>
              </div>
              <p className="text-sm text-[#FAF0DC] leading-relaxed">
                Every consultation combines manual birth-chart precision with realistic, practical
                steps you can actually apply in daily life.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TRUST_CAPABILITIES.map((cap) => (
                <div
                  key={cap.num}
                  className="rounded-2xl bg-gradient-to-b from-[#1D1F2B] to-[#151721] border border-white/[0.15] p-5 flex flex-col justify-between gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                >
                  <span className="text-xs font-mono tabular-nums font-bold text-[#FAD96D]">
                    {cap.num}.
                  </span>
                  <p className="text-sm font-semibold text-white leading-relaxed">{cap.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SCROLL-STAGGERED CONSULTATION PACKAGES — SINGLE FEE CLARITY + DIRECT CALL NOW */}
      <section
        id="choose-consultation"
        ref={consultationSectionRef}
        className="py-16 sm:py-24 bg-[#070709]"
      >
        <motion.div
          initial={false}
          animate={isConsultationInView ? { opacity: 1, y: 0 } : { opacity: 0.94, y: 12 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 will-change-transform motion-reduce:transform-none"
        >
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] text-[#EAB63B]">
              Transparent Consultation Plans
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-white text-balance">
              Choose Your Consultation
            </h2>
            <p className="text-sm sm:text-base text-[#B6BAC7] leading-relaxed">
              Full consultation clarity on one transparent fee—reach us directly by phone or schedule
              your slot online.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {CONSULTATION_OPTIONS.map((option, idx) => {
              const isSelected = selectedSessionId === option.id;
              const offsetRange: [number, number] =
                idx === 1 ? [-12, 12] : [26, -14];

              const isHighlighted = Boolean(option.featured);
              const typedPriceText = displayedPrices[idx] ?? '';
              const isCurrentlyTyping = activeTypingIndex === idx;

              return (
                <SpatialScrollDeckCard key={option.id} offsetY={offsetRange}>
                  <SpatialTiltCard
                    maxTilt={5}
                    spotlightColor={
                      isHighlighted
                        ? 'rgba(181, 101, 29, 0.16)'
                        : 'rgba(250, 217, 109, 0.16)'
                    }
                    className={`h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 border transition-all ${
                      isHighlighted
                        ? 'bg-gradient-to-b from-[#FFFDF7] via-[#FCF3DC] to-[#F6E4BA] border-2 border-[#EAB63B] text-[#1D120C] shadow-[0_32px_80px_-18px_rgba(242,190,71,0.36)]'
                        : isSelected
                          ? 'bg-gradient-to-b from-[#232635] to-[#171923] border-[#FAD96D]/70 text-white shadow-[0_24px_60px_-20px_rgba(242,190,71,0.22)]'
                          : 'bg-gradient-to-b from-[#1E202C] to-[#151721] border-white/[0.16] hover:border-[#FAD96D]/50 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_22px_55px_-20px_rgba(0,0,0,0.85)]'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <span
                          className={`text-xs font-mono tabular-nums font-bold ${
                            isHighlighted ? 'text-[#7A131D]' : 'text-[#FAD96D]'
                          }`}
                        >
                          {option.indexLabel}
                        </span>
                        <h3
                          className={`font-serif-display text-2xl font-bold ${
                            isHighlighted ? 'text-[#1D120C]' : 'text-white'
                          }`}
                        >
                          {option.title}
                        </h3>
                      </div>

                      <div
                        className={`py-3 border-y min-h-[3.5rem] flex items-center ${
                          isHighlighted ? 'border-[#C88B22]/30' : 'border-white/[0.12]'
                        }`}
                      >
                        <span className="sr-only">{option.price}</span>
                        <span
                          aria-hidden="true"
                          className={`font-serif-display text-3xl sm:text-4xl font-bold tabular-nums inline-flex items-baseline min-h-[1.15em] ${
                            isHighlighted ? 'text-[#7A131D]' : 'text-[#FAD96D]'
                          }`}
                        >
                          <span>{typedPriceText}</span>
                          {isCurrentlyTyping && (
                            <span
                              className={`ml-1 inline-block w-[2px] h-[0.88em] align-middle qna-cursor-blink ${
                                isHighlighted ? 'bg-[#7A131D]' : 'bg-[#FAD96D]'
                              }`}
                            />
                          )}
                        </span>
                      </div>

                      <p
                        className={`text-sm leading-relaxed ${
                          isHighlighted ? 'text-[#3B291E] font-medium' : 'text-[#E1E4EF]'
                        }`}
                      >
                        {option.description}
                      </p>

                      <ul className="space-y-2.5 pt-1">
                        {option.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className={`flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug ${
                              isHighlighted
                                ? 'text-[#2D1D14] font-medium'
                                : 'text-[#F1F3F9]'
                            }`}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isHighlighted ? 'text-[#7A131D]' : 'text-[#FAD96D]'
                              }`}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5 pt-2">
                      <a
                        href="tel:+917300004326"
                        className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md transition-all tabular-nums whitespace-nowrap ${
                          isHighlighted
                            ? 'bg-gradient-to-r from-[#6A1019] via-[#8A1622] to-[#6A1019] hover:brightness-110 text-white'
                            : 'bg-gradient-to-r from-[#FAD96D] via-[#E8AA2C] to-[#FAD96D] hover:brightness-105 text-[#1A0D04]'
                        }`}
                      >
                        <Phone className="w-4 h-4 shrink-0" />
                        <span>Call Now · +91 73000-04326</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSessionId(option.id);
                          openTeamConsultationModal(undefined, option.id);
                        }}
                        className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap border ${
                          isHighlighted
                            ? 'border-[#C88B22]/60 bg-white/70 hover:bg-white text-[#5C1219]'
                            : 'border-white/[0.18] bg-white/[0.06] hover:bg-white/[0.12] text-white'
                        }`}
                      >
                        <span>Book Consultation</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </SpatialTiltCard>
                </SpatialScrollDeckCard>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 6. DEPTH-PARALLAX HERITAGE STATS & FINAL CONVERSION CTA */}
      <section className="relative overflow-hidden bg-[#070709] border-t border-white/[0.08]">
        <ScrollDepthLayer
          yOffset={[-28, 28]}
          scaleRange={[1.05, 1.12]}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src={heritageDeskImg}
            alt="Classical astrological books, armillary globe, and warm heritage study lamp"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-40"
          />
        </ScrollDepthLayer>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070709]/95 via-[#090A10]/85 to-[#070709]/95"
        />

        <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
            <div className="rounded-2xl bg-gradient-to-b from-[#1D1F2B]/95 to-[#151721]/95 border border-white/[0.16] p-5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
              <div className="font-serif-display text-3xl sm:text-4xl font-bold text-[#FAD96D] tabular-nums">
                17+
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#E4E7F0] mt-1">
                Years of Classical Expertise
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-b from-[#1D1F2B]/95 to-[#151721]/95 border border-white/[0.16] p-5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
              <div className="font-serif-display text-3xl sm:text-4xl font-bold text-[#FAD96D] tabular-nums">
                40,000+
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#E4E7F0] mt-1">
                Completed Consultations
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-b from-[#1D1F2B]/95 to-[#151721]/95 border border-white/[0.16] p-5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
              <div className="font-serif-display text-3xl sm:text-4xl font-bold text-[#FAD96D] tabular-nums">
                3 Lakh+
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#E4E7F0] mt-1">
                Lives Guided Worldwide
              </div>
            </div>

            <div className="rounded-2xl bg-white text-[#1E1916] px-5 py-4 shadow-2xl flex items-center gap-3.5">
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

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => openTeamConsultationModal()}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#FAD96D] via-[#E8AA2C] to-[#FAD96D] hover:brightness-105 active:scale-[0.98] text-[#1A0D04] font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 shadow-[0_10px_30px_rgba(242,190,71,0.3)] transition-all cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Your Consultation Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {onOpenBooking && (
              <button
                type="button"
                onClick={onOpenBooking}
                className="text-xs sm:text-sm font-medium text-[#F6D277] hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
          onClick={() => setBookingDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-booking-modal-title"
        >
          <div
            className="relative w-full max-w-xl rounded-2xl bg-[#111218] border border-[#EAB63B]/45 shadow-2xl p-6 sm:p-7 text-[#F5F5F7] space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setBookingDrawerOpen(false)}
              aria-label="Close booking dialog"
              className="absolute top-4 right-4 p-2 rounded-lg text-[#B6BAC7] hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 pr-8">
              <p className="text-xs font-semibold tracking-wider text-[#FAD96D]">
                Acharya Ganesh Consultation Team
              </p>
              <h3 id="team-booking-modal-title" className="font-serif-display text-2xl font-bold text-white">
                {isSubmitted ? 'Consultation Request Confirmed' : 'Book Your Astrology Session'}
              </h3>
            </div>

            {isSubmitted ? (
              <div className="space-y-4 py-2">
                <div className="rounded-xl bg-emerald-950/60 border border-emerald-500/40 p-4 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-sm text-emerald-100 space-y-1">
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
                    className="py-2.5 px-5 rounded-xl border border-white/[0.15] text-sm font-semibold text-white hover:bg-white/[0.06] transition cursor-pointer"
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
                      className="block text-xs font-semibold text-[#C4C7D4] mb-1"
                    >
                      Preferred Astrologer
                    </label>
                    <select
                      id="astrologer-select"
                      value={selectedAstrologer}
                      onChange={(e) => setSelectedAstrologer(e.target.value)}
                      className="w-full rounded-lg border border-white/[0.14] bg-[#181922] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FAD96D]"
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
                      className="block text-xs font-semibold text-[#C4C7D4] mb-1"
                    >
                      Consultation Package
                    </label>
                    <select
                      id="session-select"
                      value={selectedSessionId}
                      onChange={(e) =>
                        setSelectedSessionId(e.target.value as ConsultationOption['id'])
                      }
                      className="w-full rounded-lg border border-white/[0.14] bg-[#181922] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FAD96D]"
                    >
                      {CONSULTATION_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.title} — {opt.price}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="client-name" className="block text-xs font-semibold text-[#C4C7D4] mb-1">
                      Full Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-lg border border-white/[0.14] bg-[#181922] px-3 py-2 text-sm text-white placeholder:text-[#6E7385] focus:outline-none focus:border-[#FAD96D]"
                    />
                  </div>

                  <div>
                    <label htmlFor="client-phone" className="block text-xs font-semibold text-[#C4C7D4] mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-lg border border-white/[0.14] bg-[#181922] px-3 py-2 text-sm text-white placeholder:text-[#6E7385] focus:outline-none focus:border-[#FAD96D]"
                    />
                  </div>

                  <div>
                    <label htmlFor="mode-select" className="block text-xs font-semibold text-[#C4C7D4] mb-1">
                      Consultation Mode
                    </label>
                    <select
                      id="mode-select"
                      value={selectedMode}
                      onChange={(e) => setSelectedMode(e.target.value as ConsultationMode)}
                      className="w-full rounded-lg border border-white/[0.14] bg-[#181922] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FAD96D]"
                    >
                      {CONSULTATION_MODES.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="birth-date" className="block text-xs font-semibold text-[#C4C7D4] mb-1">
                      Date of Birth
                    </label>
                    <input
                      id="birth-date"
                      type="date"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="w-full rounded-lg border border-white/[0.14] bg-[#181922] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FAD96D]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="client-concern" className="block text-xs font-semibold text-[#C4C7D4] mb-1">
                    Brief Question or Life Area (Career, Marriage, Finance, Vastu)
                  </label>
                  <textarea
                    id="client-concern"
                    rows={2}
                    value={concern}
                    onChange={(e) => setConcern(e.target.value)}
                    placeholder="Share what you would like clarity on..."
                    className="w-full rounded-lg border border-white/[0.14] bg-[#181922] px-3 py-2 text-sm text-white placeholder:text-[#6E7385] focus:outline-none focus:border-[#FAD96D]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                  <span className="text-xs font-semibold text-[#FAD96D] tabular-nums">
                    Selected: {activeSession.title} ({activeSession.price})
                  </span>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#FAD96D] via-[#E8AA2C] to-[#FAD96D] text-[#1A0D04] text-sm font-bold hover:brightness-105 transition cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <span>Book Consultation</span>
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
