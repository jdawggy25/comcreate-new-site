export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'pricing' | 'process' | 'technical' | 'support';
  services?: string[]; // Related service slugs
}

export const faqs: FAQ[] = [
  // General
  {
    id: 'what-makes-different',
    question: 'What makes ComCreate different from other agencies?',
    answer:
      "We're a true full-service partner. Instead of coordinating multiple vendors for web, SEO, ads, and branding, you get one team that handles everything. This means consistent strategy, better communication, and results that compound across channels.",
    category: 'general',
  },
  {
    id: 'who-do-you-work-with',
    question: 'What types of businesses do you work with?',
    answer:
      "We work with growth-focused businesses across 21+ industries — from local San Diego companies to national brands. Our sweet spot is businesses ready to invest in their digital presence and see it as a growth driver, not just an expense. We've worked with home services, healthcare, e-commerce, fitness, professional services, and many more.",
    category: 'general',
  },
  {
    id: 'outside-san-diego',
    question: 'Do you work with businesses outside San Diego?',
    answer:
      'Yes! While we have deep expertise in San Diego local SEO, we work with clients nationwide and internationally. Our process is designed for remote collaboration, with regular video calls and clear communication throughout.',
    category: 'general',
  },

  // Pricing
  {
    id: 'pricing-structure',
    question: 'What is your pricing structure?',
    answer:
      "We provide custom quotes based on project scope. For one-time projects (websites, branding), we work on a project fee basis. For ongoing services (SEO, ads, social), we offer monthly retainers. We're always transparent about costs — no surprises.",
    category: 'pricing',
  },
  {
    id: 'website-cost',
    question: 'How much does a website cost?',
    answer:
      'Website projects typically range from $5,000 to $50,000+ depending on complexity. A simple brochure site is on the lower end; a custom e-commerce platform or web application is on the higher end. We provide detailed quotes after understanding your specific needs.',
    category: 'pricing',
    services: ['web-design'],
  },
  {
    id: 'payment-terms',
    question: 'What are your payment terms?',
    answer:
      'For projects, we typically require 50% upfront and 50% at completion. For larger projects, we can break payments into milestones. Monthly retainers are billed at the start of each month. We accept credit cards, ACH, and checks.',
    category: 'pricing',
  },

  // Process
  {
    id: 'how-long-website',
    question: 'How long does a website project take?',
    answer:
      'Most website projects take 4-8 weeks from kickoff to launch. Simple sites may be faster; complex applications or e-commerce sites may take 8-12 weeks. The biggest variable is often content and feedback turnaround from your side.',
    category: 'process',
    services: ['web-design'],
  },
  {
    id: 'how-long-seo',
    question: 'How long until I see SEO results?',
    answer:
      "SEO is a long-term strategy. Most clients see initial improvements in 3-4 months, with significant results in 6-12 months. The timeline depends on your starting point, competition, and the aggressiveness of your strategy. We provide monthly reports so you can track progress.",
    category: 'process',
    services: ['seo'],
  },
  {
    id: 'your-process',
    question: "What's your typical process for a project?",
    answer:
      'Every project starts with Discovery — understanding your goals, audience, and competition. Then we move to Strategy, where we plan the approach. Next is Creation/Execution, where we build or implement. Finally, Launch & Optimize, where we go live and continue improving based on data.',
    category: 'process',
  },
  {
    id: 'how-involved',
    question: 'How involved do I need to be?',
    answer:
      "We handle the heavy lifting, but your input is crucial for success. Expect to participate in kickoff meetings, provide feedback on designs/content, and approve work before launch. Most clients spend 2-4 hours per week during active project phases, less during ongoing services.",
    category: 'process',
  },

  // Technical
  {
    id: 'own-website',
    question: 'Do I own my website after you build it?',
    answer:
      'Absolutely, 100%. You own your website, all code, all content, and all intellectual property we create for you. We can also provide training so your team can make updates independently.',
    category: 'technical',
    services: ['web-design'],
  },
  {
    id: 'platforms',
    question: 'What platforms do you work with?',
    answer:
      "We're platform-agnostic and recommend the best solution for your needs. For websites, common choices include WordPress (content-heavy sites), Shopify (e-commerce), Next.js (high-performance apps), or custom solutions. For ads, we manage Google, Meta, LinkedIn, and more.",
    category: 'technical',
  },
  {
    id: 'hosting',
    question: 'Do you provide hosting?',
    answer:
      "We can help you set up hosting or manage it for you. We recommend high-performance hosting like Vercel, Cloudflare, or WP Engine depending on your platform. Hosting costs are separate from our fees and typically run $20-200/month depending on needs.",
    category: 'technical',
    services: ['web-design'],
  },

  // Support
  {
    id: 'ongoing-support',
    question: 'Do you offer ongoing support?',
    answer:
      "Yes! We offer maintenance packages that include security updates, backups, content updates, and technical support. For marketing services like SEO and ads, ongoing support is built into the monthly retainer. We're here for the long haul.",
    category: 'support',
  },
  {
    id: 'get-started',
    question: 'How do I get started?',
    answer:
      "Easy — schedule a free 30-minute consultation. We'll discuss your goals, challenges, and how we might help. No pitch, no pressure. If we're a good fit, we'll provide a proposal. If not, we'll point you in the right direction.",
    category: 'support',
  },
  {
    id: 'not-happy',
    question: 'What if I\'m not happy with the work?',
    answer:
      "Your satisfaction is our priority. We include revision rounds in all projects and work collaboratively to ensure you love the final result. If there's ever a concern, we address it immediately. Our reputation is built on happy clients, and we work hard to earn it.",
    category: 'support',
  },
];

// Helper functions
export const getFAQsByCategory = (category: FAQ['category']): FAQ[] => {
  return faqs.filter((faq) => faq.category === category);
};

export const getFAQsByService = (serviceSlug: string): FAQ[] => {
  return faqs.filter(
    (faq) => !faq.services || faq.services.includes(serviceSlug)
  );
};

export const getGeneralFAQs = (): FAQ[] => {
  return faqs.filter((faq) => !faq.services);
};

export const getAllFAQs = (): FAQ[] => {
  return faqs;
};

// For schema.org FAQ structured data
export const getFAQSchema = (faqList: FAQ[] = faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqList.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});
