'use client';

import { ScrollVelocity } from '@/components/magicui/scroll-velocity';

export function ScrollMarqueeSection() {
  return (
    <section className="py-8 bg-black border-y border-white/5 overflow-hidden">
      <ScrollVelocity
        text="WEB DESIGN • SEO • BRANDING • MARKETING • CONTENT CREATION • AUTOMATION • "
        defaultVelocity={3}
        className="text-6xl sm:text-7xl md:text-8xl font-black text-white/10 uppercase tracking-tighter"
      />
    </section>
  );
}
