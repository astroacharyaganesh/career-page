import React, { useRef } from 'react';
import { ArrowDown, ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export interface TrustCapabilityItem {
  num: string;
  title: string;
  text: string;
}

interface ClayCurtainTrustSectionProps {
  items: TrustCapabilityItem[];
  onBookConsultation: () => void;
}

/**
 * Morflax "Clay Style" scroll-pinned showcase:
 * 1. Continuous scroll-driven background morph: Obsidian (#0A0B0F) -> Royal Crimson (#4A0A14) -> Matte Clay (#EFE3CE).
 * 2. Smooth dark-ink / light-ink crossfade & sculpted clay 3D card choreography.
 * 3. Next section obsidian curtain slides smoothly up from the bottom over the clay stage.
 */
export const ClayCurtainTrustSection: React.FC<ClayCurtainTrustSectionProps> = ({
  items,
  onBookConsultation
}) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.55
  });

  // 1. Background color morph from obsidian -> royal crimson -> sunlit matte clay
  const bgColor = useTransform(
    smoothProgress,
    [0, 0.24, 0.5, 0.78, 1],
    ['#0A0B0F', '#4A0A14', '#EDE0CA', '#F5ECD9', '#EFE3CE']
  );

  // 2. Smooth light-ink -> dark-ink headline crossfade matching clay background brightness
  const lightTextOpacity = useTransform(smoothProgress, [0.22, 0.42], [1, 0]);
  const darkTextOpacity = useTransform(smoothProgress, [0.28, 0.48], [0, 1]);

  // 3. Stage receding slightly as the bottom curtain wipes up
  const clayStageScale = useTransform(smoothProgress, [0.56, 0.95], [1, 0.91]);
  const clayStageY = useTransform(smoothProgress, [0.56, 0.95], [0, -36]);
  const clayStageOpacity = useTransform(smoothProgress, [0.62, 0.94], [1, 0.25]);

  // 4. Staggered 3D Clay card arrivals & sculptural floating tilt
  const card0Y = useTransform(smoothProgress, [0, 0.35], [34, 0]);
  const card1Y = useTransform(smoothProgress, [0.05, 0.42], [58, 0]);
  const card2Y = useTransform(smoothProgress, [0.1, 0.48], [48, 0]);
  const card3Y = useTransform(smoothProgress, [0.15, 0.54], [72, 0]);

  const card0Rotate = useTransform(smoothProgress, [0, 0.45], [-3, 0]);
  const card1Rotate = useTransform(smoothProgress, [0.05, 0.48], [3, 0]);
  const card2Rotate = useTransform(smoothProgress, [0.1, 0.52], [-2.5, 0]);
  const card3Rotate = useTransform(smoothProgress, [0.15, 0.56], [2.5, 0]);

  const cardMotionStyles = [
    { y: card0Y, rotateZ: card0Rotate },
    { y: card1Y, rotateZ: card1Rotate },
    { y: card2Y, rotateZ: card2Rotate },
    { y: card3Y, rotateZ: card3Rotate }
  ];

  // 5. Curtain rising cleanly from bottom over the clay showcase (0.58 -> 0.96)
  const curtainY = useTransform(smoothProgress, [0.58, 0.96], ['104%', '0%']);
  const curtainRadius = useTransform(smoothProgress, [0.58, 0.94], [48, 0]);
  const curtainInnerOpacity = useTransform(smoothProgress, [0.66, 0.9], [0, 1]);
  const curtainInnerY = useTransform(smoothProgress, [0.66, 0.94], [32, 0]);

  return (
    <section
      id="why-trusted-clay"
      ref={trackRef}
      aria-label="Why Our Panel Is Trusted"
      className="relative h-[230vh] sm:h-[250vh] motion-reduce:h-auto"
    >
      <motion.div
        style={{ backgroundColor: bgColor }}
        className="sticky top-0 h-screen min-h-[620px] w-full overflow-hidden flex items-center justify-center motion-reduce:relative motion-reduce:h-auto motion-reduce:py-16"
      >
        {/* Subtle Ambient Depth Mesh */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_42%,rgba(255,255,255,0.12),transparent_72%)]"
        />

        {/* Pinned Clay Stage Content */}
        <motion.div
          style={{
            scale: clayStageScale,
            y: clayStageY,
            opacity: clayStageOpacity
          }}
          className="relative z-10 max-w-[1260px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center will-change-transform motion-reduce:transform-none motion-reduce:opacity-100"
        >
          {/* Left Narrative Column with Crossfading Light -> Ink Typography */}
          <div className="lg:col-span-5 relative min-h-[160px] sm:min-h-[210px] flex items-center">
            {/* Light Ink Layer (Visible on Dark Obsidian & Crimson Phases) */}
            <motion.div
              style={{ opacity: lightTextOpacity }}
              className="space-y-3 sm:space-y-4 w-full motion-reduce:hidden"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-[#FAD96D]">
                Why Our Panel Is Trusted
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-white leading-[1.08] text-balance">
                Classical Rigor Without Fear or Hype
              </h2>
              <p className="text-sm sm:text-base text-[#F4E6CC] leading-relaxed max-w-md">
                Every consultation combines manual birth-chart precision with realistic, practical
                steps you can actually apply in daily life.
              </p>
            </motion.div>

            {/* Dark Espresso Ink Layer (Revealed as Background Washes into Warm Matte Clay) */}
            <motion.div
              style={{ opacity: darkTextOpacity }}
              aria-hidden="true"
              className="space-y-3 sm:space-y-4 w-full absolute inset-0 flex flex-col justify-center motion-reduce:relative motion-reduce:opacity-100"
            >
              <p className="text-xs font-bold tracking-[0.14em] text-[#7A131D]">
                Why Our Panel Is Trusted
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#1D120C] leading-[1.08] text-balance">
                Classical Rigor Without Fear or Hype
              </h2>
              <p className="text-sm sm:text-base text-[#3B291E] font-medium leading-relaxed max-w-md">
                Every consultation combines manual birth-chart precision with realistic, practical
                steps you can actually apply in daily life.
              </p>
            </motion.div>
          </div>

          {/* Right Sculpted Matte Clay 3D Bento Stack */}
          <div className="lg:col-span-7 perspective-[1400px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
              {items.map((cap, idx) => {
                const motionStyle = cardMotionStyles[idx] || cardMotionStyles[0];
                return (
                  <motion.div
                    key={cap.num}
                    style={motionStyle}
                    className="rounded-3xl bg-gradient-to-br from-[#FFFDF9] via-[#FAF2E3] to-[#EFE0C3] border border-white/80 p-5 sm:p-6 flex flex-col justify-between gap-2.5 shadow-[0_24px_52px_-16px_rgba(32,16,8,0.28),inset_0_2px_6px_rgba(255,255,255,0.95),inset_0_-4px_10px_rgba(184,148,96,0.2)] text-[#1D120C] will-change-transform motion-reduce:transform-none"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono tabular-nums font-bold text-[#7A131D]">
                        {cap.num}.
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-[#9A5D12] shrink-0" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif-display text-base sm:text-lg font-bold text-[#1D120C] leading-snug">
                      {cap.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#4A3525] leading-relaxed">
                      {cap.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Bottom-Up Sliding Curtain Panel (Wipes up seamlessly into Choose Your Consultation) */}
        <motion.div
          style={{
            y: curtainY,
            borderTopLeftRadius: curtainRadius,
            borderTopRightRadius: curtainRadius
          }}
          className="absolute inset-0 z-30 bg-[#070709] border-t border-white/[0.14] shadow-[0_-32px_90px_rgba(0,0,0,0.65)] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 will-change-transform motion-reduce:hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_48%,rgba(242,190,71,0.14),transparent_70%)]"
          />

          <motion.div
            style={{
              opacity: curtainInnerOpacity,
              y: curtainInnerY
            }}
            className="relative z-10 max-w-3xl mx-auto text-center space-y-5 will-change-transform"
          >
            <p className="text-xs font-semibold tracking-[0.16em] text-[#FAD96D]">
              Next Step · Direct Consultation
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.06] text-balance">
              Single Fee. Full Chart Clarity. Zero Time Cutoffs.
            </h2>
            <p className="text-sm sm:text-base text-[#CBD0DE] max-w-xl mx-auto leading-relaxed">
              Every session focuses completely on resolving your questions in full—without watching a
              countdown clock.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="tel:+917300004326"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FAD96D] via-[#E8AA2C] to-[#FAD96D] hover:brightness-105 text-[#1A0D04] text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-lg tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Call Now · +91 73000-04326</span>
              </a>

              <button
                type="button"
                onClick={onBookConsultation}
                className="px-6 py-3 rounded-xl border border-white/[0.18] bg-white/[0.06] hover:bg-white/[0.12] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-4 inline-flex items-center gap-1.5 text-xs text-[#A8ACB8]">
              <span>Scroll down to select a consultation plan</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#FAD96D] vastu-scroll-nudge" aria-hidden="true" />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};
