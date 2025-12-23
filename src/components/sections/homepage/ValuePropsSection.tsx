'use client';

import { motion } from 'framer-motion';

const valueProps = [
  {
    id: 'global',
    title: 'Global Reach and Expertise',
    description:
      'At ComCreate, we push creative boundaries to deliver impactful projects across San Diego and beyond. Our work spans multiple industries, helping businesses of all sizes achieve digital excellence.',
  },
  {
    id: 'versatile',
    title: 'Versatile Expertise',
    description:
      'From producing high-quality websites for local businesses to collaborating with enterprise clients, we have proven our adaptability and expertise across various industries and projects.',
    cta: 'Request a Consultation',
  },
  {
    id: 'ideas',
    title: 'Turning Ideas Into Reality',
    description:
      'Whether working on personal branding for small businesses or spearheading major campaigns for development companies, our dedicated team excels in transforming ideas into compelling digital experiences.',
    tabs: ['Shaping Your Vision', 'Bringing Ideas Alive'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export function ValuePropsSection() {
  return (
    <section className="py-20 bg-black border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {valueProps.map((prop) => (
            <motion.div
              key={prop.id}
              variants={itemVariants}
              className="p-8 bg-neutral-900 rounded-2xl border border-white/10 hover:border-white/20 transition-colors"
            >
              <h3 className="text-xl font-semibold text-white mb-4">
                {prop.title}
              </h3>
              <p className="text-white/60 leading-relaxed mb-6">
                {prop.description}
              </p>

              {prop.cta && (
                <button className="px-6 py-3 bg-white text-black rounded-full font-medium text-sm hover:bg-white/90 transition-colors">
                  {prop.cta}
                </button>
              )}

              {prop.tabs && (
                <div className="flex gap-2">
                  {prop.tabs.map((tab, index) => (
                    <button
                      key={tab}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        index === 0
                          ? 'bg-white text-black'
                          : 'border border-white/20 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
