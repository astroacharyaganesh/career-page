import React, { useRef, useState } from 'react';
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
  Plane,
  Printer,
  RotateCcw,
  ShieldCheck,
  Target,
  UserCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollProgressThread } from '../ScrollReveal';
import { calculateMoonSign, type MoonSignCalculationResult } from '../../data/moonSignCalculator';
import heritageDeskBg from '../../assets/images/astrologers_heritage_desk_1796125728301.jpg';
import topicCareerImg from '../../assets/images/report_topic_career_1796800474097.jpg';
import topicHealthImg from '../../assets/images/report_topic_health_1796800473418.jpg';
import topicRelationshipImg from '../../assets/images/report_topic_relationship_1796800473608.jpg';
import topicTravelImg from '../../assets/images/report_topic_travel_1796800473080.jpg';
import topicVehicleImg from '../../assets/images/report_topic_vehicle_1796800475199.jpg';
import hanishPortrait from '../../assets/images/regenerated_image_1787726256429.png';

interface ReportPageProps {
  onOpenBooking?: () => void;
}

type ReportTopicId = 'Career' | 'Health' | 'Relationship' | 'Travel' | 'Vehicle Purchase';
type GenderOption = 'Male' | 'Female' | 'Other';
type LanguageOption = 'English' | 'Hindi';

interface ClarityTopicItem {
  id: ReportTopicId;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  placeholderQuestion: string;
  vedicHousesFocus: string;
  timingGuidance: string;
  remedyNote: string;
}

const CLARITY_TOPICS: ClarityTopicItem[] = [
  {
    id: 'Career',
    title: 'Career',
    description: 'Job, promotion, career change or business direction?',
    image: topicCareerImg,
    imageAlt: 'Business professional looking over a golden sunlit skyline for career direction',
    placeholderQuestion: 'e.g. Will I get a job change or promotion this year?',
    vedicHousesFocus: '10th House (Karma Bhava), 6th House, Saturn & Dashamsha (D10) alignment',
    timingGuidance:
      'Strong progressive momentum aligns during favourable Jupiter and 10th-lord sub-periods (Antardasha). Focused skill preparation over the next 45–90 days improves offer outcomes.',
    remedyNote:
      'Offer water to the rising Sun (Surya Arghya) on Sunday mornings and stay consistent with written priority planning on Saturdays.'
  },
  {
    id: 'Health',
    title: 'Health',
    description: 'Understand health-related planetary tendencies.',
    image: topicHealthImg,
    imageAlt: 'Medical stethoscope beside a heart emblem representing balanced vitality and wellness',
    placeholderQuestion: 'e.g. Which planetary periods need extra attention for my health?',
    vedicHousesFocus: 'Lagna (1st House), 6th House & Lunar vitality balance',
    timingGuidance:
      'Monitor stressful Rahu/Saturn transit weeks by keeping meal timings regular and prioritising restful sleep before lunar transitions.',
    remedyNote:
      'Observe light evening meals on Mondays and maintain calm morning pranayama for steady pranic vitality alongside medical advice.'
  },
  {
    id: 'Relationship',
    title: 'Relationship',
    description: 'Love, marriage, compatibility or relationship concerns?',
    image: topicRelationshipImg,
    imageAlt: 'Two golden bands resting on warm silk fabric representing harmony and commitment',
    placeholderQuestion: 'e.g. When does favourable timing for marriage or reconciliation open?',
    vedicHousesFocus: '7th House (Kalatra Bhava), Venus, Jupiter & Navamsha (D9) harmony',
    timingGuidance:
      'Emotional clarity deepens once the running Moon-Venus transit harmonises with your 7th-lord period—avoid rushed ultimatums during fiery Mars days.',
    remedyNote:
      'Practise calm honest dialogue on Fridays and offer white sweets or grains modestly to cultivate Shukra harmony.'
  },
  {
    id: 'Travel',
    title: 'Travel',
    description: 'Foreign travel, relocation or important journeys?',
    image: topicTravelImg,
    imageAlt: 'Passenger airplane soaring above warm golden clouds toward distant destinations',
    placeholderQuestion: 'e.g. Do my planetary transits support overseas study, visa, or relocation?',
    vedicHousesFocus: '9th House (Long Journeys), 12th House (Foreign Residence) & Rahu-Moon axis',
    timingGuidance:
      'Air and overseas documentation windows brighten noticeably during expanding 9th-house or 12th-house sub-periods paired with waxing Moon days.',
    remedyNote:
      'Keep travel documents organised on Thursdays and donate a small portion of grains before embarking on long journeys.'
  },
  {
    id: 'Vehicle Purchase',
    title: 'Vehicle Purchase',
    description: 'Is the timing suitable for your vehicle purchase?',
    image: topicVehicleImg,
    imageAlt: 'Dark metallic SUV parked in golden sunlight representing auspicious vehicle timing',
    placeholderQuestion: 'e.g. Which month and vehicle colour align best with my birth chart?',
    vedicHousesFocus: '4th House (Vahana & Comfort), Venus & Mars chart strength',
    timingGuidance:
      'Vehicle acquisition and safe ownership comfort favour periods free of heavy 4th-house affliction, especially on clean Shukla Paksha Pushya or Rohini lunar days.',
    remedyNote:
      'Choose balanced neutral or warm metallic shades suited to your ascendant lord and perform a simple temple blessing on delivery day.'
  }
];

const REPORT_DELIVERABLES = [
  {
    title: 'Personalised Analysis',
    desc: 'Based on your birth chart.',
    icon: Compass
  },
  {
    title: 'Focused Answer',
    desc: 'Specific guidance for your selected concern.',
    icon: Target
  },
  {
    title: 'Key Timing Insights',
    desc: 'Understand important planetary periods.',
    icon: Calendar
  },
  {
    title: 'Downloadable PDF',
    desc: 'Keep your report for future reference.',
    icon: Download
  }
];

const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    title: 'Choose Your Question',
    desc: 'Career, health, relationship, travel or purchase.',
    icon: Target
  },
  {
    num: '02',
    title: 'Share Birth Details',
    desc: 'Enter accurate details for personalised analysis.',
    icon: Calendar
  },
  {
    num: '03',
    title: 'Download Your Report',
    desc: 'Receive your PDF and unlock the consultation benefit.',
    icon: Download
  }
];

interface GeneratedReportSnapshot {
  topic: ClarityTopicItem;
  fullName: string;
  gender: GenderOption;
  email: string;
  phone: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  language: LanguageOption;
  question: string;
  moonResult: MoonSignCalculationResult | null;
  referenceCode: string;
  generatedAtFormatted: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const ReportPage: React.FC<ReportPageProps> = ({ onOpenBooking }) => {
  const [selectedTopicId, setSelectedTopicId] = useState<ReportTopicId>('Career');
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState<GenderOption>('Male');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [reportLanguage, setReportLanguage] = useState<LanguageOption>('English');
  const [question, setQuestion] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [generatedReport, setGeneratedReport] = useState<GeneratedReportSnapshot | null>(null);

  const formSectionRef = useRef<HTMLElement>(null);
  const fullNameInputRef = useRef<HTMLInputElement>(null);

  const selectedTopic =
    CLARITY_TOPICS.find((t) => t.id === selectedTopicId) || CLARITY_TOPICS[0];

  const scrollToFormWithTopic = (topicId?: ReportTopicId) => {
    if (topicId) {
      setSelectedTopicId(topicId);
    }
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      fullNameInputRef.current?.focus();
    }, 350);
  };

  const handleGenerateReport = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const phoneDigits = phone.replace(/\D/g, '');
    const trimmedPlace = birthPlace.trim();
    const trimmedQuestion = question.trim();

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
      setErrorMsg('Please enter your birth time for accurate analysis.');
      return;
    }
    if (!trimmedPlace) {
      setErrorMsg('Please enter your birth place.');
      return;
    }
    if (!trimmedQuestion) {
      setErrorMsg('Please write your specific question or concern.');
      return;
    }

    setErrorMsg('');
    const moonResult = calculateMoonSign({ birthDate, birthTime });
    const now = new Date();
    const refDigits = String(now.getTime()).slice(-6);

    setGeneratedReport({
      topic: selectedTopic,
      fullName: trimmedName,
      gender,
      email: trimmedEmail,
      phone: phone.trim(),
      birthDate,
      birthTime,
      birthPlace: trimmedPlace,
      language: reportLanguage,
      question: trimmedQuestion,
      moonResult,
      referenceCode: `AG-RPT-${refDigits}`,
      generatedAtFormatted: now.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    });
  };

  const handleDownloadReportDocument = () => {
    if (!generatedReport || typeof window === 'undefined') return;
    const { moonResult, topic } = generatedReport;
    const htmlContent = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Personalised Astrology Report - ${escapeHtml(generatedReport.fullName)}</title>
<style>
  body { font-family: Georgia, serif; background: #faf4e8; color: #2b1a10; margin: 0; padding: 36px; line-height: 1.6; }
  .sheet { max-width: 780px; margin: 0 auto; background: #fffdf8; border: 2px solid #cfa053; border-radius: 16px; padding: 36px 40px; }
  .header { border-bottom: 2px solid #e6cba0; padding-bottom: 18px; margin-bottom: 24px; }
  .brand { font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; color: #8c4a12; font-weight: bold; }
  h1 { margin: 6px 0 4px; color: #4a0e14; font-size: 28px; }
  .meta { font-size: 13px; color: #6b523e; font-family: sans-serif; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; background: #f8eedc; padding: 16px; border-radius: 10px; margin-bottom: 24px; font-family: sans-serif; font-size: 13px; }
  h2 { color: #5e1118; font-size: 18px; margin: 22px 0 8px; }
  p { margin: 6px 0 14px; font-family: sans-serif; font-size: 14px; color: #3a2618; }
  .benefit { background: #3a0f15; color: #fff6df; padding: 18px 22px; border-radius: 12px; margin-top: 26px; font-family: sans-serif; }
  .benefit strong { color: #fad96d; }
</style>
</head>
<body>
  <div class="sheet">
    <div class="header">
      <div class="brand">Acharya Ganesh · Personalised Astrology Report</div>
      <h1>${escapeHtml(topic.title)} Clarity Report</h1>
      <div class="meta">Prepared for ${escapeHtml(generatedReport.fullName)} · Ref: ${escapeHtml(generatedReport.referenceCode)} · Date: ${escapeHtml(generatedReport.generatedAtFormatted)}</div>
    </div>
    <div class="grid">
      <div><strong>Date of Birth:</strong> ${escapeHtml(generatedReport.birthDate)} at ${escapeHtml(generatedReport.birthTime)}</div>
      <div><strong>Birth Place:</strong> ${escapeHtml(generatedReport.birthPlace)}</div>
      <div><strong>Janma Rashi (Moon Sign):</strong> ${escapeHtml(moonResult ? `${moonResult.profile.name} (${moonResult.profile.vedicName})` : 'Assessed via Sidereal Lagna')}</div>
      <div><strong>Janma Nakshatra:</strong> ${escapeHtml(moonResult ? `${moonResult.nakshatraName} · Pada ${moonResult.pada}` : 'Assessed via Birth Time')}</div>
      <div><strong>Language:</strong> ${escapeHtml(generatedReport.language)}</div>
      <div><strong>Vedic Houses Reviewed:</strong> ${escapeHtml(topic.vedicHousesFocus)}</div>
    </div>
    <h2>1. Your Specific Question</h2>
    <p>“${escapeHtml(generatedReport.question)}”</p>
    <h2>2. Birth Chart &amp; Planetary Assessment</h2>
    <p>${escapeHtml(
      moonResult
        ? `Your Sidereal Moon rests in ${moonResult.profile.name} (${moonResult.profile.vedicName}) at ${moonResult.degreeInSignFormatted} in ${moonResult.nakshatraName} Nakshatra (ruled by ${moonResult.nakshatraLord}). Balancing this lunar placement against ${topic.vedicHousesFocus} highlights clear room for measured, confident steps on your question.`
        : `Evaluated against classical Parashari principles governing ${topic.vedicHousesFocus}.`
    )}</p>
    <h2>3. Key Timing Window</h2>
    <p>${escapeHtml(topic.timingGuidance)}</p>
    <h2>4. Practical Vedic Remedy Guidance</h2>
    <p>${escapeHtml(topic.remedyNote)}</p>
    <div class="benefit">
      <div><strong>Exclusive Benefit Unlocked:</strong> 20% OFF a Personal 1-on-1 Consultation with Astrologer Hanish Bagga.</div>
      <div style="margin-top:6px;font-size:13px;">Quote reference <strong>${escapeHtml(generatedReport.referenceCode)}</strong> on WhatsApp or call +91 73000-04326.</div>
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = generatedReport.fullName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    link.href = url;
    link.download = `acharya-ganesh-${safeName}-report.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <main className="flex-1 bg-[#FAF3E6] text-[#2B1910] relative">
      <ScrollProgressThread />

      {/* 1. HERO BANNER */}
      <section
        id="report-hero"
        className="relative overflow-hidden bg-gradient-to-r from-[#1A0509] via-[#3A0D16] to-[#26080E] text-white border-b-2 border-[#D4A446]/60"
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

        {/* Radiant Golden Zodiac Chakra Mandala Glow (Crisp Vector SVG) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[10%] lg:right-[22%] top-1/2 -translate-y-1/2 w-[360px] sm:w-[460px] lg:w-[540px] aspect-square opacity-35"
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(245,180,65,0.45)_0%,rgba(218,125,32,0.18)_42%,transparent_72%)]" />
          <svg viewBox="0 0 200 200" className="w-full h-full stroke-[#F4C862] fill-none">
            <circle cx="100" cy="100" r="94" strokeWidth="0.7" />
            <circle cx="100" cy="100" r="76" strokeWidth="0.6" />
            <circle cx="100" cy="100" r="56" strokeWidth="0.6" />
            <circle cx="100" cy="100" r="34" strokeWidth="0.7" strokeDasharray="2 2" />
            {Array.from({ length: 12 }).map((_, idx) => {
              const rad = (idx * 30 * Math.PI) / 180;
              const x1 = 100 + 34 * Math.cos(rad);
              const y1 = 100 + 34 * Math.sin(rad);
              const x2 = 100 + 94 * Math.cos(rad);
              const y2 = 100 + 94 * Math.sin(rad);
              return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="0.55" />;
            })}
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 lg:pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-end">
            {/* Left Column: Exact Headline, Areas Strip, Birth Details + PDF Icons & CTA */}
            <div className="lg:col-span-7 pb-8 sm:pb-10 lg:pb-12 space-y-4 sm:space-y-5">
              <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.08] tracking-tight">
                <span className="text-white block">Get Your Personalised</span>
                <span className="text-[#EFC356] block">Astrology Report</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#F7EFE4] leading-snug">
                One report covering the key areas of your life.
              </p>

              {/* Cream-Gold Topic Strip */}
              <div className="inline-flex flex-wrap items-center rounded-xl bg-[#FCE7A2] text-[#281105] px-2.5 sm:px-3 py-1.5 shadow-md">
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
                  const active = selectedTopicId === item.id;
                  return (
                    <React.Fragment key={item.id}>
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#B68B2E] px-1.5 sm:px-2 text-xs">
                          |
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => scrollToFormWithTopic(item.id)}
                        className={`inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-md text-xs sm:text-[13px] font-semibold transition cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#6A1019] text-[#FCE29E]'
                            : 'hover:bg-[#E8C973]/60 text-[#281105]'
                        }`}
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

              {/* Primary Gold Pill Button — Works on Desktop & Full-Width on Mobile */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => scrollToFormWithTopic()}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#FAD96D] via-[#F2B737] to-[#FAD96D] hover:brightness-105 active:scale-[0.98] text-[#1C0B03] text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(242,190,71,0.34)] transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Get My Report</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>

            {/* Right Column: Sharp High-Res Portrait of Astrologer Hanish Bagga */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end items-end relative">
              <div className="w-[240px] sm:w-[290px] lg:w-[340px] aspect-square flex items-end justify-center relative">
                <img
                  src={hanishPortrait}
                  alt="Astrologer Hanish Bagga, Founder of Acharya Ganesh"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_14px_32px_rgba(0,0,0,0.65)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT DO YOU WANT CLARITY ON? (5 TOPIC CARDS) */}
      <section id="what-clarity" className="py-12 sm:py-16 bg-[#FAF3E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="hidden sm:block h-px w-20 bg-gradient-to-r from-transparent to-[#CFA053]"
            />
            <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#3D0C0F] text-center">
              What Do You Want Clarity On?
            </h2>
            <span
              aria-hidden="true"
              className="hidden sm:block h-px w-20 bg-gradient-to-l from-transparent to-[#CFA053]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {CLARITY_TOPICS.map((topic) => {
              const isSelected = selectedTopicId === topic.id;
              return (
                <article
                  key={topic.id}
                  className={`rounded-2xl bg-[#FFFDF8] border transition-all duration-200 flex flex-col justify-between overflow-hidden ${
                    isSelected
                      ? 'border-[#8E350B] ring-2 ring-[#E5B84B]/60 shadow-[0_16px_34px_-14px_rgba(122,19,29,0.28)] -translate-y-0.5'
                      : 'border-[#E2C492] hover:border-[#C58C35] shadow-[0_10px_24px_-16px_rgba(92,46,10,0.18)]'
                  }`}
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#E8D7BC] overflow-hidden">
                      <img
                        src={topic.image}
                        alt={topic.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                      />
                    </div>
                    <div className="px-4 pt-4 pb-3 text-center space-y-1.5">
                      <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#2D140B]">
                        {topic.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#5A4230] leading-relaxed">
                        {topic.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4">
                    <button
                      type="button"
                      onClick={() => scrollToFormWithTopic(topic.id)}
                      className={`w-full py-2.5 px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#6A1019] text-[#FCE29E] shadow-sm'
                          : 'bg-gradient-to-r from-[#8E350B] to-[#A64212] hover:brightness-110 text-white'
                      }`}
                    >
                      <span>{isSelected ? 'Selected Question' : 'Select This Question'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SPLIT DELIVERABLES & INTERACTIVE REPORT GENERATOR FORM */}
      <section id="report-form" ref={formSectionRef} className="pb-14 sm:pb-20 bg-[#FAF3E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
            {/* Left Column: What You'll Receive in Your Report */}
            <div className="lg:col-span-5 rounded-2xl border border-[#E2C698] bg-gradient-to-b from-[#FDF9F0] to-[#F5E7CE] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-[0_16px_38px_-18px_rgba(92,46,10,0.2)]">
              <div className="relative z-10 space-y-6">
                <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#3D0C0F] leading-[1.15]">
                  What You’ll Receive in Your Report
                </h2>

                <div className="space-y-4">
                  {REPORT_DELIVERABLES.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <div key={item.title} className="flex items-start gap-4">
                        <span className="w-12 h-12 rounded-xl border border-[#DEC08D] bg-[#FFFDF8] flex items-center justify-center text-[#9E5E14] shrink-0 shadow-xs">
                          <IconComponent className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div className="pt-0.5">
                          <h3 className="text-base sm:text-[17px] font-bold text-[#2E180D] leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#5A4230] mt-0.5 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Focused Chart Summary Note at Card Base */}
              <div className="relative z-10 mt-8 pt-5 border-t border-[#DEC08D]/70 text-xs text-[#6B4A2D] leading-relaxed">
                Prepared individually using your Janma Rashi, Nakshatra, Dasha periods, and{' '}
                <strong className="text-[#4A1216] font-semibold">
                  {selectedTopic.vedicHousesFocus}
                </strong>
                .
              </div>
            </div>

            {/* Right Column: Interactive Report Form or Generated Live Report Card */}
            <div className="lg:col-span-7 rounded-2xl border border-[#DEC292] bg-[#FFFDF9] p-6 sm:p-8 shadow-[0_18px_42px_-18px_rgba(92,46,10,0.22)]">
              {generatedReport ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EAD7B7] pb-4">
                    <div className="space-y-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#8E350B]">
                        Report Ready · {generatedReport.referenceCode}
                      </p>
                      <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#3D0C0F]">
                        {generatedReport.topic.title} Clarity Report
                      </h2>
                      <p className="text-xs text-[#5A4230]">
                        Prepared for <strong>{generatedReport.fullName}</strong> (
                        {generatedReport.birthDate} at {generatedReport.birthTime},{' '}
                        {generatedReport.birthPlace}) · {generatedReport.language}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      <span>Instant Download Ready</span>
                    </span>
                  </div>

                  {/* Real Calculated Sidereal Janma Rashi & Nakshatra Metrics */}
                  {generatedReport.moonResult && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl bg-[#FAF2E2] border border-[#E2C698] p-4">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A593C] block">
                          Moon Sign (Rashi)
                        </span>
                        <span className="font-serif-display text-base font-bold text-[#3D0C0F]">
                          {generatedReport.moonResult.profile.name} (
                          {generatedReport.moonResult.profile.vedicName})
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A593C] block">
                          Janma Nakshatra
                        </span>
                        <span className="font-serif-display text-base font-bold text-[#3D0C0F] tabular-nums">
                          {generatedReport.moonResult.nakshatraName} · Pada{' '}
                          {generatedReport.moonResult.pada}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A593C] block">
                          Moon Degree
                        </span>
                        <span className="font-serif-display text-base font-bold text-[#3D0C0F] tabular-nums">
                          {generatedReport.moonResult.degreeInSignFormatted} (
                          {generatedReport.moonResult.nakshatraLord})
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3 text-sm text-[#3A2618] leading-relaxed">
                    <div className="rounded-xl border border-[#EAD7B7] bg-[#FFFBF3] p-4 space-y-1">
                      <h3 className="font-bold text-[#4A1216] text-xs uppercase tracking-wider">
                        Your Question
                      </h3>
                      <p className="italic text-[#2B1910]">“{generatedReport.question}”</p>
                    </div>

                    <div className="rounded-xl border border-[#EAD7B7] bg-[#FFFBF3] p-4 space-y-1.5">
                      <h3 className="font-bold text-[#4A1216] text-xs uppercase tracking-wider">
                        Key Timing &amp; Remedy Insight
                      </h3>
                      <p>{generatedReport.topic.timingGuidance}</p>
                      <p className="text-xs text-[#5A4230] pt-1">
                        <strong>Practical Guidance:</strong> {generatedReport.topic.remedyNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleDownloadReportDocument}
                      className="px-6 py-3 rounded-full bg-gradient-to-r from-[#8E350B] via-[#A94412] to-[#8E350B] hover:brightness-110 text-white text-sm font-bold inline-flex items-center gap-2 shadow-md transition cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Report File</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => typeof window !== 'undefined' && window.print()}
                      className="px-5 py-3 rounded-full border border-[#CFA053] bg-[#FAF2E2] hover:bg-[#F3E2BA] text-[#4A1216] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition cursor-pointer whitespace-nowrap"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print / Save as PDF</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setGeneratedReport(null)}
                      className="px-4 py-3 text-xs font-semibold text-[#6B4A2D] hover:text-[#3D0C0F] inline-flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Generate Another</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleGenerateReport} className="space-y-4" noValidate>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
                    <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#3D0C0F]">
                      Get Your Personalised Answer
                    </h2>
                  </div>

                  {/* Selected Topic Selector Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                    <label
                      htmlFor="report-topic-select"
                      className="text-xs sm:text-sm font-bold text-[#3D0C0F] whitespace-nowrap"
                    >
                      Selected Topic:
                    </label>
                    <select
                      id="report-topic-select"
                      value={selectedTopicId}
                      onChange={(e) => setSelectedTopicId(e.target.value as ReportTopicId)}
                      className="flex-1 rounded-lg border border-[#DEC69E] bg-[#FAF4E8] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#2B1910] focus:border-[#8E350B] focus:bg-white focus:outline-none"
                    >
                      {CLARITY_TOPICS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Form Grid Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="report-full-name"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1"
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
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2 text-xs sm:text-sm text-[#2B1910] placeholder:text-[#9A8A7B] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="report-gender"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1"
                      >
                        Gender <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="report-gender"
                        value={gender}
                        onChange={(e) => setGender(e.target.value as GenderOption)}
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2 text-xs sm:text-sm text-[#2B1910] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="report-email"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1"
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
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2 text-xs sm:text-sm text-[#2B1910] placeholder:text-[#9A8A7B] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="report-phone"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1"
                      >
                        Phone <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="report-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2 text-xs sm:text-sm text-[#2B1910] placeholder:text-[#9A8A7B] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="report-dob"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1"
                      >
                        Date of Birth <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="report-dob"
                        type="date"
                        required
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2 text-xs sm:text-sm text-[#2B1910] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="report-birth-time"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1"
                      >
                        Birth Time <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="report-birth-time"
                        type="time"
                        required
                        value={birthTime}
                        onChange={(e) => setBirthTime(e.target.value)}
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2 text-xs sm:text-sm text-[#2B1910] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="report-birth-place"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1"
                      >
                        Birth Place <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="report-birth-place"
                        type="text"
                        required
                        value={birthPlace}
                        onChange={(e) => setBirthPlace(e.target.value)}
                        placeholder="Enter your birth place"
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2 text-xs sm:text-sm text-[#2B1910] placeholder:text-[#9A8A7B] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="report-language"
                        className="block text-xs font-bold text-[#3D0C0F] mb-1"
                      >
                        Report Language <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="report-language"
                        value={reportLanguage}
                        onChange={(e) => setReportLanguage(e.target.value as LanguageOption)}
                        className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2 text-xs sm:text-sm text-[#2B1910] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15"
                      >
                        <option value="English">English</option>
                        <option value="Hindi">Hindi</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="report-question"
                      className="block text-xs font-bold text-[#3D0C0F] mb-1"
                    >
                      Specific Question / Concern <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="report-question"
                      rows={3}
                      required
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder={selectedTopic.placeholderQuestion}
                      className="w-full rounded-lg border border-[#DEC69E] bg-[#FFFDF9] px-3.5 py-2 text-xs sm:text-sm text-[#2B1910] placeholder:text-[#9A8A7B] focus:border-[#8E350B] focus:outline-none focus:ring-2 focus:ring-[#8E350B]/15 resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
                    >
                      {errorMsg}
                    </p>
                  )}

                  {/* Bottom Price + Submit Bar */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-baseline gap-2.5 tabular-nums">
                      <span className="text-lg sm:text-xl text-[#8D7866] line-through font-medium">
                        ₹1,100
                      </span>
                      <span className="font-serif-display text-3xl sm:text-4xl font-bold text-[#3D0C0F] leading-none">
                        ₹1
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto flex-1 max-w-sm py-3 px-6 rounded-full bg-gradient-to-r from-[#8E350B] via-[#A94412] to-[#8E350B] hover:brightness-110 active:scale-[0.98] text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>Generate My Report</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXCLUSIVE REPORT BENEFIT BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#1A080C] via-[#3A0F18] to-[#1C0910] text-white border-y-2 border-[#D4A446]/60">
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
      <section className="py-12 sm:py-16 bg-[#FAF3E6]">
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
