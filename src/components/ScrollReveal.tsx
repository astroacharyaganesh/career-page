import React, { useEffect, useRef, useState } from 'react';

type RevealVariant = 'up' | 'scale' | 'left' | 'right';
type RevealDelay = '0' | '75' | '100' | '150' | '200' | '300';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: RevealDelay;
  className?: string;
}

const HIDDEN_CLASSES: Record<RevealVariant, string> = {
  up: 'opacity-0 translate-y-6',
  scale: 'opacity-0 scale-[0.97] translate-y-3',
  left: 'opacity-0 -translate-x-5',
  right: 'opacity-0 translate-x-5'
};

const VISIBLE_CLASSES: Record<RevealVariant, string> = {
  up: 'opacity-100 translate-y-0',
  scale: 'opacity-100 scale-100 translate-y-0',
  left: 'opacity-100 translate-x-0',
  right: 'opacity-100 translate-x-0'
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

  const stateClass = phase === 'waiting' ? HIDDEN_CLASSES[variant] : VISIBLE_CLASSES[variant];

  return (
    <div
      ref={ref}
      className={`transition-[transform,opacity] duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${DELAY_CLASSES[delay]} ${stateClass} ${className}`}
    >
      {children}
    </div>
  );
};
