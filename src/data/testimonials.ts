export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  image?: string;
  rating: number;
  featured: boolean;
  projectSlug?: string;
  services: string[];
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote:
      "ComCreate didn't just build us a website — they built us a lead generation machine. $300K in revenue from organic traffic alone.",
    author: 'Eric Martinez',
    role: 'Owner',
    company: 'EM Landscape Design',
    image: '/images/testimonials/eric-martinez.jpg',
    rating: 5,
    featured: true,
    projectSlug: 'em-landscape-design',
    services: ['web-design', 'seo'],
  },
  {
    id: '2',
    quote:
      "The attention to detail and strategic thinking ComCreate brought to our rebrand was exceptional. We've seen a dramatic increase in the quality of clients reaching out.",
    author: 'Sarah Chen',
    role: 'Founder',
    company: 'Endless Wave Charters',
    image: '/images/testimonials/sarah-chen.jpg',
    rating: 5,
    featured: true,
    projectSlug: 'endless-wave-charters',
    services: ['branding', 'web-design'],
  },
  {
    id: '3',
    quote:
      "After working with three other agencies that overpromised and underdelivered, ComCreate actually delivered results. Our new patient appointments have more than doubled.",
    author: 'Dr. Michael Hansen',
    role: 'Owner',
    company: 'Hansen Chiropractic',
    image: '/images/testimonials/michael-hansen.jpg',
    rating: 5,
    featured: true,
    projectSlug: 'hansen-chiropractic',
    services: ['seo', 'web-design'],
  },
  {
    id: '4',
    quote:
      "The custom platform ComCreate built has completely transformed how I run my coaching business. I can serve 3x the clients with less administrative work.",
    author: 'Jake Rath',
    role: 'Owner',
    company: 'Jake Rath Fitness',
    image: '/images/testimonials/jake-rath.jpg',
    rating: 5,
    featured: true,
    projectSlug: 'jake-rath-fitness',
    services: ['custom-applications', 'web-design'],
  },
  {
    id: '5',
    quote:
      "ComCreate understood our vision from day one. The new site perfectly captures who we are and converts visitors into clients at a rate we never thought possible.",
    author: 'Amanda Torres',
    role: 'Marketing Director',
    company: 'All Levels Athletics',
    rating: 5,
    featured: false,
    projectSlug: 'all-levels-athletics',
    services: ['branding', 'web-design'],
  },
  {
    id: '6',
    quote:
      "Finally, a digital agency that actually understands business. They don't just make things look pretty — they make things that work.",
    author: 'Robert Kim',
    role: 'CEO',
    company: '4 Corners Home Services',
    rating: 5,
    featured: false,
    projectSlug: 'four-corners',
    services: ['branding', 'web-design'],
  },
  {
    id: '7',
    quote:
      "Our Shopify migration was seamless. Sales are up 65% and our customers constantly compliment the new shopping experience.",
    author: 'David Ruiz',
    role: 'Owner',
    company: 'RS Surf',
    rating: 5,
    featured: false,
    projectSlug: 'rs-surf',
    services: ['web-design'],
  },
];

// Helper functions
export const getFeaturedTestimonials = (): Testimonial[] => {
  return testimonials.filter((testimonial) => testimonial.featured);
};

export const getTestimonialsByService = (serviceSlug: string): Testimonial[] => {
  return testimonials.filter((testimonial) =>
    testimonial.services.includes(serviceSlug)
  );
};

export const getTestimonialByProject = (projectSlug: string): Testimonial | undefined => {
  return testimonials.find((testimonial) => testimonial.projectSlug === projectSlug);
};
