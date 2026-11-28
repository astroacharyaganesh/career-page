import React, { useState } from 'react';
import { ArrowRight, Calendar, ExternalLink, Play, ShieldCheck, Star, Youtube } from 'lucide-react';
import { COPIED_ABOUT_PAGE_DATA } from '../../data/aboutPageData';

interface CopiedAboutVideoTrustSectionProps {
  onOpenBooking: () => void;
}

export const CopiedAboutVideoTrustSection: React.FC<CopiedAboutVideoTrustSectionProps> = ({
  onOpenBooking
}) => {
  const { featuredVideo, trustSection } = COPIED_ABOUT_PAGE_DATA;
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const thumbnailUrl = `https://img.youtube.com/vi/${featuredVideo.videoId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${featuredVideo.videoId}?autoplay=1&rel=0`;

  const cardThemes = [
    {
      icon: Star,
      border: 'border-cyan-400/55',
      pill: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
      button: 'border-cyan-400/60 bg-cyan-500 text-slate-950 hover:bg-cyan-400',
      thumbImg: '/ag-images/gallery-2.webp'
    },
    {
      icon: Youtube,
      border: 'border-rose-400/55',
      pill: 'border-rose-400/40 bg-rose-500/15 text-rose-200',
      button: 'border-rose-400/60 bg-rose-600 text-white hover:bg-rose-500',
      thumbImg: '/ag-images/yt-rfPiM5-jRW0.jpg'
    },
    {
      icon: ShieldCheck,
      border: 'border-amber-400/60',
      pill: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
      button: 'border-amber-400/60 bg-amber-500 text-stone-950 hover:bg-amber-400',
      thumbImg: '/ag-images/service-career.webp'
    }
  ];

  return (
    <>
      {/* Section 4: Featured Video (Crisp White Centered Showcase) */}
      <section
        id="featured-video"
        aria-labelledby="featured-video-heading"
        className="py-12 sm:py-16 bg-white text-stone-900 border-b border-[#E6D5C3]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C996] bg-[#FAF2E6] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8B4513]">
              <Play className="w-3 h-3 fill-[#8B4513]" />
              <span>{featuredVideo.eyebrow}</span>
            </span>

            <h2
              id="featured-video-heading"
              className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23120A] leading-[1.2] max-w-2xl mx-auto"
            >
              {featuredVideo.heading}
            </h2>
          </div>

          {/* Compact White Channel Strip */}
          <div className="max-w-md mx-auto rounded-2xl border border-[#E6D6C4] bg-[#FDFCF8] px-4 py-3 flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3 text-left">
              <div className="w-9 h-9 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
                <Youtube className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-[#23120A]">
                  {featuredVideo.channelName}
                </p>
                <p className="text-[11px] font-medium text-stone-500">
                  {featuredVideo.subscribersLabel}
                </p>
              </div>
            </div>
            <a
              href={featuredVideo.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700 transition whitespace-nowrap"
            >
              <span>Subscribe</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Centered Large Video Frame */}
          <div className="max-w-3xl mx-auto rounded-2xl border-2 border-[#E3CEB3] bg-black shadow-2xl overflow-hidden">
            <div className="relative aspect-video w-full bg-[#120703]">
              {isPlayingVideo ? (
                <iframe
                  src={embedUrl}
                  title={featuredVideo.videoTitle}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlayingVideo(true)}
                  aria-label={`Play video: ${featuredVideo.videoTitle}`}
                  className="group relative w-full h-full block cursor-pointer text-left"
                >
                  <img
                    src={thumbnailUrl}
                    alt={featuredVideo.videoTitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-95 group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/15 flex items-center justify-center">
                    <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#F5CF86] bg-white/90 flex items-center justify-center shadow-2xl group-hover:scale-110 transition">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 text-[#4D1D08] fill-[#4D1D08] ml-1" />
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Centered Booking CTA Below Video */}
          <div className="pt-1">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#7A350C] bg-[#3B1508] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wide text-[#FBE1A6] shadow-lg hover:bg-[#521E0B] transition cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 text-[#F3C873]" />
              <span>{featuredVideo.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 5: Why People Trust Acharya Ganesh (Dark Navy Showcase) */}
      <section
        id="trust-reach-experience"
        aria-labelledby="trust-reach-heading"
        className="py-12 sm:py-16 bg-[#171422] text-white border-b border-indigo-950"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-2.5">
            <span className="inline-flex items-center rounded-full border border-indigo-400/35 bg-indigo-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5CF86]">
              {trustSection.eyebrow}
            </span>
            <h2
              id="trust-reach-heading"
              className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-[1.2]"
            >
              {trustSection.heading}
            </h2>
            <p className="text-xs sm:text-sm text-indigo-100/80 leading-relaxed">
              {trustSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trustSection.cards.map((card, idx) => {
              const theme = cardThemes[idx % cardThemes.length];
              const Icon = theme.icon;
              return (
                <article
                  key={card.title}
                  className={`rounded-2xl bg-[#1E1A2D] border-2 ${theme.border} p-6 flex flex-col justify-between space-y-5 shadow-xl`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${theme.pill}`}
                      >
                        {card.tag}
                      </span>
                      <img
                        src={theme.thumbImg}
                        alt={card.title}
                        className="w-20 h-14 rounded-lg object-cover border border-white/15 shrink-0"
                      />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-white leading-snug">
                        {card.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-indigo-100/80 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <p className="flex items-center gap-2 text-xs font-bold text-[#F5CF86]">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{card.highlight}</span>
                    </p>
                  </div>

                  <div className="pt-2">
                    {card.external ? (
                      <a
                        href={card.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold uppercase tracking-wide transition whitespace-nowrap ${theme.button}`}
                      >
                        <span>{card.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <a
                        href={card.href}
                        className={`w-full inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold uppercase tracking-wide transition whitespace-nowrap ${theme.button}`}
                      >
                        <span>{card.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
