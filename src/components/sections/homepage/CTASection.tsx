'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import { Meteors } from '@/components/magicui/meteors';

export function CTASection() {
  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-black text-white relative overflow-hidden">
      {/* Meteor effect */}
      <Meteors number={15} />

      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neutral-900/20 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Ready to Launch Your Next Project?
            </h2>
            <p className="text-lg sm:text-xl text-white/60 max-w-2xl">
              Let&apos;s discuss how we can help you achieve your business goals. Get a
              free consultation and custom strategy.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-white/90 transition-colors group text-lg"
            >
              Get Free Consultation
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white rounded-full font-medium hover:bg-white/10 transition-colors text-lg"
            >
              View Our Work
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="border-t border-white/10 pt-8"
          >
            <p className="text-white/50 text-sm mb-4">
              More ways to contact us: By sending an E-mail or Instagram for collaboration,
            </p>
            <div className="flex flex-col sm:flex-row gap-6 text-white/70">
              <a
                href="tel:+16199550105"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>(619) 955-0105</span>
              </a>
              <a
                href="mailto:sales@comcreate.org"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>sales@comcreate.org</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
