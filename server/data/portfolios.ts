import type { Portfolio } from '~/types/portfolio'

export const portfolios: Portfolio[] = [
  {
    id: 1,
    title: 'Mutri Bali Tour - Web Design',
    category: 'Web Design',
    image: '/images/portfolio/1.jpg',
    slug: 'mutri-bali-tour',
  },

  {
    id: 2,
    title: 'Company Dashboard',
    category: 'UI Design',
    image: '/images/portfolio/1.jpg',
    slug: 'dashboard',
  },

  {
    id: 3,
    title: 'Creative Agency',
    category: 'Branding',
    image: '/images/portfolio/1.jpg',
    slug: 'creative',
  },

  {
    id: 4,
    title: 'Landing Page',
    category: 'Web Design',
    image: '/images/portfolio/1.jpg',
    slug: 'landing-page',
  },

  {
    id: 5,
    title: 'Mobile App',
    category: 'UI UX',
    image: '/images/portfolio/1.jpg',
    slug: 'mobile-app',
  },
  {
    cta: true,
    id: 0,
    title: '',
    category: '',
    image: '',
    slug: '',
  },
]
