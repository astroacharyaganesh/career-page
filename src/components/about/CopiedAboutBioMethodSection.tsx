import React from 'react';
import { Calendar, Compass, GraduationCap, MessageCircle, ScrollText, Users } from 'lucide-react';
import hanishPortrait from '../../assets/images/regenerated_image_1787726256429.png';
import { COPIED_ABOUT_PAGE_DATA } from '../../data/aboutPageData';

interface CopiedAboutBioMethodSectionProps {
  whatsappNumber: string;
  onOpenBooking: () => void;
  middleSlot?: React.ReactNode;
}

export const CopiedAboutBioMethodSection: React.FC<CopiedAboutBioMethodSectionProps> = ({
  whatsappNumber,
  onOpenBooking,
  middleSlot
}) => {
  const { whoIs, method } = COPIED_ABOUT_PAGE_DATA;
  const highlightIcons = [ScrollText, Compass, Users, GraduationCap];

  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Namaste, I read about Hanish Bagga ji and would like to ask about a 1-on-1 consultation.'
  )}`;

  return (
    <>
      {/* Section 2: Who Is Hanish Bagga? */}
      <section
        id="who-is-hanish-bagga"
        aria-labelledby="who-is-heading"
        className="py-12 sm:py-16 bg-[#FAF6F0] text-stone-800 border-b border-[#E6D5C3]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Portrait Frame */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-gradient-to-b from-[#3F1607] to-[#230B03] border-2 border-[#CFA053]/65 p-6 pb-0 shadow-xl overflow-hidden">
                <div className="absolute inset-x-0 top-4 flex justify-center pointer-events-none opacity-20">
                  <svg viewBox="0 0 300 300" className="w-60 h-60 stroke-amber-200 fill-none" strokeWidth="1.1">
                    <circle cx="150" cy="150" r="130" />
                    <polygon points="150,20 280,150 150,280 20,150" />
                  </svg>
                </div>
                <img
                  src={hanishPortrait}
                  alt="Hanish Bagga — Founder and Director of Acharya Ganesh"
                  className="w-full max-w-[320px] h-[340px] sm:h-[380px] object-contain object-bottom mx-auto relative z-10 block"
                />
                <div className="relative z-10 -mx-6 bg-[#1C0903]/95 border-t border-[#CFA053]/40 px-6 py-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-serif-display text-base font-bold text-amber-50">Hanish Bagga</p>
                    <p className="text-xs text-[#F3C873]">Founder &amp; Director · Acharya Ganesh</p>
                  </div>
                  <span className="rounded-lg border border-[#F3C873]/40 bg-[#4A1C0A] px-3 py-1 text-xs font-bold text-amber-100 whitespace-nowrap">
                    17+ Years
                  </span>
                </div>
              </div>
            </div>

            {/* Right Editorial Bio + 4 Highlight Cards */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B4513]">
                  {whoIs.eyebrow}
                </p>
                <h2
                  id="who-is-heading"
                  className="font-serif-display text-3xl sm:text-4xl font-bold text-[#23120A] tracking-tight leading-[1.18]"
                >
                  {whoIs.heading}
                </h2>
                <p className="text-base sm:text-lg font-semibold text-[#6B2E13]">
                  {whoIs.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {whoIs.bio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whoIs.highlights.map((item, idx) => {
                  const Icon = highlightIcons[idx % highlightIcons.length];
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-white border border-[#E5D4BE] p-4 sm:p-5 shadow-xs hover:border-[#C8964B] transition"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#FDF4E3] border border-[#E5C996] flex items-center justify-center text-[#7A350C] shrink-0">
                          <Icon className="w-4 h-4 stroke-[2]" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-serif-display text-base font-bold text-[#23120A]">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-[#7A350C] bg-[#3B1508] px-5 py-3 text-xs sm:text-sm font-bold text-[#FCE2AD] shadow-md hover:bg-[#4F1D0C] transition cursor-pointer whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 text-[#F3C873]" />
                  <span>{whoIs.primaryCta}</span>
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0D9464] bg-[#10B981] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-[#059669] transition whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{whoIs.secondaryCta}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {middleSlot}

      {/* Section 3: How Hanish Bagga Approaches a Reading */}
      <section
        id="hanish-bagga-method"
        aria-labelledby="method-heading"
        className="py-12 sm:py-16 bg-[#FDFCF8] text-stone-800 border-b border-[#E6D5C3]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B4513]">
              {method.eyebrow}
            </p>
            <h2
              id="method-heading"
              className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23120A] tracking-tight leading-[1.2]"
            >
              {method.heading}
            </h2>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              {method.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {method.cards.map((card) => (
              <article
                key={card.step}
                className="rounded-2xl bg-[#FAF2E6] border border-[#E4D1B8] p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-xs hover:border-[#C58E3C] hover:shadow-md transition"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center rounded-lg border border-[#C8964B] bg-[#3B1508] px-2.5 py-1 text-xs font-bold text-[#F5CF86] tabular-nums">
                      {card.step}
                    </span>
                    <span className="h-px flex-1 bg-[#DEC8AB] ml-3" />
                  </div>
                  <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#23120A] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
