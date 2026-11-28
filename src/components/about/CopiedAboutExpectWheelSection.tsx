import React, { useState } from 'react';
import { Calendar, CheckCircle2, Pause, Play } from 'lucide-react';
import { COPIED_ABOUT_PAGE_DATA } from '../../data/aboutPageData';

interface CopiedAboutExpectWheelSectionProps {
  onOpenBooking: () => void;
}

export const CopiedAboutExpectWheelSection: React.FC<CopiedAboutExpectWheelSectionProps> = ({
  onOpenBooking
}) => {
  const { whatToExpect } = COPIED_ABOUT_PAGE_DATA;
  const [isRotating, setIsRotating] = useState(true);
  const [selectedServiceId, setSelectedServiceId] = useState(
    whatToExpect.orbitalServices[0].id
  );

  const selectedService =
    whatToExpect.orbitalServices.find((s) => s.id === selectedServiceId) ||
    whatToExpect.orbitalServices[0];

  return (
    <section
      id="what-to-expect"
      aria-labelledby="what-to-expect-heading"
      className="py-12 sm:py-16 bg-[#FAF6F0] text-stone-800 border-b border-[#E6D5C3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Header + 8 Things You Get Cards */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center rounded-full border border-[#E5C996] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8B4513]">
              {whatToExpect.eyebrow}
            </span>
            <h2
              id="what-to-expect-heading"
              className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#23120A] tracking-tight leading-[1.18]"
            >
              {whatToExpect.heading}
            </h2>
            <p className="text-xs sm:text-sm font-medium text-stone-600">
              {whatToExpect.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {whatToExpect.items.map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-white border border-[#E5D2B9] p-4 flex items-start gap-3 hover:border-[#C58E3C] transition shadow-2xs"
              >
                <CheckCircle2 className="w-4 h-4 text-[#8B4513] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#3B1508]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-700 mt-0.5 leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Dark Cosmic Panel: Consultation Scene (Left) + Planetary Orbit Wheel (Right) */}
        <div className="rounded-3xl border-2 border-[#CFA053]/65 bg-gradient-to-br from-[#0F0B1A] via-[#171128] to-[#0B0814] text-amber-50 p-6 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Side: Studio Session Visual + Interactive Focus Selector */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl overflow-hidden border border-indigo-400/25 shadow-xl relative">
                <img
                  src="/ag-images/gallery-5.webp"
                  alt="1-on-1 Consultation Session with Hanish Bagga"
                  className="w-full h-56 sm:h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent flex items-end p-4">
                  <p className="text-xs font-semibold text-[#F5CF86]">
                    In-Person in Indirapuram or Private Phone / Video Session
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {whatToExpect.orbitalServices.map((service) => {
                  const isActive = service.id === selectedService.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setSelectedServiceId(service.id)}
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                        isActive
                          ? 'border-[#F3C873] bg-[#F3C873] text-[#1A0D06]'
                          : 'border-indigo-400/25 bg-[#1B1530] text-indigo-100 hover:border-[#F3C873]/60'
                      }`}
                    >
                      <span aria-hidden="true">{service.glyph}</span>
                      <span className="truncate">{service.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-indigo-400/25 bg-[#161028] p-4 space-y-3">
                <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
                  <strong className="text-[#F5CF86]">{selectedService.label}:</strong>{' '}
                  {selectedService.summary}
                </p>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#F5CF86] bg-[#3E160A] px-4 py-2.5 text-xs font-bold text-[#FBE1A6] hover:bg-[#57200F] transition cursor-pointer whitespace-nowrap"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book {selectedService.label} Session</span>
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
                  className="absolute inset-0 celestial-wheel-spin"
                  style={{
                    animationDuration: '42s',
                    animationPlayState: isRotating ? 'running' : 'paused'
                  }}
                >
                  {whatToExpect.planetarySymbols.map((glyph, idx) => {
                    const angleDeg = (idx * 360) / whatToExpect.planetarySymbols.length;
                    return (
                      <div
                        key={idx}
                        className="absolute left-1/2 top-1/2 -ml-4 -mt-4 w-8 h-8 flex items-center justify-center"
                        style={{
                          transform: `rotate(${angleDeg}deg) translateY(-128px) rotate(-${angleDeg}deg)`
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="w-8 h-8 rounded-full border border-[#F3C873]/50 bg-[#22183A] text-[#F8D994] text-xs font-bold flex items-center justify-center shadow"
                        >
                          {glyph}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Center Seal */}
                <div className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-full border-2 border-[#F3C873]/70 bg-gradient-to-b from-[#3E160A] to-[#1D0A04] flex flex-col items-center justify-center text-center p-4 shadow-2xl">
                  <span className="text-2xl text-[#F5CF86] leading-none" aria-hidden="true">
                    {selectedService.glyph}
                  </span>
                  <span className="font-serif-display text-xs sm:text-sm font-bold text-amber-50 mt-2 leading-tight">
                    {selectedService.label}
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
        </div>
      </div>
    </section>
  );
};
