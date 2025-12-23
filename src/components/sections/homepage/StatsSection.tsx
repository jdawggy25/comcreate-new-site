'use client';

import { motion } from 'framer-motion';
import { NumberTicker } from '@/components/magicui/number-ticker';

const stats = [
  { value: 100, label: 'Projects', prefix: '+' },
  { value: 5, label: 'Years Experience', prefix: '+' },
  { value: 21, label: 'Industries Served', prefix: '+' },
  { value: 500, label: 'Brands Launched', prefix: '+' },
];

export function StatsSection() {
  return (
    <section className="py-16 bg-black border-y border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="flex items-center justify-center text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-2">
                <span>{stat.prefix}</span>
                <NumberTicker value={stat.value} delay={0.2} />
              </div>
              <p className="text-white/60 text-sm sm:text-base font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <p className="text-white/60 text-sm leading-relaxed max-w-4xl">
            <span className="text-white text-2xl font-serif float-left mr-1">C</span>omCreate — our journey is driven by passion, creativity, and meaningful results. From collaborating with +500 Brands Launched across +21 Industries and completing +100 Projects, our numbers speak to a legacy of excellence. We&apos;ve served businesses of all sizes, and earned their trust through exceptional results.
          </p>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
        >
          Together, Let&apos;s Create Something Extraordinary.
        </motion.h2>
      </div>
    </section>
  );
}
