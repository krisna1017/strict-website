import { serviceService } from '~~/server/services/service.services'

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')

  const service = serviceService.getBySlug(slug ?? '')

  if (!service) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Service tidak ditemukan',
    })
  }

  return service
})
