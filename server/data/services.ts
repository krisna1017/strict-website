// server/data/services.ts
import type { Service } from '~/types/service'
export const services = [
  {
    id: 1,
    title: 'Creative Digital Solution.',
    slug: 'creative-digital-solution',
    label: 'Our Services',
    description:
      'We create creative digital solutions that combine strategy, design, and technology to deliver meaningful digital experiences.',
    image: '/images/services/service-1.jpg',
    variant: 'dark',
  },

  {
    id: 2,
    title: 'Web Design & Development.',
    slug: 'web-design-development',
    label: 'Our Services',
    description:
      'We design and develop modern, responsive, and user-focused websites that help brands communicate and grow digitally.',
    image: '/images/services/service-2.jpg',
    variant: 'blue',
  },

  {
    id: 3,
    title: 'Brand Experience.',
    slug: 'brand-experience',
    label: 'Our Services',
    description:
      'We build memorable brand experiences through thoughtful visual systems, digital interfaces, and engaging interactions.',
    image: '/images/services/service-3.jpg',
    variant: 'dark',
  },
] satisfies Service[]
