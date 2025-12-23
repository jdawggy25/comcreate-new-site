'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface TypingAnimationProps {
  text: string;
  duration?: number;
  className?: string;
  as?: 'p' | 'span' | 'div' | 'pre';
}

export function TypingAnimation({
  text,
  duration = 50,
  className,
  as: Component = 'span',
}: TypingAnimationProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[index]);
        setIndex((prev) => prev + 1);
      }, duration);
      return () => clearTimeout(timeout);
    } else {
      setIsComplete(true);
    }
  }, [index, text, duration]);

  return (
    <Component className={cn('', className)}>
      {displayedText}
      {!isComplete && <span className="animate-pulse">|</span>}
    </Component>
  );
}

// Code block with typing animation - continuous loop, fixed size
interface TypingCodeBlockProps {
  code: string;
  language?: string;
  className?: string;
  typingSpeed?: number;
}

export function TypingCodeBlock({
  code,
  language = 'typescript',
  className,
  typingSpeed = 30,
}: TypingCodeBlockProps) {
  const [displayedCode, setDisplayedCode] = useState('');

  useEffect(() => {
    let currentIndex = 0;
    let isDeleting = false;

    const interval = setInterval(() => {
      if (!isDeleting) {
        if (currentIndex < code.length) {
          setDisplayedCode(code.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          // Pause at end, then start deleting
          setTimeout(() => {
            isDeleting = true;
          }, 2000);
        }
      } else {
        if (currentIndex > 0) {
          currentIndex--;
          setDisplayedCode(code.slice(0, currentIndex));
        } else {
          // Pause at start, then start typing again
          isDeleting = false;
        }
      }
    }, isDeleting ? 10 : typingSpeed);

    return () => clearInterval(interval);
  }, [code, typingSpeed]);

  return (
    <div className={cn('bg-neutral-800 rounded-xl p-4 font-mono text-xs overflow-hidden h-[180px]', className)}>
      <p className="text-neutral-500 text-[10px] mb-2">{language === 'typescript' ? 'route.ts' : language}</p>
      <pre className="text-neutral-300 whitespace-pre h-[140px] overflow-hidden leading-relaxed">
        <code>
          {displayedCode}
          <span className="inline-block w-1.5 h-3 bg-white/70 animate-pulse ml-0.5 align-middle" />
        </code>
      </pre>
    </div>
  );
}
