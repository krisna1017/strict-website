import { blogService } from '~~/server/services/blog.services'

export default defineEventHandler(() => {
  return blogService.getLatest()
})
