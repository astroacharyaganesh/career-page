import React from 'react';
import {
  ArrowRight,
  Briefcase,
  Calendar,
  Compass,
  Flower2,
  GraduationCap,
  Heart,
  Home,
  LayoutGrid,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { COPIED_ABOUT_PAGE_DATA } from '../../data/aboutPageData';
import { useAppRouter } from '../RouterContext';
import propertyImg from '../../assets/images/vastu_living_room_1790322098071.jpg';
import astroVastuImg from '../../assets/images/vastu_main_door_1790322028938.jpg';

interface CopiedAboutLifeAreasSectionProps {
  onOpenBooking: () => void;
}

const CARD_MEDIA: Record<string, { img: string; icon: React.ComponentType<{ className?: string }> }> = {
  career: { img: '/ag-images/service-career.webp', icon: TrendingUp },
  marriage: { img: '/ag-images/service-love.webp', icon: Heart },
  business: { img: '/ag-images/service-wealth.webp', icon: Briefcase },
  health: { img: '/ag-images/service-health.webp', icon: Flower2 },
  property: { img: propertyImg, icon: Home },
  'astro-vastu': { img: astroVastuImg, icon: Compass },
  courses: { img: '/ag-images/course-planets-12-signs.webp', icon: GraduationCap }
};

export const CopiedAboutLifeAreasSection: React.FC<CopiedAboutLifeAreasSectionProps> = ({
  onOpenBooking
}) => {
  const { navigate } = useAppRouter();
  const section = COPIED_ABOUT_PAGE_DATA.lifeAreasShowcase;

  const handleCardClick = (action: 'booking' | 'route' | 'external', href: string) => {
    if (action === 'booking') {
      onOpenBooking();
      return;
    }
    if (action === 'external') {
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    navigate(href);
  };

  return (
    <section
      id="life-areas-expertise"
      aria-labelledby="life-areas-heading"
      className="relative py-14 sm:py-18 bg-gradient-to-b from-[#FCF8F1] via-[#FBF5EA] to-[#FDF9F2] text-stone-800 overflow-hidden border-b border-[#E5D3BD]"
    >
      {/* Subtle Celestial Wheel Accent (Top Right) */}
      <div className="hidden md:block absolute -top-20 -right-20 w-72 h-72 pointer-events-none opacity-[0.14] select-none">
        <svg viewBox="0 0 300 300" className="w-full h-full stroke-[#C58E3C] fill-none" strokeWidth="1.1">
          <circle cx="150" cy="150" r="135" />
          <circle cx="150" cy="150" r="102" strokeDasharray="4,4" />
          <circle cx="150" cy="150" r="65" />
          {[...Array(12)].map((_, idx) => (
            <line
              key={idx}
              x1="150"
              y1="150"
              x2={150 + 135 * Math.cos((idx * 30 * Math.PI) / 180)}
              y2={150 + 135 * Math.sin((idx * 30 * Math.PI) / 180)}
            />
          ))}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Stack */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8B4513]">
            {section.brandHeader}
          </p>

          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC7A9] bg-[#F7ECE0] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A350C]">
              <Sparkles className="w-3 h-3 text-[#B5651D]" />
              <span>{section.eyebrow}</span>
              <Sparkles className="w-3 h-3 text-[#B5651D]" />
            </span>
          </div>

          <h2
            id="life-areas-heading"
            className="font-serif-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#2D1408] tracking-tight leading-[1.14]"
          >
            {section.heading}
          </h2>

          {/* Ornamental Gold Divider */}
          <div className="flex items-center justify-center gap-3 pt-0.5" aria-hidden="true">
            <span className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C8964B]" />
            <span className="text-xs text-[#B5651D]">✦</span>
            <span className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C8964B]" />
          </div>

          <p className="inline-block rounded-2xl border border-[#DFC7A9] bg-white/90 px-5 py-3 text-sm sm:text-base text-stone-700 leading-relaxed max-w-2xl mx-auto shadow-2xs">
            {section.subtitle}
          </p>
        </div>

        {/* Row 1: 4 Cards (Career, Marriage, Business, Health) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {section.topRow.map((item) => {
            const media = CARD_MEDIA[item.id] || CARD_MEDIA.career;
            const Icon = media.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleCardClick(item.action, item.href)}
                className="group text-center rounded-2xl bg-[#FFFEFC] border border-[#E5D2B9] shadow-sm hover:shadow-xl hover:border-[#C58E3C] transition overflow-hidden flex flex-col cursor-pointer"
              >
                <div className="relative h-44 w-full bg-[#2E1306] overflow-hidden shrink-0">
                  <img
                    src={media.img}
                    alt={`${item.title} Astrology & Vastu Guidance`}
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>

                {/* Curved Ivory Content Sheet with Floating Centered Icon */}
                <div className="relative -mt-4 w-full rounded-t-2xl bg-[#FFFEFC] px-5 pt-8 pb-6 flex-1 flex flex-col items-center justify-between">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-xl border-2 border-[#E2C59B] bg-[#FAF0E2] text-[#7A350C] flex items-center justify-center shadow-md group-hover:bg-[#3B1508] group-hover:text-[#F5CF86] group-hover:border-[#CFA053] transition">
                    <Icon className="w-5 h-5 stroke-[1.9]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#2D1408]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-[#DFC295] bg-[#FAF1E3] px-4 py-2 text-xs font-bold text-[#6E300E] group-hover:bg-[#3B1508] group-hover:text-[#F5CF86] group-hover:border-[#7A350C] transition whitespace-nowrap">
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Row 2: 3 Wider Centered Cards (Property, Astro Vastu, Courses) */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 max-w-5xl mx-auto">
          {section.bottomRow.map((item) => {
            const media = CARD_MEDIA[item.id] || CARD_MEDIA.property;
            const Icon = media.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleCardClick(item.action, item.href)}
                className="group text-center rounded-2xl bg-[#FFFEFC] border border-[#E5D2B9] shadow-sm hover:shadow-xl hover:border-[#C58E3C] transition overflow-hidden flex flex-col cursor-pointer"
              >
                <div className="relative h-44 w-full bg-[#2E1306] overflow-hidden shrink-0">
                  <img
                    src={media.img}
                    alt={`${item.title} Services and Courses`}
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>

                {/* Curved Ivory Content Sheet with Floating Centered Icon */}
                <div className="relative -mt-4 w-full rounded-t-2xl bg-[#FFFEFC] px-6 pt-8 pb-6 flex-1 flex flex-col items-center justify-between">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-xl border-2 border-[#E2C59B] bg-[#FAF0E2] text-[#7A350C] flex items-center justify-center shadow-md group-hover:bg-[#3B1508] group-hover:text-[#F5CF86] group-hover:border-[#CFA053] transition">
                    <Icon className="w-5 h-5 stroke-[1.9]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#2D1408]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-[#DFC295] bg-[#FAF1E3] px-4 py-2 text-xs font-bold text-[#6E300E] group-hover:bg-[#3B1508] group-hover:text-[#F5CF86] group-hover:border-[#7A350C] transition whitespace-nowrap">
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom 3 Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <button
            type="button"
            onClick={() => navigate('/#services-offered')}
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#6B2E13] bg-gradient-to-r from-[#6E2C0E] via-[#8A3A15] to-[#6E2C0E] px-6 py-3 text-xs sm:text-sm font-bold text-[#FFF9EE] shadow-lg hover:brightness-110 transition cursor-pointer whitespace-nowrap"
          >
            <LayoutGrid className="w-4 h-4 text-[#F5CF86]" />
            <span>Explore Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="https://acharyaganesh.com/courses"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#C8964B] bg-[#FFFEFC] px-6 py-3 text-xs sm:text-sm font-bold text-[#3D1A09] shadow-xs hover:bg-[#FAF0E2] transition whitespace-nowrap"
          >
            <GraduationCap className="w-4 h-4 text-[#7A350C]" />
            <span>Explore Courses</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#C8964B] bg-[#FFFEFC] px-6 py-3 text-xs sm:text-sm font-bold text-[#3D1A09] shadow-xs hover:bg-[#FAF0E2] transition cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 text-[#7A350C]" />
            <span>Book a Consultation</span>
          </button>
        </div>

        {/* Bottom Ornamental Lotus Rule */}
        <div className="mt-10 flex items-center justify-center gap-3 text-[#C8964B]" aria-hidden="true">
          <span className="h-[1px] w-28 sm:w-44 bg-gradient-to-r from-transparent to-[#D4A86A]" />
          <Flower2 className="w-5 h-5 stroke-[1.7]" />
          <span className="h-[1px] w-28 sm:w-44 bg-gradient-to-l from-transparent to-[#D4A86A]" />
        </div>
      </div>
    </section>
  );
};
