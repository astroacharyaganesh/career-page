import React from 'react';
import { Award, Globe, Star, Tv, Users } from 'lucide-react';
import { AboutPageCmsData } from '../../data/aboutPageData';

interface AboutImpactAndMediaSectionProps {
  data: AboutPageCmsData['achievements'];
  citiesServed: string;
}

export const AboutImpactAndMediaSection: React.FC<AboutImpactAndMediaSectionProps> = ({
  data,
  citiesServed
}) => {
  const statIcons = [Users, Award, Tv, Star, Globe];

  return (
    <section
      id="proven-impact-media"
      aria-labelledby="impact-media-heading"
      className="py-12 sm:py-16 bg-[#FDFCF8] text-stone-800 relative overflow-hidden border-b border-[#E7D6C5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B4513]">
            Milestones &amp; Recognition
          </p>
          <h2
            id="impact-media-heading"
            className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23120A] tracking-tight leading-[1.2]"
          >
            {data.heading} &amp; Global Reach
          </h2>
          <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
            {data.intro}
          </p>
        </div>

        {/* 5 Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {data.stats.map((stat, idx) => {
            const Icon = statIcons[idx % statIcons.length];
            return (
              <div
                key={stat.label}
                className="rounded-2xl bg-[#FAF2E6] border border-[#E5D2B9] p-5 text-center shadow-sm transition hover:border-[#C8964B] flex flex-col items-center justify-center"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E3CEB3] flex items-center justify-center text-[#6B2E13] mb-3">
                  <Icon className="w-4 h-4 stroke-[1.9]" />
                </div>
                <p className="font-serif-display text-2xl sm:text-3xl font-bold text-[#3A180B] tabular-nums">
                  {stat.number}
                </p>
                <p className="mt-1 text-xs font-medium text-stone-700 leading-snug">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Media Authority & Global Reach Highlight Strip */}
        <div className="mt-8 rounded-2xl border border-[#CFA053]/65 bg-gradient-to-r from-[#451417] via-[#5D1C21] to-[#361013] p-5 sm:px-8 sm:py-6 text-white shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-8 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5CF86]">
                National Media &amp; Worldwide Consultations
              </p>
              <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-amber-50">
                Live 1-on-1 Guidance Across 40+ Indian Cities &amp; Worldwide
              </h3>
              <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                Serving seekers in {citiesServed} Recognized across national television networks and YouTube with 158K+ learners.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2.5 text-xs font-semibold text-[#FDE6B8]">
              <span className="rounded-lg border border-[#F5CF86]/40 bg-white/10 px-3 py-1.5">
                India · USA · UK
              </span>
              <span className="rounded-lg border border-[#F5CF86]/40 bg-white/10 px-3 py-1.5">
                UAE · Canada · Australia
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
