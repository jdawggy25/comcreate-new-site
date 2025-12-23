'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Check, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { TypingCodeBlock } from '@/components/magicui/typing-animation';
import { AudioWaveform } from '@/components/magicui/audio-waveform';

// 3 tall service cards with videos - Perseus style
const serviceCards = [
  {
    id: 'web-design',
    title: 'Web Design',
    subtitle: 'Custom, fast, SEO-ready websites built with modern stacks.',
    video: '/videos/web-design.mp4',
    fallbackImage: '/images/services/web-design.jpg',
  },
  {
    id: 'content',
    title: 'Content Creation',
    subtitle: 'Short-form and long-form content tailored for social and web.',
    video: '/videos/content-creation.mp4',
    fallbackImage: '/images/services/content-creation.jpg',
  },
  {
    id: 'branding',
    title: 'Branding',
    subtitle: 'Logos, visual identity systems, and brand guidelines.',
    video: '/videos/branding.mp4',
    fallbackImage: '/images/services/branding.jpg',
  },
];

const codeSnippet = `// API Route Handler
export async function POST(req) {
  const { email, name } = await req.json();

  await db.leads.create({ email, name });
  await sendWelcomeEmail(email);

  return Response.json({ ok: true });
}`;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export function ServicesGridSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="border-b border-white/10 pb-4 mb-12">
          <p className="text-white/50 text-sm">ComCreate Services</p>
        </div>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            All-in-One Solution
          </h2>
          <p className="text-white/60 max-w-2xl">
            Everything your brand needs — from strategy and design to content and digital marketing.
          </p>
        </motion.div>

        {/* 3 Tall Service Cards with Photos - Perseus style */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative mb-12"
        >
          <div className="grid md:grid-cols-3 gap-4">
            {serviceCards.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
                  {/* Video background */}
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    poster={service.fallbackImage}
                  >
                    <source src={service.video} type="video/mp4" />
                  </video>
                  {/* Fallback image */}
                  <Image
                    src={service.fallbackImage}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105 -z-10"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/40" />

                  {/* Content at top */}
                  <div className="absolute top-6 left-6 right-6">
                    <p className="text-white/70 text-xs mb-2">{service.subtitle}</p>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">{service.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Carousel controls */}
          <div className="flex justify-center gap-2 mt-6">
            {serviceCards.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
            <button className="ml-4 text-white/50 hover:text-white">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="text-white/50 hover:text-white">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Bento grid of detailed services */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {/* Website Design Card */}
          <motion.div
            variants={itemVariants}
            className="p-8 bg-neutral-100 rounded-2xl text-black"
          >
            <h3 className="text-2xl font-bold mb-2">Website Design</h3>
            <p className="text-black/60 mb-6">
              We design and build fast, modern WordPress sites, SEO-ready, and tailored to your brand.
            </p>
            <ul className="space-y-3">
              {[
                'Custom WordPress themes',
                'Elementor / Aveda',
                'WooCommerce stores',
                'SEO + performance optimization',
                'Website tracking + reporting (GA4 + Search Console + ...)',
                'Conversion tracking (forms, calls, purchases)',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-black/70 mt-0.5 flex-shrink-0" />
                  <span className="text-black/80 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Website Development Card with Typing Animation */}
          <motion.div
            variants={itemVariants}
            className="p-8 bg-neutral-100 rounded-2xl text-black"
          >
            <h3 className="text-2xl font-bold mb-2">Website Development</h3>
            <p className="text-black/60 mb-6">
              High-performance websites and web apps built with Next.js and Node.js
            </p>
            <TypingCodeBlock code={codeSnippet} typingSpeed={25} />
          </motion.div>

          {/* Workflow Automation Card with Tool Logos */}
          <motion.div
            variants={itemVariants}
            className="p-8 bg-neutral-100 rounded-2xl text-black"
          >
            <h3 className="text-2xl font-bold mb-2">
              Workflow automation & integrations
            </h3>
            <p className="text-black/60 mb-6">
              We make your workflow easier with automations (n8n, Google Opal) or any provider/LLM you choose.
            </p>
            {/* Tool logos grid */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { name: 'OpenAI', symbol: '◎' },
                { name: 'Anthropic', symbol: 'A\\' },
                { name: 'Google', symbol: '◆' },
                { name: 'Ahrefs', symbol: 'Ah' },
                { name: 'SEMrush', symbol: 'SR' },
                { name: 'n8n', symbol: 'n8n' },
                { name: 'Gemini', symbol: '✦' },
                { name: 'More', symbol: '+' },
              ].map((tool) => (
                <div
                  key={tool.name}
                  className="flex flex-col items-center justify-center p-3 bg-white rounded-xl border border-neutral-200 hover:border-neutral-400 transition-colors cursor-pointer"
                >
                  <span className="text-xl font-bold mb-1">{tool.symbol}</span>
                  <span className="text-[10px] text-black/60">{tool.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Chat Bot Card with Audio Waveform */}
          <motion.div
            variants={itemVariants}
            className="p-8 bg-neutral-100 rounded-2xl text-black"
          >
            <h3 className="text-2xl font-bold mb-2">Chat Bot</h3>
            <p className="text-black/60 mb-6">
              We can build a chatbot for your website that acts as a support layer—answering questions, guiding users, and handing off to your team when needed.
            </p>
            <AudioWaveform />
          </motion.div>
        </motion.div>

        {/* View all services link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-white font-medium hover:text-white/80 transition-colors group"
          >
            View All Services
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
