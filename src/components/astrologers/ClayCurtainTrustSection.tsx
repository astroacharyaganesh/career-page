import React, { useState } from 'react';
import { Calendar, Pause, Play } from 'lucide-react';
import { motion } from 'motion/react';

export interface TrustCapabilityItem {
  num: string;
  glyph: string;
  title: string;
  text: string;
}

interface ClayCurtainTrustSectionProps {
  items: TrustCapabilityItem[];
  onBookConsultation: () => void;
}

const PLANETARY_RING_SLOTS = [
  { glyph: '☉\uFE0E', rot: 'rotate-[0deg]', unrot: '-rotate-[0deg]' },
  { glyph: '☽\uFE0E', rot: 'rotate-[30deg]', unrot: '-rotate-[30deg]' },
  { glyph: '☿\uFE0E', rot: 'rotate-[60deg]', unrot: '-rotate-[60deg]' },
  { glyph: '♀\uFE0E', rot: 'rotate-[90deg]', unrot: '-rotate-[90deg]' },
  { glyph: '♂\uFE0E', rot: 'rotate-[120deg]', unrot: '-rotate-[120deg]' },
  { glyph: '♃\uFE0E', rot: 'rotate-[150deg]', unrot: '-rotate-[150deg]' },
  { glyph: '♄\uFE0E', rot: 'rotate-[180deg]', unrot: '-rotate-[180deg]' },
  { glyph: '♅\uFE0E', rot: 'rotate-[210deg]', unrot: '-rotate-[210deg]' },
  { glyph: '♆\uFE0E', rot: 'rotate-[240deg]', unrot: '-rotate-[240deg]' },
  { glyph: '♇\uFE0E', rot: 'rotate-[270deg]', unrot: '-rotate-[270deg]' },
  { glyph: '☊\uFE0E', rot: 'rotate-[300deg]', unrot: '-rotate-[300deg]' },
  { glyph: '☋\uFE0E', rot: 'rotate-[330deg]', unrot: '-rotate-[330deg]' }
];

/**
 * Interactive Cosmic Orbital Wheel & Session Panel for "Why Our Panel Is Trusted":
 * Mirrors the deep cosmic studio card with photo preview, 6 clickable trust selectors,
 * live active summary box, and rotating 12-planet orbital dial with Pause/Resume control.
 */
export const ClayCurtainTrustSection: React.FC<ClayCurtainTrustSectionProps> = ({
  items,
  onBookConsultation
}) => {
  const [isRotating, setIsRotating] = useState(true);
  const [selectedIdx, setSelectedIdx] = useState(0);

  const selectedItem = items[selectedIdx] || items[0];

  return (
    <section
      id="why-trusted-clay"
      aria-label="Why Our Panel Is Trusted"
      className="py-12 sm:py-16 bg-[#0A0B0F] border-y border-white/[0.07]"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <p className="text-xs font-medium tracking-[0.14em] text-[#FAD96D]">
            Why Our Panel Is Trusted
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-white leading-tight text-balance">
            Classical Rigor Without Fear or Hype
          </h2>
          <p className="text-sm sm:text-base text-[#B6BAC7] leading-relaxed">
            Click any pillar below to inspect how Acharya Hanish Bagga and our certified panel guide
            your birth chart session.
          </p>
        </div>

        {/* Cosmic Orbital Wheel Showcase Card matching reference */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border-2 border-[#CFA053]/65 bg-gradient-to-br from-[#0F0B1A] via-[#171128] to-[#0B0814] text-amber-50 p-6 sm:p-8 lg:p-10 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Side: Studio Session Visual + 2-Column Trust Selector + Active Summary */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl overflow-hidden border border-indigo-400/25 shadow-xl relative">
                <img
                  src="/ag-images/gallery-5.webp"
                  alt="Consultation Session with Acharya Hanish Bagga and Certified Panel"
                  referrerPolicy="no-referrer"
                  className="w-full h-56 sm:h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent flex items-end p-4">
                  <p className="text-xs font-semibold text-[#F5CF86]">
                    In-Person in Indirapuram or Private Phone / Video Session
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {items.map((item, idx) => {
                  const isActive = idx === selectedIdx;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                        isActive
                          ? 'border-[#F3C873] bg-[#F3C873] text-[#1A0D06]'
                          : 'border-indigo-400/25 bg-[#1B1530] text-indigo-100 hover:border-[#F3C873]/60'
                      }`}
                    >
                      <span aria-hidden="true">{item.glyph}</span>
                      <span className="truncate">{item.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-indigo-400/25 bg-[#161028] p-4 space-y-3">
                <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
                  <strong className="text-[#F5CF86]">{selectedItem.title}:</strong>{' '}
                  {selectedItem.text}
                </p>
                <button
                  type="button"
                  onClick={onBookConsultation}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#F5CF86] bg-[#3E160A] px-4 py-2.5 text-xs font-bold text-[#FBE1A6] hover:bg-[#57200F] transition cursor-pointer whitespace-nowrap"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Consultation Now</span>
                </button>
              </div>
            </div>

            {/* Right Side: Interactive Planetary Orbit Wheel + Pause Rotation Toggle */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center space-y-6">
              <div className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] flex items-center justify-center">
                <div className="absolute inset-3 rounded-full border border-dashed border-[#F3C873]/35" />
                <div className="absolute inset-12 rounded-full border border-indigo-400/25" />

                {/* Rotating Planetary Glyphs Ring */}
                <div
                  className={`absolute inset-0 celestial-wheel-spin [animation-duration:42s] ${
                    isRotating ? '[animation-play-state:running]' : '[animation-play-state:paused]'
                  }`}
                >
                  {PLANETARY_RING_SLOTS.map((slot, idx) => (
                    <div
                      key={slot.glyph}
                      className={`absolute left-1/2 top-1/2 -ml-4 -mt-4 w-8 h-8 flex items-center justify-center ${slot.rot}`}
                    >
                      <div className="-translate-y-[124px] sm:-translate-y-[150px]">
                        <button
                          type="button"
                          onClick={() => setSelectedIdx(idx % items.length)}
                          aria-label={`Select ${items[idx % items.length].title}`}
                          className={`w-8 h-8 rounded-full border border-[#F3C873]/50 bg-[#22183A] hover:border-[#F3C873] text-[#F8D994] text-xs font-bold flex items-center justify-center shadow cursor-pointer transition-colors ${slot.unrot}`}
                        >
                          <span aria-hidden="true">{slot.glyph}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Center Dial Seal */}
                <div className="relative z-10 w-36 h-36 sm:w-40 sm:h-40 rounded-full border-2 border-[#F3C873]/70 bg-gradient-to-b from-[#3E160A] to-[#1D0A04] flex flex-col items-center justify-center text-center p-4 shadow-2xl">
                  <span className="text-2xl text-[#F5CF86] leading-none" aria-hidden="true">
                    {selectedItem.glyph}
                  </span>
                  <span className="font-serif-display text-xs sm:text-sm font-bold text-amber-50 mt-2 leading-tight">
                    {selectedItem.title}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsRotating((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-[#1B1530] px-5 py-2 text-xs font-bold text-indigo-100 hover:border-[#F3C873]/60 hover:text-[#F5CF86] transition cursor-pointer whitespace-nowrap"
              >
                {isRotating ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause Rotation</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Resume Rotation</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
