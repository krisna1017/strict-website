import { portfolioService } from '~~/server/services/portfolio.services'

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')

  return portfolioService.getBySlug(slug!)
})
