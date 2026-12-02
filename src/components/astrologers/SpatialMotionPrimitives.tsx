import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform
} from 'motion/react';

interface SpatialTiltCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
}

/**
 * Interactive 3D perspective card with spring pointer-tilt and cursor-tracking specular sheen.
 * Animations run exclusively on GPU compositor properties (transform, opacity).
 */
export const SpatialTiltCard: React.FC<SpatialTiltCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(242, 190, 71, 0.14)',
  maxTilt = 7
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const [hovered, setHovered] = useState(false);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const rotateX = useSpring(
    useTransform(mouseY, [0, 1], [maxTilt, -maxTilt]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [0, 1], [-maxTilt, maxTilt]),
    springConfig
  );

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${glowX}% ${glowY}%, ${spotlightColor}, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    mouseX.set(nx);
    mouseY.set(ny);
    glowX.set(nx * 100);
    glowY.set(ny * 100);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <div className="perspective-[1200px] h-full">
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d'
        }}
        className={`relative h-full will-change-transform motion-reduce:transform-none ${className}`}
      >
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.18 }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
        />
        {children}
      </motion.div>
    </div>
  );
};

interface ScrollDepthLayerProps {
  children: React.ReactNode;
  yOffset?: [number, number];
  scaleRange?: [number, number];
  rotateRange?: [number, number];
  className?: string;
}

/**
 * Scroll-scrubbed GPU transform layer driven by scroll progress across the host container.
 */
export const ScrollDepthLayer: React.FC<ScrollDepthLayerProps> = ({
  children,
  yOffset = [18, -18],
  scaleRange = [0.98, 1.03],
  rotateRange = [0, 0],
  className = ''
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.45
  });

  const y = useTransform(smoothProgress, [0, 1], yOffset);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [scaleRange[0], 1, scaleRange[1]]);
  const rotate = useTransform(smoothProgress, [0, 1], rotateRange);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ y, scale, rotate }}
        className="w-full h-full will-change-transform motion-reduce:transform-none"
      >
        {children}
      </motion.div>
    </div>
  );
};

interface ScrollScrubStageProps {
  children: (scrollData: {
    rotateZ: ReturnType<typeof useTransform<number, number>>;
    tiltX: ReturnType<typeof useTransform<number, number>>;
    scale: ReturnType<typeof useTransform<number, number>>;
    pillarLeftY: ReturnType<typeof useTransform<number, number>>;
    pillarRightY: ReturnType<typeof useTransform<number, number>>;
  }) => React.ReactNode;
  className?: string;
}

/**
 * Provides linked 3D scroll-scrubbed transforms for the hero centerpiece and flanking pillars.
 */
export const ScrollScrubHeroDriver: React.FC<ScrollScrubStageProps> = ({
  children,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 28, mass: 0.5 });
  const rotateZ = useTransform(smooth, [0, 1], [0, 42]);
  const tiltX = useTransform(smooth, [0, 1], [0, 8]);
  const scale = useTransform(smooth, [0, 0.6, 1], [1, 1.06, 0.96]);
  const pillarLeftY = useTransform(smooth, [0, 1], [0, -36]);
  const pillarRightY = useTransform(smooth, [0, 1], [0, -54]);

  return (
    <div ref={containerRef} className={className}>
      {children({ rotateZ, tiltX, scale, pillarLeftY, pillarRightY })}
    </div>
  );
};

interface ScrollyChapterObserverProps {
  index: number;
  isActive: boolean;
  onActivate: (index: number) => void;
  onSelect: (index: number) => void;
  children: React.ReactNode;
  className?: string;
}

/**
 * Tracks viewport center intersection during scrollytelling while keeping click activation immediate.
 */
export const ScrollyChapterObserver: React.FC<ScrollyChapterObserverProps> = ({
  index,
  isActive,
  onActivate,
  onSelect,
  children,
  className = ''
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const isInCenter = useInView(ref, {
    margin: '-38% 0px -38% 0px'
  });

  useEffect(() => {
    if (isInCenter) {
      onActivate(index);
    }
  }, [isInCenter, index, onActivate]);

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={() => onSelect(index)}
      initial={false}
      animate={{
        scale: isActive ? 1 : 0.985,
        opacity: isActive ? 1 : 0.68
      }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className={`w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2BE47] ${className}`}
    >
      {children}
    </motion.button>
  );
};

interface SpatialScrollDeckCardProps {
  children: React.ReactNode;
  offsetY?: [number, number];
  className?: string;
}

/**
 * Staggered scroll elevation card for pricing / consultation tier comparisons.
 */
export const SpatialScrollDeckCard: React.FC<SpatialScrollDeckCardProps> = ({
  children,
  offsetY = [24, -12],
  className = ''
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 135, damping: 24 });
  const y = useTransform(smooth, [0, 0.5, 1], [offsetY[0], 0, offsetY[1]]);

  return (
    <div ref={ref} className="h-full">
      <motion.div
        style={{ y }}
        className={`h-full will-change-transform motion-reduce:transform-none ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
};
