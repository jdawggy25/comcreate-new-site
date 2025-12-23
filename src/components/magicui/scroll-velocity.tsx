'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

interface VelocityScrollProps {
  text: string;
  defaultVelocity?: number;
  className?: string;
}

function useScrollVelocity() {
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const lastScrollY = useRef(0);
  const lastTime = useRef(Date.now());

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const currentTime = Date.now();
      const timeDelta = currentTime - lastTime.current;

      if (timeDelta > 0) {
        const velocity = (currentScrollY - lastScrollY.current) / timeDelta;
        setScrollVelocity(velocity);
      }

      lastScrollY.current = currentScrollY;
      lastTime.current = currentTime;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollVelocity;
}

function VelocityText({
  text,
  baseVelocity,
  scrollVelocity,
}: {
  text: string;
  baseVelocity: number;
  scrollVelocity: number;
}) {
  const baseX = useMotionValue(0);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(
    smoothVelocity,
    [0, 1000],
    [0, 5],
    { clamp: false }
  );

  const x = useTransform(baseX, (v) => `${v}%`);

  useAnimationFrame((t, delta) => {
    let moveBy = baseVelocity * (delta / 1000);
    moveBy += moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);

    if (baseX.get() < -100) {
      baseX.set(0);
    }
    if (baseX.get() > 0) {
      baseX.set(-100);
    }
  });

  return (
    <motion.div className="flex whitespace-nowrap" style={{ x }}>
      <span className="mr-8">{text}</span>
      <span className="mr-8">{text}</span>
      <span className="mr-8">{text}</span>
      <span className="mr-8">{text}</span>
    </motion.div>
  );
}

export function ScrollVelocity({
  text,
  defaultVelocity = 5,
  className,
}: VelocityScrollProps) {
  const scrollVelocity = useScrollVelocity();

  return (
    <div className={cn('relative overflow-hidden', className)}>
      <VelocityText
        text={text}
        baseVelocity={-defaultVelocity}
        scrollVelocity={scrollVelocity}
      />
    </div>
  );
}
