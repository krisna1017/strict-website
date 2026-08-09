import { portfolioService } from '~~/server/services/portfolio.services'

export default defineEventHandler(() => {
  return portfolioService.getLatest()
})
