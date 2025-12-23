'use client';

import { motion } from 'framer-motion';
import { Marquee } from '@/components/magicui/marquee';

const clients = [
  { name: 'Private Coaching Co.' },
  { name: 'BCC' },
  { name: 'KAS RAZ' },
  { name: 'iB' },
  { name: 'Taurus Fitness' },
  { name: 'Elite Life' },
  { name: 'RS Foundation Systems' },
  { name: 'FW' },
  { name: 'Lube Tech' },
  { name: "Dunn's" },
  { name: 'EM Landscape' },
  { name: 'King Roof' },
  { name: 'Hansen Chiro' },
  { name: '4 Corners' },
];

function ClientLogo({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full bg-white mx-4">
      <span className="text-black text-xs md:text-sm font-medium text-center px-2">
        {name}
      </span>
    </div>
  );
}

export function ClientLogosSection() {
  return (
    <section className="py-16 bg-black overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-white/50 text-sm text-center"
        >
          Trusted by growing brands
        </motion.p>
      </div>

      {/* Marquee rows */}
      <div className="relative">
        <Marquee pauseOnHover className="[--duration:40s]">
          {clients.slice(0, 7).map((client) => (
            <ClientLogo key={client.name} name={client.name} />
          ))}
        </Marquee>
      </div>

      <div className="relative mt-4">
        <Marquee reverse pauseOnHover className="[--duration:40s]">
          {clients.slice(7).map((client) => (
            <ClientLogo key={client.name} name={client.name} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
