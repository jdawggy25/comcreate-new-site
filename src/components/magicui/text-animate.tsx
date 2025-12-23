'use client';

import { cn } from '@/lib/utils';
import { motion, Variants } from 'framer-motion';

interface TextAnimateProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  staggerChildren?: number;
  type?: 'word' | 'char';
}

const defaultContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (i: number = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: i * 0.1 },
  }),
};

const defaultChildVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    transition: {
      type: 'spring',
      damping: 12,
      stiffness: 100,
    },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 12,
      stiffness: 100,
    },
  },
};

export function TextAnimate({
  text,
  className,
  delay = 0,
  type = 'word',
}: TextAnimateProps) {
  const items = type === 'word' ? text.split(' ') : text.split('');

  return (
    <motion.div
      className={cn('flex flex-wrap justify-center', className)}
      variants={defaultContainerVariants}
      initial="hidden"
      animate="visible"
      custom={delay}
    >
      {items.map((item, index) => (
        <motion.span
          key={index}
          variants={defaultChildVariants}
          className="inline-block"
        >
          {item}
          {type === 'word' && <span>&nbsp;</span>}
        </motion.span>
      ))}
    </motion.div>
  );
}
