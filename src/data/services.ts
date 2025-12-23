import {
  Globe,
  Code,
  Search,
  Megaphone,
  Palette,
  Smartphone,
  Users,
  Database,
} from 'lucide-react';

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  icon: typeof Globe;
  features: string[];
  benefits: {
    title: string;
    description: string;
  }[];
  process: {
    step: number;
    title: string;
    description: string;
  }[];
  deliverables: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  cta: {
    text: string;
    href: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const services: Service[] = [
  {
    id: 'web-design',
    slug: 'web-design',
    title: 'Web Design & Development',
    shortTitle: 'Web Design',
    tagline: 'Web Design That Converts Visitors Into Customers',
    shortDescription: 'Custom websites built for conversion, not just looks.',
    fullDescription:
      'Beautiful design is just the beginning. We build websites that look stunning AND drive measurable business results — more leads, more sales, more growth.',
    icon: Globe,
    features: [
      'Custom responsive design',
      'E-commerce development (Shopify, WooCommerce, custom)',
      'WordPress development',
      'Next.js & React applications',
      'Landing page design & optimization',
      'Website redesigns & migrations',
      'UI/UX design',
      'Performance optimization',
      'ADA compliance',
    ],
    benefits: [
      {
        title: 'Conversion-First Approach',
        description: 'Every element designed to guide visitors toward action',
      },
      {
        title: 'Mobile-Optimized',
        description: '60%+ of traffic is mobile. We design for that reality.',
      },
      {
        title: 'Lightning Fast',
        description: 'Speed impacts SEO and conversions. We optimize every millisecond.',
      },
      {
        title: 'Built to Scale',
        description: 'Architecture that grows with your business',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Discovery Call',
        description: 'Understand your goals, audience, and competition',
      },
      {
        step: 2,
        title: 'Strategy & Wireframes',
        description: 'Map the user journey and site architecture',
      },
      {
        step: 3,
        title: 'Design Concepts',
        description: 'Create visual designs aligned with your brand',
      },
      {
        step: 4,
        title: 'Development',
        description: 'Build with clean code and best practices',
      },
      {
        step: 5,
        title: 'Testing & QA',
        description: 'Ensure flawless performance across devices',
      },
      {
        step: 6,
        title: 'Launch & Support',
        description: 'Go live and provide ongoing maintenance',
      },
    ],
    deliverables: [
      'Fully responsive website',
      'Content Management System',
      'SEO foundation setup',
      'Analytics integration',
      'Speed optimization',
      '30-day post-launch support',
    ],
    faqs: [
      {
        question: 'How long does a website project take?',
        answer:
          'Most projects complete in 4-8 weeks. Simple sites may be faster; complex applications take longer. We provide a detailed timeline after our discovery call.',
      },
      {
        question: 'What platforms do you build on?',
        answer:
          "We're platform-agnostic and recommend the best solution for your needs: WordPress for content-heavy sites, Shopify for e-commerce, Next.js for high-performance applications, or custom solutions for unique requirements.",
      },
      {
        question: 'Do you provide ongoing maintenance?',
        answer:
          'Yes! We offer maintenance packages that include security updates, backups, content updates, and technical support.',
      },
    ],
    cta: {
      text: 'Get Your Custom Quote',
      href: '/contact?service=web-design',
    },
    seo: {
      title: 'San Diego Web Design Agency | Custom Websites | ComCreate',
      description:
        'Custom web design & development in San Diego. Responsive, fast, conversion-optimized websites. 100+ projects. Free consultation available.',
      keywords: [
        'web design san diego',
        'san diego web developer',
        'custom website design',
        'responsive web design',
        'wordpress developer san diego',
      ],
    },
  },
  {
    id: 'seo',
    slug: 'seo',
    title: 'SEO Strategy & Services',
    shortTitle: 'SEO',
    tagline: 'SEO That Puts Your Business on the Map',
    shortDescription: 'Climb rankings. Capture traffic. Convert customers.',
    fullDescription:
      'Stop paying for traffic you could earn. Our SEO strategies help San Diego businesses climb rankings, capture qualified traffic, and convert searchers into customers.',
    icon: Search,
    features: [
      'Comprehensive SEO audits',
      'Keyword research & strategy',
      'On-page optimization',
      'Technical SEO fixes',
      'Content strategy & creation',
      'Link building campaigns',
      'Local SEO & Google Business Profile',
      'Monthly reporting & analytics',
    ],
    benefits: [
      {
        title: 'Technical Foundation',
        description: 'Site speed, crawlability, structured data',
      },
      {
        title: 'Strategic Keywords',
        description: 'Target terms your customers actually search',
      },
      {
        title: 'Content Excellence',
        description: 'Create content that ranks AND converts',
      },
      {
        title: 'Local Dominance',
        description: 'Own San Diego search results',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Audit & Analysis',
        description: 'Comprehensive review of your current SEO performance',
      },
      {
        step: 2,
        title: 'Strategy Development',
        description: 'Create a roadmap based on opportunities and competition',
      },
      {
        step: 3,
        title: 'Technical Optimization',
        description: 'Fix issues that prevent ranking success',
      },
      {
        step: 4,
        title: 'Content & Links',
        description: 'Build authority through content and backlinks',
      },
      {
        step: 5,
        title: 'Monitor & Optimize',
        description: 'Track results and continuously improve',
      },
    ],
    deliverables: [
      'SEO audit report',
      'Keyword strategy document',
      'Technical fixes implementation',
      'Monthly performance reports',
      'Competitor analysis',
      'Content recommendations',
    ],
    faqs: [
      {
        question: 'How long until I see SEO results?',
        answer:
          'SEO is a long-term strategy. Most clients see initial improvements in 3-4 months, with significant results in 6-12 months. Competitive industries may take longer.',
      },
      {
        question: 'Do you guarantee rankings?',
        answer:
          "No reputable SEO agency can guarantee specific rankings — Google's algorithm changes constantly. We guarantee our best effort, transparent reporting, and a focus on results that matter: traffic and conversions.",
      },
    ],
    cta: {
      text: 'Get Your Free SEO Audit',
      href: '/contact?service=seo',
    },
    seo: {
      title: 'San Diego SEO Services | Search Engine Optimization | ComCreate',
      description:
        'Dominate Google search in San Diego and beyond. Technical SEO, local SEO, content strategy. See results in 3-6 months. Free SEO audit.',
      keywords: [
        'seo services san diego',
        'san diego seo company',
        'local seo san diego',
        'search engine optimization',
        'google ranking',
      ],
    },
  },
  {
    id: 'digital-advertising',
    slug: 'digital-advertising',
    title: 'Digital Advertising',
    shortTitle: 'Ads',
    tagline: 'Digital Ads That Actually Deliver ROI',
    shortDescription: 'Targeted campaigns on Google and social that deliver ROI.',
    fullDescription:
      'Stop burning ad spend on campaigns that don\'t convert. We build targeted advertising strategies that put your message in front of the right people at the right time.',
    icon: Megaphone,
    features: [
      'Google Ads (Search, Display, Shopping, YouTube)',
      'Meta Ads (Facebook & Instagram)',
      'LinkedIn Advertising',
      'Retargeting campaigns',
      'Conversion tracking setup',
      'A/B testing & optimization',
      'Landing page optimization',
      'Monthly performance reporting',
    ],
    benefits: [
      {
        title: 'Precision Targeting',
        description: 'Reach exactly who you want to reach',
      },
      {
        title: 'Budget Efficiency',
        description: 'Maximize every dollar of ad spend',
      },
      {
        title: 'Data-Driven',
        description: 'Decisions backed by real performance data',
      },
      {
        title: 'Continuous Optimization',
        description: 'Always improving, never static',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Discovery & Research',
        description: 'Understand your goals, audience, and competition',
      },
      {
        step: 2,
        title: 'Strategy & Setup',
        description: 'Build campaigns with proper tracking',
      },
      {
        step: 3,
        title: 'Launch & Monitor',
        description: 'Go live and watch performance closely',
      },
      {
        step: 4,
        title: 'Optimize & Scale',
        description: 'Double down on what works, cut what doesn\'t',
      },
    ],
    deliverables: [
      'Campaign strategy document',
      'Ad creative & copy',
      'Landing page recommendations',
      'Conversion tracking setup',
      'Weekly/monthly reports',
      'Optimization recommendations',
    ],
    faqs: [
      {
        question: 'What\'s the minimum ad budget you work with?',
        answer:
          'We typically recommend a minimum of $2,000/month in ad spend to generate meaningful data and results. Smaller budgets can work for highly targeted local campaigns.',
      },
      {
        question: 'How do you charge for ad management?',
        answer:
          'We charge a flat monthly management fee, not a percentage of spend. This aligns our incentives — we want to get you results, not just spend more money.',
      },
    ],
    cta: {
      text: 'Start Your Campaign',
      href: '/contact?service=digital-advertising',
    },
    seo: {
      title: 'Google Ads & Social Media Advertising | San Diego | ComCreate',
      description:
        'ROI-focused digital advertising. Google Ads, Facebook, Instagram, LinkedIn campaigns. San Diego PPC agency. Track every dollar.',
      keywords: [
        'google ads san diego',
        'ppc management',
        'facebook ads agency',
        'digital advertising',
        'paid media',
      ],
    },
  },
  {
    id: 'branding',
    slug: 'branding',
    title: 'Branding & Identity',
    shortTitle: 'Branding',
    tagline: 'Branding That Makes You Unforgettable',
    shortDescription: 'Stand out. Be remembered. Build trust instantly.',
    fullDescription:
      'Your brand is more than a logo — it\'s the promise you make to every customer. We create visual identities that capture your essence and build instant trust.',
    icon: Palette,
    features: [
      'Logo design & variations',
      'Brand guidelines documentation',
      'Color palette development',
      'Typography selection',
      'Brand voice & messaging',
      'Business card & stationery design',
      'Social media brand assets',
      'Brand strategy workshops',
    ],
    benefits: [
      {
        title: 'Differentiation',
        description: 'Stand out in a crowded market',
      },
      {
        title: 'Trust Building',
        description: 'Professional brands inspire confidence',
      },
      {
        title: 'Consistency',
        description: 'Look cohesive across all touchpoints',
      },
      {
        title: 'Recognition',
        description: 'Be remembered after the first impression',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Brand Discovery',
        description: 'Understand your vision, values, and audience',
      },
      {
        step: 2,
        title: 'Research & Strategy',
        description: 'Analyze competition and positioning',
      },
      {
        step: 3,
        title: 'Concept Development',
        description: 'Create initial design directions',
      },
      {
        step: 4,
        title: 'Refinement',
        description: 'Polish the chosen direction',
      },
      {
        step: 5,
        title: 'Brand Guidelines',
        description: 'Document everything for consistency',
      },
    ],
    deliverables: [
      'Primary logo + variations',
      'Color palette with codes',
      'Typography guidelines',
      'Brand guidelines PDF',
      'Social media templates',
      'Business card design',
    ],
    faqs: [
      {
        question: 'How many logo concepts do you provide?',
        answer:
          'We typically present 3 distinct logo concepts. After you choose a direction, we refine that concept through multiple rounds of revisions.',
      },
      {
        question: 'Can you rebrand an existing business?',
        answer:
          'Absolutely. Rebranding is a specialty of ours. We help businesses evolve their visual identity while maintaining brand equity and recognition.',
      },
    ],
    cta: {
      text: 'Build Your Brand',
      href: '/contact?service=branding',
    },
    seo: {
      title: 'Branding Agency San Diego | Logo Design & Brand Identity | ComCreate',
      description:
        'Build a brand that stands out. Logo design, brand guidelines, visual identity systems. San Diego branding agency. 500+ brands launched.',
      keywords: [
        'branding agency san diego',
        'logo design san diego',
        'brand identity design',
        'brand guidelines',
        'visual identity',
      ],
    },
  },
  {
    id: 'custom-applications',
    slug: 'custom-applications',
    title: 'Custom Application Development',
    shortTitle: 'Custom Apps',
    tagline: 'Custom Applications Built for Your Business',
    shortDescription: 'Bespoke web and mobile applications tailored to your needs.',
    fullDescription:
      'Off-the-shelf software holding you back? We build custom applications that solve your specific challenges and scale with your growth.',
    icon: Code,
    features: [
      'Web application development',
      'Mobile app development (iOS/Android)',
      'SaaS platform development',
      'API development & integration',
      'Database architecture',
      'Third-party integrations',
      'Automation systems',
    ],
    benefits: [
      {
        title: 'Perfect Fit',
        description: 'Built exactly for your workflow',
      },
      {
        title: 'Competitive Advantage',
        description: 'Tools your competitors don\'t have',
      },
      {
        title: 'Scalability',
        description: 'Grows with your business',
      },
      {
        title: 'Integration',
        description: 'Works with your existing tools',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Requirements Gathering',
        description: 'Define exactly what you need',
      },
      {
        step: 2,
        title: 'Architecture & Design',
        description: 'Plan the technical foundation',
      },
      {
        step: 3,
        title: 'Development Sprints',
        description: 'Build in iterative cycles',
      },
      {
        step: 4,
        title: 'Testing & QA',
        description: 'Ensure reliability and performance',
      },
      {
        step: 5,
        title: 'Deployment & Training',
        description: 'Launch and onboard your team',
      },
    ],
    deliverables: [
      'Custom application',
      'Technical documentation',
      'User training',
      'Source code ownership',
      'Post-launch support',
    ],
    faqs: [
      {
        question: 'Do I own the code?',
        answer:
          'Yes, 100%. You own all code and intellectual property we create for you.',
      },
      {
        question: 'What technologies do you use?',
        answer:
          'We choose the best technology for each project. Common choices include React, Next.js, Node.js, Python, and PostgreSQL. We\'ll recommend based on your specific needs.',
      },
    ],
    cta: {
      text: 'Discuss Your Project',
      href: '/contact?service=custom-applications',
    },
    seo: {
      title: 'Custom Web & Mobile App Development | San Diego | ComCreate',
      description:
        'Bespoke web and mobile applications built for your business needs. Custom software development in San Diego. From concept to launch.',
      keywords: [
        'custom software development',
        'web application development',
        'mobile app development san diego',
        'saas development',
        'api development',
      ],
    },
  },
  {
    id: 'custom-crm',
    slug: 'custom-crm',
    title: 'Custom CRM Solutions',
    shortTitle: 'Custom CRM',
    tagline: 'CRM Systems Built Around Your Process',
    shortDescription: 'Purpose-built customer relationship management systems.',
    fullDescription:
      'Generic CRMs force you to adapt to their workflows. We build systems that adapt to yours — streamlining sales, improving follow-up, and closing more deals.',
    icon: Database,
    features: [
      'Custom sales pipelines',
      'Lead tracking systems',
      'Customer database design',
      'Reporting dashboards',
      'Workflow automation',
      'Email integration',
      'Third-party tool connections',
    ],
    benefits: [
      {
        title: 'Your Process',
        description: 'Built around how you actually work',
      },
      {
        title: 'No Per-Seat Fees',
        description: 'One-time build, unlimited users',
      },
      {
        title: 'Full Control',
        description: 'Your data, your rules',
      },
      {
        title: 'Automation',
        description: 'Reduce manual work dramatically',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Process Mapping',
        description: 'Document your current workflow',
      },
      {
        step: 2,
        title: 'System Design',
        description: 'Design the optimal CRM structure',
      },
      {
        step: 3,
        title: 'Development',
        description: 'Build your custom solution',
      },
      {
        step: 4,
        title: 'Data Migration',
        description: 'Move existing data safely',
      },
      {
        step: 5,
        title: 'Training & Launch',
        description: 'Get your team up to speed',
      },
    ],
    deliverables: [
      'Custom CRM system',
      'Data migration',
      'Team training',
      'Documentation',
      'Ongoing support options',
    ],
    faqs: [
      {
        question: 'Why build custom instead of using Salesforce or HubSpot?',
        answer:
          'Off-the-shelf CRMs work well for many businesses. Custom makes sense when you have unique processes, want to avoid per-user fees at scale, or need tight integration with other systems.',
      },
    ],
    cta: {
      text: 'Design Your CRM',
      href: '/contact?service=custom-crm',
    },
    seo: {
      title: 'Custom CRM Development | Sales Pipeline Software | ComCreate',
      description:
        'Purpose-built CRM systems for your sales process. Custom dashboards, automation, integrations. San Diego custom software development.',
      keywords: [
        'custom crm development',
        'sales pipeline software',
        'crm system design',
        'customer database',
        'sales automation',
      ],
    },
  },
  {
    id: 'social-media',
    slug: 'social-media',
    title: 'Social Media Management',
    shortTitle: 'Social Media',
    tagline: 'Social Media That Builds Real Connections',
    shortDescription: 'Strategic social presence and engagement.',
    fullDescription:
      'Followers mean nothing without engagement. We create social strategies that build communities, strengthen brands, and drive actual business results.',
    icon: Users,
    features: [
      'Social media strategy',
      'Content creation & curation',
      'Community management',
      'Engagement optimization',
      'Influencer coordination',
      'Social listening',
      'Analytics & reporting',
    ],
    benefits: [
      {
        title: 'Consistent Presence',
        description: 'Never miss a posting opportunity',
      },
      {
        title: 'Engaged Community',
        description: 'Build real relationships',
      },
      {
        title: 'Brand Voice',
        description: 'Maintain consistent messaging',
      },
      {
        title: 'Business Results',
        description: 'Social that drives revenue',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Audit & Strategy',
        description: 'Assess current state and set goals',
      },
      {
        step: 2,
        title: 'Content Calendar',
        description: 'Plan content in advance',
      },
      {
        step: 3,
        title: 'Creation & Posting',
        description: 'Execute the content plan',
      },
      {
        step: 4,
        title: 'Engagement',
        description: 'Build community relationships',
      },
      {
        step: 5,
        title: 'Report & Optimize',
        description: 'Learn and improve continuously',
      },
    ],
    deliverables: [
      'Social media strategy',
      'Monthly content calendar',
      'Content creation',
      'Community management',
      'Monthly analytics reports',
    ],
    faqs: [
      {
        question: 'Which platforms do you manage?',
        answer:
          'We manage all major platforms: Instagram, Facebook, LinkedIn, Twitter/X, TikTok, and YouTube. We recommend platforms based on where your audience spends time.',
      },
      {
        question: 'How many posts per week?',
        answer:
          'This varies by platform and package. Typical clients see 3-5 posts per week per platform. We\'ll recommend a cadence based on your goals and resources.',
      },
    ],
    cta: {
      text: 'Grow Your Social Presence',
      href: '/contact?service=social-media',
    },
    seo: {
      title: 'Social Media Management San Diego | Strategy & Content | ComCreate',
      description:
        'Strategic social media management. Content creation, community engagement, growth strategy. San Diego social media agency.',
      keywords: [
        'social media management san diego',
        'social media marketing',
        'instagram management',
        'social media agency',
        'content creation',
      ],
    },
  },
];

export const getServiceBySlug = (slug: string): Service | undefined => {
  return services.find((service) => service.slug === slug);
};

export const getServiceById = (id: string): Service | undefined => {
  return services.find((service) => service.id === id);
};
