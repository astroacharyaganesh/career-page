import React from 'react';
import { ArrowRight, Calendar, Compass, FileText, Sparkles, Video } from 'lucide-react';

interface AboutConsultationProcessSectionProps {
  onOpenBooking: () => void;
}

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Birth Details or Floor Plan',
    description:
      'Submit your date, time, and place of birth — or your property floor plan and primary question for Astro Vastu review.',
    icon: FileText
  },
  {
    step: '02',
    title: 'Personal Kundli & Dasha Study',
    description:
      'Acharya Ganesh’s desk manually examines your D1, D9, D10 divisional charts, running Vimshottari Dasha, and directional energies.',
    icon: Compass
  },
  {
    step: '03',
    title: 'Live 1-on-1 Session With Clarity',
    description:
      'Discuss career timing, marriage, wealth, or entrance placement over private video or phone call in plain, jargon-free language.',
    icon: Video
  },
  {
    step: '04',
    title: 'Written Remedy & Timing Roadmap',
    description:
      'Receive practical non-demolition Vastu steps, tailored Vedic remedies, and clear favourable dates to act with confidence.',
    icon: Sparkles
  }
];

export const AboutConsultationProcessSection: React.FC<AboutConsultationProcessSectionProps> = ({
  onOpenBooking
}) => {
  return (
    <section
      id="consultation-process"
      aria-labelledby="consultation-process-heading"
      className="py-12 sm:py-16 bg-[#F6EFE6] text-stone-800 relative overflow-hidden border-b border-[#E7D6C5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B4513]">
            Transparent Methodology
          </p>
          <h2
            id="consultation-process-heading"
            className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23120A] tracking-tight leading-[1.2]"
          >
            How Your 1-on-1 Consultation Works
          </h2>
          <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
            Every session is individually studied — never auto-generated software templates — so you walk away with grounded, actionable clarity.
          </p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl bg-white border border-[#E5D3BD] p-6 shadow-sm flex flex-col justify-between transition hover:border-[#C68E45]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-serif-display text-3xl font-bold text-[#B5651D]">
                      {item.step}
                    </span>
                    <span className="w-10 h-10 rounded-xl bg-[#FAF2E6] border border-[#E4CEB2] flex items-center justify-center text-[#6B2E13]">
                      <Icon className="w-4 h-4 stroke-[1.9]" />
                    </span>
                  </div>
                  <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#23120A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Focused Action CTA */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#ffe29e] bg-gradient-to-r from-[#df9e2f] via-[#f5cd74] to-[#e4a63a] px-6 py-3 text-xs sm:text-sm font-bold text-[#2e1104] shadow-md transition hover:-translate-y-0.5 hover:brightness-105 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#2e1104]" />
            <span>Book Your Consultation</span>
          </button>

          <a
            href="https://acharyaganesh.com/services/astro-vastu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#6B2E13] bg-white px-5 py-3 text-xs sm:text-sm font-bold text-[#6B2E13] transition hover:bg-[#6B2E13] hover:text-white"
          >
            <span>Explore Astro Vastu Service</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
