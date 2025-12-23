'use client';

import { motion } from 'framer-motion';
import { Globe, Lightbulb, Palette, Target, Zap, Award } from 'lucide-react';

const reasons = [
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'We work with clients worldwide, bringing diverse perspectives and international best practices to every project.',
  },
  {
    icon: Lightbulb,
    title: 'Innovative Solutions',
    description: 'We stay ahead of trends, leveraging cutting-edge technology and creative strategies to give you an edge.',
  },
  {
    icon: Palette,
    title: 'Versatile Expertise',
    description: 'From web design to video production to SEO, our team covers all aspects of digital marketing.',
  },
  {
    icon: Target,
    title: 'Results-Driven',
    description: 'Every decision we make is backed by data and focused on delivering measurable outcomes for your business.',
  },
  {
    icon: Zap,
    title: 'Fast Turnaround',
    description: 'We move quickly without compromising quality, getting your projects live when you need them.',
  },
  {
    icon: Award,
    title: 'Proven Track Record',
    description: '90+ satisfied clients and thousands of successful projects speak to our commitment to excellence.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export function WhyChooseUsSection() {
  return (
    <section className="py-20 bg-neutral-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="border-b border-white/10 pb-4 mb-12">
          <p className="text-white/50 text-sm">Why ComCreate</p>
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
            Why Choose Us?
          </h2>
          <p className="text-white/60 max-w-2xl">
            We&apos;re not just another agency. We&apos;re your strategic partner in building a brand that stands out.
          </p>
        </motion.div>

        {/* Reasons grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                variants={itemVariants}
                className="group p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-white/80" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {reason.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
