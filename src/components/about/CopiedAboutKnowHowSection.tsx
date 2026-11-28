import React, { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Search, Sparkles } from 'lucide-react';
import { COPIED_ABOUT_PAGE_DATA, KnowHowTabId } from '../../data/aboutPageData';
import { useAppRouter } from '../RouterContext';

interface CopiedAboutKnowHowSectionProps {
  onOpenBooking: () => void;
}

const CARD_THUMBNAILS = [
  '/ag-images/service-career.webp',
  '/ag-images/service-wealth.webp',
  '/ag-images/course-prashna-kundali.webp',
  '/ag-images/course-muhurta.webp'
];

export const CopiedAboutKnowHowSection: React.FC<CopiedAboutKnowHowSectionProps> = ({
  onOpenBooking
}) => {
  const { navigate } = useAppRouter();
  const { knowHow, howItWorks } = COPIED_ABOUT_PAGE_DATA;
  const [activeTab, setActiveTab] = useState<KnowHowTabId>('EXPERTISE');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCards = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return knowHow.tabPanels[activeTab];
    }
    const allCards = knowHow.tabs.flatMap((tab) => knowHow.tabPanels[tab]);
    const uniqueByTitle = allCards.filter(
      (item, index, arr) => arr.findIndex((x) => x.title === item.title) === index
    );
    return uniqueByTitle.filter(
      (card) =>
        card.title.toLowerCase().includes(query) ||
        card.description.toLowerCase().includes(query) ||
        card.badge.toLowerCase().includes(query)
    );
  }, [activeTab, knowHow.tabPanels, knowHow.tabs, searchQuery]);

  const handleCardNavigation = (href: string, opensBooking?: boolean) => {
    if (opensBooking) {
      onOpenBooking();
      return;
    }
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (href.startsWith('#')) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    navigate(href);
  };

  return (
    <>
      {/* Section 6: Our Expertise, Rooted in Tradition (5 Interactive Tabs + Live Search + CTA Banner) */}
      <section
        id="vedic-know-how"
        aria-labelledby="know-how-heading"
        className="py-12 sm:py-16 bg-[#FAF6F0] text-stone-800 border-b border-[#E6D5C3]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <span className="inline-flex items-center rounded-full border border-[#E5C996] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8B4513]">
              {knowHow.eyebrow}
            </span>
            <h2
              id="know-how-heading"
              className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23120A] tracking-tight leading-[1.2]"
            >
              {knowHow.heading}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Explore our knowledge of Vedic astrology, Astro Vastu, Lal Kitab, and considered remedies for everyday life.
            </p>
          </div>

          {/* Filter Row: 5 Interactive Tabs + Live Search Box */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Our Vedic Know How"
              className="flex flex-wrap items-center gap-2"
            >
              {knowHow.tabs.map((tab) => {
                const isSelected = activeTab === tab && !searchQuery.trim();
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSearchQuery('');
                      setActiveTab(tab);
                    }}
                    className={`rounded-xl border-2 px-3.5 py-2 text-xs font-bold tracking-wide transition cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'border-[#7A350C] bg-[#3B1508] text-[#FCE2AD] shadow-sm'
                        : 'border-[#DFCCB4] bg-white text-[#4E2A14] hover:border-[#C8964B] hover:bg-[#FAF2E6]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-64 shrink-0">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search Vedic or Vastu services"
                placeholder="Search Vastu services..."
                className="w-full rounded-xl border border-[#DCCAB4] bg-white pl-9 pr-3 py-2 text-xs sm:text-sm text-[#23120A] placeholder:text-stone-400 focus:border-[#B5651D] focus:outline-none focus:ring-2 focus:ring-[#B5651D]/20"
              />
            </div>
          </div>

          {/* Cards Panel */}
          {filteredCards.length > 0 ? (
            <div
              role="tabpanel"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {filteredCards.map((card, idx) => (
                <article
                  key={card.title}
                  className="rounded-2xl bg-white border border-[#E5D2B9] overflow-hidden flex flex-col justify-between shadow-xs hover:border-[#C58E3C] hover:shadow-md transition"
                >
                  <div>
                    <div className="h-36 bg-[#2E1106] overflow-hidden relative">
                      <img
                        src={CARD_THUMBNAILS[idx % CARD_THUMBNAILS.length]}
                        alt={card.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 rounded-md bg-black/75 border border-[#F3C873]/45 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F5CF86]">
                        {card.badge}
                      </span>
                    </div>

                    <div className="p-5 space-y-2">
                      <h3 className="font-serif-display text-lg font-bold text-[#23120A] leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-1">
                    <button
                      type="button"
                      onClick={() => handleCardNavigation(card.href, card.opensBooking)}
                      className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#C8964B] bg-[#FAF2E6] px-3.5 py-2 text-xs font-bold text-[#7A350C] hover:bg-[#F3E2C6] transition cursor-pointer whitespace-nowrap"
                    >
                      <span>{card.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E5D2B9] bg-white p-8 text-center space-y-2">
              <p className="font-serif-display text-lg font-bold text-[#23120A]">
                No matching Vedic or Vastu topic found for “{searchQuery}”
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="rounded-xl border border-[#C8964B] bg-[#FAF2E6] px-4 py-1.5 text-xs font-bold text-[#4D1D08] cursor-pointer"
              >
                Reset Search Filter
              </button>
            </div>
          )}

          {/* Highlight Banner: Your Next Step Starts Here */}
          <div className="rounded-2xl border-2 border-[#CFA053]/70 bg-gradient-to-r from-[#3E1310] via-[#4E1813] to-[#2B0C08] p-6 sm:px-8 sm:py-7 text-white shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5CF86]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{knowHow.ctaBanner.eyebrow}</span>
                </p>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-amber-50">
                  {knowHow.ctaBanner.heading}
                </h3>
                <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                  {knowHow.ctaBanner.body}
                </p>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-[#FBE1A6] bg-gradient-to-r from-[#F3C873] to-[#DDA243] px-5 py-3 text-xs sm:text-sm font-bold text-[#290F04] shadow-lg hover:brightness-105 transition cursor-pointer whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{knowHow.ctaBanner.buttonLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Your Reading in 3 Easy Steps (Full-Width Horizontal Numbered Rows) */}
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-heading"
        className="py-12 sm:py-16 bg-[#FDFCF8] text-stone-800 border-b border-[#E5D3BD]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="inline-flex items-center rounded-full border border-[#E5C996] bg-[#FAF2E6] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8B4513]">
              HOW IT WORKS
            </span>
            <h2
              id="how-it-works-heading"
              className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23120A] tracking-tight leading-[1.2]"
            >
              {howItWorks.heading}
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#6B2E13]">
              {howItWorks.subtitle}
            </p>
          </div>

          <div className="space-y-4">
            {howItWorks.steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <span className="w-11 h-11 rounded-full border-2 border-[#E2CCB0] bg-[#FAF2E6] text-[#6B2E13] font-serif-display text-base font-bold flex items-center justify-center shrink-0 tabular-nums">
                  {step.number}
                </span>

                <div className="flex-1 rounded-2xl bg-white border border-[#E5D2B9] px-5 py-4 sm:px-6 sm:py-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[#C58E3C] transition">
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8B4513]">
                      {step.phase}
                    </p>
                    <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#23120A]">
                      {step.title}
                    </h3>
                  </div>

                  <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-900">
                    {step.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
