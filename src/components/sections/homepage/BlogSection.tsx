'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar } from 'lucide-react';

const blogPosts = [
  {
    id: '1',
    title: 'The Future of Digital Marketing in 2025',
    excerpt: 'AI-powered automation, personalization at scale, and the rise of voice search are reshaping how brands connect with audiences.',
    image: '/images/portfolio/rssurf.png',
    date: 'Dec 15, 2024',
    category: 'Marketing',
    slug: '/blog/future-digital-marketing-2025',
  },
  {
    id: '2',
    title: 'Why Your Website Needs a Performance Audit',
    excerpt: 'Slow load times cost businesses billions. Learn how to optimize your site for speed, SEO, and conversions.',
    image: '/images/portfolio/houseofscared.png',
    date: 'Dec 10, 2024',
    category: 'Web Development',
    slug: '/blog/website-performance-audit',
  },
  {
    id: '3',
    title: 'Building Brand Identity That Resonates',
    excerpt: 'Your brand is more than a logo. Discover how to create a cohesive identity that builds trust and loyalty.',
    image: '/images/portfolio/alllevels.png',
    date: 'Dec 5, 2024',
    category: 'Branding',
    slug: '/blog/building-brand-identity',
  },
];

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

export function BlogSection() {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="border-b border-white/10 pb-4 mb-12">
          <p className="text-white/50 text-sm">Insights & Articles</p>
        </div>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Latest from the Blog
            </h2>
            <p className="text-white/60 max-w-2xl">
              Tips, trends, and insights to help your business thrive in the digital landscape.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white font-medium hover:text-white/80 transition-colors group whitespace-nowrap"
          >
            View All Posts
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Blog cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {blogPosts.map((post) => (
            <motion.article
              key={post.id}
              variants={itemVariants}
              className="group"
            >
              <Link href={post.slug} className="block">
                {/* Image */}
                <div className="relative h-56 rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {/* Category badge */}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-sm text-white text-xs rounded-full">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  {/* Date */}
                  <div className="flex items-center gap-2 text-white/40 text-sm">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white group-hover:text-white/80 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-white/60 text-sm line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Read more */}
                  <span className="inline-flex items-center gap-1 text-white/70 text-sm group-hover:text-white transition-colors">
                    Read More
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
