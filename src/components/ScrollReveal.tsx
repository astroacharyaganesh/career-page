import React, { useEffect, useRef, useState } from 'react';

type RevealVariant = 'up' | 'scale' | 'left' | 'right' | 'spring' | 'emerge';
type RevealDelay = '0' | '75' | '100' | '150' | '200' | '300';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: RevealDelay;
  className?: string;
}

const HIDDEN_CLASSES: Record<RevealVariant, string> = {
  up: 'opacity-0 translate-y-8',
  scale: 'opacity-0 scale-[0.96] translate-y-4',
  left: 'opacity-0 -translate-x-7',
  right: 'opacity-0 translate-x-7',
  spring: 'opacity-0 translate-y-10 scale-[0.93]',
  emerge: 'opacity-0 scale-[0.96] blur-[2px] translate-y-4'
};

const VISIBLE_CLASSES: Record<RevealVariant, string> = {
  up: 'opacity-100 translate-y-0',
  scale: 'opacity-100 scale-100 translate-y-0',
  left: 'opacity-100 translate-x-0',
  right: 'opacity-100 translate-x-0',
  spring: 'opacity-100 translate-y-0 scale-100',
  emerge: 'opacity-100 scale-100 blur-0 translate-y-0'
};

const DELAY_CLASSES: Record<RevealDelay, string> = {
  '0': 'delay-0',
  '75': 'delay-75',
  '100': 'delay-100',
  '150': 'delay-150',
  '200': 'delay-200',
  '300': 'delay-300'
};

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  variant = 'up',
  delay = '0',
  className = ''
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'shown' | 'waiting'>('shown');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      return;
    }

    setPhase('waiting');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.94) {
            setPhase('shown');
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -16px 0px'
      }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const timingClass = variant === 'spring' ? 'vastu-reveal-spring' : 'vastu-reveal-ease';
  const stateClass = phase === 'waiting' ? HIDDEN_CLASSES[variant] : VISIBLE_CLASSES[variant];

  return (
    <div
      ref={ref}
      className={`${timingClass} motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:blur-none ${DELAY_CLASSES[delay]} ${stateClass} ${className}`}
    >
      {children}
    </div>
  );
};

interface ScrollParallaxProps {
  children: React.ReactNode;
  yRange?: number;
  rotateRange?: number;
  scaleRange?: number;
  className?: string;
}

export const ScrollParallax: React.FC<ScrollParallaxProps> = ({
  children,
  yRange = 18,
  rotateRange = 0,
  scaleRange = 0,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const container = containerRef.current;
      const target = targetRef.current;
      if (!container || !target) return;

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const center = rect.top + rect.height / 2;
      const normalized = Math.max(-1, Math.min(1, (vh / 2 - center) / (vh * 0.85)));

      const ty = normalized * yRange;
      const rot = normalized * rotateRange;
      const sc = 1 + Math.max(0, normalized * 0.5 + 0.5) * scaleRange;

      target.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [yRange, rotateRange, scaleRange]);

  return (
    <div ref={containerRef} className={className}>
      <div
        ref={targetRef}
        className="w-full h-full will-change-transform motion-reduce:transform-none"
      >
        {children}
      </div>
    </div>
  );
};

export const ScrollProgressThread: React.FC = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const bar = barRef.current;
      if (!bar) return;

      const docEl = document.documentElement;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const ratio = Math.max(0.02, Math.min(1, window.scrollY / maxScroll));

      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#8A171F] via-[#F2BE47] to-[#FFE89E] shadow-[0_0_8px_rgba(242,190,71,0.65)] will-change-transform"
      />
    </div>
  );
};
