export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  services: string[]; // service slugs
  challenge: string;
  solution: string;
  results: {
    metric: string;
    value: string;
    description?: string;
  }[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  images: {
    thumbnail: string;
    hero: string;
    gallery: string[];
  };
  url?: string;
  featured: boolean;
  publishedAt: string;
  tags: string[];
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'em-landscape-design',
    slug: 'em-landscape-design',
    title: 'EM Landscape Design',
    client: 'EM Landscape Design',
    industry: 'Home Services',
    services: ['web-design', 'seo'],
    challenge:
      'EM Landscape Design had an outdated website that wasn\'t generating leads. They were invisible in local search results despite having an excellent reputation.',
    solution:
      'We built a modern, conversion-focused website showcasing their portfolio and implemented a comprehensive local SEO strategy targeting San Diego homeowners.',
    results: [
      {
        metric: 'Revenue from Leads',
        value: '$300K',
        description: 'Generated from website leads in the first year',
      },
      {
        metric: 'Organic Traffic',
        value: '+450%',
        description: 'Increase in monthly organic visitors',
      },
      {
        metric: 'Google Ranking',
        value: '#1',
        description: 'For "landscape design San Diego"',
      },
    ],
    testimonial: {
      quote:
        'ComCreate didn\'t just build us a website — they built us a lead generation machine. $300K in revenue from organic traffic alone.',
      author: 'Eric Martinez',
      role: 'Owner, EM Landscape Design',
    },
    images: {
      thumbnail: '/images/portfolio/em-landscape-thumb.jpg',
      hero: '/images/portfolio/em-landscape-hero.jpg',
      gallery: [
        '/images/portfolio/em-landscape-1.jpg',
        '/images/portfolio/em-landscape-2.jpg',
        '/images/portfolio/em-landscape-3.jpg',
      ],
    },
    url: 'https://emlandscapedesign.com',
    featured: true,
    publishedAt: '2024-06-15',
    tags: ['Web Design', 'SEO', 'Lead Generation', 'Local Business'],
  },
  {
    id: 'all-levels-athletics',
    slug: 'all-levels-athletics',
    title: 'All Levels Athletics',
    client: 'All Levels Athletics',
    industry: 'Fitness & Wellness',
    services: ['web-design', 'branding'],
    challenge:
      'A growing fitness coaching business needed a professional online presence to attract high-ticket clients and establish credibility in a competitive market.',
    solution:
      'We created a premium brand identity and high-converting website that positions them as the go-to fitness coaching service for serious athletes.',
    results: [
      {
        metric: 'Client Success Rate',
        value: '98%',
        description: 'Of clients achieve their fitness goals',
      },
      {
        metric: 'Lead Quality',
        value: '+300%',
        description: 'Improvement in qualified lead applications',
      },
      {
        metric: 'Brand Perception',
        value: 'Premium',
        description: 'Positioned as high-end coaching service',
      },
    ],
    images: {
      thumbnail: '/images/portfolio/all-levels-thumb.jpg',
      hero: '/images/portfolio/all-levels-hero.jpg',
      gallery: [
        '/images/portfolio/all-levels-1.jpg',
        '/images/portfolio/all-levels-2.jpg',
      ],
    },
    url: 'https://alllevelsathletics.com',
    featured: true,
    publishedAt: '2024-04-20',
    tags: ['Branding', 'Web Design', 'Fitness', 'Premium'],
  },
  {
    id: 'endless-wave-charters',
    slug: 'endless-wave-charters',
    title: 'Endless Wave Charters',
    client: 'Endless Wave Charters',
    industry: 'Marine & Boating',
    services: ['branding', 'web-design', 'seo'],
    challenge:
      'A charter boat company needed a complete rebrand to differentiate from competitors and attract higher-value bookings for sunset cruises and private events.',
    solution:
      'Complete brand transformation including new visual identity, a booking-optimized website, and local SEO strategy targeting tourists and locals in San Diego.',
    results: [
      {
        metric: 'Booking Value',
        value: '+85%',
        description: 'Increase in average booking value',
      },
      {
        metric: 'Direct Bookings',
        value: '+200%',
        description: 'Reduction in third-party platform dependency',
      },
      {
        metric: 'Brand Recognition',
        value: 'Top 3',
        description: 'Most recognized charter brand in SD',
      },
    ],
    images: {
      thumbnail: '/images/portfolio/endless-wave-thumb.jpg',
      hero: '/images/portfolio/endless-wave-hero.jpg',
      gallery: [
        '/images/portfolio/endless-wave-1.jpg',
        '/images/portfolio/endless-wave-2.jpg',
        '/images/portfolio/endless-wave-3.jpg',
      ],
    },
    url: 'https://endlesswavecharters.com',
    featured: true,
    publishedAt: '2024-03-10',
    tags: ['Branding', 'Web Design', 'SEO', 'Tourism'],
  },
  {
    id: 'hansen-chiropractic',
    slug: 'hansen-chiropractic',
    title: 'Hansen Chiropractic',
    client: 'Hansen Chiropractic',
    industry: 'Healthcare',
    services: ['seo', 'web-design'],
    challenge:
      'A local chiropractic office was losing patients to competitors who ranked higher in Google. They needed to dominate local search for chiropractic services.',
    solution:
      'Implemented aggressive local SEO strategy including Google Business Profile optimization, local content creation, and review generation campaign.',
    results: [
      {
        metric: 'New Patients',
        value: '+150%',
        description: 'Monthly new patient appointments',
      },
      {
        metric: 'Local Rankings',
        value: '#1',
        description: 'For multiple high-intent keywords',
      },
      {
        metric: 'Google Reviews',
        value: '200+',
        description: '5-star reviews generated',
      },
    ],
    images: {
      thumbnail: '/images/portfolio/hansen-chiro-thumb.jpg',
      hero: '/images/portfolio/hansen-chiro-hero.jpg',
      gallery: [
        '/images/portfolio/hansen-chiro-1.jpg',
        '/images/portfolio/hansen-chiro-2.jpg',
      ],
    },
    featured: false,
    publishedAt: '2024-02-05',
    tags: ['SEO', 'Healthcare', 'Local Business'],
  },
  {
    id: 'jake-rath-fitness',
    slug: 'jake-rath-fitness',
    title: 'Jake Rath Fitness',
    client: 'Jake Rath',
    industry: 'Fitness & Wellness',
    services: ['web-design', 'custom-applications'],
    challenge:
      'A fitness coach needed a complete online platform to manage clients, deliver training programs, and process payments — all under his own brand.',
    solution:
      'Built a custom coaching platform with client portal, workout programming, progress tracking, and integrated payment processing.',
    results: [
      {
        metric: 'Client Capacity',
        value: '3x',
        description: 'Ability to serve more clients',
      },
      {
        metric: 'Time Saved',
        value: '15hrs/week',
        description: 'Administrative time automated',
      },
      {
        metric: 'Revenue',
        value: '+180%',
        description: 'Growth after platform launch',
      },
    ],
    images: {
      thumbnail: '/images/portfolio/jake-rath-thumb.jpg',
      hero: '/images/portfolio/jake-rath-hero.jpg',
      gallery: [
        '/images/portfolio/jake-rath-1.jpg',
        '/images/portfolio/jake-rath-2.jpg',
      ],
    },
    featured: false,
    publishedAt: '2024-01-15',
    tags: ['Custom App', 'Web Design', 'Fitness', 'Platform'],
  },
  {
    id: 'four-corners',
    slug: 'four-corners',
    title: '4 Corners Home Services',
    client: '4 Corners',
    industry: 'Home Services',
    services: ['branding', 'web-design'],
    challenge:
      'A home services company needed to consolidate multiple service offerings under one cohesive brand and generate leads across all service categories.',
    solution:
      'Created unified brand identity and multi-service website with dedicated landing pages for each service, optimized for lead generation.',
    results: [
      {
        metric: 'Lead Volume',
        value: '+220%',
        description: 'Across all service categories',
      },
      {
        metric: 'Brand Unity',
        value: '100%',
        description: 'Consistent brand across touchpoints',
      },
    ],
    images: {
      thumbnail: '/images/portfolio/four-corners-thumb.jpg',
      hero: '/images/portfolio/four-corners-hero.jpg',
      gallery: ['/images/portfolio/four-corners-1.jpg'],
    },
    featured: false,
    publishedAt: '2023-11-20',
    tags: ['Branding', 'Web Design', 'Home Services'],
  },
  {
    id: 'rs-surf',
    slug: 'rs-surf',
    title: 'RS Surf',
    client: 'RS Surf',
    industry: 'E-commerce',
    services: ['web-design'],
    challenge:
      'A surf shop needed to migrate from an outdated e-commerce platform to Shopify while maintaining SEO equity and improving the shopping experience.',
    solution:
      'Complete Shopify redesign with careful SEO migration, improved product photography display, and streamlined checkout process.',
    results: [
      {
        metric: 'Conversion Rate',
        value: '+65%',
        description: 'Improvement post-redesign',
      },
      {
        metric: 'Mobile Sales',
        value: '+120%',
        description: 'Growth in mobile transactions',
      },
      {
        metric: 'Page Speed',
        value: '2.1s',
        description: 'Load time (from 8s)',
      },
    ],
    images: {
      thumbnail: '/images/portfolio/rs-surf-thumb.jpg',
      hero: '/images/portfolio/rs-surf-hero.jpg',
      gallery: ['/images/portfolio/rs-surf-1.jpg', '/images/portfolio/rs-surf-2.jpg'],
    },
    featured: false,
    publishedAt: '2023-10-05',
    tags: ['E-commerce', 'Shopify', 'Redesign'],
  },
];

// Helper functions
export const getFeaturedProjects = (): PortfolioProject[] => {
  return portfolioProjects.filter((project) => project.featured);
};

export const getProjectBySlug = (slug: string): PortfolioProject | undefined => {
  return portfolioProjects.find((project) => project.slug === slug);
};

export const getProjectsByService = (serviceSlug: string): PortfolioProject[] => {
  return portfolioProjects.filter((project) =>
    project.services.includes(serviceSlug)
  );
};

export const getProjectsByIndustry = (industry: string): PortfolioProject[] => {
  return portfolioProjects.filter(
    (project) => project.industry.toLowerCase() === industry.toLowerCase()
  );
};

export const getAllIndustries = (): string[] => {
  const industries = new Set(portfolioProjects.map((project) => project.industry));
  return Array.from(industries).sort();
};

export const getAllTags = (): string[] => {
  const tags = new Set(portfolioProjects.flatMap((project) => project.tags));
  return Array.from(tags).sort();
};
