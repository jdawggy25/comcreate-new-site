'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

// All portfolio projects with varying widths - Perseus style
const portfolioProjects = [
  { id: 'rssurf', name: 'RS Surf', image: '/images/portfolio/rssurf.png', category: 'Surf Shop' },
  { id: 'houseofscared', name: 'House of Sacred Flame', image: '/images/portfolio/houseofscared.png', category: 'Retail' },
  { id: 'alllevels', name: 'All Levels Athletics', image: '/images/portfolio/alllevels.png', category: 'Fitness' },
  { id: 'emlandscape', name: 'EM Landscape Design', image: '/images/portfolio/emlandscape.jpg', category: 'Landscaping' },
  { id: 'kingroof', name: 'King Roof', image: '/images/portfolio/kingroof.jpg', category: 'Roofing' },
  { id: 'hansen', name: 'Hansen Chiropractic', image: '/images/portfolio/hansen.jpg', category: 'Healthcare' },
  { id: '4corners', name: '4 Corners', image: '/images/portfolio/4corners.jpg', category: 'Home Services' },
  { id: 'casitaazul', name: 'Casita Azul', image: '/images/portfolio/casitaazul.jpg', category: 'Childcare' },
  { id: 'endlesswave', name: 'Endless Wave Charters', image: '/images/portfolio/endlesswave.jpg', category: 'Boat Charters' },
  { id: 'sddumps', name: 'SD Dumps', image: '/images/portfolio/sddumps.jpg', category: 'Waste Mgmt' },
  { id: 'v3biomedical', name: 'V3 Biomedical', image: '/images/portfolio/v3biomedical.jpg', category: 'Medical' },
  { id: 'reefhealth', name: 'Reef Health', image: '/images/portfolio/reefhealth.jpg', category: 'Healthcare' },
  { id: 'cosent', name: 'Cosent', image: '/images/portfolio/cosent.jpg', category: 'Medical' },
  { id: 'baldeagle', name: 'Bald Eagle Builders', image: '/images/portfolio/baldeagle.jpg', category: 'Construction' },
  { id: 'socialhq', name: 'Social HQ', image: '/images/portfolio/socialhq.jpg', category: 'Marketing' },
  { id: 'rubenrealestate', name: 'Ruben Real Estate', image: '/images/portfolio/rubenrealestate.jpg', category: 'Real Estate' },
  { id: 'cocinarte', name: 'Cocinarte', image: '/images/portfolio/cocinarte.jpg', category: 'Education' },
  { id: 'spanishhorizons', name: 'Spanish Horizons', image: '/images/portfolio/spanishhorizons.jpg', category: 'Education' },
  { id: 'keyrealestate', name: 'Key Real Estate Capital', image: '/images/portfolio/keyrealestate.jpg', category: 'Finance' },
  { id: 'jakerath', name: 'Jake Rath', image: '/images/portfolio/jakerath.jpg', category: 'Fitness' },
];

// Create varying width pattern for strips display
const getStripWidth = (index: number, total: number) => {
  const center = Math.floor(total / 2);
  const distanceFromCenter = Math.abs(index - center);

  if (distanceFromCenter === 0) return 'w-32 sm:w-48 md:w-64';
  if (distanceFromCenter === 1) return 'w-24 sm:w-32 md:w-48';
  if (distanceFromCenter === 2) return 'w-20 sm:w-28 md:w-36';
  if (distanceFromCenter === 3) return 'w-16 sm:w-24 md:w-32';
  return 'w-12 sm:w-16 md:w-24';
};

export function PortfolioSection() {
  // Split projects into rows for the strip display
  const row1 = portfolioProjects.slice(0, 10);
  const row2 = portfolioProjects.slice(10, 20);

  return (
    <section className="py-20 bg-black overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="border-b border-white/10 pb-4 mb-12">
          <p className="text-white/50 text-sm">Portfolio</p>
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
            Featured Projects
          </h2>
          <p className="text-white/60 max-w-2xl">
            Real projects. Real results. Here&apos;s a glimpse of the work we&apos;ve created for our clients.
          </p>
        </motion.div>

        {/* Row 1 - Varying width strips */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center items-center gap-2 sm:gap-3 mb-4"
        >
          {row1.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className={`relative ${getStripWidth(index, row1.length)} h-48 sm:h-64 md:h-80 rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer flex-shrink-0`}
            >
              <Image
                src={project.image}
                alt={project.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Hover overlay with project name */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <div>
                  <p className="text-white font-semibold text-sm">{project.name}</p>
                  <p className="text-white/60 text-xs">{project.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Row 2 - Reverse direction for visual interest */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center items-center gap-2 sm:gap-3 mb-6"
        >
          {row2.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className={`relative ${getStripWidth(row2.length - 1 - index, row2.length)} h-48 sm:h-64 md:h-80 rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer flex-shrink-0`}
            >
              <Image
                src={project.image}
                alt={project.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Hover overlay with project name */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <div>
                  <p className="text-white font-semibold text-sm">{project.name}</p>
                  <p className="text-white/60 text-xs">{project.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Project count */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-white/60 text-sm mb-12"
        >
          <span className="text-white">{portfolioProjects.length}+ Projects</span> — Web Design, Branding, Marketing & More
        </motion.p>

        {/* View all link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-white font-medium hover:text-white/80 transition-colors group"
          >
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
