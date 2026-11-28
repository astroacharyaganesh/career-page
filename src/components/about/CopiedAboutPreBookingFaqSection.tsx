import React, { useState } from 'react';
import {
  Calendar,
  CalendarClock,
  ChevronDown,
  Flower2,
  Globe,
  HeartHandshake,
  MessageSquare
} from 'lucide-react';
import { COPIED_ABOUT_PAGE_DATA } from '../../data/aboutPageData';

interface CopiedAboutPreBookingFaqSectionProps {
  onOpenBooking: () => void;
}

export const CopiedAboutPreBookingFaqSection: React.FC<CopiedAboutPreBookingFaqSectionProps> = ({
  onOpenBooking
}) => {
  const { preBookingFaqs } = COPIED_ABOUT_PAGE_DATA;
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const rowIcons = [MessageSquare, Globe, CalendarClock, Flower2, HeartHandshake];

  return (
    <section
      id="pre-booking-questions"
      aria-labelledby="pre-booking-questions-heading"
      className="py-12 sm:py-16 bg-[#FDFCF8] text-stone-800 border-b border-[#E6D5C3]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="inline-flex items-center rounded-full border border-[#E5C996] bg-[#FAF2E6] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8B4513]">
            {preBookingFaqs.eyebrow}
          </span>
          <h2
            id="pre-booking-questions-heading"
            className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23120A] tracking-tight leading-[1.2]"
          >
            {preBookingFaqs.heading}
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            {preBookingFaqs.subtitle}
          </p>
        </div>

        <div className="space-y-3.5">
          {preBookingFaqs.items.map((item, idx) => {
            const Icon = rowIcons[idx % rowIcons.length];
            const isOpen = expandedIdx === idx;
            return (
              <article
                key={item.question}
                className="rounded-2xl bg-[#FAF4EC] border border-[#E5D2B9] overflow-hidden shadow-2xs hover:border-[#C58E3C] transition"
              >
                <button
                  type="button"
                  onClick={() => setExpandedIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:px-6 sm:py-5 text-left flex items-start gap-4 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-white border border-[#E2CCB0] flex items-center justify-center text-[#8B4513] shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 stroke-[1.9]" />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <h3 className="font-serif-display text-base sm:text-lg font-bold text-[#23120A] leading-snug">
                      {item.question}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 text-[#7A350C] shrink-0 mt-1 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-2 pl-[76px] border-t border-[#EADBC8] bg-white/70">
                    <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {item.extraDetail}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#7A350C] bg-gradient-to-r from-[#7C3410] via-[#9C4818] to-[#7C3410] px-6 py-3 text-xs sm:text-sm font-bold text-[#FFF9EE] shadow-md hover:brightness-110 active:scale-[0.99] transition cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 text-[#F5CF86]" />
            <span>{preBookingFaqs.ctaLabel}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
