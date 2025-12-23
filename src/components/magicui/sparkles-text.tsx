'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Sparkle {
  id: string;
  x: string;
  y: string;
  color: string;
  delay: number;
  scale: number;
}

interface SparklesTextProps {
  children: React.ReactNode;
  className?: string;
  sparklesCount?: number;
  colors?: {
    first: string;
    second: string;
  };
}

const generateSparkle = (colors: { first: string; second: string }): Sparkle => {
  return {
    id: Math.random().toString(36).substring(7),
    x: `${Math.random() * 100}%`,
    y: `${Math.random() * 100}%`,
    color: Math.random() > 0.5 ? colors.first : colors.second,
    delay: Math.random() * 2,
    scale: Math.random() * 1 + 0.3,
  };
};

const Sparkle = ({ sparkle }: { sparkle: Sparkle }) => {
  return (
    <motion.svg
      className="pointer-events-none absolute z-20"
      style={{
        left: sparkle.x,
        top: sparkle.y,
        transform: `scale(${sparkle.scale})`,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0, sparkle.scale, 0],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        delay: sparkle.delay,
        ease: 'easeInOut',
      }}
      width="21"
      height="21"
      viewBox="0 0 21 21"
      fill="none"
    >
      <path
        d="M10.5 0C10.5 0 10.5 6.5 10.5 10.5C10.5 6.5 10.5 0 10.5 0ZM10.5 21C10.5 21 10.5 14.5 10.5 10.5C10.5 14.5 10.5 21 10.5 21ZM0 10.5C0 10.5 6.5 10.5 10.5 10.5C6.5 10.5 0 10.5 0 10.5ZM21 10.5C21 10.5 14.5 10.5 10.5 10.5C14.5 10.5 21 10.5 21 10.5Z"
        stroke={sparkle.color}
        strokeWidth="2"
      />
    </motion.svg>
  );
};

export function SparklesText({
  children,
  className,
  sparklesCount = 10,
  colors = { first: '#A855F7', second: '#3B82F6' },
}: SparklesTextProps) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    const initialSparkles = Array.from({ length: sparklesCount }, () => generateSparkle(colors));
    setSparkles(initialSparkles);

    const interval = setInterval(() => {
      setSparkles((current) => {
        const newSparkles = current.map((sparkle) => {
          if (Math.random() > 0.7) {
            return generateSparkle(colors);
          }
          return sparkle;
        });
        return newSparkles;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [sparklesCount, colors.first, colors.second]);

  return (
    <span className={cn('relative inline-block', className)}>
      {sparkles.map((sparkle) => (
        <Sparkle key={sparkle.id} sparkle={sparkle} />
      ))}
      <span className="relative z-10">{children}</span>
    </span>
  );
}
