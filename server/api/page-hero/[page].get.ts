import { pageHeroService } from '~~/server/services/pageHero.services'

export default defineEventHandler((event) => {
  const page = getRouterParam(event, 'page')

  const hero = pageHeroService.getByPage(page || '')

  if (!hero) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Page hero tidak ditemukan',
    })
  }

  return hero
})
