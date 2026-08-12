import { services } from '../data/services'

export const serviceService = {
  getAll() {
    return services
  },

  getLatest(limit = 3) {
    return services.slice(0, limit)
  },

  getBySlug(slug: string) {
    return services.find((service) => service.slug === slug)
  },
}
