import React from 'react';
import { Compass, Eye, Flower2, Sparkles } from 'lucide-react';
import { COPIED_ABOUT_PAGE_DATA } from '../../data/aboutPageData';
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

export const CopiedAboutJourneyVisionSection: React.FC = () => {
  const { brandJourney, visionMission } = COPIED_ABOUT_PAGE_DATA;

  return (
    <>
      {/* Section A: Our Brand Journey — How We Started */}
      <section
        id="how-we-started"
        aria-labelledby="how-we-started-heading"
        className="relative py-14 sm:py-18 bg-[#FBF7F1] text-stone-800 overflow-hidden border-b border-[#E5D3BD]"
      >
        {/* Subtle Corner Chakra Watermarks */}
        <div className="hidden sm:block absolute -top-24 -left-24 w-72 h-72 pointer-events-none opacity-[0.12] select-none">
          <svg viewBox="0 0 300 300" className="w-full h-full stroke-[#B8864B] fill-none" strokeWidth="1">
            <circle cx="150" cy="150" r="135" />
            <circle cx="150" cy="150" r="95" strokeDasharray="4,4" />
            <circle cx="150" cy="150" r="55" />
          </svg>
        </div>
        <div className="hidden sm:block absolute -top-24 -right-24 w-72 h-72 pointer-events-none opacity-[0.12] select-none">
          <svg viewBox="0 0 300 300" className="w-full h-full stroke-[#B8864B] fill-none" strokeWidth="1">
            <circle cx="150" cy="150" r="135" />
            <circle cx="150" cy="150" r="95" strokeDasharray="4,4" />
            <circle cx="150" cy="150" r="55" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC7A9] bg-[#F7ECE0] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8B4513]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{brandJourney.eyebrow}</span>
            </span>
            <h2
              id="how-we-started-heading"
              className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#2D1408] tracking-tight leading-[1.16]"
            >
              {brandJourney.heading}
            </h2>
            <p className="inline-block rounded-2xl border border-[#DFC7A9] bg-white/90 px-5 py-3 text-sm sm:text-base text-stone-700 leading-relaxed shadow-2xs">
              {brandJourney.subtitle}
            </p>
          </div>

          {/* Horizontal Timeline Connector Bar (Desktop) */}
          <div className="hidden lg:block relative max-w-[82%] mx-auto mb-5" aria-hidden="true">
            <div className="h-[2px] w-full bg-gradient-to-r from-[#D7A876]/40 via-[#B86A2B] to-[#D7A876]/40" />
            <div className="grid grid-cols-4 gap-5 -mt-[9px]">
              {brandJourney.milestones.map((m) => (
                <div key={m.period} className="flex flex-col items-center">
                  <span className="w-4 h-4 rounded-full border-2 border-[#A65A22] bg-[#FBF7F1] shadow-xs" />
                  <span className="w-[1.5px] h-4 bg-[#C68A53]/70" />
                </div>
              ))}
            </div>
          </div>

          {/* 4 Milestone Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {brandJourney.milestones.map((item, idx) => (
              <article
                key={item.title}
                className="group rounded-2xl bg-[#FFFEFC] border border-[#E5D2B9] shadow-sm hover:shadow-xl hover:border-[#C58E3C] transition overflow-hidden flex flex-col"
              >
                <div className="relative h-44 bg-[#2E1306] overflow-hidden shrink-0">
                  <img
                    src={MILESTONE_IMAGES[idx % MILESTONE_IMAGES.length]}
                    alt={`${item.period} — ${item.title}`}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>

                {/* Overlapping Curved Cream Body */}
                <div className="relative -mt-4 rounded-t-2xl bg-[#FFFEFC] px-5 pt-6 pb-6 flex-1 flex flex-col">
                  <span className="absolute -top-4 left-5 inline-flex items-center rounded-full border border-[#E3C8A4] bg-[#F7E7D2] px-3.5 py-1 text-xs font-bold text-[#6E3410] shadow-xs">
                    {item.period}
                  </span>

                  <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#2D1408] mt-1 leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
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
