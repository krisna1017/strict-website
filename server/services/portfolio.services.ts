import { portfolios } from '../data/portfolios'

export const portfolioService = {
  getAll() {
    return portfolios
  },

  getLatest(limit = 5) {
    return portfolios.slice(0, limit)
  },

  getBySlug(slug: string) {
    return portfolios.find((item) => item.slug === slug)
  },
}
