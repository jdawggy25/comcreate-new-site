'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface HyperTextProps {
  text: string;
  duration?: number;
  className?: string;
  animateOnLoad?: boolean;
}

const alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const getRandomChar = () => alphabets[Math.floor(Math.random() * alphabets.length)];

export function HyperText({
  text,
  duration = 800,
  className,
  animateOnLoad = true,
}: HyperTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isAnimating, setIsAnimating] = useState(false);
  const iterationRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const animateText = () => {
    setIsAnimating(true);
    iterationRef.current = 0;

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setDisplayText((prev) => {
        return text
          .split('')
          .map((letter, idx) => {
            if (letter === ' ') return ' ';
            if (idx < iterationRef.current) {
              return text[idx];
            }
            return getRandomChar();
          })
          .join('');
      });

      iterationRef.current += 1 / 3;

      if (iterationRef.current >= text.length) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        setDisplayText(text);
        setIsAnimating(false);
      }
    }, duration / (text.length * 3));
  };

  useEffect(() => {
    if (animateOnLoad) {
      animateText();
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [text, animateOnLoad]);

  return (
    <motion.span
      className={cn('inline-block cursor-default', className)}
      onMouseEnter={animateText}
    >
      <AnimatePresence mode="wait">
        {displayText.split('').map((char, index) => (
          <motion.span
            key={`${index}-${char}`}
            className={cn(
              'inline-block',
              isAnimating && index >= iterationRef.current ? 'text-white/50' : ''
            )}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </AnimatePresence>
    </motion.span>
  );
}
