import { serviceService } from '~~/server/services/service.services'

export default defineEventHandler(() => {
  return serviceService.getLatest(3)
})
