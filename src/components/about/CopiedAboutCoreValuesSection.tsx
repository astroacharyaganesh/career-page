import React from 'react';
import { Compass, Gem, HeartHandshake, ShieldCheck } from 'lucide-react';
import { COPIED_ABOUT_PAGE_DATA } from '../../data/aboutPageData';

export const CopiedAboutCoreValuesSection: React.FC = () => {
  const { coreValues } = COPIED_ABOUT_PAGE_DATA;
  const icons = [Gem, ShieldCheck, Compass, HeartHandshake];

  return (
    <section
      id="our-core-values"
      aria-labelledby="core-values-heading"
      className="py-12 sm:py-16 bg-[#F6EFE6] text-stone-800 border-b border-[#E5D3BD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2.5">
          <span className="inline-flex items-center rounded-full border border-[#DFC7A9] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8B4513]">
            {coreValues.eyebrow}
          </span>
          <h2
            id="core-values-heading"
            className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23120A] tracking-tight leading-[1.2]"
          >
            {coreValues.heading}
          </h2>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            {coreValues.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {coreValues.items.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <article
                key={item.title}
                className="rounded-2xl bg-[#FDFBF8] border border-[#E4D0B7] p-6 shadow-xs hover:border-[#C58E3C] hover:shadow-md transition flex flex-col justify-start space-y-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FAF0E2] border border-[#E6CEAC] flex items-center justify-center text-[#8B4513] shrink-0">
                  <Icon className="w-5 h-5 stroke-[1.85]" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#23120A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
