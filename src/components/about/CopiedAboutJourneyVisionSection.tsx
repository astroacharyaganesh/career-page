import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, Eye, Flower2, Sparkles } from 'lucide-react';
import { COPIED_ABOUT_PAGE_DATA } from '../../data/aboutPageData';
import { ScrollParallax, ScrollReveal } from '../ScrollReveal';
import foundationImg from '../../assets/images/journey_foundation_diya_1795866703071.jpg';
import earlyConsultationsImg from '../../assets/images/journey_consultations_kundli_1795866704097.jpg';
import growthPhaseImg from '../../assets/images/journey_growth_chakra_1795866703985.jpg';
import trustedGuidanceImg from '../../assets/images/journey_trusted_sunrise_1795866703813.jpg';
import visionBgImg from '../../assets/images/purpose_vision_telescope_1795866705761.jpg';
import missionBgImg from '../../assets/images/purpose_mission_peak_1795866705788.jpg';

const MILESTONE_IMAGES = [
  foundationImg,
  earlyConsultationsImg,
  growthPhaseImg,
  trustedGuidanceImg
];

const MILESTONE_META = [
  {
    chapter: 'Chapter 01',
    anchor: 'Authentic Vedic Roots',
    reflection:
      'Every reading began with a simple vow: replace fear and superstition with genuine, scripture-backed Jyotish and practical Astro Vastu.'
  },
  {
    chapter: 'Chapter 02',
    anchor: '1-on-1 Personal Clarity',
    reflection:
      'Sitting patiently with individuals facing career crossroads and family decisions shaped our deeply empathetic, question-first reading method.'
  },
  {
    chapter: 'Chapter 03',
    anchor: '40,000+ Lives Guided',
    reflection:
      'Word of honest predictions and simple, doable remedies carried our mission across cities—building a certified team mentored directly by Hanish Bagga.'
  },
  {
    chapter: 'Chapter 04',
    anchor: 'Global Trusted Counsel',
    reflection:
      'Today, Acharya Ganesh stands as a beacon for 3 Lakh+ seekers worldwide seeking calm timing, integrity, and lasting life harmony.'
  }
];

const PROGRESS_WIDTH_CLASSES = ['w-[12.5%]', 'w-[37.5%]', 'w-[62.5%]', 'w-full'];

export const CopiedAboutJourneyVisionSection: React.FC = () => {
  const { brandJourney, visionMission } = COPIED_ABOUT_PAGE_DATA;
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState<number>(0);

  const activeMilestone = brandJourney.milestones[activeMilestoneIdx] || brandJourney.milestones[0];
  const activeMeta = MILESTONE_META[activeMilestoneIdx] || MILESTONE_META[0];
  const progressWidthClass = PROGRESS_WIDTH_CLASSES[activeMilestoneIdx] || 'w-1/4';

  return (
    <>
      {/* Section A: Our Brand Journey — How We Started */}
      <section
        id="how-we-started"
        aria-labelledby="how-we-started-heading"
        className="relative py-14 sm:py-20 bg-gradient-to-b from-[#FAF3E6] via-[#FBF7EE] to-[#F5E7CE] text-stone-800 overflow-hidden border-b border-[#DFC191]"
      >
        {/* Subtle Parallax Sacred Chakra Watermarks */}
        <ScrollParallax
          yRange={18}
          rotateRange={14}
          className="hidden sm:block absolute -top-24 -left-24 w-80 h-80 pointer-events-none opacity-[0.14] select-none"
        >
          <svg viewBox="0 0 300 300" className="w-full h-full stroke-[#B8864B] fill-none" strokeWidth="1">
            <circle cx="150" cy="150" r="138" />
            <circle cx="150" cy="150" r="105" strokeDasharray="4 4" />
            <circle cx="150" cy="150" r="70" />
            <circle cx="150" cy="150" r="32" strokeDasharray="2 4" />
          </svg>
        </ScrollParallax>
        <ScrollParallax
          yRange={-16}
          rotateRange={-14}
          className="hidden sm:block absolute -bottom-24 -right-24 w-80 h-80 pointer-events-none opacity-[0.14] select-none"
        >
          <svg viewBox="0 0 300 300" className="w-full h-full stroke-[#B8864B] fill-none" strokeWidth="1">
            <circle cx="150" cy="150" r="138" />
            <circle cx="150" cy="150" r="105" strokeDasharray="4 4" />
            <circle cx="150" cy="150" r="70" />
            <circle cx="150" cy="150" r="32" strokeDasharray="2 4" />
          </svg>
        </ScrollParallax>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 sm:space-y-10">
          {/* Editorial Header */}
          <ScrollReveal variant="up">
            <div className="text-center max-w-3xl mx-auto space-y-3.5">
              <div className="flex items-center justify-center gap-3">
                <span className="hidden sm:block h-px w-12 bg-gradient-to-r from-transparent to-[#C88F26]" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A446]/65 bg-gradient-to-r from-[#580D13] via-[#7A131B] to-[#580D13] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FCE4A0] shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#FAD26A]" aria-hidden="true" />
                  <span>{brandJourney.eyebrow}</span>
                </span>
                <span className="hidden sm:block h-px w-12 bg-gradient-to-l from-transparent to-[#C88F26]" aria-hidden="true" />
              </div>

              <h2
                id="how-we-started-heading"
                className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#4B0E13] tracking-tight leading-[1.12]"
              >
                {brandJourney.heading}
              </h2>

              <div className="inline-block rounded-2xl border border-[#DFC191] bg-[#FFFDF8]/95 px-5 sm:px-7 py-3.5 shadow-[0_8px_24px_-14px_rgba(92,46,10,0.2)]">
                <p className="text-sm sm:text-base text-[#3D2514] leading-relaxed font-medium">
                  “{brandJourney.subtitle}”
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Interactive Chronological Timeline Scrubber (Desktop) */}
          <ScrollReveal variant="emerge" delay="75">
            <div className="hidden lg:block relative max-w-[88%] mx-auto pt-2 pb-1">
              {/* Background Track */}
              <div className="relative h-[3px] w-full rounded-full bg-[#DFC7A1] overflow-hidden" aria-hidden="true">
                <div
                  className={`h-full bg-gradient-to-r from-[#7A131B] via-[#C8841E] to-[#E8AA2C] transition-all duration-500 ease-out ${progressWidthClass}`}
                />
              </div>

              {/* 4 Interactive Era Nodes */}
              <div className="grid grid-cols-4 gap-5 -mt-[17px]">
                {brandJourney.milestones.map((m, idx) => {
                  const isActive = activeMilestoneIdx === idx;
                  const isPassed = idx <= activeMilestoneIdx;
                  return (
                    <button
                      key={m.period}
                      type="button"
                      onClick={() => setActiveMilestoneIdx(idx)}
                      className="group flex flex-col items-center cursor-pointer focus-visible:outline-none"
                    >
                      <span
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-[11px] font-bold tabular-nums transition-all duration-300 ${
                          isActive
                            ? 'border-[#FAD26A] bg-gradient-to-b from-[#7A131B] to-[#530C12] text-[#FFF4D2] scale-110 shadow-[0_0_16px_rgba(122,19,27,0.35)]'
                            : isPassed
                            ? 'border-[#C8841E] bg-[#FCE9BD] text-[#6B121B]'
                            : 'border-[#D7B989] bg-[#FFFDF8] text-[#7D5836] group-hover:border-[#A65A22]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`mt-1.5 text-xs font-bold tracking-wide transition-colors ${
                          isActive ? 'text-[#6B121B]' : 'text-[#6E4D31] group-hover:text-[#4B0E13]'
                        }`}
                      >
                        {m.period}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile/Tablet Quick Era Selector */}
            <div className="flex lg:hidden flex-wrap items-center justify-center gap-2">
              {brandJourney.milestones.map((m, idx) => {
                const isActive = activeMilestoneIdx === idx;
                return (
                  <button
                    key={m.period}
                    type="button"
                    onClick={() => setActiveMilestoneIdx(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold tabular-nums border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#6B121B] border-[#D4A446] text-[#FFF4D2] shadow-sm'
                        : 'bg-[#FFFDF8] border-[#DEC190] text-[#5C3A1E] hover:border-[#A65A22]'
                    }`}
                  >
                    0{idx + 1} · {m.period}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* 4 Staggered Heritage Milestone Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {brandJourney.milestones.map((item, idx) => {
              const isActive = activeMilestoneIdx === idx;
              const meta = MILESTONE_META[idx] || MILESTONE_META[0];
              const delayMap = ['0', '75', '150', '200'] as const;

              return (
                <ScrollReveal
                  key={item.title}
                  variant="spring"
                  delay={delayMap[idx] ?? '0'}
                >
                  <article
                    onClick={() => setActiveMilestoneIdx(idx)}
                    className={`group h-full rounded-2xl bg-[#FFFEFC] transition-all duration-300 overflow-hidden flex flex-col cursor-pointer border-2 ${
                      isActive
                        ? 'border-[#7A131B] shadow-[0_18px_38px_-14px_rgba(107,18,27,0.32)] -translate-y-1'
                        : 'border-[#E5D2B9] shadow-[0_8px_22px_-14px_rgba(92,46,10,0.16)] hover:shadow-[0_14px_30px_-14px_rgba(122,19,29,0.24)] hover:border-[#C89444] hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="relative h-44 bg-[#2E1306] overflow-hidden shrink-0">
                      <img
                        src={MILESTONE_IMAGES[idx % MILESTONE_IMAGES.length]}
                        alt={`${item.period} — ${item.title}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#240B06]/85 via-black/15 to-transparent"
                      />
                      {/* Chapter Stamp Top-Left */}
                      <span className="absolute top-3 left-3 rounded-md bg-[#240B06]/80 backdrop-blur-xs border border-[#E5B84B]/55 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FBE19C] tabular-nums">
                        {meta.chapter}
                      </span>
                      {/* Numeral Watermark Top-Right */}
                      <span
                        aria-hidden="true"
                        className="absolute top-2 right-3 font-serif-display text-2xl font-bold text-white/35 tabular-nums"
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Overlapping Curved Parchment Body */}
                    <div className="relative -mt-4 rounded-t-2xl bg-[#FFFEFC] px-5 pt-6 pb-5 flex-1 flex flex-col">
                      <span
                        className={`absolute -top-4 left-5 inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-bold shadow-xs transition-colors tabular-nums ${
                          isActive
                            ? 'border-[#FAD26A] bg-gradient-to-r from-[#6B121B] to-[#8C1822] text-[#FFF4D2]'
                            : 'border-[#E3C8A4] bg-[#F7E7D2] text-[#6E3410]'
                        }`}
                      >
                        {item.period}
                      </span>

                      <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#2D1408] mt-1 leading-snug group-hover:text-[#6B121B] transition-colors">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-xs sm:text-sm text-stone-600 leading-relaxed flex-1">
                        {item.description}
                      </p>

                      {/* Anchor Footer Strip */}
                      <div className="mt-4 pt-3 border-t border-[#EFE1CB] flex items-center justify-between text-[11px] font-bold text-[#7A131B]">
                        <span>{meta.anchor}</span>
                        <span
                          aria-hidden="true"
                          className={`transition-transform duration-300 ${
                            isActive ? 'translate-x-0.5 text-[#C8841E]' : 'opacity-65 group-hover:translate-x-0.5'
                          }`}
                        >
                          ✦
                        </span>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Interactive Era Reflection Ribbon */}
          <ScrollReveal variant="up" delay="150">
            <div className="rounded-2xl border-2 border-[#D4A446]/70 bg-gradient-to-r from-[#580D13] via-[#7A131B] to-[#580D13] px-5 sm:px-8 py-5 text-white shadow-[0_14px_34px_-16px_rgba(88,13,19,0.55)]">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FAD26A] tabular-nums">
                    <span>{activeMeta.chapter}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeMilestone.period}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-white">{activeMilestone.title}</span>
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#FAF2E3] leading-relaxed">
                    “{activeMeta.reflection}”
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous journey chapter"
                    onClick={() =>
                      setActiveMilestoneIdx((prev) =>
                        prev === 0 ? brandJourney.milestones.length - 1 : prev - 1
                      )
                    }
                    className="w-9 h-9 rounded-full border border-[#E5B84B]/55 bg-[#3D080D]/80 hover:bg-[#E5B84B] hover:text-[#2B1206] text-[#FCE4A0] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next journey chapter"
                    onClick={() =>
                      setActiveMilestoneIdx((prev) => (prev + 1) % brandJourney.milestones.length)
                    }
                    className="w-9 h-9 rounded-full border border-[#E5B84B]/55 bg-[#3D080D]/80 hover:bg-[#E5B84B] hover:text-[#2B1206] text-[#FCE4A0] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section B: Our Purpose — Vision & Mission */}
      <section
        id="vision-and-mission"
        aria-labelledby="vision-mission-heading"
        className="relative py-14 sm:py-18 bg-gradient-to-b from-[#5E2811] via-[#4F200D] to-[#3E1809] text-white overflow-hidden border-b border-[#CFA053]/30"
      >
        {/* Faint Sacred Geometry Watermarks */}
        <div className="hidden sm:block absolute -top-24 -left-24 w-72 h-72 pointer-events-none opacity-[0.14] select-none">
          <svg viewBox="0 0 300 300" className="w-full h-full stroke-[#F5CF86] fill-none" strokeWidth="1">
            <circle cx="150" cy="150" r="135" />
            <circle cx="150" cy="150" r="95" strokeDasharray="4,4" />
            <circle cx="150" cy="150" r="55" />
          </svg>
        </div>
        <div className="hidden sm:block absolute -top-24 -right-24 w-72 h-72 pointer-events-none opacity-[0.14] select-none">
          <svg viewBox="0 0 300 300" className="w-full h-full stroke-[#F5CF86] fill-none" strokeWidth="1">
            <circle cx="150" cy="150" r="135" />
            <circle cx="150" cy="150" r="95" strokeDasharray="4,4" />
            <circle cx="150" cy="150" r="55" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3C873]/40 bg-[#3B1709]/80 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5CF86]">
              <Compass className="w-3.5 h-3.5" />
              <span>{visionMission.eyebrow}</span>
            </span>
            <h2
              id="vision-mission-heading"
              className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#FFF9EE] tracking-tight leading-[1.16]"
            >
              {visionMission.heading}
            </h2>
            <p className="text-sm sm:text-base text-amber-100/85 leading-relaxed">
              {visionMission.subtitle}
            </p>
          </div>

          {/* 2 Split Editorial Cards: Our Vision (Light Parchment) & Our Mission (Deep Mahogany) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
            {/* Left Card: Our Vision */}
            <article className="relative rounded-2xl border-2 border-[#E6C594]/80 bg-[#FBF6EE] text-[#2B1207] overflow-hidden shadow-2xl min-h-[320px] flex items-center">
              <img
                src={visionBgImg}
                alt="Telescope and Vedic celestial chart representing Vision"
                className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none"
              />
              {/* Left-to-Right Ivory Parchment Gradient for Crisp Text Legibility */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(95deg, #FBF6EE 0%, #FBF6EE 48%, rgba(251,246,238,0.92) 64%, rgba(251,246,238,0.22) 100%)'
                }}
              />

              <div className="relative z-10 p-6 sm:p-8 max-w-[88%] sm:max-w-[74%] space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#F5E4C8] border border-[#DFBE8D] flex items-center justify-center text-[#7A350C] shadow-xs shrink-0">
                    <Eye className="w-5 h-5 stroke-[1.9]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A4E1A]">
                      {visionMission.vision.tagline}
                    </p>
                    <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#2D1408] leading-none mt-0.5">
                      {visionMission.vision.title}
                    </h3>
                  </div>
                </div>

                <p className="font-sans text-sm sm:text-[15px] font-semibold text-[#4A2009] tracking-[-0.01em] leading-relaxed border-b border-[#DFBE8D]/70 pb-3">
                  {visionMission.vision.lead}
                </p>

                <ul className="space-y-2.5">
                  {visionMission.vision.points.map((pt) => (
                    <li key={pt.label} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-5 h-5 rounded-md bg-[#F2DFBE] border border-[#D9B176] text-[#7A350C] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5"
                      >
                        ✦
                      </span>
                      <p className="text-xs sm:text-[13px] text-[#3E200F] leading-snug">
                        <strong className="font-bold text-[#231006]">{pt.label}:</strong>{' '}
                        {pt.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Right Card: Our Mission */}
            <article className="relative rounded-2xl border-2 border-[#CFA053]/65 bg-[#3A1508] text-amber-50 overflow-hidden shadow-2xl min-h-[320px] flex items-center">
              <img
                src={missionBgImg}
                alt="Illuminated mountain pathway and Vedic chakra representing Mission"
                className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none"
              />
              {/* Left-to-Right Warm Mahogany Gradient for Crisp Contrast */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(95deg, #3A1508 0%, #3A1508 48%, rgba(58,21,8,0.92) 64%, rgba(58,21,8,0.22) 100%)'
                }}
              />

              <div className="relative z-10 p-6 sm:p-8 max-w-[88%] sm:max-w-[74%] space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#5B2510]/90 border border-[#E5B869]/50 flex items-center justify-center text-[#F5CF86] shadow-xs shrink-0">
                    <Flower2 className="w-5 h-5 stroke-[1.9]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5CF86]">
                      {visionMission.mission.tagline}
                    </p>
                    <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#FFF9EE] leading-none mt-0.5">
                      {visionMission.mission.title}
                    </h3>
                  </div>
                </div>

                <p className="font-sans text-sm sm:text-[15px] font-medium text-[#FCE6BA] tracking-[-0.01em] leading-relaxed border-b border-[#CFA053]/35 pb-3">
                  {visionMission.mission.lead}
                </p>

                <ul className="space-y-2.5">
                  {visionMission.mission.points.map((pt) => (
                    <li key={pt.label} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-5 h-5 rounded-md bg-[#5C2611] border border-[#E5B869]/45 text-[#F5CF86] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5"
                      >
                        ✦
                      </span>
                      <p className="text-xs sm:text-[13px] text-amber-100/90 leading-snug">
                        <strong className="font-bold text-[#FFE8B8]">{pt.label}:</strong>{' '}
                        {pt.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
};
