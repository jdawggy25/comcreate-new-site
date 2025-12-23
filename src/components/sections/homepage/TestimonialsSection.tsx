'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    id: '1',
    quote: "ComCreate didn't just build our site — they built our brand. Traffic tripled in 2 months!",
    author: 'Elena R.',
    role: 'Founder',
    company: 'EM Landscape Design',
  },
  {
    id: '2',
    quote: 'Launched full ad campaign, saw 4x return in 3 weeks.',
    author: 'Tara L.',
    role: 'Owner',
    company: 'King Roof',
  },
  {
    id: '3',
    quote: 'Their SEO team is next level. Ranking top 3 for every keyword.',
    author: 'Marcus T.',
    role: 'Marketing Lead',
    company: 'Hansen Chiropractic',
  },
  {
    id: '4',
    quote: 'Professional, fast, and creative — brand finally looks right.',
    author: 'Daniel K.',
    role: 'CEO',
    company: 'Endless Wave Charters',
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="border-b border-white/10 pb-4 mb-12">
          <p className="text-white/50 text-sm">Proof in performance</p>
        </div>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Trusted By The Best Worldwide
          </h2>
          <p className="text-white/60 max-w-2xl">
            Proud to collaborate with leading brands and growing businesses, building creative partnerships that inspire growth.
          </p>
        </motion.div>

        {/* Testimonial grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 bg-neutral-900 rounded-2xl border border-white/10"
            >
              {/* Quote */}
              <blockquote className="text-lg sm:text-xl text-white mb-6 leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author info */}
              <div className="flex items-center gap-4">
                {/* Avatar placeholder */}
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <span className="text-white/60 text-lg font-medium">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-white/50 text-sm">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
