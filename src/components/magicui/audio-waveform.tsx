'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Mic } from 'lucide-react';

interface AudioWaveformProps {
  className?: string;
  barCount?: number;
  isAnimating?: boolean;
}

export function AudioWaveform({
  className,
  barCount = 50,
  isAnimating = true,
}: AudioWaveformProps) {
  const [bars, setBars] = useState<number[]>([]);

  useEffect(() => {
    // Initialize bars with random heights
    setBars(Array.from({ length: barCount }, () => Math.random() * 100));

    if (!isAnimating) return;

    // Animate bars
    const interval = setInterval(() => {
      setBars(Array.from({ length: barCount }, () => Math.random() * 100));
    }, 100);

    return () => clearInterval(interval);
  }, [barCount, isAnimating]);

  return (
    <div className={cn('flex flex-col items-center justify-center', className)}>
      {/* Microphone icon */}
      <div className="w-14 h-14 rounded-full bg-neutral-800 flex items-center justify-center mb-4">
        <Mic className="w-6 h-6 text-white/60" />
      </div>

      {/* Time display */}
      <p className="text-black/40 text-sm mb-4 font-mono">00:00</p>

      {/* Waveform */}
      <div className="flex items-center justify-center gap-[2px] h-10 w-full max-w-xs">
        {bars.map((height, i) => (
          <div
            key={i}
            className="w-[3px] bg-neutral-400 rounded-full transition-all duration-100"
            style={{
              height: `${Math.max(10, height)}%`,
            }}
          />
        ))}
      </div>

      {/* Click to speak */}
      <p className="text-black/40 text-xs mt-4">Click to speak</p>
    </div>
  );
}
