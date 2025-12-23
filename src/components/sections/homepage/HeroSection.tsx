'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { WordRotate } from '@/components/magicui/word-rotate';
import { ShimmerButton } from '@/components/magicui/shimmer-button';
import { BorderBeam } from '@/components/magicui/border-beam';
import { Particles } from '@/components/magicui/particles';
import { SparklesText } from '@/components/magicui/sparkles-text';
import { HyperText } from '@/components/magicui/hyper-text';

const rotatingWords = [
  'Digital Partner',
  'Growth Engine',
  'Creative Force',
  'Brand Builder',
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-black overflow-hidden">
      {/* Space video background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="video-bg opacity-40"
        poster="/images/branding/space-poster.jpg"
      >
        <source src="/videos/space-nebula.mp4" type="video/mp4" />
      </video>

      {/* Gradient overlay */}
      <div className="absolute inset-0 gradient-overlay-space z-[1]" />

      {/* Particles effect */}
      <Particles
        className="absolute inset-0 z-[2]"
        quantity={80}
        staticity={30}
        color="#ffffff"
        ease={80}
      />

      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] z-[3]" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-purple-500/20 to-blue-500/10 rounded-full blur-[120px] animate-pulse-glow z-[2]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-blue-500/15 to-cyan-500/10 rounded-full blur-[100px] animate-pulse-glow z-[2]" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Welcome line with rotating word */}
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <span className="text-white/80 text-lg sm:text-xl tracking-wide">Welcome to Your</span>
                <div className="relative inline-flex items-center px-4 py-2 bg-white text-black rounded-lg font-bold text-lg sm:text-xl overflow-hidden">
                  <WordRotate words={rotatingWords} duration={3000} />
                  <BorderBeam size={100} duration={8} colorFrom="#A153F2" colorTo="#3FDAF9" />
                </div>
              </div>

              {/* Tagline with sparkles */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-6 leading-[0.95] tracking-tight">
                <SparklesText sparklesCount={8}>
                  Ignite your brand
                </SparklesText>
                <br />
                <span className="text-white/90">with </span>
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  next-gen
                </span>
                <br />
                <HyperText
                  text="DIGITAL POWER"
                  className="text-white glitch-hover"
                  duration={1000}
                />
              </h1>

              <p className="text-white/60 text-base sm:text-lg mb-8 max-w-xl leading-relaxed">
                Your business deserves more than clicks — it needs{' '}
                <span className="text-white font-semibold">conversion</span>,{' '}
                <span className="text-white font-semibold">impact</span>, and a{' '}
                <span className="text-white font-semibold">digital edge</span>. We specialize in{' '}
                <span className="text-cyan-400">web design</span>,{' '}
                <span className="text-purple-400">SEO</span>,{' '}
                <span className="text-blue-400">paid advertising</span>, and{' '}
                <span className="text-pink-400">branding</span>.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <ShimmerButton
                  className="text-lg font-bold px-8 py-4 uppercase tracking-wider"
                  background="linear-gradient(135deg, #A153F2 0%, #3FDAF9 100%)"
                >
                  <Link href="/contact" className="flex items-center gap-2">
                    Start Your Project
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </ShimmerButton>

                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-white rounded-full font-bold hover:bg-white/10 hover:border-white/40 transition-all text-lg uppercase tracking-wider backdrop-blur-sm"
                >
                  View Our Work
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right side - Astronaut */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex justify-center items-center relative"
          >
            <div className="relative">
              {/* Orbiting glow rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[400px] h-[400px] border border-purple-500/20 rounded-full animate-slow-spin" />
                <div className="absolute w-[300px] h-[300px] border border-cyan-500/20 rounded-full animate-slow-spin" style={{ animationDirection: 'reverse', animationDuration: '15s' }} />
              </div>

              {/* Glow effect behind astronaut */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/40 to-cyan-500/30 rounded-full blur-[100px] scale-75 animate-pulse-glow" />

              <Image
                src="/images/branding/astronaut.png"
                alt="ComCreate Astronaut"
                width={500}
                height={500}
                className="relative z-10 drop-shadow-2xl animate-float"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom section indicator */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-white/40 text-sm uppercase tracking-widest">
            We&apos;re a creative digital marketing agency focused on helping businesses grow with purpose.
          </p>
        </div>
      </div>
    </section>
  );
}
