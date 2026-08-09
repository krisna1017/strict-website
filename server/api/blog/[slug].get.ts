import { blogService } from '~~/server/services/blog.services'

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')

  return blogService.getBySlug(slug!)
})
